const assert=require('node:assert/strict');
exports.run=async page=>{
  const cases=[],view=s=>page.locator('.fixture-view:visible '+s);
  const settled=()=>page.waitForFunction(()=>!plugin.viewRefreshTimer&&[...plugin.cardBlocks].every(b=>!b.restoringPosition));
  await page.evaluate(async()=>{
    plugin.settings.autoRebuild=false;plugin.settings.workbenchEnabled=true;
    await app.vault.createFolder('设计样例');await app.vault.createFolder('设计样例/阅读计划');
    await app.vault.create('设计样例/cover.svg','<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="400" height="240" fill="#b4c4b8"/><path d="M0 200Q200 40 400 130V240H0" fill="#759787"/></svg>');
    const resolve=app.metadataCache.getFirstLinkpathDest;
    app.metadataCache.getFirstLinkpathDest=(target,source)=>resolve(target,source)||app.vault.getAbstractFileByPath('设计样例/'+target);
    app.vault.getResourcePath=file=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(file.content);
    const body='留一点空间给阅读与思考。整理日常里的细节，让新的想法继续生长。\n';
    await app.vault.create('设计样例/山间旅行.md','# 山间旅行\n![[cover.svg]]\n'+body.repeat(12));
    await app.vault.create('设计样例/阅读与思考.md','# 阅读与思考\n'+body.repeat(15));
    await app.vault.create('设计样例/周末计划.md','周末散步，准备早餐。');
    await app.vault.create('设计样例/阅读计划/书单.md','下一本想读的书');
    await plugin.initializeVault();await plugin.setFolderLayout('cards');
  });
  const matrix=[];
  for(const skin of ['paper','round','gallery','cabinet'])for(const width of (process.env.NAVIGATOR_STRUCTURAL_QUICK==='1'?[390]:[320,390,768,1160]))for(const dark of [false,true]){
    await page.setViewportSize({width,height:950});
    await page.evaluate(async({skin,width,dark})=>{app.isMobile=width<600;document.body.classList.toggle('is-mobile',width<600);document.body.classList.toggle('theme-dark',dark);await plugin.setSkin(skin);await plugin.setNavigationWidth(width===320?60:100);await plugin.setTextSize(width===320?150:100);await plugin.openCards();await plugin.refreshMarkdownViews();},{skin,width,dark});await settled();
    assert.equal(await view('.markdown-preview-view').getAttribute('data-nc-skin'),skin);
    assert.equal(await view('.nc-wb-actions >button').first().evaluate(n=>getComputedStyle(n).borderRadius),{paper:'2px',round:'10px',gallery:'0px',cabinet:'0px'}[skin]);
    assert.ok(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),`${skin} workbench overflow ${width}`);
    if(width===390&&!dark)await page.screenshot({path:`/tmp/navigator-cards-test/${skin}-workbench.png`,fullPage:true});
    for(const layout of ['cards','vertical','horizontal']){
      await page.evaluate(async layout=>{await plugin.setFolderLayout(layout);await plugin.openCards('设计样例');await plugin.refreshMarkdownViews();},layout);await settled();
      assert.ok(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),`${skin} ${layout} overflow ${width}`);
      assert.equal(await view('.markdown-preview-view').evaluate(n=>getComputedStyle(n).backgroundColor),dark?'rgb(35, 38, 37)':'rgb(242, 243, 242)');
      if(layout==='cards'){
        const metrics=await view('.nc-note-row[data-path="设计样例/山间旅行.md"] .nc-note-card').evaluate(card=>{
          const title=card.querySelector('.nc-note-title').getBoundingClientRect(),cover=card.querySelector('.nc-card-cover').getBoundingClientRect(),r=card.getBoundingClientRect(),s=getComputedStyle(card);
          return {titleY:title.y,coverY:cover.y,coverRight:cover.right,titleX:title.x,radius:s.borderRadius,border:s.borderTopWidth,shadow:s.boxShadow,coverRatio:cover.width/cover.height,cardWidth:r.width};
        });
        assert.ok(Math.abs(metrics.coverRatio-4/3)<.03);
        if(skin==='paper'){assert.equal(metrics.radius,'2px');assert.ok(metrics.titleY<metrics.coverY);assert.notEqual(metrics.shadow,'none');}
        if(skin==='round')assert.equal(metrics.radius,'10px');
        if(skin==='gallery'){
          assert.equal(metrics.border,'0px');assert.equal(metrics.shadow,'none');
          assert.equal(await view('.nc-layout-cards >*').evaluateAll(ns=>ns.every(n=>n.style.gridRowEnd.startsWith("span "))),true);
          const thumb=await view('.nc-note-row[data-path="设计样例/阅读与思考.md"]').evaluate(row=>{const summary=row.querySelector('.nc-card-summary'),title=row.querySelector('.nc-note-title'),r=summary.getBoundingClientRect();return {above:r.y<title.getBoundingClientRect().y,ratio:r.width/r.height};});
          assert.ok(thumb.above);assert.ok(Math.abs(thumb.ratio-4/3)<.04,`Text thumbnail ratio ${thumb.ratio}`);
        }
        if(skin==='cabinet'){
          assert.equal(metrics.radius,'0px');assert.equal(await view('.nc-cabinet-sidebar').count(),1);
          if(width>320)assert.ok(metrics.coverRight<=metrics.titleX);
        }
        if(width===390)await page.screenshot({path:`/tmp/navigator-cards-test/${skin}-${dark?'dark':'light'}-cards.png`,fullPage:true});
      }
    }
    matrix.push({skin,width,dark});
    if(width===1160&&dark)console.log(skin+" theme matrix PASS");
  }
  cases.push('Four structural skins: light/dark, workbench and three browser views at 320/390/768/1160px; narrow 60% width and 150% text without horizontal overflow');
  cases.push('Paper title before inset cover; restrained round cards; masonry frameless gallery with 4:3 text thumbnails; compact cabinet rows and real directory rail; image covers retain 4:3');
  await page.setViewportSize({width:390,height:950});
  await page.evaluate(async()=>{await plugin.setTextSize(100);await plugin.setNavigationWidth(100);await plugin.setSkin('cabinet');await plugin.setFolderLayout('cards');await plugin.openCards('设计样例');});await settled();
  await view('.nc-cabinet-sidebar').getByRole('button',{name:'阅读计划',exact:true}).click();await settled();
  assert.equal(await view('.nc-note-row[data-path="设计样例/阅读计划/书单.md"]').count(),1);
  await view('.nc-cabinet-sidebar').getByRole('button',{name:'上级目录',exact:true}).click();await settled();
  assert.equal(await view('.nc-note-row[data-path="设计样例/山间旅行.md"]').count(),1);
  await view('.nc-search-toggle').click();await view('.nc-search').fill('阅读');await settled();
  await view('.nc-display-button').click();
  const select=page.getByRole('dialog',{name:'显示选项',exact:true}).getByRole('combobox',{name:'UI 风格'});
  assert.equal(await select.locator('option').count(),6);
  await select.focus();await page.keyboard.press('ArrowDown');
  assert.equal(await page.evaluate(()=>document.activeElement?.tagName),'SELECT','Menu arrows do not steal dropdown focus');
  await page.keyboard.press('Escape');await settled();
  await view('.nc-display-button').click();await page.getByRole('dialog',{name:'显示选项',exact:true}).getByRole('combobox',{name:'UI 风格'}).selectOption('gallery');await settled();
  assert.equal(await page.evaluate(()=>plugin.savedData.settings.skin),'gallery');
  assert.equal(await view('.nc-search').inputValue(),'阅读');
  await page.evaluate(async()=>{await plugin.loadSettings();await plugin.openOrdinaryFile(app.vault.getAbstractFileByPath('欢迎.md'));});
  assert.equal(await view('.markdown-preview-view').getAttribute('data-nc-skin'),null);
  await page.evaluate(async()=>{await plugin.openCards('设计样例');for(const b of plugin.cardBlocks){b.query='';b.searchOpen=false;await b.render();}});await settled();
  const failed=view('.nc-note-row[data-path="设计样例/山间旅行.md"]');
  await failed.locator('img').dispatchEvent('error');
  assert.equal(await failed.locator('.nc-card-cover').count(),0);assert.equal(await failed.locator('.nc-gallery-text-cover').count(),1);
  cases.push('Directory rail opens children and parents; six choices in display menu save and retain search; normal Markdown removes navigation skin scope');
  await page.addStyleTag({content:'.markdown-preview-view{height:600px;overflow-y:auto}'});
  await page.evaluate(async()=>{
    for(let i=0;i<32;i++)await app.vault.create('设计样例/'+String(i).padStart(2,'0')+' 随手记.md','记录今日的灵感。\n'.repeat(16));
    await plugin.rebuildAll({forceTemplate:false});
  });
  for(const skin of ['paper','round','gallery','cabinet']){
    await page.evaluate(async skin=>{await plugin.setSkin(skin);await plugin.setFolderLayout('cards');await plugin.openCards('设计样例');window.returnLeaf=app.workspace.activeLeaf;},skin);await settled();
    const row=view('.nc-note-row[data-path="设计样例/20 随手记.md"]');await row.scrollIntoViewIfNeeded();await settled();
    const offset=()=>row.evaluate(n=>n.getBoundingClientRect().top-n.closest('.markdown-preview-view').getBoundingClientRect().top);
    const before=await offset();assert.ok(await row.evaluate(n=>n.closest('.markdown-preview-view').scrollTop)>400);
    await row.locator('.nc-note-card').click();await page.waitForFunction(()=>returnLeaf.view.file.path==='设计样例/20 随手记.md');
    await page.evaluate(()=>returnLeaf.back());await settled();assert.ok(Math.abs(await offset()-before)<2,skin+' native back keeps position');
  }
  cases.push('Opening a lower note and using native back restores position within two pixels for each new skin');
  return {passed:true,cases,matrix};
};
