const assert = require('node:assert/strict');
exports.run = async page => {
  const cases = [];
  const visible = selector => page.locator('.fixture-view:visible ' + selector);
  const home = async () => { await page.evaluate(async()=>{ plugin.homeStates.delete(app.workspace.activeLeaf); await plugin.openCards(); }); await visible('.nc-workbench').waitFor(); };
  await page.evaluate(async()=>{
    plugin.settings.autoRebuild=false;
    await plugin.initializeVault(); await plugin.openCards();
    window.homeLeaf=app.workspace.activeLeaf;window.leavesAtStart=app.workspace.leaves.length;
    window.originalWelcome=app.vault.getAbstractFileByPath('欢迎.md').content;
  });
  assert.equal(await visible('.nc-workbench').count(),1);
  assert.deepEqual(await visible('.nc-wb-actions button').allTextContents(),['写日记今天的记录','速记捕捉灵感','新建笔记开始新的内容','继续上次回到阅读位置']);
  assert.equal(await visible('.nc-quick-filters').isVisible(),false);
  assert.deepEqual(await visible('.nc-wb-section').evaluateAll(nodes=>nodes.map(n=>n.dataset.module)),['browse','recent','shortcuts','pinned','plugins','inbox']);
  cases.push('default workbench, independent main/sidebar stacks, four browsing tiles and useful empty states');

  // Concurrent diary opening uses one local date file and never rewrites it.
  const diary=await page.evaluate(async()=>{
    plugin.settings.diaryFolder='日志/2026'; plugin.settings.diaryTemplate='# {{date}} {{weekday}}\n{{time}}\n\n## 计划\n- [ ] 阅读\n';
    const date=new Date(2026,9,4,8,9), results=await Promise.all([plugin.workbench.diary(date,homeLeaf),plugin.workbench.diary(date,homeLeaf)]);
    const first=results[0];const template=first.content; await app.vault.modify(first,template+'\n我写下的内容');
    const writes=app.vault.writes; const again=await plugin.workbench.diary(date,homeLeaf);
    const next=await plugin.workbench.diary(new Date(2026,9,5,0,1),homeLeaf);
    return {same:results[0]===results[1]&&again===first,template,retained:first.content.endsWith('我写下的内容'),writes:app.vault.writes-writes,first:first.path,next:next.path,mode:openedMode};
  });
  assert.deepEqual({...diary,template:undefined},{same:true,template:undefined,retained:true,writes:1,first:'日志/2026/2026-10-04.md',next:'日志/2026/2026-10-05.md',mode:'source'});
  assert.match(diary.template,/# 2026-10-04 星期日\n08:09/);
  assert.ok(!diary.template.includes('{{'));
  cases.push('same-day and concurrent diary reuse; next-day creation; local date and template substitutions');

  const safety=await page.evaluate(async()=>{
    const failures=[]; const error=async fn=>{try{await fn();return false;}catch{return true;}};
    for(const folder of ['../越界','/绝对路径','a//b','a\\b','a:*']){plugin.settings.diaryFolder=folder; failures.push(await error(()=>plugin.workbench.diary(new Date(2026,9,7),homeLeaf)));}
    plugin.settings.diaryFolder='欢迎.md/下级';failures.push(await error(()=>plugin.workbench.diary(new Date(2026,9,7),homeLeaf)));
    await app.vault.createFolder('阻塞');await app.vault.createFolder('阻塞/2026-10-07.md');
    plugin.settings.diaryFolder='阻塞';failures.push(await error(()=>plugin.workbench.diary(new Date(2026,9,7),homeLeaf)));
    const originalHome=app.vault.getAbstractFileByPath('Home.md').content;
    plugin.settings.diaryFolder=''; const originalName=plugin.settings.homeFileName;plugin.settings.homeFileName='2026-10-07';
    failures.push(await error(()=>plugin.workbench.diary(new Date(2026,9,7),homeLeaf)));plugin.settings.homeFileName=originalName;
    plugin.settings.diaryFolder='日志/2026';plugin.settings.quickNoteFolder='捕捉/收件箱';
    failures.push(await error(()=>plugin.workbench.capture('', '   ')));
    for(const title of ['../危险','a/b','a:*','a'.repeat(101)])failures.push(await error(()=>plugin.workbench.capture(title,'不可写')));
    const one=await plugin.workbench.capture('想法','第一条',new Date(2026,9,4,9,30));
    const two=await plugin.workbench.capture('想法','第二条',new Date(2026,9,4,9,30));
    const p=plugin.workbench.capture('', '并发第一条',new Date(2026,9,4,9,31));failures.push(await error(()=>plugin.workbench.capture('', '并发第二条')));await p;
    const create=app.vault.create;app.vault.create=async()=>{throw new Error('模拟磁盘写入失败');};failures.push(await error(()=>plugin.workbench.capture('失败测试','正文')));app.vault.create=create;
    const recovered=await plugin.workbench.capture('恢复测试','恢复正文');
    return {failures,one:one.path,two:two.path,bodies:[one.content,two.content],recovered:!!recovered,untouched:app.vault.getAbstractFileByPath('欢迎.md').content===originalWelcome&&app.vault.getAbstractFileByPath('Home.md').content===originalHome,escaped:!!app.vault.getAbstractFileByPath('越界')};
  });
  assert.ok(safety.failures.every(Boolean));assert.equal(safety.one,'捕捉/收件箱/想法.md');assert.equal(safety.two,'捕捉/收件箱/想法-2.md');assert.match(safety.bodies[0],/第一条/);assert.match(safety.bodies[1],/第二条/);assert.ok(safety.recovered&&safety.untouched&&!safety.escaped);
  cases.push('nested destinations, invalid paths, collisions and disk failure; no overwrites; quick-note duplicate and concurrent submission guards');

  await home();
  await visible('.nc-wb-actions').getByRole('button',{name:'速记',exact:true}).click();
  await page.waitForFunction(()=>app.workspace.activeLeaf.view.file.path.startsWith('捕捉/收件箱/速记 '));
  assert.equal(await page.getByRole('dialog',{name:'速记',exact:true}).count(),0);
  assert.equal(await page.evaluate(()=>openedMode),'source');
  const quick = await page.evaluate(async()=>{
    const one=app.workspace.activeLeaf.view.file; await app.vault.modify(one,'直接编辑的速记正文');
    const now=new Date(2026,9,5,12,30);
    const [first,same]=await Promise.all([plugin.workbench.quickNote(homeLeaf,now),plugin.workbench.quickNote(homeLeaf,now)]);
    const next=await plugin.workbench.quickNote(homeLeaf,now);
    const create=app.vault.create;app.vault.create=async()=>{throw new Error('磁盘异常');};
    let failed=false;try{await plugin.workbench.quickNote(homeLeaf,now);}catch{failed=true;}app.vault.create=create;
    const retry=await plugin.workbench.quickNote(homeLeaf,now);
    return {concurrent:first===same,unique:first.path!==next.path,empty:first.content==='',retained:one.content,failed,retry:!!retry,mode:openedMode};
  });
  assert.deepEqual(quick,{concurrent:true,unique:true,empty:true,retained:'直接编辑的速记正文',failed:true,retry:true,mode:'source'});
  cases.push('quick-note directly opens an editable MD file; concurrent click guard, collision avoidance and write failure recovery');

  // Each browsing entry is a persistent Markdown page; returning must stay here.
  await home();
  await visible('.nc-wb-browser-grid').getByRole('button',{name:'PDF 文档',exact:true}).click();
  await page.waitForFunction(()=>app.workspace.activeLeaf.view.file.path==='PDF 文档导航.md');
  assert.equal(await visible('.nc-note-row').count(),1);assert.equal(await visible('.nc-workbench').count(),0);
  await visible('.nc-note-card').click();await page.waitForFunction(()=>app.workspace.activeLeaf.view.file.path==='生活/旅行/行程.pdf');
  await page.evaluate(()=>homeLeaf.back());await visible('.nc-view-title').filter({hasText:'PDF 文档'}).waitFor();
  assert.equal(await page.evaluate(()=>app.workspace.activeLeaf.view.file.path),'PDF 文档导航.md');
  await page.evaluate(async()=>{await app.vault.modify(app.vault.getAbstractFileByPath('欢迎.md'),'实时更新正文');await plugin.refreshMarkdownViews();});
  await visible('.nc-view-title').filter({hasText:'PDF 文档'}).waitFor();assert.equal(await visible('.nc-note-row').count(),1);
  await visible('.nc-home-button').click();await visible('.nc-workbench').waitFor();
  assert.deepEqual(await page.evaluate(()=>homeLeaf.history.backHistory),[]);
  await home();await visible('.nc-wb-browser-grid').getByRole('button',{name:'MD 笔记',exact:true}).click();
  await page.waitForFunction(()=>app.workspace.activeLeaf.view.file.path==='MD 笔记导航.md');
  assert.ok((await visible('.nc-note-row').evaluateAll(rows=>rows.map(r=>r.dataset.path))).every(path=>path.endsWith('.md')&&!path.endsWith('导航.md')&&path!=='Home.md'));
  const count=await visible('.nc-note-row').count();
  await page.evaluate(async()=>{plugin.homeStates=new WeakMap();await homeLeaf.view.previewMode.rerender(true);});
  assert.equal(await visible('.nc-note-row').count(),count);assert.equal(await visible('.nc-workbench').count(),0);
  await page.evaluate(()=>plugin.workbench.openView('canvas',homeLeaf));assert.equal(await visible('.nc-workbench').count(),0);
  await page.evaluate(()=>plugin.workbench.openView('all',homeLeaf));assert.ok(await visible('.nc-folder-shell').count());
  // A same-name ordinary note is preserved; navigation gets a safe new name.
  await page.evaluate(async()=>{await app.vault.create('最近导航.md','个人笔记不能覆盖');await plugin.workbench.openView('recent',homeLeaf);});
  assert.equal(await page.evaluate(()=>app.workspace.activeLeaf.view.file.path),'最近导航-2.md');
  assert.equal(await page.evaluate(()=>app.vault.getAbstractFileByPath('最近导航.md').content),'个人笔记不能覆盖');
  await page.evaluate(async()=>{await plugin.rebuildAll();await homeLeaf.view.previewMode.rerender(true);});
  assert.equal(await visible('.nc-view-title').textContent(),'最近');
  assert.equal(await page.evaluate(()=>app.workspace.leaves.length),await page.evaluate(()=>leavesAtStart));
  cases.push('independent MD/PDF/Canvas/recent/folder navigation files; back and live refresh preserve category; rebuild and filename collision safety');

  await home();
  await visible('.nc-search-toggle').click();await visible('.nc-search').fill('行程');
  await visible('.nc-note-row[data-path="生活/旅行/行程.pdf"]').waitFor();assert.equal(await visible('.nc-workbench').count(),0);
  await visible('.nc-search').fill('隐藏模板');await visible('.nc-note-row').waitFor({state:'hidden'});
  await visible('.nc-search-row').getByRole('button',{name:'关闭搜索',exact:true}).click();await visible('.nc-workbench').waitFor();
  // Change a filter while a preview is pending: no stale dashboard can append.
  await page.evaluate(async()=>{
    const prepare=plugin.prepareNotePreviews;plugin.prepareNotePreviews=async(...args)=>{await new Promise(r=>setTimeout(r,80));return prepare.apply(plugin,args);};
    window.pendingRender=[...plugin.cardBlocks][0].render();
  });
  await visible('.nc-search-toggle').click();await visible('.nc-search').fill('行程');
  await page.evaluate(async()=>{await pendingRender;await new Promise(r=>setTimeout(r,110));});
  assert.equal(await visible('.nc-workbench').count(),0);assert.equal(await visible('.nc-note-row').count(),1);
  await page.evaluate(()=>{delete plugin.prepareNotePreviews;});
  cases.push('global workbench search respects exclusions; asynchronous preview race cannot replace active search');

  await page.evaluate(async()=>{
    app.commands.commands={'example:open':{id:'example:open',name:'示例任务'}};
    const exec=app.commands.executeCommandById;app.commands.executeCommandById=id=>id==='example:open'?(window.commandExecuted=id,true):exec(id);
    plugin.settings.workbenchPinned=['科研/概述.md','templates/模板.md'];plugin.settings.workbenchFolders=['生活','templates'];
    plugin.settings.workbenchCommands=[{id:'example:open',name:'任务',icon:'check-square'}];
    await plugin.saveSettings();
  });
  await home();assert.equal(await visible('.nc-wb-pinned .nc-note-row').count(),1);
  assert.equal(await visible('.nc-wb-shortcuts').getByRole('button',{name:'templates',exact:true}).count(),0);
  await visible('.nc-wb-plugins').getByRole('button',{name:'任务',exact:true}).click();assert.equal(await page.evaluate(()=>commandExecuted),'example:open');
  await page.evaluate(()=>{app.commands.commands={};});await home();assert.equal(await visible('.nc-wb-plugins').getByRole('button',{name:'任务',exact:true}).isDisabled(),true);
  await page.evaluate(async()=>{await app.vault.rename(app.vault.getAbstractFileByPath('科研'),'研究');});
  assert.equal(await page.evaluate(()=>plugin.settings.workbenchPinned[0]),'研究/概述.md');
  await visible('.nc-wb-footer').click();const custom=page.getByRole('dialog',{name:'自定义工作台',exact:true});await custom.waitFor();
  await custom.getByRole('checkbox',{name:'快捷入口',exact:true}).uncheck();
  await custom.getByRole('button',{name:'上移最近编辑',exact:true}).click();
  await custom.getByRole('button',{name:'保存',exact:true}).click();await custom.waitFor({state:'hidden'});
  await page.waitForFunction(()=>plugin.savedData.settings.workbenchModules[0]==='recent'&&!plugin.savedData.settings.workbenchModules.includes('shortcuts'));
  await home();assert.equal(await visible('.nc-wb-shortcuts').count(),0);
  cases.push('pinned notes and folders respect hidden rules and rename; installed command availability; module ordering and persistence');

  await page.evaluate(async()=>{const block=[...plugin.cardBlocks][0];block.startSelection(app.vault.getAbstractFileByPath('研究/概述.md'));await block.render();});
  assert.equal(await visible('.nc-workbench').count(),1);assert.equal(await visible('.nc-selection-bar').isVisible(),true);
  assert.ok(await visible('.nc-wb-pinned .nc-selected').count());
  await page.evaluate(()=>[...plugin.cardBlocks][0].endSelection());
  cases.push('workbench selection survives preview refresh without switching to a folder list');

  // Real content and 150% text, phone/tablet/desktop in both themes.
  await page.evaluate(async()=>{plugin.settings.workbenchModules=['browse','shortcuts','recent','pinned','plugins','inbox'];});await home();
  for(const [width,dark,scale] of [[1160,false,100],[768,true,100],[390,false,100],[320,true,150]]){
    await page.setViewportSize({width,height:850});
    await page.evaluate(async({dark,scale,width})=>{document.body.classList.toggle('theme-dark',dark);document.body.classList.toggle('is-mobile',width<600);app.isMobile=width<600;plugin.settings.textSize=scale;await plugin.refreshMarkdownViews();},{dark,scale,width});
    await visible('.nc-workbench').waitFor();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width}px workbench overflow`);
    const bounds=await visible('.nc-wb-tile').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>{const r=n.getBoundingClientRect();return {w:r.width,h:r.height,over:n.scrollWidth>n.clientWidth+1};}));
    assert.ok(bounds.every(b=>b.w>60&&b.h>=44&&!b.over),`${width}px tiles fit and retain touch targets`);
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.screenshot({path:`/tmp/navigator-cards-test/workbench-${width}.png`,fullPage:true});
  }
  cases.push('320/390/768/1160px workbench, dark/light themes, 150% text and touch targets');
  await page.evaluate(async()=>{app.isMobile=false;document.body.classList.remove('is-mobile');plugin.settings.textSize=100;});
  await page.setViewportSize({width:1160,height:850});
  await page.evaluate(()=>{
    document.getElementById('views').hidden=true;plugin.cardsSettings.display();const root=plugin.cardsSettings.containerEl;root.id='workbench-settings';document.body.appendChild(root);
  });
  const settings=page.locator('#workbench-settings'),row=name=>settings.locator('.setting-item').filter({has:page.locator('.setting-item-name',{hasText:new RegExp('^'+name+'$')})});
  assert.equal(await row('日记保存文件夹').count(),1);assert.equal(await row('速记保存文件夹').count(),1);
  await row('日记保存文件夹').locator('select').selectOption('生活');await page.waitForFunction(()=>plugin.savedData.settings.diaryFolder==='生活');
  await row('速记保存文件夹').locator('input').fill('我的速记');await row('速记保存文件夹').locator('input').dispatchEvent('change');
  await page.waitForFunction(()=>plugin.savedData.settings.quickNoteFolder==='我的速记');
  await settings.getByRole('button',{name:'打开模板页面',exact:true}).click();
  await page.waitForFunction(()=>app.workspace.activeLeaf.view.file.path===plugin.settings.diaryTemplatePath&&!!plugin.settings.diaryTemplatePath);
  const template = await page.evaluate(async()=>{
    const file=app.vault.getAbstractFileByPath(plugin.settings.diaryTemplatePath),before=file.content;
    await app.vault.modify(file,'# {{date}}\n\n## 我的计划');await plugin.loadSettings();
    const diary=await plugin.workbench.diary(new Date(2026,10,9),homeLeaf);
    return {before,body:diary.content,source:openedMode,folder:plugin.settings.quickNoteFolder};
  });
  assert.match(template.before,/计划/);assert.match(template.body,/2026-11-09/);assert.match(template.body,/我的计划/);assert.equal(template.source,'source');assert.equal(template.folder,'我的速记');
  for(const width of [320,390,1160]){await page.setViewportSize({width,height:850});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width}px writing settings overflow`);}
  cases.push('diary/quick-note folder selectors and editable Markdown template survive save and reload');
  return {passed:true,cases};
};
