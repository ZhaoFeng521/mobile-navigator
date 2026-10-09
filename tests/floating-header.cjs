const assert = require('node:assert/strict');

exports.run = async page => {
  const view = s => page.locator('.fixture-view:visible ' + s);
  const settle = () => page.waitForFunction(() => !plugin.viewRefreshTimer && [...plugin.cardBlocks].every(b => !b.restoringPosition));
  // A real scroll container reproduces the mobile reading pane, including
  // cards passing behind the sticky toolbar rather than document scrolling.
  await page.addStyleTag({content: '.fixture-view{height:100dvh;min-height:0;overflow:hidden;display:flex;flex-direction:column}.fixture-view .markdown-preview-view{flex:1;min-height:0;overflow:auto}'});
  await page.evaluate(async () => {
    plugin.settings.autoRebuild = false;
    await app.vault.createFolder('悬浮验证');
    for (let i=0;i<18;i++) await app.vault.create(`悬浮验证/滚动笔记${i}.md`, `正文 ${i}\n- [ ] 待办 ${i}\n#标签${i}`);
    plugin.settings.workbenchPinned = ['悬浮验证/滚动笔记0.md'];
    plugin.settings.homeReadingHistory = [{path:'悬浮验证/滚动笔记0.md',updated:1,state:{}}];
    await plugin.initializeVault(); await plugin.openCards('悬浮验证');
    window.floatingLeaf = app.workspace.activeLeaf;
  }); await settle();
  const transparent = async () => {
    const surfaces = await view('.nc-floating-header,.nc-floating-header .nc-topbar,.nc-floating-header .nc-top-actions,.nc-floating-header .nc-breadcrumbs,.nc-floating-header .nc-search-row').evaluateAll(nodes => nodes.map(n => {
      const s=getComputedStyle(n);
      return [s.backgroundColor,s.backgroundImage,s.boxShadow,s.backdropFilter,s.pointerEvents];
    }));
    assert.ok(surfaces.length >= 4);
    for (const s of surfaces) assert.deepEqual(s,['rgba(0, 0, 0, 0)','none','none','none','none']);
  };
  let combinations = 0;
  if (!process.env.NAVIGATOR_HEADER_INTERACTION_ONLY) for (const width of [390,768,1440]) {
    await page.setViewportSize({width,height:844});
    await page.evaluate(width => {app.isMobile=width<1100;document.body.classList.toggle('is-mobile',app.isMobile);document.body.classList.toggle('is-phone',width<600);document.body.classList.toggle('is-tablet',width>=600&&width<1100);},width);
    for (const dark of [false,true]) for (const skin of ['paper','round','gallery','cabinet','soft','theme']) {
      await page.evaluate(async ({dark,skin}) => {document.body.classList.toggle('theme-dark',dark);await plugin.setSkin(skin);}, {dark,skin}); await settle();
      for (const color of ['theme','sage','lavender','sand','blue']) {
        await page.evaluate(color => plugin.setColorStyle(color),color);await settle();await transparent();combinations++;
      }
    }
    for (const id of ['notes','favorites','calendar','reading','tasks','tags','all']) {
      await page.evaluate(id=>plugin.workbench.openView(id,floatingLeaf),id);await settle();await transparent();
    }
    await page.evaluate(()=>plugin.openCards('',false,floatingLeaf));await settle();await transparent();
    console.log('Transparent toolbar PASS at '+width+'px');
    await page.evaluate(()=>plugin.openCards('悬浮验证',false,floatingLeaf));await settle();
  }
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(async()=>{app.isMobile=true;document.body.classList.add('is-mobile','is-phone');document.body.classList.remove('is-tablet','theme-dark');await plugin.setSkin('soft');await plugin.setColorStyle('theme');await plugin.openCards('悬浮验证',false,floatingLeaf);});await settle();
  await view('.markdown-preview-view').evaluate(n=>{n.querySelector('.nc-page').dispatchEvent(new Event('touchstart',{bubbles:true}));n.scrollTop=250;});
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const gap = await view('.nc-floating-header').evaluate(n=>{
    const bar=n.querySelector('.nc-topbar').getBoundingClientRect(),actions=n.querySelector('.nc-top-actions').getBoundingClientRect();
    const crumb=[...n.querySelectorAll('.nc-breadcrumbs > *')].at(-1).getBoundingClientRect();
    const x=(crumb.right+actions.left)/2,y=bar.top+bar.height/2;
    const target=document.elementFromPoint(x,y);
    return {x,y,headerIntercept:!!target?.closest('.nc-floating-header'),inPane:!!target?.closest('.markdown-preview-view')};
  });assert.equal(gap.headerIntercept,false,'Gap must allow hit testing through to the reading pane');assert.equal(gap.inPane,true);
  await page.screenshot({path:'/tmp/navigator-cards-test/transparent-header-phone.png'});
  await view('.nc-search-toggle').click();await view('.nc-search').fill('滚动笔记1');
  await view('.nc-note-row[data-path="悬浮验证/滚动笔记1.md"]').waitFor();
  await view('.nc-search-row .nc-icon-button').click();
  await view('.nc-home-settings').click();await page.getByRole('dialog',{name:'导航设置',exact:true}).waitFor();
  return {passed:true,combinations,cases:[...(combinations?['Six UI styles × five palettes × light/dark × phone/tablet/desktop: no full-row paint, shadow, blur or event interception','Notes, folder, files, favorites, home, calendar and collection headers share the transparent surface']:[]),'Scrolling notes pass under sticky controls; gaps expose the reading pane; search and settings remain clickable']};
};
