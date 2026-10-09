const assert = require("node:assert/strict");

exports.run = async page => {
  await page.evaluate(async () => {
    plugin.settings.autoRebuild = false;
    for (const path of ["筛选测试", "筛选测试/子目录", "其他目录", "其他目录/attachments"]) await app.vault.createFolder(path);
    for (const name of ["当前笔记.md", "当前附件.pdf", "当前画布.canvas", "旧笔记.md"]) await app.vault.create("筛选测试/" + name, "测试正文");
    for (const name of ["一日.md", "三日.md", "四日.md", "七日.pdf", "十五日.md", "三十日.canvas", "三十一日.md", "无日期.md", "未来.md", "隐藏图片.png"]) await app.vault.create("其他目录/" + name, "测试正文");
    await app.vault.create("筛选测试/子目录/深层笔记.md", "深层正文");
    await app.vault.create("其他目录/attachments/隐藏附件.md", "附件正文");
    await plugin.initializeVault();
    const now = Date.now(); Date.now = () => now;
    for (const file of app.vault.getFiles()) if (!plugin.managedPaths.has(file.path)) file.stat.mtime = now - 40 * 86400000;
    for (const [name, days] of [["一日.md", 1], ["三日.md", 3], ["四日.md", 4], ["七日.pdf", 7], ["十五日.md", 15], ["三十日.canvas", 30], ["三十一日.md", 31], ["未来.md", -1], ["隐藏图片.png", 1]]) app.vault.getAbstractFileByPath("其他目录/" + name).stat.mtime = now - days * 86400000;
    app.vault.getAbstractFileByPath("其他目录/无日期.md").stat.mtime = 0;
    app.vault.getAbstractFileByPath("其他目录/attachments/隐藏附件.md").stat.mtime = now;
    plugin.settings.itemColors = { "筛选测试/子目录": "red", "其他目录/一日.md": "red", "筛选测试/当前附件.pdf": "yellow", "筛选测试/当前画布.canvas": "blue", "其他目录/隐藏图片.png": "red", "其他目录/attachments/隐藏附件.md": "red" };
    await plugin.openCards("筛选测试");
  });
  await page.waitForFunction(() => plugin.viewRefreshTimer === null);
  const choices = page.getByRole("group", { name: "快捷筛选", exact: true });
  const paths = () => page.locator(".nc-note-row").evaluateAll(rows => rows.map(row => row.dataset.path).sort());
  const choose = async (label, expected) => {
    await choices.getByRole("button", { name: label, exact: true }).click();
    await page.waitForFunction(expected => JSON.stringify([...document.querySelectorAll(".nc-note-row")].map(row => row.dataset.path).sort()) === JSON.stringify(expected), [...expected].sort(), { timeout: 5000 }).catch(async () => assert.deepEqual(await paths(), [...expected].sort(), label));
    assert.deepEqual(await paths(), [...expected].sort());
  };
  assert.equal(await page.getByRole("searchbox").isVisible(), false);
  assert.equal(await choices.locator("button").count(), 8);
  const allMarkdown = ["科研/概述.md", "生活/概述.md", "欢迎.md", "筛选测试/当前笔记.md", "筛选测试/旧笔记.md", "筛选测试/子目录/深层笔记.md", ...["一日.md", "三日.md", "四日.md", "十五日.md", "三十一日.md", "无日期.md", "未来.md"].map(name => "其他目录/" + name)];
  allMarkdown.push(...await page.evaluate(() => app.vault.getFiles().filter(file => /^项目\/项目_backup_/.test(file.path)).map(file => file.path)));
  await choose("MD 文件", allMarkdown);
  assert.equal(await page.locator(".nc-folder-shell").count(), 0);
  const allPdf = ["生活/旅行/行程.pdf", "筛选测试/当前附件.pdf", "其他目录/七日.pdf"];
  await choose("PDF 文件", allPdf);
  await choose("Canvas 文件", ["筛选测试/当前画布.canvas", "其他目录/三十日.canvas"]);
  await choose("红色标记", ["其他目录/一日.md"]);
  assert.equal(await page.getByRole("link", { name: "打开文件夹：子目录", exact: true }).count(), 1);
  await choose("黄色标记", ["筛选测试/当前附件.pdf"]);
  await choose("蓝色标记", ["筛选测试/当前画布.canvas"]);

  await page.evaluate(() => {
    plugin.notePreviews.clear(); window.previewReads = [];
    const original = app.vault.cachedRead.bind(app.vault);
    app.vault.cachedRead = file => { previewReads.push(file.path); return original(file); };
  });
  const recent = ["一日.md", "三日.md", "四日.md", "七日.pdf", "十五日.md", "三十日.canvas"].map(name => "其他目录/" + name);
  await choose("最近", recent);
  assert.deepEqual(await page.locator(".nc-recent-heading").allTextContents(), ["最近三天", "最近一周", "最近一个月"]);
  const groups = await page.locator(".nc-recent-group").evaluateAll(groups => groups.map(group => [...group.querySelectorAll(".nc-note-row")].map(row => row.dataset.path.split("/").pop())));
  assert.deepEqual(groups, [["一日.md", "三日.md"], ["四日.md", "七日.pdf"], ["十五日.md", "三十日.canvas"]]);
  assert.equal(await page.locator(".nc-folder-shell").count(), 0);
  assert.deepEqual(await page.evaluate(() => previewReads.sort()), ["其他目录/一日.md", "其他目录/三日.md", "其他目录/十五日.md", "其他目录/四日.md"].sort(), "recent previews exclude old, hidden, unsupported and future files");

  await page.locator(".nc-search-toggle").click();
  assert.equal(await page.getByRole("searchbox").evaluate(input => input === document.activeElement), true);
  await page.getByRole("searchbox").fill("四日");
  await page.waitForFunction(() => document.querySelectorAll(".nc-note-row").length === 1);
  assert.deepEqual(await page.locator(".nc-recent-heading").allTextContents(), ["最近一周"]);
  await page.getByRole("button", { name: "关闭搜索", exact: true }).click();
  await page.waitForFunction(() => document.querySelectorAll(".nc-note-row").length === 6);
  assert.equal(await page.getByRole("searchbox").isVisible(), false);
  assert.equal(await choices.getByRole("button", { name: "最近", exact: true }).getAttribute("aria-pressed"), "true");

  // Empty age buckets disappear, including the whole recent view.
  await page.evaluate(async () => {
    for (const name of ["一日.md", "三日.md"]) app.vault.getAbstractFileByPath("其他目录/" + name).stat.mtime = Date.now() - 40 * 86400000;
    await [...plugin.cardBlocks][0].render();
  });
  assert.deepEqual(await page.locator(".nc-recent-heading").allTextContents(), ["最近一周", "最近一个月"]);
  await page.evaluate(async () => {
    for (const file of app.vault.getFiles()) file.stat.mtime = Date.now() - 40 * 86400000;
    await [...plugin.cardBlocks][0].render();
  });
  assert.equal(await page.locator(".nc-recent-heading").count(), 0);
  assert.equal(await page.locator(".nc-empty").textContent(), "最近一个月没有修改的文件");
  await choose("所有", ["筛选测试/当前笔记.md", "筛选测试/旧笔记.md", "筛选测试/当前附件.pdf", "筛选测试/当前画布.canvas"]);
  assert.equal(await page.locator(".nc-folder-shell").count(), 1);
  // Home has no root PDF files; the PDF filter must still show nested files.
  await page.getByRole("button", { name: "首页", exact: true }).click();
  await page.waitForFunction(() => app.workspace.activeLeaf.view.file.path === "Home.md");
  await choose("PDF 文件", allPdf);
  await page.locator(".nc-search-toggle").click();
  await page.getByRole("searchbox").fill("七日");
  await page.waitForFunction(() => document.querySelectorAll(".nc-note-row").length === 1);
  assert.deepEqual(await paths(), ["其他目录/七日.pdf"]);
  await page.getByRole("button", { name: "关闭搜索", exact: true }).click();
  await page.waitForFunction(() => document.querySelectorAll(".nc-note-row").length === 3);
  for (const width of [1160, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await page.waitForTimeout(50);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    const toolbar = await page.locator(".nc-topbar button").evaluateAll(buttons => buttons.map(button => button.getBoundingClientRect().top + button.getBoundingClientRect().height / 2));
    assert.ok(toolbar.every(center => Math.abs(center - toolbar[0]) < 1));
    if (width < 600) {
      assert.equal(await choices.evaluate(bar => { bar.scrollLeft = bar.scrollWidth; return bar.scrollLeft > 0; }), true);
    }
  }
  await page.evaluate(() => document.body.classList.add("theme-dark"));
  await page.screenshot({ path: "/tmp/navigator-cards-test/quick-filters-mobile.png" });
  return { passed: true, cases: ["top search button expands and closes input while preserving filter", "global file types and color filters include nested files", "Home PDF filter works without root PDF files and combines with search", "all restores folders-first directory browsing", "recent groups use disjoint 3/7/30-day boundaries and newest-first order", "old, future, hidden and excluded items do not load recent previews", "empty groups and search-empty groups disappear", "320/390px filters scroll horizontally without toolbar wrapping"] };
};
