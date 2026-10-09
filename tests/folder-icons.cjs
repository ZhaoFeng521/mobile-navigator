const assert = require("node:assert/strict");

exports.run = async page => {
  const styles = [["flat", "平面"], ["outline", "线框"], ["rounded", "圆润"], ["duotone", "双色"], ["layered", "叠层"], ["soft", "柔光"], ["3d", "立体"], ["glass", "玻璃"]];
  await page.evaluate(async () => {
    await plugin.initializeVault(); await plugin.openCards();
    await plugin.setItemColor("生活", "red");
    plugin.settingsTab.display();
    const root = plugin.settingsTab.containerEl; root.id = "fixture-folder-icons";
    root.style.cssText = "padding:20px;max-width:1000px;margin:0 auto"; document.body.appendChild(root);
    const style = document.createElement("style");
    style.textContent = ".setting-item{display:flex;align-items:center;gap:14px}.setting-item-info{flex:1;min-width:0}.setting-item-control{align-items:center;flex-wrap:wrap}#fixture-folder-icons select{max-width:100%}";
    document.head.appendChild(style);
  });
  const root = page.locator("#fixture-folder-icons");
  await root.getByRole("tab", { name: "显示", exact: true }).click();
  const gallery = root.getByRole("group", { name: "文件夹图标样式", exact: true });
  const mode = root.locator(".setting-item").filter({ has: page.locator(".setting-item-name", { hasText: "图标颜色" }) }).locator("select");
  const icon = page.locator('.nc-folder-card[aria-label="打开文件夹：科研"] .nc-folder-glyph');
  const tagged = page.locator('.nc-folder-card[aria-label="打开文件夹：生活"] .nc-folder-glyph');
  assert.equal(await gallery.getByRole("button").count(), 8);
  assert.equal(await mode.inputValue(), "theme");
  assert.equal(await root.locator(".nc-folder-custom-color").isVisible(), false);
  for (const [style, label] of styles) {
    await gallery.getByRole("button", { name: `文件夹图标：${label}`, exact: true }).click();
    await page.waitForFunction(style => plugin.viewRefreshTimer === null && document.querySelector('.nc-folder-card[aria-label="打开文件夹：科研"] svg')?.dataset.style === style, style);
    assert.equal(await gallery.locator('[aria-pressed="true"]').count(), 1);
    assert.equal(await page.evaluate(() => plugin.savedData.settings.folderIconStyle), style);
    const geometry = await icon.evaluate(svg => ({ w: svg.getBoundingClientRect().width, h: svg.getBoundingClientRect().height, viewBox: svg.getAttribute("viewBox") }));
    assert.deepEqual(geometry, { w: 60, h: 60, viewBox: "0 0 64 64" }, "all styles use the same icon footprint");
    if (style === "outline") assert.equal(await icon.locator("path").first().evaluate(el => getComputedStyle(el).fill), "none", "outline stays hollow");
  }
  await page.evaluate(() => document.body.style.setProperty("--interactive-accent", "#6750a4"));
  const color = el => el.evaluate(el => getComputedStyle(el).color);
  assert.equal(await color(icon), "rgb(103, 80, 164)", "existing icons follow theme color without rerender");
  assert.equal(await color(gallery.locator(".nc-folder-style-preview").first()), "rgb(103, 80, 164)");
  assert.equal(await color(tagged), "rgb(185, 134, 131)", "folder color tags take precedence");
  await mode.selectOption("custom");
  assert.equal(await root.locator(".nc-folder-custom-color").isVisible(), true);
  await root.getByLabel("文件夹颜色", { exact: true }).evaluate(input => { input.value = "#287fbc"; input.dispatchEvent(new Event("input", { bubbles: true })); });
  await page.waitForFunction(() => plugin.savedData.settings.folderIconColor === "#287fbc" && document.querySelector(".nc-page").style.getPropertyValue("--nc-folder-color") === "#287fbc");
  assert.equal(await color(icon), "rgb(40, 127, 188)");
  await page.evaluate(() => document.body.style.setProperty("--interactive-accent", "#bb6688"));
  assert.equal(await color(icon), "rgb(40, 127, 188)", "custom color stays independent of theme");
  await mode.selectOption("theme");
  await page.waitForFunction(() => plugin.viewRefreshTimer === null && document.querySelector(".nc-page").style.getPropertyValue("--nc-folder-color") === "var(--interactive-accent)");
  assert.equal(await color(icon), "rgb(187, 102, 136)");
  assert.equal(await page.evaluate(() => plugin.settings.folderIconColor), "#287fbc", "custom color retained when switching back");
  await page.evaluate(async () => {
    await plugin.settingsSaveQueue; await plugin.loadSettings();
    plugin.settingsTab.display();
    document.getElementById("views").hidden = true;
  });
  assert.equal(await gallery.getByRole("button", { name: "文件夹图标：玻璃", exact: true }).getAttribute("aria-pressed"), "true");
  for (const width of [1160, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    if (width < 600) await page.evaluate(() => document.body.classList.add("is-mobile", "is-phone"));
    await mode.selectOption("custom");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${width}px settings fit`);
    const sizes = await gallery.locator(".nc-folder-style-preview svg").evaluateAll(icons => icons.map(svg => [svg.getBoundingClientRect().width, svg.getBoundingClientRect().height]));
    assert.ok(sizes.every(([w, h]) => w === 60 && h === 60));
    await gallery.screenshot({ path: `/tmp/navigator-cards-test/folder-icons-${width}-light.png` });
    await page.evaluate(() => document.body.classList.add("theme-dark"));
    await gallery.screenshot({ path: `/tmp/navigator-cards-test/folder-icons-${width}-dark.png` });
    await page.evaluate(() => document.body.classList.remove("theme-dark"));
  }
  await page.setViewportSize({ width: 1160, height: 850 });
  await page.evaluate(() => {
    document.body.classList.remove("is-mobile", "is-phone");
    document.getElementById("fixture-folder-icons").hidden = true;
    document.getElementById("views").hidden = false;
    document.body.style.removeProperty("--interactive-accent");
  });
  await page.evaluate(() => plugin.setFolderLayout("vertical"));
  await page.waitForFunction(() => plugin.viewRefreshTimer === null && document.querySelector(".nc-layout-vertical"));
  assert.equal(await icon.getAttribute("data-style"), "glass");
  assert.equal(await icon.evaluate(el => el.getBoundingClientRect().width), 26);
  // The transfer picker uses the selected design too; navigation controls retain
  // their familiar action icons instead of being restyled as folder contents.
  await page.locator('.nc-folder-card[aria-label="打开文件夹：科研"]').click({ button: "right" });
  await page.getByRole("button", { name: "移动到…", exact: true }).click();
  assert.equal(await page.locator(".nc-picker-folder .nc-folder-glyph").first().getAttribute("data-style"), "glass");
  assert.equal(await page.locator(".nc-picker-folder .nc-folder-glyph").first().evaluate(el => el.getBoundingClientRect().width), 22);
  await page.getByRole("button", { name: "取消", exact: true }).click();
  const ids = await page.locator("linearGradient[id]").evaluateAll(nodes => nodes.map(el => el.id));
  assert.equal(new Set(ids).size, ids.length, "gradient IDs are unique across previews and navigation");
  const persisted = await page.evaluate(async () => {
    await plugin.settingsSaveQueue; await plugin.loadSettings();
    await plugin.setFolderAppearance({ style: "invalid", mode: "invalid", color: "url(bad)" });
    return { style: plugin.settings.folderIconStyle, mode: plugin.settings.folderIconColorMode, color: plugin.settings.folderIconColor };
  });
  assert.deepEqual(persisted, { style: "glass", mode: "custom", color: "#287fbc" });
  return { passed: true, cases: ["8 selectable vector styles with equal size in icon/list views", "theme changes apply live; custom color independent and retained", "tag colors preserved; outline remains hollow", "selection and colors persist, invalid settings rejected", "desktop and 320/390px phone light/dark galleries without overflow", "transfer picker shares the selected style and gradients remain distinct"] };
};
