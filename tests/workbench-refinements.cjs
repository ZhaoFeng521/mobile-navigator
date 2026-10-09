const assert=require('node:assert/strict');
exports.run=async page=>{
  const cases=[],view=s=>page.locator('.fixture-view:visible '+s);
  const settled=()=>page.waitForFunction(()=>!plugin.viewRefreshTimer&&[...plugin.cardBlocks].every(b=>!b.restoringPosition));
  await page.evaluate(async()=>{
    plugin.settings.autoRebuild=false;plugin.settings.workbenchEnabled=true;
    await app.vault.createFolder('特别长的常用文件夹名称用于验证入口截断');
    await app.vault.create('特别长的常用文件夹名称用于验证入口截断/阅读笔记.md','把今天的阅读与想法记录在这里。');
    plugin.settings.workbenchFolders=['特别长的常用文件夹名称用于验证入口截断'];
    plugin.settings.workbenchCommands=[{id:'test:calendar',name:'日历与学习计划管理插件入口',icon:'calendar-days'},{id:'test:tasks',name:'任务',icon:'check-square'}];
    app.commands.commands=Object.fromEntries(plugin.settings.workbenchCommands.map(c=>[c.id,c]));
    await plugin.initializeVault();await plugin.openCards();window.homeLeaf=app.workspace.activeLeaf;
  });await settled();
  assert.equal(await view('.nc-home-button').count(),0);assert.match(await view('.nc-wb-clock').textContent(),/^\d{2}:\d{2}$/);
  await page.evaluate(()=>{window.actualDate=Date;const time=new actualDate(2026,9,6,6,34).getTime();window.Date=class extends actualDate{constructor(...args){super(...(args.length?args:[time]));}static now(){return time;}};});
  await page.waitForFunction(()=>document.querySelector('.nc-wb-clock')?.textContent==='06:34');
  assert.match(await view('.nc-wb-date').textContent(),/^10月6日/);await page.evaluate(()=>window.Date=actualDate);
  cases.push('Clock replaces Home title and icon; refreshes time and date when the minute/day changes');
  for(const skin of ['paper','round','gallery','cabinet','soft','theme'])for(const width of [320,390,768,1160]){
    await page.setViewportSize({width,height:900});
    await page.evaluate(async({skin,width})=>{
      app.isMobile=width<600;document.body.classList.toggle('is-mobile',width<600);document.body.classList.toggle('theme-dark',width===320||width===768);
      await plugin.setTextSize(width===320?150:100);await plugin.setSkin(skin);await plugin.openCards();await plugin.refreshMarkdownViews();
      homeLeaf=app.workspace.activeLeaf;const preview=homeLeaf.view.previewMode.containerEl;preview.style.cssText='height:600px;overflow-y:auto;';
    },{skin,width});await settled();
    assert.ok(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),skin+' page fits '+width);
    const invalid=await view('.nc-wb-tile-title').evaluateAll(ns=>ns.filter(n=>n.getClientRects().length).filter(n=>{const s=getComputedStyle(n),r=n.getBoundingClientRect();return r.height>parseFloat(s.lineHeight)+1||s.whiteSpace!=='nowrap'||r.width<20;}).map(n=>n.textContent));
    assert.deepEqual(invalid,[],skin+' labels stay horizontal '+width);
    const clipped=await view('.nc-wb-tile').evaluateAll(ns=>ns.filter(n=>n.getClientRects().length).filter(n=>n.scrollWidth>n.clientWidth+1).map(n=>n.textContent));assert.deepEqual(clipped,[]);
    const clock=view('.nc-wb-clock'),before=await clock.boundingBox();
    await page.evaluate(()=>homeLeaf.view.previewMode.containerEl.scrollTop=400);
    const after=await clock.boundingBox();assert.ok(Math.abs(after.y-before.y+400)<2,skin+' header scrolls away '+width);
    assert.ok(after.y+after.height<0);
    await page.evaluate(()=>homeLeaf.view.previewMode.containerEl.scrollTop=0);
    if(width===390){await page.evaluate(()=>homeLeaf.view.previewMode.containerEl.style.height='auto');await page.screenshot({path:`/tmp/navigator-cards-test/refined-${skin}-workbench.png`,fullPage:true});await page.evaluate(()=>homeLeaf.view.previewMode.containerEl.style.height='600px');}
  }
  cases.push('All six skins at 320/390/768/1160px, light/dark and 150% text: one-line entrance labels, long-name ellipsis, no overflow; clock/header scroll offscreen on desktop and phone');
  await page.evaluate(async()=>{await plugin.openOrdinaryFile(app.vault.getAbstractFileByPath('欢迎.md'));});
  assert.equal(await view('.nc-wb-clock,.nc-mobile-workbench-header').count(),0);
  assert.equal(await page.evaluate(()=>[...plugin.cardBlocks].some(b=>b.workbenchClockCleanup)),false);
  cases.push('Leaving homepage clears clock interval and detached mobile toolbar');
  return {passed:true,cases};
};
