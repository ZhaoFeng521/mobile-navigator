const assert = require("node:assert/strict");

exports.run = async page => {
  const view = selector => page.locator(".fixture-view:visible " + selector);
  const paths = selector => view(selector).evaluateAll(items => items.map(item => item.dataset.path).sort());
  const settle = () => page.waitForFunction(() => !plugin.viewRefreshTimer && [...plugin.cardBlocks].every(block => !block.restoringPosition));
  await page.evaluate(async () => {
    plugin.settings.autoRebuild = false;
    for (const folder of ["目录验证", "目录验证/下一层", "目录验证/attachments"]) await app.vault.createFolder(folder);
    await app.vault.create("根目录验证.md", "根目录文件");
    await app.vault.create("目录验证/目录内验证.md", "文件夹内的文件");
    await app.vault.create("目录验证/下一层/深层验证.md", "深层文件");
    await app.vault.create("目录验证/下一层/附件验证.pdf", "PDF fixture");
    await app.vault.create("目录验证/attachments/隐藏验证.md", "隐藏内容");
    await plugin.initializeVault();
    await plugin.workbench.openView("notes");
    window.notesDirectoryLeaf = app.workspace.activeLeaf;
  });
  await settle();
  const rootFiles = await paths(".nc-note-row");
  assert.ok(rootFiles.includes("根目录验证.md"));
  assert.ok(rootFiles.every(path => !path.includes("/")), "All shows only files directly in the vault root");
  assert.ok((await paths(".nc-folder-shell")).includes("目录验证"));
  assert.ok(!(await paths(".nc-folder-shell")).includes("目录验证/下一层"), "Descendant folders are not flattened");
  await view('.nc-folder-card[aria-label="打开文件夹：目录验证"]').click();
  await page.waitForFunction(() => notesDirectoryLeaf.view.file.path === "目录验证/目录验证.md");
  await view('.nc-note-row[data-path="目录验证/目录内验证.md"]').waitFor();
  await settle();
  assert.deepEqual(await paths(".nc-note-row"), ["目录验证/目录内验证.md"]);
  assert.deepEqual(await paths(".nc-folder-shell"), ["目录验证/下一层"]);
  await view('.nc-folder-card[aria-label="打开文件夹：下一层"]').click();
  await page.waitForFunction(() => notesDirectoryLeaf.view.file.path === "目录验证/下一层/下一层.md");
  await view('.nc-note-row[data-path="目录验证/下一层/深层验证.md"]').waitFor();
  await settle();
  assert.deepEqual(await paths(".nc-note-row"), ["目录验证/下一层/深层验证.md", "目录验证/下一层/附件验证.pdf"].sort());
  await page.evaluate(() => plugin.workbench.openView("notes", notesDirectoryLeaf));
  await view('.nc-folder-shell[data-path="目录验证"]').waitFor();
  await settle();
  const filters = view(".nc-quick-filters");
  await filters.getByRole("button", { name: "MD 文件", exact: true }).click();
  await page.waitForFunction(() => !!document.querySelector('.fixture-view:not([hidden]) .nc-note-row[data-path="目录验证/下一层/深层验证.md"]'));
  assert.equal(await view(".nc-folder-shell").count(), 0);
  assert.ok((await paths(".nc-note-row")).includes("目录验证/下一层/深层验证.md"));
  await filters.getByRole("button", { name: "所有", exact: true }).click();
  await view('.nc-folder-shell[data-path="目录验证"]').waitFor();
  assert.deepEqual(await paths(".nc-note-row"), rootFiles);
  await view(".nc-search-toggle").click();
  await view(".nc-search").fill("深层验证");
  await page.waitForFunction(() => document.querySelector('.fixture-view:not([hidden]) .nc-note-row[data-path="目录验证/下一层/深层验证.md"]'));
  assert.deepEqual(await paths(".nc-note-row"), ["目录验证/下一层/深层验证.md"]);
  await view(".nc-search").fill("隐藏验证");
  await view(".nc-empty").waitFor();
  assert.equal(await view(".nc-note-row").count(), 0);
  await view(".nc-search").fill("");
  await view('.nc-folder-shell[data-path="目录验证"]').waitFor();
  assert.deepEqual(await paths(".nc-note-row"), rootFiles);
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(width => { app.isMobile = width < 600; document.body.classList.toggle("is-mobile", width < 600); }, width);
    for (const layout of ["cards", "horizontal", "vertical"]) {
      await page.evaluate(async layout => { plugin.settings.folderLayout = layout; await [...plugin.cardBlocks].find(block => block.navigationView === "notes").render(); }, layout);
      await settle();
      assert.deepEqual(await paths(".nc-note-row"), rootFiles);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    }
  }
  return { passed: true, cases: ["Notes / All shows root folders and files", "nested directories open in the same tab", "file type filters remain global and All restores hierarchy", "global search includes deep notes and excludes hidden folders", "clearing search restores root browsing", "phone/tablet/desktop layouts preserve hierarchy"] };
};
