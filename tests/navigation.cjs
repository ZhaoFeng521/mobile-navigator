const assert = require("node:assert/strict");

exports.run = async page => {
  await page.evaluate(async () => {
    await plugin.initializeVault(); await plugin.openCards();
    window.navigationLeaf = app.workspace.activeLeaf;
    window.navigationLeafCount = app.workspace.leaves.length;
    plugin.settings.openFilesInBackground = true;
  });
  const path = () => page.evaluate(() => navigationLeaf.view.file.path);
  const history = () => page.evaluate(() => ({ back: navigationLeaf.history.backHistory, forward: navigationLeaf.history.forwardHistory }));
  const emptyHistory = async () => assert.deepEqual(await history(), { back: [], forward: [] });

  await page.getByRole("link", { name: "打开文件夹：科研", exact: true }).click();
  await page.locator('.nc-note-row[data-path="科研/概述.md"] .nc-note-card').click();
  await page.waitForFunction(() => navigationLeaf.view.file.path === "科研/概述.md");
  assert.equal(await page.evaluate(() => app.workspace.activeLeaf === navigationLeaf && app.workspace.leaves.length === navigationLeafCount), true);
  await page.evaluate(() => navigationLeaf.back());
  assert.equal(await path(), "科研/科研.md");
  await page.getByRole("navigation", { name: "主要导航" }).getByRole("button", { name: "首页", exact: true }).click();
  await page.waitForFunction(() => navigationLeaf.view.file.path === "Home.md");
  await emptyHistory();
  await page.evaluate(() => navigationLeaf.back());
  assert.equal(await path(), "Home.md");

  await page.getByRole("link", { name: "打开文件夹：生活", exact: true }).click();
  await page.getByRole("link", { name: "打开文件夹：旅行", exact: true }).click();
  await page.locator('.nc-note-row[data-path="生活/旅行/行程.pdf"] .nc-note-card').click();
  await page.waitForFunction(() => navigationLeaf.view.file.path.endsWith("行程.pdf"));
  assert.equal(await page.evaluate(() => app.workspace.leaves.length), await page.evaluate(() => navigationLeafCount));
  await page.evaluate(() => navigationLeaf.back());
  assert.equal(await path(), "生活/旅行/旅行.md");
  await page.evaluate(() => navigationLeaf.back());
  assert.equal(await path(), "生活/生活.md");
  await page.evaluate(() => navigationLeaf.back());
  assert.equal(await path(), "Home.md");
  await emptyHistory();
  await page.evaluate(() => navigationLeaf.history.forward());
  assert.equal(await path(), "Home.md");

  // Core file opening also records the old view after file-open.
  await page.evaluate(async () => {
    await plugin.openCards("科研");
    await navigationLeaf.openFile(app.vault.getAbstractFileByPath("Home.md"));
  });
  await emptyHistory();
  await page.evaluate(async () => { await plugin.openCards("科研"); await plugin.openHome(); });
  await emptyHistory();

  // A click in an inactive split must replace its own pane.
  await page.evaluate(async () => {
    await plugin.openCards("科研");
    window.otherLeaf = app.workspace.getLeaf("tab");
    await otherLeaf.openFile(app.vault.getAbstractFileByPath("欢迎.md"));
    await otherLeaf.openFile(app.vault.getAbstractFileByPath("生活/概述.md"));
    navigationLeaf.containerEl.querySelector('.nc-note-row[data-path="科研/概述.md"] .nc-note-card').click();
  });
  await page.waitForFunction(() => navigationLeaf.view.file.path === "科研/概述.md" && app.workspace.activeLeaf === navigationLeaf);
  assert.equal(await page.evaluate(() => otherLeaf.view.file.path), "生活/概述.md");
  assert.equal(await page.evaluate(() => app.workspace.leaves.length), await page.evaluate(() => navigationLeafCount + 1));
  await page.evaluate(() => plugin.openHome());
  await emptyHistory();
  assert.deepEqual(await page.evaluate(() => otherLeaf.history.backHistory), ["欢迎.md"]);

  // Plain Markdown links use the originating leaf too.
  await page.evaluate(async () => {
    plugin.settings.cardNavigation = false; await plugin.openCards("科研");
    await app.workspace.revealLeaf(otherLeaf);
    navigationLeaf.containerEl.querySelector('a.internal-link[data-href="科研/概述"]').click();
  });
  await page.waitForFunction(() => navigationLeaf.view.file.path === "科研/概述.md" && app.workspace.activeLeaf === navigationLeaf);
  assert.equal(await page.evaluate(() => app.workspace.leaves.length), await page.evaluate(() => navigationLeafCount + 1));

  await page.evaluate(async () => {
    plugin.settings.cardNavigation = true;
    const background = await plugin.openFileInBackground(app.vault.getAbstractFileByPath("生活/概述.md"));
    if (app.workspace.activeLeaf !== navigationLeaf) throw new Error("Background opening changed the active leaf");
    if (background === navigationLeaf) throw new Error("Background opening replaced the current leaf");
    background.detach();
    plugin.settings.homePath = "生活"; plugin.settings.homeFileName = "生活";
    await plugin.openHome();
  });
  assert.equal(await path(), "生活/生活.md");
  await emptyHistory();
  await page.evaluate(async () => { await plugin.openCards("科研"); await plugin.openHome(); await navigationLeaf.back(); });
  assert.equal(await path(), "生活/生活.md");
  await emptyHistory();
  return { passed: true, cases: ["note and attachment replace the current tab, including old background preference", "ordinary return and nested folder history", "Home breadcrumb, command, native opening and back clear both history stacks", "fresh history after leaving Home", "inactive split card and plaintext link replace their origin", "other tabs retain their history", "explicit background opening", "custom Home path"] };
};
