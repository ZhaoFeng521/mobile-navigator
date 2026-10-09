const assert = require("node:assert/strict");
exports.run = async page => {
  const result = await page.evaluate(async () => {
    plugin.settings.autoRebuild = false; plugin.refreshEventBindings();
    await plugin.initializeVault();
    const generated = app.vault.getAbstractFileByPath("Home.md").content;
    const legacy = "\uFEFF---\r\nautoNavigatorPages: true\r\nautoNavigatorVersion: 1\r\ntags: [个人]\r\ntitle: 我的导航\r\n---\r\n\r\n正文保留，autoNavigatorPages 只是此处的文字。\r\n";
    const ordinary = "---\nautoNavigatorPages: false\n---\n普通笔记正文\n";
    await app.vault.create("旧导航.md", legacy);
    await app.vault.create("普通旧属性.md", ordinary);
    await app.vault.create("明确取消托管.md", "---\nnavigatorCards: false\nautoNavigatorPages: true\n---\n不应托管");
    await app.vault.create("仅正文有属性.md", "这是正文\nautoNavigatorPages: true\n");
    await plugin.refreshManagedPaths();
    const excludedPaths = ["普通旧属性.md", "明确取消托管.md", "仅正文有属性.md"].filter(path => plugin.managedPaths.has(path));
    const excluded = excludedPaths.length === 0;
    const file = app.vault.getAbstractFileByPath("旧导航.md");
    const originalWrite = app.vault.adapter.write;
    app.vault.adapter.write = async () => { throw new Error("模拟备份失败"); };
    let failed = false;
    try { await plugin.migrateManagedMetadata(); } catch { failed = true; }
    const failedPreserved = file.content === legacy;
    app.vault.adapter.write = originalWrite;
    const migration = await plugin.migrateManagedMetadata();
    const backup = JSON.parse(app.vault.hiddenFiles.get(migration.backupPath));
    const migrated = file.content;
    const again = await plugin.migrateManagedMetadata();
    // Simulate an atomic process callback seeing concurrent user edits.
    await app.vault.create("并发导航.md", "---\nautoNavigatorPages: true\n---\n旧正文");
    await plugin.refreshManagedPaths();
    app.vault.process = async (file, fn) => { file.content = file.content.replace("旧正文", "用户的新正文"); await app.vault.modify(file, fn(file.content)); };
    await plugin.migrateManagedMetadata();
    const concurrent = app.vault.getAbstractFileByPath("并发导航.md").content;
    return { generated, excluded, excludedPaths, failed, failedPreserved, migration, backupContent: backup.files.find(f => f.path === "旧导航.md").content, migrated, ordinaryUnchanged: app.vault.getAbstractFileByPath("普通旧属性.md").content === ordinary, again, concurrent, commandIds: plugin.commands.map(c => c.id) };
  });
  assert.ok(result.generated.includes("navigatorCards: true"));
  assert.ok(!result.generated.includes("autoNavigator"));
  assert.ok(result.excluded, JSON.stringify(result.excludedPaths));
  assert.ok(result.failed && result.failedPreserved, "failed backup must block all metadata writes");
  assert.equal(result.migration.migrated, 1);
  assert.ok(result.backupContent.includes("autoNavigatorVersion: 1"));
  assert.ok(result.migrated.startsWith("\uFEFF---\r\ntags: [个人]\r\ntitle: 我的导航\r\nnavigatorCards: true\r\n---\r\n"));
  assert.equal(result.migrated.split("---\r\n").at(-1), result.backupContent.split("---\r\n").at(-1), "body and CRLF must be preserved exactly");
  assert.ok(result.ordinaryUnchanged);
  assert.equal(result.again.migrated, 0);
  assert.ok(result.concurrent.includes("用户的新正文") && result.concurrent.includes("navigatorCards: true"));
  assert.ok(result.commandIds.includes("initialize") && result.commandIds.includes("open-home"));
  assert.ok(result.commandIds.every(id => !/auto-navigator-pages|moc-nav/.test(id)));
  return { passed: true, cases: ["single canonical managed flag and no unused version", "legacy recognition and explicit opt-out", "ordinary body text never marks a note as managed", "backup failure blocks migration", "BOM, CRLF, custom properties, and body preserved", "repeat migration makes no writes", "atomic migration preserves concurrent user edits", "product command names"] };
};
