const assert = require("node:assert/strict");
const { resolveLanguage, tr } = require("../localization.js");

exports.run = async page => {
  const locale = resolveLanguage(process.env.NAVIGATOR_TEST_APP_LANGUAGE ?? "zh");
  const expected = key => tr(key, {}, locale);
  assert.equal(await page.evaluate(() => plugin.getLanguage()), locale);
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const mobile of [false, true]) {
    await page.setViewportSize({ width: mobile ? 320 : 1160, height: 850 });
    await page.evaluate(async mobile => {
      app.isMobile = mobile;
      for (const className of ["is-mobile", "is-phone", "is-android"]) {
        document.body.classList.toggle(className, mobile);
      }
      plugin.settings.workbenchEnabled = true;
      plugin.settings.autoRebuild = false;
      if (!plugin.settings.initialized) await plugin.initializeVault();
      await plugin.openCards();
      plugin.settingsTab.display();
      document.body.append(plugin.settingsTab.containerEl);
    }, mobile);

    const home = page.locator(".fixture-view:visible .nc-folder-home");
    await home.waitFor({ timeout: 5000 });
    assert.deepEqual(await home.locator(".nc-home-main-entry .nc-home-entry-name").allTextContents(),
      [expected("所有文件"), expected("收藏")]);

    const settings = page.locator(".nc-settings");
    assert.deepEqual(await settings.getByRole("tab").allTextContents(),
      ["主页", "显示", "筛选", "自动化"].map(expected));
    assert.equal(await settings.locator(".setting-item").filter({
      has: page.getByText(expected("界面语言"), { exact: true })
    }).locator("select").inputValue(), "auto");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true,
      `Layout overflows in ${locale} on ${mobile ? "mobile" : "desktop"}`);
    await page.evaluate(() => plugin.settingsTab.containerEl.remove());

    await page.evaluate(() => plugin.showCreation("folder-note", "科研"));
    const dialog = page.locator(".nc-creation-modal");
    assert.equal(await dialog.locator(".nc-template-value").textContent(), expected("空白笔记"));
    assert.equal(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth), true, locale);
    await dialog.locator(".nc-template-select").click();
    const picker = page.locator(".nc-workbench-modal");
    await picker.locator(".nc-wb-search-result").first().click();
    await dialog.getByRole("button", { name: expected("关闭"), exact: true }).click();
    await home.locator(".nc-home-main-entry").nth(1).click({ timeout: 5000 });
    await page.waitForFunction(() =>
      app.workspace.activeLeaf.view.file.path === plugin.settings.workbenchViewPaths.favorites,
    null, { timeout: 5000 });
    const favorites = await page.evaluate(() => app.vault.cachedRead(app.workspace.activeLeaf.view.file));
    assert.ok(favorites.includes(expected("## 自动导航")));
  }

  const rebuilt = await page.evaluate(async () => {
    const home = app.vault.getAbstractFileByPath("Home.md");
    await app.vault.modify(home,
      "---\nautoNavigatorPages: true\n---\nCustom intro\n\n---\n\n## 自动导航\n\nOld generated links\n\n---\n\nCustom footer\n");
    await plugin.rebuildByPaths([home.path]);
    return app.vault.cachedRead(home);
  });
  assert.match(rebuilt, /Custom intro/);
  assert.match(rebuilt, /Custom footer/);
  assert.doesNotMatch(rebuilt, /Old generated links/);
  assert.ok(rebuilt.includes(expected("## 自动导航")));

  const saved = await page.evaluate(async () => {
    const file = await plugin.savedFilters.save("Example filter", { tags: ["example"] });
    return { path: file.path, text: await app.vault.cachedRead(file) };
  });
  assert.ok(saved.path.startsWith("_Mobile Navigator/筛选文件夹/"));
  assert.ok(saved.text.includes(expected("## 自动导航")));
  assert.match(saved.text, /^view: filtered$/m);

  await page.evaluate(() => {
    plugin.settingsTab.display();
    document.body.append(plugin.settingsTab.containerEl);
  });
  const languageDropdown = page.locator(".nc-settings .setting-item")
    .filter({ has: page.getByText(expected("界面语言"), { exact: true }) }).locator("select");
  assert.equal(await languageDropdown.inputValue(), "auto");
  assert.equal(await languageDropdown.locator("option").count(), 11);
  const alternate = locale === "ja" ? "en" : "ja";
  await languageDropdown.selectOption(alternate);
  await page.waitForFunction(value => plugin.savedData.settings.interfaceLanguage === value, alternate);
  assert.equal(await page.evaluate(() => plugin.getLanguage()), locale, "change applies on the next load");
  await page.evaluate(async () => {
    await plugin.loadSettings();
    plugin.settingsTab.display();
  });
  assert.equal(await page.evaluate(() => plugin.getLanguage()), alternate);
  assert.equal(await page.locator(".nc-settings").getByRole("tab").first().textContent(), tr("主页", {}, alternate));
  const settingNames = await page.locator(".nc-settings .setting-item-name").allTextContents();
  for (const label of ["Home 所在目录", "排除目录（路径前缀）", "文件变更时自动重建"]) {
    assert.ok(settingNames.includes(tr(label, {}, alternate)), label);
    assert.ok(!settingNames.includes(label), `untranslated: ${label}`);
  }
  await page.locator(".nc-settings").getByRole("tab").nth(1).click();
  assert.equal(await page.locator('.nc-settings option[value="horizontal"]').textContent(), tr("图标视图", {}, alternate));
  await page.locator(".nc-settings").getByRole("tab").first().click();
  const overridden = page.locator(".nc-settings .setting-item").filter({
    has: page.getByText(tr("界面语言", {}, alternate), { exact: true })
  }).locator("select");
  assert.equal(await overridden.inputValue(), alternate);
  await overridden.selectOption("auto");
  await page.waitForFunction(() => plugin.savedData.settings.interfaceLanguage === "auto");
  assert.equal(await page.evaluate(async () => {
    await plugin.loadSettings();
    return plugin.getLanguage();
  }), locale);

  const writing = await page.evaluate(async () => {
    const vault = app.vault;
    await vault.createFolder("日记");
    await vault.createFolder("速记");
    vault.hiddenFiles.set("日记/.keep", "hidden");
    plugin.savedData.settings.interfaceLanguage = "en";
    plugin.savedData.settings.diaryFolder = "日记";
    plugin.savedData.settings.quickNoteFolder = "速记";
    await plugin.loadSettings();
    await plugin.workbench.cleanLegacyWritingFolders();
    const defaultPaths = [plugin.settings.diaryFolder, plugin.settings.quickNoteFolder];
    const hiddenPreserved = !!vault.getAbstractFileByPath("日记");
    const emptyRemoved = !vault.getAbstractFileByPath("速记");
    vault.hiddenFiles.delete("日记/.keep");
    await vault.create("日记/旧日记.md", "keep this note");
    await plugin.workbench.cleanLegacyWritingFolders();
    const notePreserved = (await vault.cachedRead(vault.getAbstractFileByPath("日记/旧日记.md"))) === "keep this note";
    await plugin.workbench.set("diaryFolder", "");
    await plugin.workbench.set("quickNoteFolder", "速记");
    await vault.createFolder("速记");
    await plugin.loadSettings();
    await plugin.workbench.cleanLegacyWritingFolders();
    return { defaultPaths, hiddenPreserved, emptyRemoved, notePreserved,
      customPaths: [plugin.settings.diaryFolder, plugin.settings.quickNoteFolder],
      customFolderPreserved: !!vault.getAbstractFileByPath("速记") };
  });
  assert.deepEqual(writing, {
    defaultPaths: ["Diary", "Quick Notes"], hiddenPreserved: true, emptyRemoved: true, notePreserved: true,
    customPaths: ["", "速记"], customFolderPreserved: true
  });
  return { locale, platforms: ["desktop", "mobile"] };
};
