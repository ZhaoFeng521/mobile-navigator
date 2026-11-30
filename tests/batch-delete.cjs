const assert = require("node:assert/strict");

exports.run = async page => {
  await page.evaluate(async () => {
    plugin.settings.autoRebuild = false;
    plugin.refreshEventBindings();
    await app.vault.createFolder("批量删除测试");
    await app.vault.create("批量删除测试/A.md", "A");
    await app.vault.create("批量删除测试/B.md", "B");
    await app.vault.create("批量删除测试/C.md", "C");
    await plugin.initializeVault();
    await plugin.openCards("批量删除测试");
  });
  await page.waitForFunction(() => plugin.viewRefreshTimer === null);
  await page.setViewportSize({ width: 320, height: 844 });
  await page.locator('.nc-note-card[data-path="批量删除测试/A.md"]').click({ button: "right" });
  await page.getByRole("button", { name: "多选", exact: true }).click();
  const bar = page.getByRole("toolbar", { name: "批量操作", exact: true });
  const deleteSelected = bar.getByRole("button", { name: "删除", exact: true });
  const first = page.getByRole("checkbox", { name: "选择文件：A.md", exact: true });
  await first.click();
  assert.equal(await deleteSelected.isDisabled(), true);
  await first.click();
  await page.getByRole("checkbox", { name: "选择文件：B.md", exact: true }).click();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);

  const modal = page.locator(".fixture-modal");
  const confirmTrash = modal.getByRole("button", { name: "移至回收站", exact: true });
  await deleteSelected.click();
  assert.equal(await modal.locator("h2").textContent(), "批量删除");
  await modal.getByRole("button", { name: "取消", exact: true }).click();
  assert.equal(await bar.locator(".nc-selection-count").textContent(), "已选 2 项");
  assert.deepEqual(await page.evaluate(() => app.vault.trashEntries), []);

  await page.evaluate(() => {
    const originalTrash = app.vault.trash;
    window.restoreTrash = () => { app.vault.trash = originalTrash; };
    app.vault.trash = function (file, system) {
      if (file.path.endsWith("/B.md")) throw new Error("模拟回收站失败");
      return originalTrash.call(this, file, system);
    };
  });
  await deleteSelected.click();
  await confirmTrash.click();
  await modal.getByText("已移至回收站 1/2 项", { exact: false }).waitFor();
  assert.equal(await bar.locator(".nc-selection-count").textContent(), "已选 1 项");
  await page.evaluate(() => restoreTrash());
  await confirmTrash.click();
  await bar.waitFor({ state: "hidden" });
  assert.deepEqual(await page.evaluate(() => app.vault.trashEntries.map(item => item.path)),
    ["批量删除测试/A.md", "批量删除测试/B.md"]);
  assert.equal(await page.evaluate(() => app.vault.getAbstractFileByPath("批量删除测试/C.md").content), "C");
  return { passed: true, cases: ["mobile layout", "empty selection", "cancel", "recoverable trash", "partial failure and retry", "unselected file preserved"] };
};
