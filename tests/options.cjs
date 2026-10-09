const assert = require("node:assert/strict");

exports.run = async page => {
  await page.evaluate(async () => {
    plugin.settings.autoRebuild = false;
    await app.vault.createFolder("类型测试");
    for (const path of ["类型测试/attachments", "类型测试/Attachments", "类型测试/attachment", "类型测试/attenments", "类型测试/正常目录", "类型测试/正常目录/attachments"]) await app.vault.createFolder(path);
    for (const path of ["类型测试/webviews", "类型测试/WebViews", "类型测试/正常目录/webviews"]) await app.vault.createFolder(path);
    for (const path of ["类型测试/webviews/工具数据.md", "类型测试/WebViews/工具附件.pdf", "类型测试/正常目录/webviews/深层数据.md"]) await app.vault.create(path, "Webviews fixture");
    for (let i = 1; i <= 9; i++) await app.vault.createFolder(`类型测试/目录${i}`);
    for (const [name, content] of [["笔记.md", "Markdown 正文预览"], ["画布.canvas", '{"nodes":[],"edges":[]}'], ["文档.pdf", "PDF fixture"], ["图像.png", "Image fixture"], ["数据库.base", "Base fixture"], ["说明.txt", "Text fixture"], ["绘图.excalidraw.md", "Excalidraw fixture"], ["未知类型.custom", "Custom fixture"], ["README.md", "Excluded name fixture"]]) await app.vault.create("类型测试/" + name, content);
    for (const path of ["类型测试/attachments/图片说明.md", "类型测试/Attachments/大写目录.md", "类型测试/attachment/单数目录.pdf", "类型测试/attenments/误拼目录.md", "类型测试/正常目录/attachments/深层笔记.md"]) await app.vault.create(path, "Attachment fixture");
    await plugin.initializeVault(); await plugin.openCards("类型测试");
    plugin.settingsTab.display();
    const settings = plugin.settingsTab.containerEl; settings.id = "fixture-options";
    settings.style.cssText = "padding:16px;background:var(--background-primary)"; document.body.appendChild(settings);
  });
  await page.locator('#fixture-options').getByRole("tab", { name: "筛选", exact: true }).click();
  const visibleFiles = () => page.locator(".nc-note-row").evaluateAll(rows => rows.map(row => row.dataset.path.split("/").pop()).sort());
  assert.deepEqual(await visibleFiles(), ["文档.pdf", "画布.canvas", "笔记.md"]);
  const group = page.getByRole("group", { name: "显示的文件类型", exact: true });
  const checkbox = label => group.getByRole("checkbox", { name: label, exact: true });
  assert.equal(await group.getByRole("checkbox", { checked: true }).count(), 3);
  assert.equal(await checkbox("Canvas").isChecked(), true, "legacy excludedExtensions must not hide selected Canvas");
  assert.equal(await checkbox("CUSTOM").count(), 1, "vault-specific formats should be available too");
  assert.equal(await page.locator('#fixture-options textarea[placeholder="excalidraw\\ncanvas"]').count(), 0);
  assert.equal(await page.locator('.nc-folder-card[aria-label*="attachments"],.nc-folder-card[aria-label*="Attachments"],.nc-folder-card[aria-label*="attenments"],.nc-folder-card[aria-label="打开文件夹：attachment"]').count(), 0);
  const scan = await page.evaluate(async () => {
    const result = await plugin.scanVaultWithManagedFallback();
    const paths = [], files = []; const visit = node => { paths.push(node.absPath); files.push(...node.directNotes.map(file => file.path)); node.childFolders.forEach(visit); }; visit(result.root);
    return { paths, files };
  });
  assert.ok(scan.paths.every(path => !/\/(?:attachments?|attenments|webviews)(?:\/|$)/i.test(path)));
  assert.ok(scan.files.every(path => !/\/(?:attachments?|attenments|webviews)(?:\/|$)/i.test(path)));
  assert.equal(await page.locator('.nc-folder-card[aria-label="打开文件夹：webviews"],.nc-folder-card[aria-label="打开文件夹：WebViews"]').count(), 0);

  await checkbox("PDF").uncheck();
  await page.waitForFunction(() => !document.querySelector('.nc-note-row[data-path="类型测试/文档.pdf"]'));
  await checkbox("PNG").check();
  await page.waitForFunction(() => document.querySelector('.nc-note-row[data-path="类型测试/图像.png"]'));
  assert.equal(await checkbox("PNG").evaluate(input => input.parentElement.classList.contains("is-selected")), true);
  await page.waitForFunction(() => app.vault.getAbstractFileByPath("类型测试/类型测试.md").content.includes("类型测试/图像") && !app.vault.getAbstractFileByPath("类型测试/类型测试.md").content.includes("类型测试/文档"));
  await page.evaluate(() => { plugin.settings.itemColors["类型测试/图像.png"] = "red"; return plugin.setColorFilter("red"); });
  await page.waitForFunction(() => document.querySelectorAll(".nc-note-row").length === 1 && document.querySelector('.nc-note-row[data-path="类型测试/图像.png"]'));
  await checkbox("PNG").uncheck();
  await page.waitForFunction(() => !document.querySelector(".nc-note-row"));
  await page.evaluate(() => plugin.setColorFilter(""));

  await page.getByRole("button", { name: "全选", exact: true }).click();
  await page.waitForFunction(() => document.querySelector('.nc-note-row[data-path="类型测试/未知类型.custom"]'));
  assert.equal(await group.getByRole("checkbox", { checked: false }).count(), 0);
  assert.deepEqual(await visibleFiles(), ["图像.png", "数据库.base", "文档.pdf", "未知类型.custom", "画布.canvas", "笔记.md", "绘图.excalidraw.md", "说明.txt"].sort());
  assert.equal(await page.locator('.nc-folder-card[aria-label="打开文件夹：attachments"]').count(), 0, "all file types must still respect hidden attachment folders");
  await page.getByRole("button", { name: "全不选", exact: true }).click();
  await page.waitForFunction(() => !document.querySelector(".nc-note-row"));
  assert.equal(await group.getByRole("checkbox", { checked: true }).count(), 0);
  assert.ok(await page.locator(".nc-folder-shell").count() > 0, "all deselected still preserves folder navigation");
  await page.evaluate(async () => { await plugin.settingsSaveQueue; await plugin.loadSettings(); });
  assert.deepEqual(await page.evaluate(() => plugin.settings.visibleExtensions), [], "empty selection persists across reload");
  await checkbox("Markdown · MD").check(); await checkbox("Canvas").check(); await checkbox("PDF").check();
  await page.waitForFunction(() => document.querySelectorAll(".nc-note-row").length === 3);

  const webviewsToggle = page.locator('#fixture-options .setting-item').filter({ hasText: "隐藏 webviews 文件夹" }).getByRole("checkbox");
  assert.equal(await webviewsToggle.isChecked(), true);
  await webviewsToggle.uncheck();
  await page.waitForFunction(() => document.querySelector('.nc-folder-card[aria-label="打开文件夹：webviews"]'));
  await page.evaluate(() => plugin.openCards("类型测试/正常目录"));
  assert.equal(await page.getByRole("link", { name: "打开文件夹：webviews", exact: true }).count(), 1);
  await webviewsToggle.check();
  await page.waitForFunction(() => !document.querySelector('.nc-folder-card[aria-label="打开文件夹：webviews"]'));
  await page.evaluate(() => plugin.openCards("类型测试"));

  const attachmentToggle = page.locator('#fixture-options .setting-item').filter({ hasText: "隐藏附件文件夹" }).getByRole("checkbox");
  await attachmentToggle.uncheck();
  await page.waitForFunction(() => document.querySelector('.nc-folder-card[aria-label="打开文件夹：attachments"]'));
  await page.evaluate(() => plugin.openCards("类型测试/正常目录"));
  assert.equal(await page.getByRole("link", { name: "打开文件夹：attachments", exact: true }).count(), 1);
  await attachmentToggle.check();
  await page.waitForFunction(() => !document.querySelector('.nc-folder-card[aria-label="打开文件夹：attachments"]'));
  await page.evaluate(() => plugin.openCards("类型测试"));

  // Size changes are made through the actual Display menu and persisted.
  await page.evaluate(() => { document.getElementById("fixture-options").hidden = true; });
  await page.waitForFunction(() => plugin.navigationSettingsTimer === null && plugin.viewRefreshTimer === null);
  await page.evaluate(() => plugin.workQueue);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(100);
  for (const [size, title, columns, icon] of [["small", "小", 4, 48], ["medium", "中", 3, 60], ["large", "大", 2, 72]]) {
    await page.getByRole("button", { name: "显示", exact: true }).click();
    const sizeRow = page.getByRole("group", { name: "图标大小", exact: true });
    assert.deepEqual(await sizeRow.locator("button").allTextContents(), ["大", "中", "小"]);
    assert.equal(await sizeRow.locator("button").evaluateAll(buttons => new Set(buttons.map(b => Math.round(b.getBoundingClientRect().top))).size), 1);
    assert.equal(await sizeRow.locator('[aria-pressed="true"]').count(), 1);
    await page.getByRole("button", { name: title, exact: true }).click();
    await page.waitForFunction(size => plugin.viewRefreshTimer === null && document.querySelector(`.nc-page.nc-size-${size}`), size);
    const layout = await page.locator(".nc-items").evaluate(grid => {
      const children = [...grid.children], top = children[0].getBoundingClientRect().top;
      return { firstRow: children.filter(el => Math.abs(el.getBoundingClientRect().top - top) < 1).length,
        icon: grid.querySelector(".nc-folder-icon svg").getBoundingClientRect().width,
        overflow: document.documentElement.scrollWidth > innerWidth, preview: !!grid.querySelector(".nc-note-preview .nc-preview-text") };
    });
    assert.equal(layout.firstRow, columns); assert.equal(layout.icon, icon); assert.equal(layout.overflow, false); assert.equal(layout.preview, true);
    assert.equal(await page.evaluate(() => plugin.savedData.settings.iconSize), size);
  }
  await page.evaluate(() => plugin.setFolderLayout("vertical"));
  await page.waitForFunction(() => plugin.viewRefreshTimer === null && document.querySelector(".nc-layout-vertical"));
  await page.getByRole("button", { name: "显示", exact: true }).click();
  assert.equal(await page.getByRole("group", { name: "图标大小", exact: true }).count(), 0);
  await page.getByRole("button", { name: "图标视图", exact: true }).click();
  await page.waitForFunction(() => plugin.viewRefreshTimer === null && document.querySelector(".nc-layout-horizontal"));
  await page.setViewportSize({ width: 320, height: 844 });
  await page.evaluate(() => plugin.setIconSize("small"));
  await page.waitForFunction(() => document.querySelector(".nc-page.nc-size-small"));
  assert.equal(await page.locator(".nc-items").evaluate(grid => getComputedStyle(grid).gridTemplateColumns.split(" ").length), 4);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  assert.equal(await page.locator('.nc-note-row[data-path="类型测试/文档.pdf"] .nc-note-preview').count(), 0);
  await page.evaluate(() => document.body.classList.add("theme-dark"));
  await page.screenshot({ path: "/tmp/navigator-cards-test/options-small-mobile.png" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => {
    const settings = document.getElementById("fixture-options"); settings.hidden = false;
    app.workspace.activeLeaf.containerEl.hidden = true;
    settings.querySelector(".nc-file-type-setting").scrollIntoView();
  });
  await page.locator(".nc-file-type-setting").screenshot({ path: "/tmp/navigator-cards-test/options-types-mobile.png" });
  return { passed: true, cases: ["default MD/Canvas/PDF with legacy exclusions migrated", "clickable type selection, dynamic formats, select all/none", "selection persists and updates cards, marked results and generated links", "attachment names hidden at all levels with reversible switch", "Display menu sizes produce 4/3/2 columns and larger folder icons", "320px small grid without overflow", "MD previews retained; PDF previews unchanged"] };
};
