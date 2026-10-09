const assert = require("node:assert/strict");

exports.run = async page => {
  assert.equal(await page.evaluate(() => plugin.settings.iconSize), "medium", "fresh installs default to medium");
  await page.evaluate(async () => {
    await plugin.initializeVault(); await plugin.openCards("生活");
    plugin.settingsTab.display();
    plugin.settingsTab.containerEl.id = "fixture-customization";
    document.body.appendChild(plugin.settingsTab.containerEl);
  });
  const root = page.locator("#fixture-customization");
  await root.getByRole("tab", { name: "显示", exact: true }).click();
  const textSize = root.getByRole("slider", { name: "文字大小", exact: true });
  const metrics = () => page.locator(".nc-page").evaluate(page => {
    const size = selector => parseFloat(getComputedStyle(page.querySelector(selector)).fontSize);
    return { title: size(".nc-folder-title"), meta: size(".nc-folder-meta"), preview: size(".nc-preview-text"), toolbar: size(".nc-home-button"), icon: page.querySelector(".nc-folder-icon svg").getBoundingClientRect().width };
  });
  const original = await metrics();
  const preview = root.locator(".nc-text-preview-title");
  assert.equal(await preview.evaluate(el => getComputedStyle(el).fontSize), "14px");
  await textSize.focus(); await textSize.press("End");
  await page.waitForFunction(() => plugin.savedData.settings.textSize === 150);
  await textSize.press("ArrowLeft");
  await page.waitForFunction(() => plugin.savedData.settings.textSize === 140);
  await root.getByRole("button", { name: "文字大小：150%", exact: true }).click();
  assert.equal(await textSize.inputValue(), "150");
  assert.equal(await root.locator(".nc-text-size-value").textContent(), "150%");
  assert.equal(await preview.evaluate(el => getComputedStyle(el).fontSize), "21px", "preview updates immediately at the selected size");
  assert.equal(await root.getByRole("button", { name: "文字大小：150%", exact: true }).getAttribute("aria-pressed"), "true");
  await page.waitForFunction(() => plugin.savedData.settings.textSize === 150 && document.querySelector(".nc-page").style.getPropertyValue("--nc-text-scale") === "1.5");
  const enlarged = await metrics();
  for (const key of ["title", "meta", "preview", "toolbar"]) assert.equal(enlarged[key], original[key] * 1.5, key);
  assert.equal(enlarged.icon, original.icon, "font changes preserve icon size");
  await page.evaluate(() => plugin.setFolderLayout("vertical"));
  await page.waitForFunction(() => !!document.querySelector(".nc-layout-vertical"));
  assert.equal(await page.locator(".nc-folder-title").first().evaluate(el => getComputedStyle(el).fontSize), "21px");
  await page.evaluate(async () => { await plugin.settingsSaveQueue; await plugin.loadSettings(); });
  assert.equal(await page.evaluate(() => plugin.settings.textSize), 150, "text size survives reload");
  await page.evaluate(() => document.querySelector("#fixture-customization").remove());
  await page.evaluate(() => { app.isMobile = true; document.body.classList.add("is-mobile", "is-phone"); plugin.updateDocumentStyles(); });
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${width}px enlarged text must not overflow`);
  }
  await page.evaluate(async () => { await plugin.setFolderLayout("horizontal"); await plugin.setTextSize(80); });
  await page.waitForFunction(() => document.querySelector(".nc-page").style.getPropertyValue("--nc-text-scale") === "0.8");
  await page.getByRole("button", { name: "搜索", exact: true }).click();
  assert.ok(await page.locator(".nc-search").evaluate(el => parseFloat(getComputedStyle(el).fontSize)) >= 16, "mobile search must not trigger input zoom");
  await page.getByRole("button", { name: "关闭搜索", exact: true }).click();
  await page.evaluate(() => { app.isMobile = false; document.body.classList.remove("is-mobile", "is-phone"); plugin.updateDocumentStyles(); });
  await page.setViewportSize({ width: 1160, height: 850 });

  await page.evaluate(async () => {
    plugin.settings.autoRebuild = false; plugin.refreshEventBindings();
    await app.vault.createFolder("重命名测试"); await app.vault.createFolder("重命名测试/子目录");
    await app.vault.create("重命名测试/笔记.md", "保留正文");
    await app.vault.create("重命名测试/子目录/子笔记.md", "保留子笔记");
    await plugin.rebuildAll(); await plugin.setItemColor("重命名测试/子目录", "blue");
    await plugin.openCards();
    window.renameLeaf = app.workspace.activeLeaf;
    window.renameLeafCount = app.workspace.leaves.length;
  });
  await page.locator('.nc-folder-card[aria-label="打开文件夹：重命名测试"]').click({ button: "right" });
  await page.getByRole("button", { name: "重命名文件夹…", exact: true }).click();
  const modal = page.locator(".fixture-modal");
  const input = modal.getByRole("textbox", { name: "文件夹名称", exact: true });
  assert.equal(await input.inputValue(), "重命名测试");
  await input.fill("非法/名称"); await modal.getByRole("button", { name: "重命名", exact: true }).click();
  await page.waitForFunction(() => document.querySelector(".nc-create-error").textContent.includes("名称不能包含"));
  await input.fill("生活"); await modal.getByRole("button", { name: "重命名", exact: true }).click();
  await page.waitForFunction(() => document.querySelector(".nc-create-error").textContent.includes("同名"));
  await input.fill("新的文件夹"); await input.press("Enter");
  await modal.waitFor({ state: "detached" });
  await page.waitForFunction(() => !!document.querySelector('.nc-folder-card[aria-label="打开文件夹：新的文件夹"]'));
  const state = await page.evaluate(() => ({
    oldExists: !!app.vault.getAbstractFileByPath("重命名测试"),
    text: app.vault.getAbstractFileByPath("新的文件夹/笔记.md").content,
    nested: app.vault.getAbstractFileByPath("新的文件夹/子目录/子笔记.md").content,
    page: !!app.vault.getAbstractFileByPath("新的文件夹/新的文件夹.md"),
    oldPage: !!app.vault.getAbstractFileByPath("新的文件夹/重命名测试.md"),
    childNavigation: app.vault.getAbstractFileByPath("新的文件夹/子目录/子目录.md").content,
    color: plugin.settings.itemColors["新的文件夹/子目录"],
    block: [...plugin.cardBlocks].map(block => [block.sourcePath, block.folderPath]),
    sameLeaf: app.workspace.activeLeaf === renameLeaf && app.workspace.leaves.length === renameLeafCount,
    home: app.vault.getAbstractFileByPath("Home.md").content
  }));
  assert.equal(state.oldExists, false); assert.equal(state.text, "保留正文"); assert.equal(state.nested, "保留子笔记");
  assert.equal(state.page, true); assert.equal(state.oldPage, false); assert.equal(state.color, "blue");
  assert.ok(state.childNavigation.includes("新的文件夹/新的文件夹"));
  assert.ok(state.home.includes("新的文件夹/新的文件夹"));
  assert.deepEqual(state.block, [["Home.md", ""]]); assert.equal(state.sameLeaf, true);
  await page.locator('.nc-folder-card[aria-label="打开文件夹：新的文件夹"]').click();
  await page.waitForFunction(() => app.workspace.activeLeaf.view.file?.path === "新的文件夹/新的文件夹.md");
  await page.evaluate(() => plugin.setFolderLayout("vertical"));
  await page.waitForFunction(() => !!document.querySelector(".nc-layout-vertical"));
  await page.locator('.nc-folder-card[aria-label="打开文件夹：子目录"]').click({ button: "right" });
  assert.equal(await page.getByRole("button", { name: "重命名文件夹…", exact: true }).count(), 1, "list folders offer rename too");
  await page.keyboard.press("Escape");
  await page.locator('.nc-folder-card[aria-label="打开文件夹：子目录"]').dispatchEvent("contextmenu");
  assert.equal(await page.getByRole("button", { name: "重命名文件夹…", exact: true }).count(), 1, "folder context menu also offers rename");
  await page.keyboard.press("Escape");
  await page.locator('.nc-folder-card[aria-label="打开文件夹：子目录"]').click();
  await page.waitForFunction(() => app.workspace.activeLeaf.view.file?.path === "新的文件夹/子目录/子目录.md");
  await page.evaluate(() => plugin.openCards());
  await page.getByRole("button", { name: "导航设置", exact: true }).click();
  assert.equal(await page.getByRole("button", { name: "重命名文件夹…", exact: true }).count(), 0, "root has no rename action");
  return { passed: true, cases: ["medium default", "text slider and clickable ticks, both layouts, persistence and mobile widths", "mobile search retains minimum font size", "individual folder menus support rename in icon/list modes and context menus; names and collisions validated", "renaming preserves notes, nested paths, colors, current leaf and generated links with automation off"] };
};
