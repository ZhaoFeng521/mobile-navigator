const assert = require('node:assert/strict');
exports.run = async page => {
  const cases = [], visible = selector => page.locator('.fixture-view:visible ' + selector);
  const home = async () => { await page.evaluate(async()=>{plugin.homeStates.delete(app.workspace.activeLeaf);await plugin.openCards();});await visible('.nc-workbench').waitFor(); };
  const dialog = title => page.getByRole('dialog',{name:title,exact:true});
  await page.evaluate(async()=>{plugin.settings.autoRebuild=false;await plugin.initializeVault();await plugin.openCards();window.configLeaf=app.workspace.activeLeaf;});
  await visible('.nc-wb-shortcuts .nc-wb-customize').first().click();
  const shortcuts=dialog('快捷入口自定义');await shortcuts.waitFor();
  assert.equal(await shortcuts.getByRole('checkbox').count(),3);
  assert.equal(await shortcuts.getByText('插件快捷入口',{exact:true}).count(),0);
  await shortcuts.getByRole('checkbox',{name:'随机回顾',exact:true}).uncheck();
  await shortcuts.getByRole('button',{name:'保存',exact:true}).click();await shortcuts.waitFor({state:'hidden'});await home();
  assert.equal(await visible('.nc-wb-shortcuts').getByRole('button',{name:'随机回顾',exact:true}).count(),0);
  await visible('.nc-wb-footer').click();const modules=dialog('自定义工作台');await modules.waitFor();
  assert.equal(await modules.getByRole('checkbox').count(),6);assert.equal(await modules.locator('input[type="search"],textarea,select').count(),0);
  await modules.getByRole('button',{name:'取消',exact:true}).click();
  cases.push('shortcut customization and module customization show only their own controls; shortcut hiding persists');

  await visible('.nc-wb-pinned').getByRole('button',{name:'添加置顶笔记',exact:true}).click();
  const pinned=dialog('置顶笔记');await pinned.waitFor();
  assert.equal(await pinned.getByRole('checkbox').count(),0);assert.equal(await pinned.locator('select,textarea').count(),0);
  await pinned.getByRole('button',{name:'搜索并添加笔记',exact:true}).click();
  const notes=dialog('搜索笔记');await notes.getByRole('searchbox').fill('科研 概述');
  await notes.locator('.nc-wb-search-result').filter({hasText:'科研/概述.md'}).click();await notes.waitFor({state:'hidden'});
  await pinned.getByRole('button',{name:'搜索并添加笔记',exact:true}).click();await notes.getByRole('searchbox').fill('隐藏模板');
  assert.equal(await notes.locator('.nc-wb-search-result').count(),0);await notes.getByRole('button',{name:'取消',exact:true}).click();
  await pinned.getByRole('button',{name:'保存',exact:true}).click();await pinned.waitFor({state:'hidden'});await home();
  await visible('.nc-wb-pinned .nc-note-row[data-path="科研/概述.md"]').waitFor();
  await page.waitForFunction(()=>!plugin.viewRefreshTimer);
  const note=visible('.nc-wb-pinned .nc-note-card');
  await note.dispatchEvent('pointerdown',{pointerType:'touch',isPrimary:true,clientX:20,clientY:20});
  const menu=dialog('文件操作');await menu.getByRole('button',{name:'取消置顶笔记',exact:true}).waitFor();
  await note.dispatchEvent('pointerup',{pointerType:'touch',isPrimary:true});
  await menu.getByRole('button',{name:'取消置顶笔记',exact:true}).click();
  await page.waitForFunction(()=>!plugin.settings.workbenchPinned.includes('科研/概述.md'));await home();
  cases.push('note search matches title and path, respects exclusions, saves pin, and touch long press can unpin');

  await visible('.nc-wb-shortcuts').getByRole('button',{name:'添加目录',exact:true}).click();
  const folders=dialog('常用目录');await folders.getByRole('button',{name:'搜索并添加目录',exact:true}).click();
  const folderPicker=dialog('搜索目录');await folderPicker.getByRole('searchbox').fill('生活/旅行');
  await folderPicker.locator('.nc-wb-search-result').filter({hasText:'生活/旅行'}).click();await folderPicker.waitFor({state:'hidden'});
  await folders.getByRole('button',{name:'保存',exact:true}).click();await folders.waitFor({state:'hidden'});await home();
  const folderTile=visible('.nc-wb-shortcuts').getByRole('button',{name:'旅行',exact:true});await folderTile.click({button:'right'});
  await menu.getByRole('button',{name:'取消置顶该目录',exact:true}).click();await page.waitForFunction(()=>!plugin.settings.workbenchFolders.length);
  await page.evaluate(async()=>{await plugin.openCards('生活');});
  await visible('.nc-folder-card').filter({hasText:'旅行'}).click({button:'right'});
  await menu.getByRole('button',{name:'置顶该目录',exact:true}).click();await page.waitForFunction(()=>plugin.settings.workbenchFolders.includes('生活/旅行'));await home();
  await visible('.nc-wb-shortcuts').getByRole('button',{name:'旅行',exact:true}).waitFor();
  cases.push('directory search and folder context menu pin to common directories; common-directory tile can unpin');

  await page.evaluate(()=>{app.commands.commands={'tasks:open':{id:'tasks:open',name:'任务：打开面板'},'calendar:open':{id:'calendar:open',name:'日历：打开日历'}};});
  await visible('.nc-wb-plugins').getByRole('button',{name:'自定义入口',exact:true}).click();
  const plugins=dialog('插件快捷入口');await plugins.waitFor();
  assert.equal(await plugins.getByRole('checkbox').count(),0);
  await plugins.getByLabel('入口名称（选填）',{exact:true}).fill('我的任务');
  await plugins.getByRole('button',{name:'搜索并添加命令',exact:true}).click();
  const commands=dialog('搜索命令');await commands.getByRole('searchbox').fill('tasks:open');
  await commands.getByRole('searchbox').press('Enter');await commands.waitFor({state:'hidden'});
  await plugins.getByRole('button',{name:'搜索并添加命令',exact:true}).click();await commands.getByRole('searchbox').fill('tasks:open');
  assert.equal(await commands.locator('.nc-wb-search-result').count(),0);await commands.getByRole('button',{name:'取消',exact:true}).click();
  await plugins.getByRole('button',{name:'保存',exact:true}).click();await plugins.waitFor({state:'hidden'});await home();
  assert.deepEqual(await page.evaluate(()=>plugin.settings.workbenchCommands.map(c=>[c.id,c.name])),[['tasks:open','我的任务']]);
  cases.push('command search matches ID, supports keyboard selection and custom names, and prevents duplicates');

  const rollback=await page.evaluate(async()=>{
    const before=[...plugin.settings.workbenchPinned],save=plugin.saveSettings;plugin.saveSettings=async()=>{throw new Error('保存失败');};
    let failed=false;try{await plugin.workbench.togglePin(app.vault.getAbstractFileByPath('欢迎.md'));}catch{failed=true;}
    plugin.saveSettings=save;return {failed,unchanged:JSON.stringify(before)===JSON.stringify(plugin.settings.workbenchPinned)};
  });assert.deepEqual(rollback,{failed:true,unchanged:true});
  cases.push('failed pin persistence rolls back without changing saved favorites');
  const native=await page.evaluate(async()=>{
    const items=[],menu={addItem(callback){const item={setTitle(value){this.title=value;return this;},setIcon(){return this;},onClick(fn){this.click=fn;return this;}};callback(item);items.push(item);}};
    app.workspace.trigger('file-menu',menu,app.vault.getAbstractFileByPath('欢迎.md'));
    const title=items[0].title;await items[0].click();
    const pinned=plugin.settings.workbenchPinned.includes('欢迎.md');items.length=0;
    app.workspace.trigger('file-menu',menu,app.vault.getAbstractFileByPath('Home.md'));
    app.workspace.trigger('file-menu',menu,app.vault.getRoot());
    return {title,pinned,ignored:items.length===0};
  });assert.deepEqual(native,{title:'置顶笔记',pinned:true,ignored:true});
  cases.push('native Obsidian file-menu also pins notes and excludes managed navigation pages and vault root');

  const template=await page.evaluate(async()=>{
    plugin.settings.diaryTemplate='# 原来的模板 {{date}}\n{{time}} {{weekday}}';await plugin.saveSettings();
    await app.vault.createFolder('模板');await app.vault.create('模板/日记模板.md','原有文件必须保留');
    const file=await plugin.workbench.editDiaryTemplate(configLeaf);const migrated=file.content;
    await app.vault.modify(file,'# 我的模板 {{date}}\n## 今天\n{{time}} {{weekday}}');
    await plugin.loadSettings();const diary=await plugin.workbench.diary(new Date(2026,9,12,7,8),configLeaf);
    await app.vault.rename(file,'模板/新的日记模板.md');const renamed=plugin.settings.diaryTemplatePath;
    await app.vault.trash(file,false);let missing=false;try{await plugin.workbench.diary(new Date(2026,9,13),configLeaf);}catch{missing=true;}
    const again=await plugin.workbench.diary(new Date(2026,9,12),configLeaf);
    return {path:file.path,migrated,body:diary.content,original:app.vault.getAbstractFileByPath('模板/日记模板.md').content,renamed,missing,again:again===diary};
  });
  assert.equal(template.original,'原有文件必须保留');assert.match(template.migrated,/原来的模板/);assert.match(template.body,/# 我的模板 2026-10-12\n## 今天\n07:08 星期一/);assert.equal(template.renamed,'模板/新的日记模板.md');assert.ok(template.missing&&template.again);
  await home();
  await page.evaluate(()=>{plugin.cardsSettings.display();plugin.cardsSettings.containerEl.id='config-settings';document.body.appendChild(plugin.cardsSettings.containerEl);document.getElementById('views').hidden=true;});
  const settings=page.locator('#config-settings');await settings.getByRole('button',{name:'选择已有模板',exact:true}).click();
  const templates=dialog('搜索日记模板');await templates.getByRole('searchbox').fill('templates/模板.md');
  await templates.locator('.nc-wb-search-result').filter({hasText:'templates/模板.md'}).click();await templates.waitFor({state:'hidden'});
  await settings.getByRole('button',{name:'打开模板页面',exact:true}).click();
  await page.waitForFunction(()=>app.workspace.activeLeaf.view.file.path==='templates/模板.md');
  assert.equal(await page.evaluate(()=>openedMode),'source');
  cases.push('template page migrates existing text, avoids collisions, reads edits after reload, follows rename, detects deletion, preserves existing diary, and selects hidden template folders');

  await page.evaluate(()=>{document.getElementById('views').hidden=false;document.getElementById('config-settings').remove();});await home();
  for(const width of [320,390,768,1160]) {
    await page.setViewportSize({width,height:850});
    await visible('.nc-wb-plugins').getByRole('button',{name:'自定义入口',exact:true}).click();
    await plugins.getByRole('button',{name:'搜索并添加命令',exact:true}).click();await commands.getByRole('searchbox').fill('日历');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width}px dialogs overflow`);
    assert.ok(await commands.evaluate(node=>{const r=node.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1;}),`${width}px search dialog stays within viewport`);
    assert.ok(await commands.locator('.nc-wb-search-result').evaluateAll(nodes=>nodes.every(n=>n.scrollWidth<=n.clientWidth+1)));
    await page.screenshot({path:`/tmp/navigator-cards-test/config-121-${width}.png`,fullPage:true});
    await commands.getByRole('button',{name:'取消',exact:true}).click();await plugins.getByRole('button',{name:'取消',exact:true}).click();
  }
  cases.push('independent settings and searchable commands fit 320/390/768/1160px without overflow');
  return {passed:true,cases};
};
