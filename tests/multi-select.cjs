const assert = require("node:assert/strict");

exports.run = async page => {
  await page.evaluate(async () => {
    plugin.settings.autoRebuild = false; plugin.refreshEventBindings();
    for (const path of ["多选测试", "多选测试/来源", "多选测试/来源/文件夹", "多选测试/副本", "多选测试/移动目标", "多选测试/冲突", "多选测试/重名", "多选测试/去重"]) await app.vault.createFolder(path);
    await app.vault.create("多选测试/来源/A.md", "A 正文与中文");
    await app.vault.createBinary("多选测试/来源/B.pdf", new Uint8Array([0, 1, 128, 255, 10, 37, 80, 68, 70]).buffer);
    await app.vault.create("多选测试/来源/文件夹/内页.md", "内页正文");
    await app.vault.create("多选测试/冲突/A.md", "不可覆盖");
    await app.vault.create("多选测试/重名/A.md", "另一个 A");
    await plugin.initializeVault();
    await plugin.setItemColor("多选测试/来源/文件夹", "red");
    await plugin.setItemColor("多选测试/来源/B.pdf", "blue");
    plugin.settings.nodeFolder.enabled = true;
    await plugin.openCards("多选测试/来源");
    window.selectionLeaf = app.workspace.activeLeaf;
  });
  await page.waitForFunction(() => plugin.viewRefreshTimer === null);
  const bar = page.getByRole("toolbar", { name: "批量操作", exact: true });
  const folder = page.locator('.nc-folder-card[data-path="多选测试/来源/文件夹"]');
  await folder.dispatchEvent("pointerdown", { pointerType: "touch", pointerId: 1, isPrimary: true, clientX: 80, clientY: 100 });
  await page.waitForFunction(() => !!document.querySelector(".nc-popover"));
  await folder.dispatchEvent("pointerup", { pointerType: "touch", pointerId: 1, isPrimary: true });
  await page.getByRole("button", { name: "多选", exact: true }).click();
  assert.equal(await bar.isVisible(), true);
  assert.equal(await page.getByRole("checkbox", { name: "选择文件夹：文件夹", exact: true }).getAttribute("aria-checked"), "true");
  await page.getByRole("checkbox", { name: "选择文件：A.md", exact: true }).click();
  await page.getByRole("checkbox", { name: "选择文件：B.pdf", exact: true }).click();
  assert.equal(await bar.locator(".nc-selection-count").textContent(), "已选 3 项");
  assert.equal(await page.evaluate(() => app.workspace.activeLeaf === selectionLeaf && selectionLeaf.view.file.path === "多选测试/来源/来源.md"), true, "selection does not open items");
  await page.evaluate(() => plugin.setTextSize(120));
  await page.waitForFunction(() => document.querySelector(".nc-page").style.getPropertyValue("--nc-text-scale") === "1.2");
  assert.equal(await page.getByRole("checkbox", { checked: true }).count(), 3, "selection survives live rerenders");
  await page.evaluate(() => app.workspace.activeLeaf.view.previewMode.rerender(true));
  assert.equal(await page.getByRole("checkbox", { checked: true }).count(), 3, "selection survives native Markdown rerenders");
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  }
  await page.screenshot({ path: "/tmp/navigator-cards-test/multiselect-mobile.png", fullPage: true });
  await page.setViewportSize({ width: 1160, height: 850 });
  await bar.getByRole("button", { name: "复制", exact: true }).click();
  const modal = page.locator(".fixture-modal");
  assert.equal(await modal.locator("h2").textContent(), "批量复制");
  assert.equal(await modal.getByRole("button", { name: "打开目标文件夹：多选测试/来源/文件夹", exact: true }).count(), 0);
  await modal.getByRole("button", { name: "打开目标文件夹：多选测试", exact: true }).click();
  await modal.getByRole("button", { name: "打开目标文件夹：多选测试/冲突", exact: true }).click();
  await modal.getByRole("button", { name: "确认", exact: true }).click();
  await page.waitForFunction(() => document.querySelector(".nc-create-error").textContent.includes("已有“A.md”"));
  assert.deepEqual(await page.evaluate(() => ({ folder: !!app.vault.getAbstractFileByPath("多选测试/冲突/文件夹"), pdf: !!app.vault.getAbstractFileByPath("多选测试/冲突/B.pdf"), original: app.vault.getAbstractFileByPath("多选测试/冲突/A.md").content })), { folder: false, pdf: false, original: "不可覆盖" }, "all destinations are checked before the first write");
  await modal.getByRole("searchbox", { name: "搜索目标文件夹", exact: true }).fill("副本");
  await modal.getByRole("button", { name: "打开目标文件夹：多选测试/副本", exact: true }).click();
  await modal.getByRole("button", { name: "确认", exact: true }).click();
  await modal.waitFor({ state: "detached" });
  assert.equal(await bar.isVisible(), false, "success exits selection");
  const copied = await page.evaluate(async () => ({
    original: app.vault.getAbstractFileByPath("多选测试/来源/A.md").content,
    copy: app.vault.getAbstractFileByPath("多选测试/副本/A.md").content,
    bytes: [...new Uint8Array(await app.vault.readBinary(app.vault.getAbstractFileByPath("多选测试/副本/B.pdf")))],
    inner: app.vault.getAbstractFileByPath("多选测试/副本/文件夹/内页.md").content,
    page: app.vault.getAbstractFileByPath("多选测试/副本/文件夹/文件夹.md").content,
    colors: plugin.savedData.settings.itemColors,
    routed: app.vault.getAbstractFileByPath("多选测试/副本/_node/A.md")
  }));
  assert.equal(copied.original, "A 正文与中文"); assert.equal(copied.copy, copied.original); assert.equal(copied.inner, "内页正文");
  assert.deepEqual(copied.bytes, [0, 1, 128, 255, 10, 37, 80, 68, 70]);
  assert.ok(copied.page.includes("多选测试/副本/副本")); assert.equal(copied.routed, null);
  assert.equal(copied.colors["多选测试/副本/文件夹"], "red"); assert.equal(copied.colors["多选测试/来源/文件夹"], "red");
  assert.equal(copied.colors["多选测试/副本/B.pdf"], "blue");
  await page.locator('.nc-note-card[data-path="多选测试/来源/A.md"]').click({ button: "right" });
  await page.getByRole("button", { name: "多选", exact: true }).click();
  await bar.getByRole("button", { name: "全选", exact: true }).click();
  assert.equal(await bar.locator(".nc-selection-count").textContent(), "已选 3 项");
  const selectedA = page.getByRole("checkbox", { name: "选择文件：A.md", exact: true });
  await selectedA.focus(); await selectedA.press("Space");
  assert.equal(await selectedA.getAttribute("aria-checked"), "false");
  await selectedA.press("Space");
  await bar.getByRole("button", { name: "移动", exact: true }).click();
  await modal.getByRole("button", { name: "打开目标文件夹：多选测试", exact: true }).click();
  await modal.getByRole("button", { name: "打开目标文件夹：多选测试/移动目标", exact: true }).click();
  await modal.getByRole("button", { name: "确认", exact: true }).click();
  await modal.waitFor({ state: "detached" });
  await page.waitForFunction(() => !document.querySelector('.nc-note-card[data-path="多选测试/来源/A.md"]'));
  assert.equal(await bar.isVisible(), false);
  const moved = await page.evaluate(() => ({
    old: !!app.vault.getAbstractFileByPath("多选测试/来源/A.md"),
    note: app.vault.getAbstractFileByPath("多选测试/移动目标/A.md").content,
    inner: app.vault.getAbstractFileByPath("多选测试/移动目标/文件夹/内页.md").content,
    color: plugin.settings.itemColors["多选测试/移动目标/B.pdf"],
    page: app.vault.getAbstractFileByPath("多选测试/移动目标/移动目标.md").content
  }));
  assert.equal(moved.old, false); assert.equal(moved.note, copied.original); assert.equal(moved.inner, copied.inner); assert.equal(moved.color, "blue");
  assert.ok(moved.page.includes("多选测试/移动目标/A"));
  const backend = await page.evaluate(async () => {
    const folder = app.vault.getAbstractFileByPath("多选测试/移动目标/文件夹");
    const child = app.vault.getAbstractFileByPath("多选测试/移动目标/文件夹/内页.md");
    const completed = await plugin.transferItems([folder, child], "多选测试/去重", "copy");
    let duplicateError;
    try { await plugin.transferItems([app.vault.getAbstractFileByPath("多选测试/移动目标/A.md"), app.vault.getAbstractFileByPath("多选测试/重名/A.md")], "多选测试/去重", "copy"); } catch (error) { duplicateError = error.message; }
    return { completed: completed.length, extra: !!app.vault.getAbstractFileByPath("多选测试/去重/内页.md"), duplicateError, duplicateCreated: !!app.vault.getAbstractFileByPath("多选测试/去重/A.md") };
  });
  assert.equal(backend.completed, 1); assert.equal(backend.extra, false); assert.ok(backend.duplicateError.includes("同名")); assert.equal(backend.duplicateCreated, false);
  const failureState = await page.evaluate(async () => {
    await app.vault.createFolder("多选测试/故障测试");
    const first = app.vault.getAbstractFileByPath("多选测试/移动目标/A.md"), second = app.vault.getAbstractFileByPath("多选测试/移动目标/B.pdf");
    await plugin.setItemColor(first.path, "yellow");
    const createBinary = app.vault.createBinary;
    app.vault.createBinary = function(path, data) { if (path === "多选测试/故障测试/B.pdf") throw new Error("模拟写入失败"); return createBinary.call(this, path, data); };
    let message, completed;
    try { await plugin.transferItems([first, second], "多选测试/故障测试", "copy"); }
    catch (error) { message = error.message; completed = error.completedItems.length; }
    finally { app.vault.createBinary = createBinary; }
    return { message, completed, copy: app.vault.getAbstractFileByPath("多选测试/故障测试/A.md").content, remaining: app.vault.getAbstractFileByPath(second.path).path, color: plugin.savedData.settings.itemColors["多选测试/故障测试/A.md"] };
  });
  assert.ok(failureState.message.includes("已完成 1/2")); assert.equal(failureState.completed, 1); assert.equal(failureState.copy, copied.original);
  assert.equal(failureState.remaining, "多选测试/移动目标/B.pdf"); assert.equal(failureState.color, "yellow");
  await page.evaluate(() => plugin.openCards("多选测试/副本"));
  await page.locator('.nc-note-card[data-path="多选测试/副本/A.md"]').click({ button: "right" });
  await page.getByRole("button", { name: "多选", exact: true }).click();
  await page.getByRole("checkbox", { name: "选择文件：A.md", exact: true }).click();
  assert.equal(await bar.getByRole("button", { name: "复制", exact: true }).isDisabled(), true);
  await bar.getByRole("button", { name: "取消", exact: true }).click();
  assert.equal(await bar.isVisible(), false); assert.equal(await page.getByRole("checkbox").count(), 0);
  return { passed: true, cases: ["long-press/right-click multiselect entry", "checkboxes, select all, cancellation, keyboard and mobile layout", "selection survives live refresh", "batch copy preserves UTF-8 notes and binary PDF plus folder contents and colors", "batch move updates navigation and colors", "all conflicts checked before writing and nested selections deduplicated"] };
};
