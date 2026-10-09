const assert = require("node:assert/strict");
exports.run = async page => {
  const labels = {
    lazyPreviews: "仅加载屏幕附近的摘要", previewConcurrency: "摘要同时读取篇数",
    previewCacheLimit: "摘要缓存篇数上限", limitLargePreviews: "跳过超过 1 MB 笔记的摘要",
    batchRendering: "分批显示文件夹和笔记", deferBackgroundRefresh: "后台页面返回时再刷新",
    reuseDirectoryScan: "复用目录扫描结果", skipBodyNavigationRebuild: "减少正文修改时的导航页写入"
  };
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(async () => {
    app.isMobile = true; plugin.settings.autoRebuild = false;
    await app.vault.createFolder("选项测试");
    for (let i = 0; i < 150; i++) await app.vault.create(`选项测试/笔记${String(i).padStart(3, "0")}.md`, "这是选项测试正文摘要");
    for (let i = 0; i < 40; i++) await app.vault.createFolder(`选项测试/目录${i}`);
    await plugin.initializeVault(); await plugin.openCards("选项测试");
    plugin.settingsTab.display();
  });
  const rows = await page.evaluate(() => [...plugin.settingsTab.containerEl.querySelectorAll(".setting-item")].map(el => ({ text: el.textContent, description: el.querySelector(".setting-item-description")?.textContent })));
  for (const label of Object.values(labels)) assert.ok(rows.some(row => row.text.includes(label) && row.description.includes("节省：") && row.description.includes("影响：")), label);
  const change = async (key, value) => {
    await page.evaluate(({ label, value }) => {
      const row = [...plugin.settingsTab.containerEl.querySelectorAll(".setting-item")].find(el => el.textContent.includes(label));
      const control = row.querySelector("input,select");
      if (control.type === "checkbox") control.checked = value; else control.value = String(value);
      control.dispatchEvent(new Event("change"));
    }, { label: labels[key], value });
    await page.waitForFunction(({ key, value }) => plugin.savedData.settings[key] === value, { key, value });
    await page.waitForTimeout(220);
  };
  assert.equal(await page.locator(".nc-note-card").count(), 48);
  await change("batchRendering", false);
  assert.equal(await page.locator(".nc-note-card").count(), 150);
  await change("previewConcurrency", 1);
  await change("previewCacheLimit", 32);
  await page.evaluate(() => {
    plugin.notePreviews.clear(); plugin.pendingPreviews.clear();
    window.reads = 0; window.maxReads = 0; let active = 0;
    const original = app.vault.cachedRead.bind(app.vault);
    app.vault.cachedRead = async file => {
      if (!file.path.startsWith("选项测试/笔记")) return original(file);
      reads++; active++; maxReads = Math.max(maxReads, active);
      await new Promise(resolve => setTimeout(resolve, 2));
      try { return await original(file); } finally { active--; }
    };
  });
  await change("lazyPreviews", false);
  await page.waitForFunction(() => [...document.querySelectorAll(".nc-preview-text")].length === 150 && [...document.querySelectorAll(".nc-preview-text")].every(el => el.textContent.includes("选项测试正文")));
  assert.equal(await page.evaluate(() => maxReads), 1, "configured concurrency must be honored");
  assert.equal(await page.evaluate(() => reads), 150, "preloading must complete even with a smaller cache than the directory");
  assert.ok(await page.evaluate(() => plugin.notePreviews.size <= 32));
  const large = await page.evaluate(async () => {
    const file = app.vault.getAbstractFileByPath("选项测试/笔记000.md"); file.stat.size = 2 * 1024 * 1024;
    plugin.notePreviews.delete(file.path); return plugin.readNotePreview(file);
  });
  assert.ok(large.includes("较大笔记"));
  await change("limitLargePreviews", false);
  await page.waitForFunction(() => document.querySelector('.nc-note-row[data-path="选项测试/笔记000.md"] .nc-preview-text')?.textContent.includes("选项测试正文"));
  const cached = await page.evaluate(async () => { await plugin.scanVaultWithManagedFallback(); const before = plugin.performanceCounters.scans; for (let i = 0; i < 3; i++) await plugin.scanVaultWithManagedFallback(); return plugin.performanceCounters.scans - before; });
  assert.equal(cached, 0);
  await change("reuseDirectoryScan", false);
  const rescans = await page.evaluate(async () => { const before = plugin.performanceCounters.scans; for (let i = 0; i < 3; i++) await plugin.scanVaultWithManagedFallback(); return plugin.performanceCounters.scans - before; });
  assert.equal(rescans, 3);
  await change("deferBackgroundRefresh", false);
  const hiddenRenders = await page.evaluate(async () => {
    const nav = app.workspace.activeLeaf, block = [...plugin.cardBlocks].find(b => b.contentEl.isConnected);
    window.resourceNav = nav; let renders = 0; const original = block.render.bind(block);
    block.render = (...args) => { renders++; return original(...args); };
    await plugin.openOrdinaryFile(app.vault.getAbstractFileByPath("生活/概述.md"));
    await app.vault.modify(app.vault.getAbstractFileByPath("选项测试/笔记001.md"), "后台正文变化");
    await new Promise(resolve => setTimeout(resolve, 350));
    const foreground = app.workspace.activeLeaf; await app.workspace.revealLeaf(nav); foreground.detach();
    return renders;
  });
  assert.ok(hiddenRenders > 0, "disabling background deferral must update a hidden tab");
  await change("skipBodyNavigationRebuild", false);
  const rebuilds = await page.evaluate(async () => {
    let count = 0; plugin.rebuildByPaths = async () => { count++; };
    plugin.settings.autoRebuild = true; plugin.refreshEventBindings();
    await app.vault.modify(app.vault.getAbstractFileByPath("选项测试/笔记002.md"), "普通正文修改");
    await new Promise(resolve => setTimeout(resolve, 500)); return count;
  });
  assert.equal(rebuilds, 1);
  await change("skipBodyNavigationRebuild", true);
  await change("batchRendering", true);
  assert.equal(await page.locator(".nc-note-card").count(), 48, "reenabling batches must apply immediately");
  await change("lazyPreviews", true);
  await change("deferBackgroundRefresh", true);
  await change("reuseDirectoryScan", true);
  await change("limitLargePreviews", true);
  await change("previewConcurrency", 0);
  await change("previewCacheLimit", 0);
  await page.evaluate(async () => { await plugin.loadSettings(); });
  const persisted = await page.evaluate(() => ({ lazy: plugin.settings.lazyPreviews, batch: plugin.settings.batchRendering, concurrency: plugin.settings.previewConcurrency, cache: plugin.settings.previewCacheLimit }));
  assert.deepEqual(persisted, { lazy: true, batch: true, concurrency: 0, cache: 0 });
  return { passed: true, cases: ["eight annotated settings and persistence", "48-item mobile batches and all-items mode", "all summaries preload with 32-entry cache", "single concurrent read", "large-file preview switch", "directory cache switch", "background refresh switch", "body-edit rebuild switch"] };
};
