const assert = require("node:assert/strict");

exports.run = async page => {
  await page.evaluate(async () => {
    plugin.settings.showItemMenuButton = false;
    plugin.settings.autoRebuild = false; plugin.refreshEventBindings();
    for (const path of ["移动测试", "移动测试/来源", "移动测试/来源/待移动", "移动测试/来源/待移动/子目录", "移动测试/目标", "移动测试/重复目标", "移动测试/重复目标/待移动", "移动测试/隐藏目录", "移动测试/隐藏目录/搜寻子目录", "移动测试/秘密", "移动测试/秘密/搜寻子目录", "移动测试/attachments", "移动测试/attachments/搜寻子目录", "移动测试/attenments", "移动测试/webviews", "移动测试/webviews/搜寻子目录", "移动测试/_node", "移动测试/_node/搜寻子目录", "移动测试/目标/搜寻可见子目录"]) await app.vault.createFolder(path);
    await app.vault.create("移动测试/来源/待移动/笔记.md", "保留正文");
    await app.vault.create("移动测试/来源/待移动/子目录/子笔记.md", "子笔记正文");
    plugin.settings.excludedFolders.push("移动测试/隐藏目录");
    plugin.settings.excludedFolderNames.push("秘密");
    plugin.settings.nodeFolder.enabled = plugin.settings.nodeFolder.excludeFromMoc = true;
    await plugin.initializeVault();
    await plugin.setItemColor("移动测试/来源/待移动", "red");
    await plugin.setItemColor("移动测试/来源/待移动/子目录/子笔记.md", "blue");
    await plugin.openCards("移动测试/来源");
    window.managerLeaf = app.workspace.activeLeaf;
    window.managerLeafCount = app.workspace.leaves.length;
  });
  assert.equal(await page.locator(".nc-item-more").count(), 0, "item dots hidden when the setting is off");
  assert.equal(await page.getByRole("button", { name: "导航设置", exact: true }).count(), 1, "page settings remain");
  const source = page.locator('.nc-folder-card[aria-label="打开文件夹：待移动"]');
  await source.click({ button: "right" });
  assert.equal(await page.getByRole("button", { name: "重命名文件夹…", exact: true }).count(), 1);
  assert.equal(await page.locator(".nc-popover").getByRole("button", { name: "红色标记", exact: true }).count(), 1);
  await page.getByRole("button", { name: "移动到…", exact: true }).click();
  const modal = page.locator(".fixture-modal");
  assert.equal(await modal.locator("h2").textContent(), "移动文件夹");
  const targetFolder = path => modal.getByRole("button", { name: `打开目标文件夹：${path}`, exact: true });
  const confirm = modal.getByRole("button", { name: "确认", exact: true });
  const search = modal.getByRole("searchbox", { name: "搜索目标文件夹", exact: true });
  assert.equal(await modal.locator(".nc-picker-path").textContent(), "首页");
  assert.equal(await targetFolder("移动测试/目标").count(), 0, "initial list only includes root children");
  assert.equal(await targetFolder("templates").count(), 0, "default hidden folders omitted");
  assert.equal(await search.evaluate(el => el === document.activeElement), false, "opening picker does not summon mobile keyboard");
  await targetFolder("移动测试").click();
  assert.equal(await targetFolder("移动测试/来源").count(), 1);
  assert.equal(await targetFolder("生活").count(), 0, "only current children are shown");
  for (const name of ["隐藏目录", "秘密", "attachments", "attenments", "webviews", "_node"]) assert.equal(await targetFolder(`移动测试/${name}`).count(), 0);
  await targetFolder("移动测试/来源").click();
  assert.equal(await confirm.isDisabled(), true, "cannot transfer into existing parent");
  assert.equal(await targetFolder("移动测试/来源/待移动").count(), 0);
  assert.equal(await targetFolder("移动测试/来源/待移动/子目录").count(), 0);
  await search.fill("搜寻");
  assert.deepEqual(await modal.locator(".nc-picker-folder .nc-button-label").allTextContents(), ["移动测试/目标/搜寻可见子目录"], "global search excludes hidden folders and their descendants");
  await targetFolder("移动测试/目标/搜寻可见子目录").click();
  assert.equal(await search.inputValue(), "", "search result opens destination folder");
  assert.equal(await modal.locator(".nc-picker-path").textContent(), "移动测试/目标/搜寻可见子目录");
  assert.equal(await confirm.isDisabled(), false, "empty destination is selectable");
  assert.equal(await modal.locator(".nc-folder-picker").textContent(), "此目录没有可选的子文件夹");
  await modal.getByRole("button", { name: "上一级", exact: true }).click();
  assert.equal(await modal.locator(".nc-picker-path").textContent(), "移动测试/目标");
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal(await modal.evaluate(el => el.scrollWidth <= el.clientWidth), true, "picker fits mobile");
  }
  await page.screenshot({ path: "/tmp/navigator-cards-test/folder-picker-mobile.png" });
  await page.setViewportSize({ width: 1160, height: 850 });
  await modal.getByRole("button", { name: "首页", exact: true }).click();
  assert.equal(await modal.getByRole("button", { name: "上一级", exact: true }).isDisabled(), true);
  await targetFolder("移动测试").click();
  await targetFolder("移动测试/重复目标").click();
  await confirm.click();
  await page.waitForFunction(() => document.querySelector(".nc-create-error").textContent.includes("同名"));
  assert.ok(await page.evaluate(() => !!app.vault.getAbstractFileByPath("移动测试/来源/待移动/笔记.md")), "collision preserves originals");
  await modal.getByRole("searchbox", { name: "搜索目标文件夹", exact: true }).fill("移动测试/目标");
  await targetFolder("移动测试/目标").click();
  await confirm.click();
  await modal.waitFor({ state: "detached" });
  await page.waitForFunction(() => !document.querySelector('.nc-folder-card[aria-label="打开文件夹：待移动"]'));
  const state = await page.evaluate(() => ({
    old: !!app.vault.getAbstractFileByPath("移动测试/来源/待移动"),
    note: app.vault.getAbstractFileByPath("移动测试/目标/待移动/笔记.md").content,
    child: app.vault.getAbstractFileByPath("移动测试/目标/待移动/子目录/子笔记.md").content,
    page: app.vault.getAbstractFileByPath("移动测试/目标/待移动/待移动.md").content,
    childPage: app.vault.getAbstractFileByPath("移动测试/目标/待移动/子目录/子目录.md").content,
    from: app.vault.getAbstractFileByPath("移动测试/来源/来源.md").content,
    to: app.vault.getAbstractFileByPath("移动测试/目标/目标.md").content,
    colors: plugin.settings.itemColors,
    sameLeaf: app.workspace.activeLeaf === managerLeaf && app.workspace.leaves.length === managerLeafCount
  }));
  assert.equal(state.old, false); assert.equal(state.note, "保留正文"); assert.equal(state.child, "子笔记正文");
  assert.ok(state.page.includes("移动测试/目标/目标"));
  assert.ok(state.childPage.includes("移动测试/目标/待移动/待移动"));
  assert.ok(!state.from.includes("待移动/待移动")); assert.ok(state.to.includes("移动测试/目标/待移动/待移动"));
  assert.equal(state.colors["移动测试/目标/待移动"], "red");
  assert.equal(state.colors["移动测试/目标/待移动/子目录/子笔记.md"], "blue");
  assert.equal(state.colors["移动测试/来源/待移动"], undefined); assert.equal(state.sameLeaf, true);
  await page.evaluate(() => plugin.openCards("移动测试/目标/待移动"));
  const invalid = await page.evaluate(async () => {
    const folder = app.vault.getAbstractFileByPath("移动测试/目标/待移动");
    const errors = [];
    for (const target of [folder.path, folder.path + "/子目录"]) {
      try { await plugin.moveFolder(folder, target); } catch (error) { errors.push(error.message); }
    }
    await plugin.moveFolder(folder, "");
    return { errors, blocks: [...plugin.cardBlocks].map(block => [block.sourcePath, block.folderPath]), note: app.vault.getAbstractFileByPath("待移动/笔记.md").content };
  });
  assert.ok(invalid.errors.every(error => error.includes("自身"))); assert.equal(invalid.errors.length, 2);
  assert.deepEqual(invalid.blocks, [["待移动/待移动.md", "待移动"]]); assert.equal(invalid.note, "保留正文");
  await page.waitForFunction(() => !!document.querySelector('.nc-note-row[data-path="待移动/笔记.md"]'));
  const note = page.locator('.nc-note-row[data-path="待移动/笔记.md"] .nc-note-card');
  await note.click({ button: "right" });
  assert.equal(await page.getByRole("button", { name: "删除…", exact: true }).count(), 1);
  await page.getByRole("button", { name: "移动到…", exact: true }).click();
  await confirm.click();
  await modal.waitFor({ state: "detached" });
  assert.equal(await page.evaluate(() => app.vault.getAbstractFileByPath("笔记.md").content), "保留正文", "file move still works");
  await page.evaluate(() => plugin.setFolderLayout("vertical"));
  await page.waitForFunction(() => !!document.querySelector(".nc-layout-vertical"));
  const child = page.locator('.nc-folder-card[aria-label="打开文件夹：子目录"]');
  await child.focus(); await child.press("Shift+F10");
  assert.equal(await page.getByRole("button", { name: "移动到…", exact: true }).count(), 1, "keyboard context menu");
  await page.keyboard.press("Escape");
  await child.dispatchEvent("pointerdown", { pointerType: "touch", pointerId: 1, isPrimary: true, clientX: 50, clientY: 50 });
  await page.waitForFunction(() => !!document.querySelector(".nc-popover"));
  await child.dispatchEvent("pointerup", { pointerType: "touch", pointerId: 1, isPrimary: true });
  await child.dispatchEvent("click");
  assert.equal(await page.evaluate(() => app.workspace.activeLeaf.view.file.path), "待移动/待移动.md", "long press does not navigate");
  assert.equal(await page.getByRole("button", { name: "移动到…", exact: true }).count(), 1, "mobile long press opens actions");
  await page.keyboard.press("Escape");
  await child.dispatchEvent("pointerdown", { pointerType: "touch", pointerId: 1, isPrimary: true, clientX: 50, clientY: 50 });
  await child.dispatchEvent("pointermove", { pointerType: "touch", pointerId: 1, isPrimary: true, clientX: 50, clientY: 90 });
  await page.waitForTimeout(650);
  assert.equal(await page.locator(".nc-popover").count(), 0, "scroll cancels long press");
  return { passed: true, cases: ["hierarchical folder picker: root, child-only browsing, home/up, empty destination confirmation", "global search respects hidden paths/names, attachments/webviews/_node and descendants", "mobile picker width and no keyboard autofocus", "folder right-click move with searchable picker", "self/descendant/collision validation", "nested notes, navigation links and colors preserved with automation off", "root move updates active navigation", "file move remains available", "hidden per-item dots; keyboard and mobile long-press menus work without accidental navigation"] };
};
