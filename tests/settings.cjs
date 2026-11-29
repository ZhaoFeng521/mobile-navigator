const assert = require("node:assert/strict");

exports.run = async page => {
  await page.evaluate(manifest => {
    document.getElementById("views").hidden = true;
    plugin.manifest = manifest;
    plugin.settingsTab.display();
    const root = plugin.settingsTab.containerEl; root.id = "fixture-settings";
    root.style.cssText = "padding:20px;max-width:1000px;margin:0 auto";
    document.body.appendChild(root);
    const style = document.createElement("style");
    style.textContent = ".setting-item{display:flex;align-items:center;border-top:1px solid var(--background-modifier-border)}.setting-item-info{flex:1}.setting-item-name{font-size:14px}.setting-item-control{align-items:center}input[type=text],input:not([type]){width:170px}textarea{border:1px solid var(--background-modifier-border);background:var(--background-secondary);color:var(--text-normal)}";
    document.head.appendChild(style);
  }, require("../manifest.json"));
  const root = page.locator("#fixture-settings");
  const select = label => root.getByRole("tab", { name: label, exact: true }).click();
  const row = name => root.locator(".setting-item").filter({ has: page.locator(".setting-item-name", { hasText: name }) });
  const fundingUrl = "https://buymeacoffee.com/zhaofeng";
  const verifySupport = async link => {
    assert.equal(await link.isVisible(), true);
    assert.equal(await link.getAttribute("href"), fundingUrl);
    assert.equal(await link.getAttribute("target"), "_blank");
    assert.equal(await link.locator('[aria-hidden="true"] svg').count(), 1);
    assert.ok((await link.boundingBox()).height >= 44, "badge has a touch-sized hit area");
    const [popup] = await Promise.all([page.waitForEvent("popup"), link.click()]);
    await popup.waitForURL(fundingUrl);
    await popup.close();
  };
  await page.context().route(fundingUrl, route => route.fulfill({ body: "Sponsor page fixture" }));
  assert.deepEqual(await root.getByRole("tab").allTextContents(), ["主页", "显示", "筛选", "自动化"]);
  assert.equal(await root.getByRole("tabpanel", { name: "主页", exact: true }).isVisible(), true);
  assert.deepEqual(await root.locator('[data-category="home"] .nc-settings-group-title').allTextContents(), ["插件版本", "首页设置", "工作台", "日记与速记", "导航页管理"]);
  await verifySupport(root.getByRole("link", { name: "Buy Me a Coffee", exact: true }));
  const homeGroup = root.locator('.nc-settings-group').filter({ has: page.locator('.nc-settings-group-title', { hasText: /^首页设置$/ }) });
  assert.equal(await homeGroup.locator('.setting-item-name').first().textContent(), "初始化当前库");
  const pagesGroup = root.locator('.nc-settings-group').filter({ has: page.locator('.nc-settings-group-title', { hasText: /^导航页管理$/ }) });
  assert.equal(await pagesGroup.locator('.setting-item-name').last().textContent(), "删除全部导航页");
  assert.equal(await root.getByRole("tabpanel").count(), 1);
  const tagged = await root.locator("[data-nc-setting]").evaluateAll(rows => rows.map(row => row.dataset.ncSetting).sort());
  assert.deepEqual(tagged, ["homePath", "homeFileName", "ribbonIcon", "navigatorPageTemplate", "initialize", "rebuildAll", "pinMocToTop", "visibleExtensions", "excludedFolders", "excludedFolderNames", "excludedFileNames", "autoRebuild", "createMissingMoc"].sort(), "remaining inherited settings appear exactly once");
  const template = root.locator(".auto-navigator-pages-template-editor textarea");
  await template.fill("自定义模板\n{{navigator}}"); await template.dispatchEvent("change");
  await page.waitForFunction(() => plugin.savedData.settings.navigatorPageTemplate === "自定义模板\n{{navigator}}");
  await root.locator(".auto-navigator-pages-template-actions").getByRole("button", { name: "恢复默认", exact: true }).click();
  assert.ok((await template.inputValue()).includes("{{navigator}}"));
  assert.notEqual(await template.inputValue(), "自定义模板\n{{navigator}}");

  await select("显示");
  assert.equal(await root.getByRole("tabpanel").count(), 1);
  assert.equal(await row("导航 Markdown 使用卡片界面").count(), 0);
  await row("图标视图大小").locator("select").selectOption("medium");
  await page.waitForFunction(() => plugin.savedData.settings.iconSize === "medium");
  await select("筛选");
  const pdf = root.getByRole("checkbox", { name: "PDF", exact: true });
  await pdf.uncheck();
  await page.waitForFunction(() => !plugin.savedData.settings.visibleExtensions.includes("pdf"));
  await row("隐藏 webviews 文件夹").getByRole("checkbox").uncheck();
  await page.waitForFunction(() => plugin.savedData.settings.hideWebviewsFolders === false);
  const excludes = root.locator('[data-nc-setting="excludedFolders"] textarea');
  await excludes.fill("私有目录草稿");
  await select("主页"); await select("筛选");
  assert.equal(await excludes.inputValue(), "私有目录草稿", "switching categories preserves the editor DOM and text");
  await select("自动化");
  await root.locator('[data-nc-setting="autoRebuild"] input').uncheck();
  await page.waitForFunction(() => plugin.savedData.settings.autoRebuild === false);
  await row("实时更新等待时间").locator("select").selectOption("500");
  await page.waitForFunction(() => plugin.savedData.settings.updateDelay === 500);
  assert.equal(await root.getByText("新笔记归集", { exact: true }).count(), 0);
  assert.equal(await page.evaluate(() => plugin.settings.nodeFolder.enabled), false);
  await root.getByRole("tab", { name: "自动化", exact: true }).focus();
  await page.keyboard.press("ArrowLeft");
  assert.equal(await root.getByRole("tab", { name: "筛选", exact: true }).getAttribute("aria-selected"), "true");
  await page.keyboard.press("Home");
  assert.equal(await root.getByRole("tab", { name: "主页", exact: true }).getAttribute("aria-selected"), "true");
  await page.keyboard.press("End");
  assert.equal(await root.getByRole("tab", { name: "自动化", exact: true }).getAttribute("aria-selected"), "true");
  await page.evaluate(() => plugin.settingsTab.display());
  assert.equal(await root.getByRole("tabpanel", { name: "自动化", exact: true }).isVisible(), true, "reopening retains the selected category");
  assert.equal(await root.getByRole("tab").count(), 4);
  await select("主页");
  await page.evaluate(() => {
    window.settingActionCalls = [];
    for (const name of ["openCards", "initializeVault", "rebuildAll", "restoreFileExplorer", "deleteAllNavigatorPages"]) plugin[name] = async () => settingActionCalls.push(name);
  });
  await root.getByRole("button", { name: "打开导航", exact: true }).click();
  await root.locator('[data-nc-setting="initialize"] button').click();
  await root.locator('[data-nc-setting="rebuildAll"] button').click();
  assert.equal(await root.getByRole("button", { name: "显示文件列表", exact: true }).count(), 0);
  await root.getByRole("button", { name: "删除全部导航页…", exact: true }).click();
  assert.deepEqual(await page.evaluate(() => settingActionCalls), ["openCards", "initializeVault", "rebuildAll", "deleteAllNavigatorPages"], "home actions retain their original handlers");
  for (const width of [1160, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    for (const label of ["主页", "显示", "筛选", "自动化"]) {
      await select(label);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${width}px ${label} overflow`);
      const geometry = await root.getByRole("tab").evaluateAll(tabs => tabs.map(tab => ({ top: tab.getBoundingClientRect().top, visibleLabel: getComputedStyle(tab.querySelector(".nc-button-label")).display !== "none" })));
      assert.ok(geometry.every(tab => Math.abs(tab.top - geometry[0].top) < 1 && tab.visibleLabel));
    }
  }
  // Reproduce native phone stacking and a theme's rounded setting cards.
  await page.evaluate(()=>{
    app.isMobile=true;document.body.classList.add('is-mobile','is-phone','is-android');
    const root=document.getElementById('fixture-settings');
    const modal=document.body.createDiv({cls:'modal mod-settings fixture-phone-settings'});modal.appendChild(root);
    root.style.cssText='padding:16px;max-width:100%;margin:0 auto';
    const native=document.createElement('style');
    native.textContent=`
      .is-phone .setting-item:not(.mod-toggle){flex-direction:column;align-items:flex-start;}
      .is-phone .setting-item:not(.mod-toggle) .setting-item-control{margin-top:12px;width:100%;}
      .is-phone .setting-item-control input,.is-phone .setting-item-control select,.is-phone .setting-item-control button{width:100%;margin:0;}
      body.is-phone .modal.mod-settings .setting-item:not(.setting-item-heading){background:var(--background-secondary);border-radius:36px;padding:24px 0;margin-bottom:10px;}
      body.is-phone .modal.mod-settings h3{padding-left:24px;}
      body.is-phone .setting-item-name{white-space:nowrap;}
    `;document.head.appendChild(native);
    root.querySelector('.setting-item-description').textContent+=' 这是一段用于检查手机自动换行的较长说明，以及 LongFileNameWithoutSpacesForMobileSettingsLayout。';
  });
  for(const width of [320,390,430]){
    await page.setViewportSize({width,height:844});
    for(const label of ['主页','显示','筛选','自动化']){
      await select(label);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width}px phone theme ${label} overflow`);
      const outside=await root.locator('.setting-item').evaluateAll(rows=>{
        const failures=[];
        for(const row of rows){
          if(!row.getClientRects().length)continue;
          const bounds=row.getBoundingClientRect();
          for(const el of row.querySelectorAll('.setting-item-name,.setting-item-description,input,select,textarea,button,a')){
            if(!el.getClientRects().length)continue;
            const r=el.getBoundingClientRect();
            if(r.left<bounds.left-1||r.right>bounds.right+1||r.top<bounds.top-1||r.bottom>bounds.bottom+1)failures.push(el.className||el.tagName);
          }
        }return failures;
      });
      assert.deepEqual(outside,[],`${width}px ${label} text and controls stay inside their setting cards`);
      assert.equal(await root.locator('.nc-settings-group').first().evaluate(el=>getComputedStyle(el).borderTopWidth),'0px');
    }
  }
  await select('显示');
  const toggle=row('显示文件夹导航 Markdown');
  const toggleGeometry=await toggle.evaluate(el=>{
    const info=el.querySelector('.setting-item-info').getBoundingClientRect(),control=el.querySelector('.setting-item-control').getBoundingClientRect();
    return{separated:info.right<=control.left,aligned:Math.abs((info.top+info.bottom-control.top-control.bottom)/2)<1};
  });
  assert.deepEqual(toggleGeometry,{separated:true,aligned:true},'phone toggle shares the description row without overlapping');
  await page.setViewportSize({width:320,height:844});
  await page.evaluate(()=>document.getElementById('fixture-settings').style.setProperty('--nc-text-scale','1.5'));
  await select('主页');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'larger labels stay within phone width');
  await page.evaluate(()=>document.getElementById('fixture-settings').style.removeProperty('--nc-text-scale'));
  await page.setViewportSize({ width: 390, height: 844 });
  await select("主页"); await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: "/tmp/navigator-cards-test/settings-home-mobile.png" });
  await select("筛选"); await page.evaluate(() => { document.body.classList.add("theme-dark"); window.scrollTo(0, 0); });
  await page.screenshot({ path: "/tmp/navigator-cards-test/settings-filters-mobile.png" });
  await page.evaluate(()=>{app.isMobile=false;document.body.classList.remove("is-mobile","is-phone","is-android");});
  await page.setViewportSize({ width: 1160, height: 844 });
  await select("主页"); await page.evaluate(() => { document.body.classList.remove("theme-dark"); window.scrollTo(0, 0); });
  await page.screenshot({ path: "/tmp/navigator-cards-test/settings-home-desktop.png" });
  // Match the actual Android modal's flex content and constrained height.
  await page.evaluate(async()=>{
    document.getElementById('fixture-settings').hidden=true;
    app.isMobile=true;document.body.classList.add('is-mobile','is-phone','is-android');
    const style=document.createElement('style');
    style.textContent='.fixture-modal.nc-sheet{display:flex;flex-direction:column}.modal-content{display:flex;flex-direction:column;flex:1 1 auto;overflow:auto}';document.head.appendChild(style);
    await plugin.openPluginSettings();document.querySelector('.nc-plugin-settings-sheet .nc-settings').classList.add('modal-content');
  });
  const sheet=page.getByRole('dialog',{name:'Mobile Navigator 设置',exact:true});
  for(const width of [359,320]){
    await page.setViewportSize({width,height:788});
    for(const label of ['主页','显示','筛选','自动化']){
      await sheet.getByRole('tab',{name:label,exact:true}).click();
      const contained=await sheet.locator('.nc-settings-tabs').evaluate(e=>{const r=e.getBoundingClientRect();return r.height>=44&&[...e.children].every(t=>{const b=t.getBoundingClientRect();return b.top>=r.top&&b.bottom<=r.bottom+1;});});
      assert.equal(contained,true,`${width}px native modal keeps category labels visible`);
      assert.equal(await sheet.getByRole('tabpanel',{name:label,exact:true}).isVisible(),true);
    }
  }
  await sheet.getByRole('tab',{name:'主页',exact:true}).click();
  await verifySupport(sheet.getByRole("link", { name: "Buy Me a Coffee", exact: true }));
  assert.equal(await sheet.locator('.modal-content').evaluate(e=>e.scrollHeight>e.clientHeight),true,'long settings scroll inside the native modal');
  await page.screenshot({path:'/tmp/navigator-cards-test/settings-android-sheet-fixed.png'});
  await sheet.getByRole('button',{name:'关闭',exact:true}).click();
  return { passed: true, cases: ["rounded phone themes keep all text and controls inside 320/390/430px setting cards", "phone removes nested outlines, aligns switches and adapts larger labels", "four accessible category tabs with one visible panel", "initialization leads home settings; navigation management ends with deletion", "remaining inherited settings retained once; maintenance and node sections removed", "settings save across all categories and template reset still works", "category switches preserve editor text and reopening remembers the category", "keyboard navigation, visible mobile labels and no 320/390px overflow"] };
};
