const assert=require('node:assert/strict');
exports.run=async page=>{
  await page.evaluate(async()=>{
    plugin.settings.autoRebuild=false;
    for(const file of app.vault.getFiles()) file.stat.mtime=Date.now()-60*86400000;
    await app.vault.createFolder('工作台样例');await app.vault.createFolder('工作台样例/attachments');await app.vault.createFolder('速记');
    for(const [index,color]of ['#a5bad1','#d1c4b8','#97ad98'].entries())await app.vault.create(`工作台样例/attachments/${index}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><rect width="180" height="180" fill="${color}"/><path d="M0 150 60 50 110 110 170 30 180 180H0" fill="white" opacity=".5"/></svg>`);
    app.vault.getResourcePath=file=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(file.content);
    const resolve=app.metadataCache.getFirstLinkpathDest;app.metadataCache.getFirstLinkpathDest=(target,source)=>resolve(target,source)||app.vault.getAbstractFileByPath('工作台样例/attachments/'+target);
    const contents=[
      ['研究计划','梳理研究方向与阶段目标，整理相关文献，确定下一步的实验方案。同时记录一些可能的改进思路。\n![[0.svg]]\n![[1.svg]]\n![[2.svg]]'],
      ['阅读摘录','摘录了关于认知与学习的几段内容，整理自己的理解与思考。这些观点对后续的写作或许很有启发。\n![[1.svg]]\n![[0.svg]]\n![[2.svg]]'],
      ['项目复盘','回顾本阶段的进展，总结经验与不足，梳理下一阶段的重点任务。记录一些值得保留的方法和思路。'],
      ['本周计划','计划内容'],['论文索引','索引内容'],['灵感收集','灵感内容']
    ];
    for(const [index,[name,body]]of contents.entries()){const f=await app.vault.create('工作台样例/'+name+'.md',body);f.stat.mtime=Date.now()-(index+1)*3600000;}
    await app.vault.create('速记/想法.md','今天的一条想法');
    plugin.settings.workbenchPinned=['本周计划','论文索引','灵感收集'].map(n=>'工作台样例/'+n+'.md');
    plugin.settings.workbenchModules=['browse','recent','shortcuts','pinned','plugins','inbox'];
    plugin.settings.lastOpenedNote='工作台样例/研究计划.md';
    plugin.settings.workbenchCommands=[['日历','calendar-days'],['任务','check-square'],['看板','columns-3'],['白板','git-fork']].map(([name,icon],index)=>({id:'test:'+index,name,icon}));
    app.commands.commands=Object.fromEntries(plugin.settings.workbenchCommands.map(c=>[c.id,c]));
    await plugin.initializeVault();await plugin.openCards();
    window.layoutLeaf=app.workspace.activeLeaf;
    document.body.style.setProperty('--interactive-accent','#8656e8');
    document.body.style.setProperty('--color-purple','#7651de');
    document.body.style.setProperty('--color-blue','#2673ef');
    document.body.style.setProperty('--color-red','#ed4f74');
    document.body.style.setProperty('--color-green','#31a668');
    document.body.style.setProperty('--background-primary','#fdfdff');
    document.body.style.setProperty('--background-secondary','#f7f8fd');
    document.body.style.setProperty('--text-normal','#171a30');
    document.body.style.setProperty('--text-muted','#83889f');
    document.body.style.setProperty('--text-faint','#a0a5ba');
    document.body.style.setProperty('--background-modifier-border','#edf0f8');
    document.body.style.padding='20px 24px';
    // Reproduce Obsidian readable line length before the scoped override.
    const style=document.createElement('style');style.textContent='.is-readable-line-width>.markdown-preview-sizer{max-width:700px;margin:auto}.fixture-view{min-height:0}.nc-workbench-page{min-height:0}body>button{display:none}';document.head.appendChild(style);
    layoutLeaf.view.previewMode.containerEl.classList.add('is-readable-line-width');
    app.vault.getAbstractFileByPath('速记/想法.md').stat.mtime=Date.now()-10*86400000;
    await plugin.refreshMarkdownViews();
  });
  const settled=()=>page.waitForFunction(()=>!plugin.viewRefreshTimer&&[...plugin.cardBlocks].every(b=>!b.restoringPosition));
  await settled();
  const root=page.locator('.fixture-view:visible .nc-workbench-page');
  const geometry=()=>root.evaluate(root=>{
    const r=selector=>{const el=root.querySelector(selector),box=el.getBoundingClientRect();return {left:box.left,right:box.right,top:box.top,bottom:box.bottom,width:box.width,height:box.height};};
    return {browse:r('.nc-wb-browse'),recent:r('.nc-wb-recent'),pinned:r('.nc-wb-pinned'),plugins:r('.nc-wb-plugins'),inbox:r('.nc-wb-inbox'),actions:[...root.querySelectorAll('.nc-wb-actions button')].filter(b=>b.getClientRects().length).map(b=>({top:b.getBoundingClientRect().top,width:b.getBoundingClientRect().width}))};
  });
  const cases=[];
  for(const width of [1488,1160]){
    await page.setViewportSize({width,height:1050});await page.evaluate(()=>window.scrollTo(0,0));await settled();
    const g=await geometry();assert.ok(Math.abs(g.browse.top-g.pinned.top)<1,'first main/sidebar cards align');assert.ok(g.browse.right<g.pinned.left,'main and sidebar do not overlap');
    assert.ok(g.browse.width/g.pinned.width>1.9&&g.browse.width/g.pinned.width<2.2,'desktop column ratio matches 2:1 design');
    assert.ok(Math.abs(g.recent.left-g.browse.left)<1&&Math.abs(g.recent.top-g.browse.bottom-18)<1,'recent sits directly below browser without a grid-row gap');
    assert.ok(Math.abs(g.plugins.top-g.pinned.bottom-18)<1&&Math.abs(g.inbox.top-g.plugins.bottom-18)<1,'sidebar stacks independently');
    assert.equal(g.actions.length,4);assert.ok(g.actions.every(a=>Math.abs(a.top-g.actions[0].top)<1));
    assert.equal(await root.locator('.nc-top-actions button:visible').count(),3,'desktop toolbar matches search/new/settings');
    assert.equal(await root.locator('.nc-wb-pinned .nc-list-summary,.nc-wb-pinned .nc-note-meta,.nc-wb-pinned .nc-list-images').count(),0,'pins are compact title-only rows');
    const image=await root.locator('.nc-wb-recent .nc-list-image').first().evaluate(img=>({position:getComputedStyle(img).position,transform:getComputedStyle(img).transform}));
    assert.deepEqual(image,{position:'static',transform:'none'},'desktop images line up without overlap');
    assert.equal(await root.locator('.nc-wb-recent .nc-wb-note-icon').first().isVisible(),true);
    assert.equal(await root.locator('.nc-wb-recent .nc-wb-desktop-date').first().isVisible(),true);
    assert.ok((await root.locator('.nc-wb-recent .nc-note-row').first().boundingBox()).height<142,'recent rows compact');
    assert.equal(await root.evaluate(el=>el.getBoundingClientRect().width>700),true,'native readable line length cannot squeeze workbench');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    await page.screenshot({path:`/tmp/navigator-cards-test/workbench-beta-desktop-${width}.png`,fullPage:true});
  }
  cases.push('desktop 2:1 independent columns, four top actions, compact pins, horizontal images and native line-width override');
  for(const [width,dark,scale]of [[390,false,100],[390,true,100],[320,true,150],[768,false,100]]){
    await page.setViewportSize({width,height:900});
    await page.evaluate(async({width,dark,scale})=>{
      app.isMobile=width<600;document.body.classList.toggle('is-mobile',width<600);document.body.classList.toggle('theme-dark',dark);document.body.style.padding=width<600?'0':'16px';
      if(dark){document.body.style.setProperty('--background-primary','#17191f');document.body.style.setProperty('--background-secondary','#20222a');document.body.style.setProperty('--text-normal','#e9eaf1');document.body.style.setProperty('--text-muted','#a8abba');document.body.style.setProperty('--text-faint','#858b9d');document.body.style.setProperty('--background-modifier-border','#2f3240');}
      else{document.body.style.setProperty('--background-primary','#fdfdff');document.body.style.setProperty('--background-secondary','#f7f8fd');document.body.style.setProperty('--text-normal','#171a30');document.body.style.setProperty('--text-muted','#83889f');document.body.style.setProperty('--text-faint','#a0a5ba');document.body.style.setProperty('--background-modifier-border','#edf0f8');}
      plugin.settings.textSize=scale;await plugin.refreshMarkdownViews();window.scrollTo(0,0);
    },{width,dark,scale});await settled();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width}px ${scale}% no overflow`);
    const invalid=await root.locator('.nc-wb-tile').evaluateAll(items=>items.filter(b=>b.getClientRects().length).filter(b=>b.scrollWidth>b.clientWidth+1||b.getBoundingClientRect().height<44).map(b=>b.getAttribute('aria-label')));
    assert.deepEqual(invalid,[],`${width}px tile content fits`);
    if(width<600){
      assert.equal(await page.locator('.fixture-view:visible .nc-top-actions button:visible').count(),2);
      assert.equal(await root.locator('.nc-wb-actions button:visible').count(),2);
      assert.equal(await root.locator('.nc-wb-recent .nc-wb-note-icon').first().isVisible(),false);
      assert.equal(await root.locator('.nc-wb-recent .nc-wb-mobile-date').first().isVisible(),true);
      assert.equal(await root.locator('.nc-wb-recent .nc-wb-desktop-date').first().isVisible(),false);
      const icon=await root.locator('.nc-wb-browser-grid .nc-wb-icon').first().evaluate(el=>({w:el.getBoundingClientRect().width,h:el.getBoundingClientRect().height,r:getComputedStyle(el).borderRadius}));
      assert.equal(icon.w,icon.h);assert.equal(icon.r,'50%');
      const photo=await root.locator('.nc-wb-recent .nc-list-image').first().evaluate(el=>getComputedStyle(el).position);assert.equal(photo,'absolute');
      const g=await geometry();assert.ok(g.browse.left===g.pinned.left,'one-column modules on phone');
      // Reproduce native phone reading padding, a capped sizer and transformed
      // Markdown content. The header stays full-width and scrolls away.
      await page.evaluate(()=>{
        const preview=layoutLeaf.view.previewMode.containerEl;
        preview.style.cssText='height:600px;overflow-y:auto;padding:0 32px;transform:translateZ(0)';
        const sizer=preview.querySelector('.markdown-preview-sizer');
        sizer.style.cssText='width:76%;max-width:280px;padding:0 32px;transform:translateY(0px)';
      });
      const header=page.locator('.fixture-view:visible .nc-mobile-workbench-header');
      const first=await root.locator('.nc-wb-actions button:visible').first().boundingBox();
      const before=await header.boundingBox();
      assert.ok(first.y>=before.y+before.height,'header reserves its own height at every text size');
      const span=await root.locator('.nc-wb-actions').boundingBox();
      assert.ok(span.x<=8&&span.x+span.width>=width-8,'native margins are removed automatically');
      await page.evaluate(()=>layoutLeaf.view.previewMode.containerEl.scrollTop=400);
      const after=await header.boundingBox();
      assert.ok(Math.abs(after.y-before.y+400)<2,JSON.stringify({message:'toolbar scrolls out with native pane',width,scale,before,after,scrollTop:await page.evaluate(()=>layoutLeaf.view.previewMode.containerEl.scrollTop)}));
      assert.ok(after.y+after.height<0,'header is outside the viewport after scrolling');
      await page.evaluate(()=>layoutLeaf.view.previewMode.containerEl.scrollTop=0);
      await page.locator('.fixture-view:visible .nc-search-toggle').click();
      assert.equal(await page.locator('.fixture-view:visible .nc-search').isVisible(),true);
      await page.locator('.fixture-view:visible .nc-search-row button').click();
      await page.evaluate(()=>{
        const preview=layoutLeaf.view.previewMode.containerEl;
        preview.scrollTop=0;preview.style.cssText='';preview.querySelector('.markdown-preview-sizer').style.cssText='';
      });
    }
    await page.screenshot({path:`/tmp/navigator-cards-test/workbench-beta-${width}-${dark?'dark':'light'}-${scale}.png`,fullPage:true});
  }
  cases.push('mobile 2-column cards, round icons, 2-button toolbar, stacked pictures and month/day; 320px large text and narrow tablet');
  cases.push('phone native scroll: normal-flow clock toolbar disappears below the top of the page, full-width despite host margins and usable search');
  await page.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await root.locator('.nc-wb-tile').first().evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
  cases.push('reduced-motion preference disables decorative transitions');
  await page.evaluate(async()=>{plugin.settings.workbenchModules=['inbox','plugins','pinned','recent','browse'];await plugin.refreshMarkdownViews();});
  const ordered=await root.locator('.nc-wb-section').evaluateAll(els=>els.map(el=>({id:el.dataset.module,top:el.getBoundingClientRect().top})).sort((a,b)=>a.top-b.top).map(x=>x.id));
  assert.deepEqual(ordered,['inbox','plugins','pinned','recent','browse']);
  cases.push('custom module ordering survives responsive layout');
  const click=await page.evaluate(async()=>{
    const button=layoutLeaf.view.containerEl.querySelector('.nc-wb-browser-grid [data-filter="pdf"]');button.click();await new Promise(r=>setTimeout(r,80));
    return {path:layoutLeaf.view.file.path,workbenchWidthClass:layoutLeaf.view.previewMode.containerEl.classList.contains('nc-workbench-document')};
  });
  assert.equal(click.path,'PDF 文档导航.md');assert.equal(click.workbenchWidthClass,false);
  assert.equal(await page.locator('.nc-mobile-workbench-header').count(),0,'leaving Home removes the independent toolbar');
  cases.push('classification click retains independent MD navigation and ordinary page width');
  return {passed:true,cases,screenshots:'/tmp/navigator-cards-test/workbench-beta-*.png'};
};
