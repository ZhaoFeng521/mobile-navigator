const assert = require('node:assert/strict');
exports.run = async page => {
  const cases = [], view = selector => page.locator('.fixture-view:visible '+selector);
  const row = name => view(`.nc-note-row[data-path="卡片样例/${name}.md"]`);
  await page.evaluate(async()=>{
    plugin.settings.autoRebuild=false;
    await app.vault.createFolder('卡片样例');await app.vault.createFolder('卡片样例/attachments');await app.vault.createFolder('卡片样例/阅读计划');
    const images=[['fruit',360,280,'#e9c873','柠檬与阳光'],['mountain',400,220,'#96bab9','远山与湖泊'],['garden',280,400,'#94b79c','花园散步']];
    for(const [name,w,h,color,title] of images) await app.vault.create(`卡片样例/attachments/${name}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="#f6efe1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><circle cx="${w*.7}" cy="${h*.32}" r="${w*.18}" fill="${color}"/><path d="M0 ${h*.8} Q${w*.4} ${h*.4} ${w} ${h*.7} V${h} H0Z" fill="${color}" opacity=".5"/><text x="20" y="${h-24}" font-size="20" fill="#394d45">${title}</text></svg>`);
    const resolve=app.metadataCache.getFirstLinkpathDest;
    app.metadataCache.getFirstLinkpathDest=(target,source)=>resolve(target,source)||app.vault.getAbstractFileByPath('卡片样例/'+target)||app.vault.getAbstractFileByPath('卡片样例/attachments/'+target);
    app.vault.getResourcePath=file=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(file.content);
    const long='慢下来观察日常中的细节，把阅读和思考留在文字里。记录今天的灵感与收获，留出一点空间，让新的想法继续生长。';
    await app.vault.create('卡片样例/01 柠檬与阳光.md','![[fruit.svg]]\n![[mountain.svg]]\n## 周末的购物清单\n\n- [ ] 柠檬与水果\n- [x] 整理书桌\n\n'+long.repeat(9));
    await app.vault.create('卡片样例/02 阅读笔记.md','## 读书与思考\n\n'+long.repeat(8)+'\n\n## 下次继续\n回到文字，回到生活。');
    await app.vault.create('卡片样例/03 山间旅行.md','![湖泊](attachments/mountain.svg)\n\n清晨的远山、柔和的光和安静的湖面。\n\n'+long.repeat(2));
    await app.vault.create('卡片样例/04 '+ '这是一个非常长的标题需要完整信息也需要在两行内自然省略'.repeat(2)+'.md','![[garden.svg]]\n\n'+long.repeat(5));
    await app.vault.create('卡片样例/05 随手记.md','今天读了一本喜欢的书。');
    await app.vault.create('卡片样例/06 日常计划.md','## 今天\n- [ ] 阅读三十分钟\n- [ ] 散步\n- [x] 整理笔记\n\n## 晚间回顾\n'+long);
    await app.vault.create('卡片样例/07 资料.pdf','pdf');await app.vault.create('卡片样例/08 想法.canvas','{"nodes":[]}');
    await plugin.initializeVault();await plugin.setFolderLayout('cards');await plugin.openCards('卡片样例');window.cardLeaf=app.workspace.activeLeaf;window.startLeaves=app.workspace.leaves.length;
  });
  const settled=async()=>{
    await page.waitForFunction(()=>!plugin.viewRefreshTimer && [...plugin.cardBlocks].every(block=>!block.restoringPosition));
    await page.waitForFunction(()=>{
      const grid=document.querySelector('.fixture-view:not([style*="display: none"]) .nc-layout-cards');if(!grid)return false;
      const s=getComputedStyle(grid),unit=parseFloat(s.gridAutoRows),gap=parseFloat(s.rowGap);
      return [...grid.children].every(n=>n.style.gridRowEnd===`span ${Math.ceil((n.querySelector('.nc-note-card,.nc-folder-card').getBoundingClientRect().height+gap)/(unit+gap))}`);
    });
  };
  await settled();await row('01 柠檬与阳光').locator('img').waitFor();
  assert.equal(await row('01 柠檬与阳光').locator('img').count(),1);
  assert.ok(decodeURIComponent(await row('01 柠檬与阳光').locator('img').getAttribute('src')).includes('柠檬与阳光'));
  assert.equal(await row('02 阅读笔记').locator('.nc-card-cover').count(),0);
  const summary=await row('01 柠檬与阳光').locator('.nc-card-summary').textContent();assert.ok(summary.length>180);assert.match(summary,/☐ 柠檬与水果\n☑ 整理书桌/);assert.ok(!summary.includes('[['));
  assert.equal(await view('.nc-list-images,.nc-note-preview').count(),0);
  cases.push('separate third view; only first image above title; longer multiline body with readable tasks; no empty image frame for text notes');

  const metrics=[];
  for(const width of [320,390,768,1160]) for(const size of ['small','medium','large']) {
    await page.setViewportSize({width,height:900});
    await page.evaluate(async({width,size})=>{app.isMobile=width<600;document.body.classList.toggle('is-mobile',width<600);document.body.classList.toggle('theme-dark',width===320||width===768);await plugin.setCardSize(size);await plugin.setTextSize(width===320?150:100);await plugin.refreshMarkdownViews();},{width,size});
    await settled();await page.waitForFunction(()=>!plugin.viewRefreshTimer);
    const result=await view('.nc-layout-cards').evaluate(grid=>{
      const cards=[...grid.querySelectorAll('.nc-note-card,.nc-folder-card')].map(n=>{const r=n.getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};});
      const overlap=cards.some((a,i)=>cards.slice(i+1).some(b=>Math.min(a.right,b.right)>Math.max(a.left,b.left)+1&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)+1));
      return {overflow:document.documentElement.scrollWidth>innerWidth,overlap,columns:getComputedStyle(grid).gridTemplateColumns.split(' ').length,width:cards[1].width};
    });assert.ok(!result.overflow&&!result.overlap,JSON.stringify({width,size,result}));if(width<600)assert.equal(result.columns,size==='large'?1:2);
    const title=await view('.nc-note-row').filter({hasText:'这是一个非常长的标题'}).locator('.nc-note-title').evaluate(n=>({height:n.getBoundingClientRect().height,line:parseFloat(getComputedStyle(n).lineHeight)}));assert.ok(title.height<=title.line*(size==='large'?3:2)+1);
    const geometry=await row('01 柠檬与阳光').evaluate(n=>{const image=n.querySelector('.nc-card-cover').getBoundingClientRect(),title=n.querySelector('.nc-note-title').getBoundingClientRect(),body=n.querySelector('.nc-card-summary').getBoundingClientRect();return {ordered:image.bottom<=title.top&&title.bottom<=body.top,lines:parseInt(getComputedStyle(n.querySelector('.nc-card-summary')).webkitLineClamp)};});assert.ok(geometry.ordered);assert.equal(geometry.lines,{small:6,medium:10,large:14}[size]);
    metrics.push({viewport:width,size,...result});
    if(size==='medium'||width===390)await page.screenshot({path:`/tmp/navigator-cards-test/card-view-${width}-${size}.png`,fullPage:true});
  }
  cases.push('content-height masonry has no overlapping cards at 320/390/768/1160px across all sizes, dark/light and 150% text; titles clamp and cover precedes content');
  await page.setViewportSize({width:390,height:900});await page.evaluate(async()=>{plugin.settings.iconSize='small';await plugin.setCardSize('medium');await plugin.setTextSize(100);await plugin.refreshMarkdownViews();});await settled();
  await view('.nc-display-button').click();const menu=page.getByRole('dialog',{name:'显示选项',exact:true});
  assert.equal(await menu.getByRole('button',{name:'卡片视图',exact:true}).count(),1);assert.equal(await menu.getByRole('group',{name:'卡片大小',exact:true}).count(),1);
  await menu.getByRole('group',{name:'卡片大小',exact:true}).getByRole('button',{name:'小',exact:true}).click();await page.waitForFunction(()=>plugin.savedData.settings.cardSize==='small');
  assert.equal(await page.evaluate(()=>plugin.settings.iconSize),'small');
  await page.evaluate(async()=>{await plugin.loadSettings();await plugin.refreshMarkdownViews();});await settled();assert.equal(await page.evaluate(()=>plugin.settings.folderLayout),'cards');
  await row('05 随手记').scrollIntoViewIfNeeded();
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  await row('05 随手记').locator('.nc-note-card').click({button:'right'});await page.getByRole('dialog',{name:'文件操作',exact:true}).waitFor();await page.getByRole('dialog',{name:'文件操作',exact:true}).getByRole('button',{name:'置顶笔记',exact:true}).click();await page.waitForFunction(()=>plugin.settings.workbenchPinned.includes('卡片样例/05 随手记.md'));await settled();
  await row('05 随手记').locator('.nc-note-card').click();await page.waitForFunction(()=>app.workspace.activeLeaf.view.file.path==='卡片样例/05 随手记.md');assert.equal(await page.evaluate(()=>app.workspace.leaves.length),await page.evaluate(()=>startLeaves));await page.evaluate(()=>cardLeaf.back());await settled();
  await page.evaluate(()=>[...plugin.cardBlocks][0].startSelection(app.vault.getAbstractFileByPath('卡片样例/05 随手记.md')));assert.ok(await row('05 随手记').locator('.nc-selected').count());await page.evaluate(()=>[...plugin.cardBlocks][0].endSelection());
  cases.push('display menu and size persistence, right-click pin, selection, same-tab note opening and back navigation continue working');

  await page.evaluate(async()=>{await app.vault.modify(app.vault.getAbstractFileByPath('卡片样例/01 柠檬与阳光.md'),'![[garden.svg]]\n更新后的正文');await plugin.refreshMarkdownViews();});await settled();
  assert.ok(decodeURIComponent(await row('01 柠檬与阳光').locator('img').getAttribute('src')).includes('花园散步'));assert.equal(await row('01 柠檬与阳光').locator('.nc-card-summary').textContent(),'更新后的正文');
  await row('01 柠檬与阳光').locator('img').evaluate(img=>img.dispatchEvent(new Event('error')));await page.waitForFunction(()=>!document.querySelector('.nc-note-row[data-path="卡片样例/01 柠檬与阳光.md"] .nc-card-cover'));
  await page.evaluate(async()=>{await plugin.setFolderLayout('vertical');await plugin.refreshMarkdownViews();});await view('.nc-layout-vertical').waitFor();assert.equal(await view('.nc-card-cover,.nc-card-summary').count(),0);assert.ok(await view('.nc-list-summary').count());
  await page.evaluate(async()=>{await plugin.setFolderLayout('horizontal');await plugin.refreshMarkdownViews();});await view('.nc-layout-horizontal').waitFor();assert.ok(await view('.nc-note-preview').count());assert.equal(await view('.nc-card-summary').count(),0);
  cases.push('live edits invalidate first image and body; broken cover collapses; list and icon presentations retain their existing behavior');
  await page.evaluate(async()=>{await plugin.setFolderLayout('cards');await plugin.setCardSize('medium');await plugin.refreshMarkdownViews();});await settled();
  await page.evaluate(()=>{const block=[...plugin.cardBlocks][0];window.cachedCards=block.contentEl;window.cachedParent=cachedCards.parentElement;block.unload();cachedCards.remove();});
  await page.setViewportSize({width:320,height:900});await page.evaluate(()=>cachedParent.appendChild(cachedCards));await settled();
  assert.ok(await view('.nc-layout-cards').count());
  await page.evaluate(async()=>{await plugin.openOrdinaryFile(app.vault.getAbstractFileByPath('欢迎.md'),null,false,cardLeaf);});
  assert.equal(await page.evaluate(()=>plugin.cardLayoutControllers.size),0);
  cases.push('off-screen cached Markdown cards recalculate after reattachment and resizing; observers are released when the preview is replaced');
  await page.evaluate(()=>{document.getElementById('views').hidden=true;plugin.cardsSettings.display();const root=plugin.cardsSettings.containerEl;root.id='card-settings';document.body.appendChild(root);});
  const settings=page.locator('#card-settings');await settings.getByRole('tab',{name:'显示',exact:true}).click();
  const setting=name=>settings.locator('.setting-item').filter({has:page.locator('.setting-item-name',{hasText:new RegExp('^'+name+'$')})});
  await setting('浏览视图').locator('select').selectOption('cards');await setting('卡片视图大小').locator('select').selectOption('large');await page.waitForFunction(()=>plugin.savedData.settings.folderLayout==='cards'&&plugin.savedData.settings.cardSize==='large');
  assert.equal(await setting('图标视图大小').locator('select').inputValue(),'small');
  cases.push('plugin settings expose third view and independent large/medium/small card size');
  return {passed:true,cases,metrics,screenshots:'/tmp/navigator-cards-test/card-view-*.png'};
};
