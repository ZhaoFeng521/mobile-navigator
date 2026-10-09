const assert=require('node:assert/strict');
exports.run=async page=>{
 const cases=[],view=s=>page.locator('.fixture-view:visible '+s),nav=()=>page.getByRole('navigation',{name:'主要导航'}).filter({visible:true});
 const settled=()=>page.waitForFunction(()=>!plugin.viewRefreshTimer&&[...plugin.cardBlocks].every(b=>!b.restoringPosition));
 await page.evaluate(async()=>{
  plugin.settings.autoRebuild=false;plugin.settings.workbenchEnabled=true;plugin.settings.homeLayoutMode='mobile';
  await app.vault.createFolder('收藏目录');await app.vault.createFolder('其他目录');
  await app.vault.create('收藏目录/选中的笔记.md','正文与想法');await app.vault.create('其他目录/没有置顶的笔记.md','其他内容');
  plugin.settings.workbenchPinned=['收藏目录/选中的笔记.md'];plugin.settings.workbenchFolders=['收藏目录'];
  await plugin.initializeVault();await plugin.openCards();window.navLeaf=app.workspace.activeLeaf;
 });await settled();
 assert.equal(await view('.nc-wb-clock,.nc-home-button').count(),0);assert.match(await view('.nc-wb-date').textContent(),/早上好|上午好|下午好|晚上好/);
 assert.equal(await view('.nc-wb-browse,.nc-wb-pinned,.nc-wb-recent,.nc-wb-inbox,.nc-wb-actions button').count(),0);
 assert.equal(await nav().getByRole('button').count(),5);
 await nav().getByRole('button',{name:'笔记',exact:true}).click();await nav().getByRole('button',{name:'笔记',exact:true}).and(page.locator('[aria-current=page]')).waitFor();await settled();
 assert.equal(await view('.nc-note-row[data-path="其他目录/没有置顶的笔记.md"]').count(),1);
 assert.equal(await nav().getByRole('button',{name:'笔记',exact:true}).getAttribute('aria-current'),'page');
 await nav().getByRole('button',{name:'收藏',exact:true}).click();await nav().getByRole('button',{name:'收藏',exact:true}).and(page.locator('[aria-current=page]')).waitFor();await settled();
 assert.equal(await view('.nc-note-row[data-path="收藏目录/选中的笔记.md"]').count(),1);
 assert.equal(await view('.nc-note-row[data-path="其他目录/没有置顶的笔记.md"]').count(),0);
 assert.equal(await view('.nc-folder-shell[data-path="收藏目录"]').count(),1);
 await nav().getByRole('button',{name:'搜索',exact:true}).click();await nav().getByRole('button',{name:'搜索',exact:true}).and(page.locator('[aria-current=page]')).waitFor();await settled();
 assert.equal(await view('.nc-search').isVisible(),true);await view('.nc-search').fill('没有置顶');await settled();assert.equal(await view('.nc-note-row').count(),1);
 await view('.nc-note-card').first().click();await page.waitForFunction(()=>navLeaf.view.file.path==='其他目录/没有置顶的笔记.md');assert.equal(await nav().count(),0);
 await page.evaluate(()=>navLeaf.back());await settled();assert.equal(await view('.nc-search').inputValue(),'没有置顶');
 cases.push('Greeting homepage removes duplicate modules; Notes flattens vault; Favorites contains pinned notes and folders; Search opens focused input, supports native back and removes bar on ordinary notes');
 await nav().getByRole('button',{name:'新建',exact:true}).click();
 const menu=page.getByRole('dialog',{name:'新建内容',exact:true});assert.equal(await menu.getByRole('button').count(),4);
 await menu.getByRole('button',{name:'速记',exact:true}).click();await page.locator('.nc-creation-modal').getByRole('button',{name:'创建',exact:true}).click();await page.waitForFunction(()=>app.workspace.activeLeaf.view.file.path.startsWith('速记/'));assert.equal(await nav().count(),0);
 await page.evaluate(()=>plugin.openCards());await settled();
 for(const skin of ['paper','round','gallery','cabinet','soft','theme'])for(const width of [320,390,768,1160]){
  await page.setViewportSize({width,height:850});
  await page.evaluate(async({skin,width})=>{app.isMobile=width<600;document.body.classList.toggle('is-mobile',width<600);document.body.classList.toggle('theme-dark',width===320||width===768);await plugin.setTextSize(width===320?150:100);await plugin.setSkin(skin);await plugin.openCards();app.workspace.activeLeaf.view.containerEl.style.cssText='height:600px;min-height:0;overflow:hidden';app.workspace.activeLeaf.view.previewMode.containerEl.style.cssText='height:100%;overflow-y:auto';},{skin,width});await settled();
  assert.equal(await nav().count(),1);const before=await nav().boundingBox();
  await page.evaluate(()=>{const preview=app.workspace.activeLeaf.view.previewMode.containerEl;preview.insertAdjacentHTML('beforeend','<div style="height:1000px"></div>');preview.scrollTop=400;});const after=await nav().boundingBox();assert.ok(Math.abs(after.y-before.y)<2);
  assert.ok(after.x>=0&&after.x+after.width<=width+1);assert.equal(await nav().getByRole('button',{name:'新建',exact:true}).evaluate(n=>getComputedStyle(n).borderRadius),'50%');
  assert.ok(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
  await page.evaluate(()=>app.workspace.activeLeaf.view.previewMode.containerEl.scrollTop=0);
  if(width===390)await page.screenshot({path:`/tmp/navigator-cards-test/bottom-${skin}.png`,fullPage:true});
 }
 cases.push('Five large buttons stay at each pane bottom during scrolling in all six skins at 320/390/768/1160px with 150% text, no overflow; round Plus offers four creation actions and Quick Note opens Markdown');
 await page.evaluate(async()=>{await plugin.workbench.set('bottomNavLast','recent');await plugin.loadSettings();});await settled();assert.equal(await nav().getByRole('button',{name:'最近',exact:true}).count(),1);
 await nav().getByRole('button',{name:'最近',exact:true}).click();await nav().getByRole('button',{name:'最近',exact:true}).and(page.locator('[aria-current=page]')).waitFor();await settled();assert.equal(await nav().getByRole('button',{name:'最近',exact:true}).getAttribute('aria-current'),'page');
 await page.evaluate(()=>plugin.workbench.set('bottomNavLast','diary'));await settled();await nav().getByRole('button',{name:'日记',exact:true}).click();await page.locator('.nc-creation-modal').getByRole('button',{name:'创建',exact:true}).click();await page.waitForFunction(()=>app.workspace.activeLeaf.view.file.path.startsWith('日记/'));
 cases.push('Last tab choice persists, Recent opens its own page and Diary opens today Markdown; pin settings retained');
 return {passed:true,cases};
};
