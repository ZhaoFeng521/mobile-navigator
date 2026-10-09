const assert=require('node:assert/strict');
exports.run=async page=>{
  const cases=[],view=s=>page.locator('.fixture-view:visible '+s);
  await page.evaluate(async()=>{
    plugin.settings.autoRebuild=false;plugin.settings.workbenchEnabled=true;
    await app.vault.createFolder('皮肤样例');
    await app.vault.create('皮肤样例/阅读与思考.md','# 阅读与思考\n\n把零散的想法写下来，让它们在合适的时候再次相遇。'.repeat(4));
    await app.vault.create('皮肤样例/周末早餐.md','☐ 柠檬与水果\n☑ 喜欢的咖啡');
    await plugin.initializeVault();await plugin.openCards();
  });
  const settled=()=>page.waitForFunction(()=>!plugin.viewRefreshTimer&&[...plugin.cardBlocks].every(b=>!b.restoringPosition));
  const original=await page.evaluate(()=>getComputedStyle(document.body).getPropertyValue('--background-primary'));
  for(const width of [320,390,768,1160])for(const dark of [false,true]){
    await page.setViewportSize({width,height:950});
    await page.evaluate(async({width,dark})=>{app.isMobile=width<600;document.body.classList.toggle('is-mobile',width<600);document.body.classList.toggle('theme-dark',dark);await plugin.setSkin('soft');await plugin.openCards();await plugin.refreshMarkdownViews();},{width,dark});await settled();
    const colors=await view('.markdown-preview-view').evaluate(n=>({bg:getComputedStyle(n).backgroundColor,surface:getComputedStyle(n).getPropertyValue('--background-primary').trim()}));
    assert.equal(colors.bg,dark?'rgb(40, 34, 49)':'rgb(240, 236, 247)');
    assert.equal(colors.surface,dark?'#352d40':'#fffaff');
    assert.ok(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
    const actions=await view('.nc-wb-actions >button').evaluateAll(nodes=>nodes.filter(n=>getComputedStyle(n).display!=='none').slice(0,2).map(n=>({bg:getComputedStyle(n).backgroundColor,radius:getComputedStyle(n).borderTopLeftRadius})));
    assert.ok(actions.length===2&&actions.every(a=>a.radius==='26px'));assert.notEqual(actions[0].bg,actions[1].bg);
    for(const layout of ['cards','vertical','horizontal']){
      await page.evaluate(async layout=>{await plugin.setFolderLayout(layout);await plugin.openCards('皮肤样例');await plugin.refreshMarkdownViews();},layout);await settled();
      assert.equal(await view('.markdown-preview-view').getAttribute('data-nc-skin'),'soft');
      assert.ok(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
      if(layout==='cards')assert.equal(await view('.nc-note-card').first().evaluate(n=>getComputedStyle(n).borderRadius),'23px');
    }
    if(width===390)await page.screenshot({path:`/tmp/navigator-cards-test/skin-${dark?'dark':'light'}-390.png`,fullPage:true});
  }
  cases.push('Soft skin uses matching light/dark tokens, distinct lavender/peach workbench actions and rounded cards in all three views at 320/390/768/1160px without overflow');
  await page.evaluate(async()=>{document.body.classList.remove('theme-dark');await plugin.setSkin('theme');await plugin.refreshMarkdownViews();});await settled();
  assert.equal(await view('.markdown-preview-view').evaluate(n=>getComputedStyle(n).getPropertyValue('--background-primary')),original);
  await page.evaluate(async()=>{await plugin.setSkin('soft');await plugin.loadSettings();await plugin.openCards('皮肤样例');});await settled();
  assert.equal(await page.evaluate(()=>plugin.settings.skin),'soft');
  await view('.nc-display-button').click();assert.equal(await page.getByRole('dialog',{name:'显示选项',exact:true}).getAttribute('data-nc-skin'),'soft');await page.keyboard.press('Escape');
  await page.evaluate(()=>plugin.openOrdinaryFile(app.vault.getAbstractFileByPath('欢迎.md')));
  assert.equal(await view('.markdown-preview-view').getAttribute('data-nc-skin'),null);
  assert.equal(await view('.markdown-preview-view').evaluate(n=>getComputedStyle(n).getPropertyValue('--background-primary')),original);
  cases.push('Skin persists, navigation menu matches, original style restores native colors, ordinary Markdown has no skin attribute or variable override');
  await page.evaluate(()=>{document.getElementById('views').hidden=true;plugin.cardsSettings.display();document.body.appendChild(plugin.cardsSettings.containerEl);plugin.cardsSettings.containerEl.id='skin-settings';});
  const settings=page.locator('#skin-settings');await settings.getByRole('tab',{name:'显示',exact:true}).click();
  const dropdown=settings.locator('.setting-item').filter({has:page.locator('.setting-item-name',{hasText:/^界面皮肤$/})}).locator('select');
  assert.equal(await dropdown.inputValue(),'soft');await dropdown.selectOption('theme');await page.waitForFunction(()=>plugin.savedData.settings.skin==='theme');
  await dropdown.selectOption('soft');await page.waitForFunction(()=>plugin.savedData.settings.skin==='soft');
  cases.push('Display settings expose soft and original skins and save both choices');
  return {passed:true,cases};
};
