const assert = require("node:assert/strict");

exports.run = async page => {
  await page.evaluate(async () => {
    plugin.settings.autoRebuild = false;
    window.deepParts = ["布局测试", "第一层较长的项目目录名称", "第二层中文和English文件夹", "第三层研究材料与参考文献", "第四层所有历史记录汇总", "第五层需要截断的超长文件夹名称"];
    for (let i = 0; i < deepParts.length; i++) await app.vault.createFolder(deepParts.slice(0, i + 1).join("/"));
    window.deepPath = deepParts.join("/");
    for (const path of ["布局测试/另一个文件夹", deepPath + "/资料"]) await app.vault.createFolder(path);
    for (const path of ["布局测试/摘要.md", "布局测试/计划.md", "布局测试/附件.pdf", deepPath + "/长路径里的笔记.md"]) await app.vault.create(path, "用于检查紧凑列表和笔记缩略图的正文。\n每个文件都保留原来的打开、菜单和筛选操作。");
    await plugin.initializeVault(); await plugin.openCards("布局测试");
    const style = document.createElement("style"); style.textContent = ".markdown-preview-sizer { padding: 0 16px; }"; document.head.appendChild(style);
  });
  const metrics = () => page.evaluate(() => {
    const root = app.workspace.activeLeaf.containerEl;
    const bar = root.querySelector(".nc-topbar").getBoundingClientRect();
    const buttons = [...root.querySelectorAll(".nc-topbar button")].map(button => {
      const rect = button.getBoundingClientRect(); return { top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right, center: (rect.top + rect.bottom) / 2 };
    });
    const crumbs = root.querySelector(".nc-breadcrumbs"), filters = root.querySelector(".nc-quick-filters").getBoundingClientRect();
    return { bar: { top: bar.top, bottom: bar.bottom, right: bar.right }, buttons, crumbTop: crumbs?.getBoundingClientRect().top,
      crumbBottom: crumbs?.getBoundingClientRect().bottom, fits: !crumbs || crumbs.scrollWidth <= crumbs.clientWidth + 1,
      filterTop: filters.top, overflow: document.documentElement.scrollWidth > innerWidth,
      headings: root.querySelectorAll(".nc-page h1,.nc-page h2,.nc-hero,.nc-status").length };
  });
  for (const width of [1160, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await page.waitForTimeout(50);
    const m = await metrics();
    assert.equal(m.headings, 0);
    assert.equal(m.overflow, false, `${width}px overflow`);
    assert.equal(m.buttons.length, 6);
    assert.ok(m.buttons.every(button => Math.abs(button.center - m.buttons[0].center) < 1), `${width}px top buttons must stay on one line`);
    assert.ok(m.buttons.every(button => button.right <= m.bar.right + 1), `${width}px buttons must fit`);
    assert.ok(m.crumbTop >= m.bar.bottom + 8);
    assert.ok(m.filterTop >= m.crumbBottom + 10);
    assert.equal(m.fits, true);
    const items = await page.locator(".nc-items").evaluate(grid => [...grid.children].map(el => ({ folder: el.classList.contains("nc-folder-shell"), top: el.getBoundingClientRect().top })));
    assert.deepEqual(items.map(item => item.folder), [true, true, false, false, false]);
    if (width >= 390) assert.equal(items[1].top, items[2].top, "notes follow the last folder in the same grid row");
  }

  await page.evaluate(() => plugin.openCards(deepPath));
  await page.waitForTimeout(50);
  assert.equal((await metrics()).fits, true);
  assert.equal(await page.locator(".nc-breadcrumb-overflow").isVisible(), true);
  const last = page.locator('.nc-breadcrumbs [aria-current="page"]');
  const label = await last.locator(".nc-button-label").textContent();
  assert.ok(Array.from(label).length <= 12 && label.endsWith("…"));
  assert.equal(await last.getAttribute("title"), await page.evaluate(() => deepParts.at(-1)));
  const shortCount = await page.locator(".nc-breadcrumbs button:visible").count();
  await page.setViewportSize({ width: 1160, height: 844 });
  await page.waitForTimeout(50);
  assert.ok(await page.locator(".nc-breadcrumbs button:visible").count() > shortCount, "widening a pane restores earlier directories");
  assert.equal((await metrics()).fits, true);

  // The responsive rule must also work in a narrow desktop split.
  await page.evaluate(() => { app.workspace.activeLeaf.containerEl.style.width = "320px"; });
  await page.waitForTimeout(50);
  const split = await metrics();
  assert.ok(split.buttons.every(button => button.right <= split.bar.right + 1));
  assert.equal(split.fits, true);
  await page.getByRole("button", { name: "展开上级目录", exact: true }).click();
  await page.getByRole("dialog", { name: "上级目录", exact: true }).getByRole("button", { name: "第一层较长的项目目录名称", exact: true }).click();
  await page.waitForFunction(() => app.workspace.activeLeaf.view.file.path === deepParts.slice(0, 2).join("/") + "/" + deepParts[1] + ".md");
  assert.equal(await page.getByRole("dialog", { name: "上级目录", exact: true }).count(), 0);
  await page.getByRole("button", { name: "布局测试", exact: true }).click();
  await page.waitForFunction(() => app.workspace.activeLeaf.view.file.path === "布局测试/布局测试.md");

  await page.evaluate(() => { app.workspace.activeLeaf.containerEl.style.width = ""; });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => plugin.setFolderLayout("vertical"));
  await page.waitForFunction(() => document.querySelector(".nc-items.nc-layout-vertical"));
  const rows = await page.locator(".nc-items").evaluate(list => [...list.children].map(el => ({ top: el.getBoundingClientRect().top, bottom: el.getBoundingClientRect().bottom, folder: el.classList.contains("nc-folder-shell") })));
  assert.deepEqual(rows.map(row => row.folder), [true, true, false, false, false]);
  assert.ok(rows.every((row, index) => !index || row.top >= rows[index - 1].bottom - 1));
  await page.getByRole("button", { name: "搜索", exact: true }).click();
  await page.getByRole("searchbox").fill("摘要");
  await page.waitForFunction(() => document.querySelectorAll(".nc-items > *").length === 1);
  assert.equal(await page.locator(".nc-items > *").count(), 1);
  await page.getByRole("searchbox").fill("不存在的内容");
  await page.waitForFunction(() => document.querySelector(".nc-empty"));
  assert.equal(await page.locator(".nc-empty").count(), 1);
  await page.getByRole("searchbox").fill("");
  await page.evaluate(() => plugin.setFolderLayout("horizontal"));
  await page.waitForFunction(() => document.querySelector(".nc-items.nc-layout-horizontal"));
  await page.evaluate(() => document.body.classList.add("theme-dark"));
  await page.screenshot({ path: "/tmp/navigator-cards-test/layout-mobile-dark.png" });
  await page.evaluate(() => plugin.openCards(deepPath));
  await page.screenshot({ path: "/tmp/navigator-cards-test/layout-mobile-path.png" });
  await page.setViewportSize({ width: 1160, height: 844 });
  await page.evaluate(() => document.body.classList.remove("theme-dark"));
  await page.evaluate(() => plugin.openCards("布局测试"));
  await page.screenshot({ path: "/tmp/navigator-cards-test/layout-desktop.png" });
  await page.getByRole("button", { name: "首页", exact: true }).click();
  await page.waitForFunction(() => app.workspace.activeLeaf.view.file.path === "Home.md" && app.workspace.activeLeaf.containerEl.querySelector(".nc-topbar"));
  assert.equal(await page.locator(".nc-breadcrumbs").count(), 0);
  assert.ok((await metrics()).filterTop <= (await metrics()).bar.bottom + 20);
  assert.equal(await page.getByRole("searchbox").isVisible(), false);
  // Emulate keyboard resize with a native reader that would restore its stale
  // Markdown line to the end of this large, single card section.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(async () => {
    document.body.classList.add("is-mobile");
    for (let i = 0; i < 40; i++) await app.vault.createFolder(`布局测试/搜索目录${i}`);
    await plugin.openCards("布局测试");
  });
  await page.waitForFunction(() => plugin.viewRefreshTimer === null);
  await page.evaluate(async () => {
    const leaf = app.workspace.activeLeaf, preview = leaf.view.previewMode;
    window.searchResizeCalls = { renderer: 0, native: 0 };
    preview.renderer = { onResize: () => { searchResizeCalls.renderer++; } };
    preview.onResize = function() { searchResizeCalls.native++; this.containerEl.scrollTop = this.containerEl.scrollHeight; };
    window.originalSearchResize = preview.onResize;
    window.searchBlock = leaf.children.find(child => child.contentEl?.classList.contains("nc-md-cards"));
    await searchBlock.render();
    preview.containerEl.style.cssText = "height:600px;overflow:auto";
    preview.containerEl.querySelector(".markdown-preview-sizer").style.paddingTop = "140px";
    preview.containerEl.scrollTop = 80;
  });
  await page.getByRole("button", { name: "搜索", exact: true }).click();
  assert.equal(await page.getByRole("searchbox").evaluate(input => getComputedStyle(input).fontSize), "16px");
  // Mobile browser automation can scroll while tapping the search button.
  // Keyboard stabilization must preserve the position at focus, not before tap.
  const scrollBeforeKeyboard = await page.evaluate(() => app.workspace.activeLeaf.view.previewMode.containerEl.scrollTop);
  await page.setViewportSize({ width: 390, height: 444 });
  await page.evaluate(() => {
    const preview = app.workspace.activeLeaf.view.previewMode;
    preview.containerEl.style.height = "320px";
    preview.onResize();
    // Also emulate delayed WebView scrolling after the keyboard appears.
    preview.containerEl.scrollTop = preview.containerEl.scrollHeight;
    window.dispatchEvent(new Event("keyboardDidShow"));
  });
  await page.waitForTimeout(220);
  assert.equal(await page.evaluate(() => app.workspace.activeLeaf.view.previewMode.containerEl.scrollTop), scrollBeforeKeyboard);
  assert.deepEqual(await page.evaluate(() => searchResizeCalls), { renderer: 1, native: 0 });
  await page.setViewportSize({ width: 390, height: 160 });
  await page.evaluate(() => {
    const preview = app.workspace.activeLeaf.view.previewMode;
    preview.containerEl.style.height = "140px";
    preview.onResize();
  });
  await page.waitForTimeout(100);
  assert.equal(await page.getByRole("searchbox").evaluate(input => input.getBoundingClientRect().bottom <= (visualViewport?.height || innerHeight) - 11), true, "occluded input moves only into the visible area");
  await page.setViewportSize({ width: 390, height: 444 });
  await page.evaluate(() => {
    const preview = app.workspace.activeLeaf.view.previewMode;
    preview.containerEl.style.height = "320px";
    preview.onResize();
  });
  await page.getByRole("searchbox").fill("搜索目录");
  assert.equal(await page.locator(".nc-items > *").count(), 40);
  assert.equal(await page.getByRole("searchbox").evaluate(input => document.activeElement === input && input.getBoundingClientRect().bottom < (visualViewport?.height || innerHeight)), true);
  await page.waitForTimeout(750);
  // A deliberate swipe must not be undone by the focus stabilization timers.
  await page.evaluate(() => {
    document.dispatchEvent(new Event("touchmove"));
    app.workspace.activeLeaf.view.previewMode.containerEl.scrollTop = 200;
  });
  await page.waitForTimeout(120);
  assert.equal(await page.evaluate(() => app.workspace.activeLeaf.view.previewMode.containerEl.scrollTop), 200);
  await page.getByRole("searchbox").evaluate(input => input.blur());
  await page.waitForTimeout(800);
  await page.evaluate(() => app.workspace.activeLeaf.view.previewMode.onResize());
  assert.equal(await page.evaluate(() => searchResizeCalls.native), 1, "normal reader resize resumes after search ends");
  await page.evaluate(() => searchBlock.unload());
  assert.equal(await page.evaluate(() => app.workspace.activeLeaf.view.previewMode.onResize === originalSearchResize), true, "cleanup restores native resize");
  return { passed: true, cases: ["fixed toolbar and separate breadcrumbs at desktop/390px/320px", "no hero, statistics, status or section headings", "one mixed grid and list with folders first", "long name truncation and responsive prefix collapse", "collapsed and visible ancestor navigation", "narrow desktop split", "search and empty state", "Home goes straight from toolbar to search", "search retains pixel position through simulated keyboard and reader resize", "focused search still filters and permits deliberate scrolling", "native resize and event cleanup restored after search"], screenshots: ["layout-mobile-dark.png", "layout-mobile-path.png", "layout-desktop.png"] };
};
