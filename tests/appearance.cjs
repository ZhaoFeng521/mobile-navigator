const assert=require('node:assert/strict');
exports.run=async page=>{
  const view=s=>page.locator('.fixture-view:visible '+s);
  const settle=()=>page.waitForFunction(()=>!plugin.viewRefreshTimer&&[...plugin.cardBlocks].every(b=>!b.restoringPosition)&&!!document.querySelector('.fixture-view:not([style*="display: none"]) .nc-page'));
  const styles=['paper','round','gallery','cabinet','soft','theme'],colors=['theme','sage','lavender','sand','blue'];
  assert.deepEqual(await page.evaluate(async()=>{
    const migrated=[];
    for(const skin of ['paper','round','gallery','cabinet','soft','theme']){
      const p=new PluginClass(app,{id:'navigator-cards'});p.savedData.settings={skin};await p.loadSettings();migrated.push([p.settings.skin,p.settings.colorStyle]);
    }
    const p=new PluginClass(app,{id:'navigator-cards'});p.savedData.settings={skin:'cabinet',colorStyle:'blue'};await p.loadSettings();migrated.push([p.settings.skin,p.settings.colorStyle]);
    const q=new PluginClass(app,{id:'navigator-cards'});q.savedData.settings={skin:'invalid',colorStyle:'invalid'};await q.loadSettings();migrated.push([q.settings.skin,q.settings.colorStyle]);
    return migrated;
  }),[['paper','sage'],['round','sage'],['gallery','sage'],['cabinet','sage'],['soft','lavender'],['theme','theme'],['cabinet','blue'],['soft','lavender']]);
  await page.evaluate(async()=>{
    plugin.settings.autoRebuild=false;
    await app.vault.createFolder('外观样例');await app.vault.createFolder('外观样例/子目录');
    await app.vault.create('外观样例/阅读.md','# 阅读\n一段正文用于核对形状与颜色分开选择。\n#阅读\n- [ ] 今天写一段文字');
    await app.vault.create('外观样例/记录.md','# 记录\n新的想法。\n#记录');
    plugin.settings.homeReadingHistory=[{path:'外观样例/阅读.md',updated:2,state:{}},{path:'外观样例/记录.md',updated:1,state:{}}];
    await plugin.initializeVault();await plugin.setFolderLayout('cards');await plugin.openCards('外观样例');window.appearanceLeaf=app.workspace.activeLeaf;
  });await settle();
  const metrics=()=>view('.nc-note-row[data-path="外观样例/阅读.md"] .nc-note-card').evaluate(n=>{const c=getComputedStyle(n),r=n.getBoundingClientRect();return {radius:c.borderRadius,shadow:c.boxShadow.replace(/rgba?\([^)]*\)/g,'color'),direction:c.flexDirection,width:r.width,height:r.height};});
  const matrix=[];
  for(const width of [320,1160])for(const dark of [false,true])for(const skin of styles){
    await page.setViewportSize({width,height:950});
    await page.evaluate(async({width,dark,skin})=>{app.isMobile=width<600;document.body.classList.toggle('is-mobile',app.isMobile);document.body.classList.toggle('theme-dark',dark);await plugin.setSkin(skin);await plugin.openCards('外观样例',false,appearanceLeaf);},{width,dark,skin});await settle();
    let geometry;
    for(const color of colors){
      await page.evaluate(color=>plugin.setColorStyle(color),color);await settle();
      assert.equal(await page.evaluate(()=>plugin.settings.skin),skin,'Changing color preserves layout');
      const measured=await metrics();if(geometry)assert.deepEqual(measured,geometry,`Palette cannot change geometry ${skin}/${color}/${width}/${dark}`);geometry=measured;
      assert.equal(await view('.markdown-preview-view').getAttribute('data-nc-color'),color);
      assert.equal(await view('.nc-page').getAttribute('data-nc-skin'),skin);
      assert.equal(await view('nav[aria-label="主要导航"]').getAttribute('data-nc-color'),color);
      const tokens=await view('.markdown-preview-view').evaluate(n=>{const s=getComputedStyle(n);return [s.getPropertyValue('--background-primary').trim(),s.getPropertyValue('--interactive-accent').trim()];});
      const navTokens=await view('nav[aria-label="主要导航"]').evaluate(n=>{const s=getComputedStyle(n);return [s.getPropertyValue('--background-primary').trim(),s.getPropertyValue('--interactive-accent').trim()];});assert.deepEqual(navTokens,tokens);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      matrix.push({width,dark,skin,color});
    }
  }
  console.log("Appearance browser matrix PASS: "+matrix.length+" combinations");
  // Geometry choices are real, while all six retain the same selected color.
  const geometry=[];
  for(const skin of styles){await page.evaluate(skin=>plugin.setSkin(skin),skin);await settle();geometry.push(await metrics());assert.equal(await page.evaluate(()=>plugin.settings.colorStyle),'blue');}
  assert.equal(geometry[0].radius,'2px');assert.equal(geometry[1].radius,'10px');assert.equal(geometry[2].radius,'0px');assert.equal(geometry[3].direction,'row');assert.equal(geometry[4].radius,'23px');
  await view('.nc-display-button').click();
  let menu=page.getByRole('dialog',{name:'显示选项',exact:true});
  assert.equal(await menu.getByRole('combobox',{name:'颜色风格',exact:true}).locator('option').count(),5);
  assert.equal(await menu.getByRole('combobox',{name:'UI 风格',exact:true}).locator('option').count(),6);
  await menu.getByRole('combobox',{name:'颜色风格',exact:true}).selectOption('sand');await settle();
  assert.equal(await page.evaluate(()=>plugin.settings.skin),'theme');
  await view('.nc-display-button').click();await page.getByRole('dialog',{name:'显示选项',exact:true}).getByRole('combobox',{name:'UI 风格',exact:true}).selectOption('gallery');await settle();
  assert.equal(await page.evaluate(()=>plugin.savedData.settings.colorStyle),'sand');assert.equal(await page.evaluate(()=>plugin.savedData.settings.skin),'gallery');
  await page.evaluate(()=>{plugin.settingsTab.display();document.body.appendChild(plugin.settingsTab.containerEl);plugin.settingsTab.containerEl.id='appearance-settings';});
  const settings=page.locator('#appearance-settings');
  await settings.getByRole('tab',{name:'显示',exact:true}).click();
  const palette=settings.locator('.setting-item').filter({has:page.locator('.setting-item-name',{hasText:'颜色风格'})}).locator('select');
  const ui=settings.locator('.setting-item').filter({has:page.locator('.setting-item-name',{hasText:'UI 风格'})}).locator('select');
  assert.equal(await palette.locator('option').count(),5);assert.equal(await ui.locator('option').count(),6);
  await palette.selectOption('lavender');await settle();assert.equal(await page.evaluate(()=>plugin.settings.skin),'gallery');
  await ui.selectOption('cabinet');await settle();assert.equal(await page.evaluate(()=>plugin.settings.colorStyle),'lavender');await settings.evaluate(n=>n.remove());
  await page.evaluate(()=>plugin.loadSettings());assert.deepEqual(await page.evaluate(()=>[plugin.settings.skin,plugin.settings.colorStyle]),['cabinet','lavender']);
  // The compact home still has four frameless sections in every color/UI pair.
  for(const width of [390,768,1440]){
    await page.setViewportSize({width,height:950});await page.evaluate(width=>{app.isMobile=width<600;document.body.classList.toggle('is-mobile',app.isMobile);document.body.classList.remove('theme-dark');},width);
    for(const skin of styles)for(const color of colors){
      await page.evaluate(async({skin,color})=>{await plugin.setSkin(skin);await plugin.setColorStyle(color);await plugin.openCards('',false,appearanceLeaf);},{skin,color});await settle();await view('.nc-fixed-workbench').waitFor();
      assert.equal(await view('.nc-fixed-section').count(),4);
      assert.equal(await view('.nc-fixed-section').evaluateAll(nodes=>nodes.some(n=>getComputedStyle(n).boxShadow!=='none')),false);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      if(width===390&&skin==='paper'&&color==='sand')await page.screenshot({path:'/tmp/navigator-cards-test/appearance-paper-sand-phone.png',fullPage:true});
      if(width===1440&&skin==='round'&&color==='sage')await page.screenshot({path:'/tmp/navigator-cards-test/appearance-round-sage-desktop.png',fullPage:true});
      await page.evaluate(()=>plugin.workbench.openView('calendar',appearanceLeaf));await settle();await view('.nc-activity-calendar').waitFor();
      assert.equal(await view('.nc-page').getAttribute('data-nc-color'),color);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    }
    console.log('Appearance home/calendar PASS at '+width+'px');
  }
  await page.evaluate(()=>plugin.openOrdinaryFile(app.vault.getAbstractFileByPath('欢迎.md'),appearanceLeaf));
  assert.equal(await view('.markdown-preview-view').getAttribute('data-nc-skin'),null);
  assert.equal(await view('.markdown-preview-view').getAttribute('data-nc-color'),null);
  assert.equal(await view('.nc-appearance').count(),0);
  return {passed:true,cases:['Legacy skins migrate without losing their palette; saved independent choice survives reload','120 browser combinations: six UI styles × five palettes × light/dark × phone/desktop; palettes preserve geometry, UI preserves palette','Settings and display menu expose two independent selectors; navigation inherits chosen colors; ordinary notes stay unstyled','90 compact-home and calendar combinations across phone/tablet/desktop preserve frameless sections and avoid horizontal overflow'],matrixCount:matrix.length};
};
