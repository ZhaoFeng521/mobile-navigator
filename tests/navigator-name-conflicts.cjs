const assert=require('node:assert/strict');
exports.run=async(page,outDir)=>{
 const result=await page.evaluate(async()=>{
  plugin.settings.autoRebuild=false;plugin.settings.showEmptyFolders=true;plugin.settings.folderLayout='vertical';plugin.settings.workbenchEnabled=true;
  for(const folder of ['冲突目标','移动来源','普通同名','后缀冲突','待改名'])await app.vault.createFolder(folder);
  const body='---\nautoNavigatorPages: true\nnavigatorCards: true\n---\n## 自动导航\n\n```navigator-cards\n```\n';
  await app.vault.create('冲突目标/冲突目标.md',body);await app.vault.create('冲突目标/冲突目标-mobile navigator.md','普通用户的后缀笔记');
  await app.vault.create('移动来源/冲突目标.md','原笔记正文');
  await app.vault.create('普通同名/普通同名.md','同名普通笔记');
  await app.vault.create('后缀冲突/后缀冲突-mobile navigator.md','不可覆盖');
  await app.vault.create('待改名/新文件夹名.md','改名后同名的普通笔记');
  await plugin.initializeVault();
  const newDefault=!!app.vault.getAbstractFileByPath('普通同名/普通同名-mobile navigator.md');
  const suffixProtected=await app.vault.cachedRead(app.vault.getAbstractFileByPath('后缀冲突/后缀冲突-mobile navigator.md'));
  const suffixNav=!!app.vault.getAbstractFileByPath('后缀冲突/后缀冲突-mobile navigator-1.md');
  await plugin.moveFile(app.vault.getAbstractFileByPath('移动来源/冲突目标.md'),'冲突目标');
  const moved=await app.vault.cachedRead(app.vault.getAbstractFileByPath('冲突目标/冲突目标.md'));
  const movedNav=!!app.vault.getAbstractFileByPath('冲突目标/冲突目标-mobile navigator-1.md');
  const ordinary=await app.vault.cachedRead(app.vault.getAbstractFileByPath('普通同名/普通同名.md'));
  await app.vault.create('移动来源/普通同名.md','另一篇普通笔记');let blocked=false;try{await plugin.moveFile(app.vault.getAbstractFileByPath('移动来源/普通同名.md'),'普通同名');}catch(e){blocked=e.message.includes('同名');}
  await plugin.renameFolder(app.vault.getAbstractFileByPath('待改名'),'新文件夹名');
  const renamed=!!app.vault.getAbstractFileByPath('新文件夹名/新文件夹名-mobile navigator.md');
  const scan=await plugin.scanVaultWithManagedFallback();const node=scan.root.childFolders.find(n=>n.absPath==='冲突目标');
  await plugin.openCards('冲突目标');
  return {newDefault,suffixProtected,suffixNav,moved,movedNav,ordinary,blocked,renamed,notes:node.directNotes.map(f=>f.name)};
 });
 assert.equal(result.newDefault,true);assert.equal(result.suffixProtected,'不可覆盖');assert.equal(result.suffixNav,true);assert.equal(result.moved,'原笔记正文');assert.equal(result.movedNav,true);assert.equal(result.ordinary,'同名普通笔记');assert.equal(result.blocked,true);assert.equal(result.renamed,true);assert.ok(result.notes.includes('冲突目标.md'));assert.ok(result.notes.includes('冲突目标-mobile navigator.md'));assert.ok(!result.notes.includes('冲突目标-mobile navigator-1.md'));
 for(const width of [320,390]){await page.setViewportSize({width,height:844});await page.waitForTimeout(250);const geometry=await page.locator('.fixture-view:visible .nc-note-text').first().evaluate(e=>{const t=e.querySelector('.nc-note-title').getBoundingClientRect(),m=e.querySelector('.nc-note-meta').getBoundingClientRect();return {aligned:Math.abs(t.top-m.top)<10,trailing:m.left>=t.right-1,overflow:e.scrollWidth>e.clientWidth};});assert.equal(geometry.aligned,true);assert.equal(geometry.trailing,true);assert.equal(geometry.overflow,false);}
 await page.screenshot({path:outDir+'/list-trailing-info.png'});
 return {passed:true,cases:['legacy navigator renamed on note transfer, original note name preserved','ordinary same-name note remains visible and untouched','reserved suffix collision gets numbered navigator','folder rename tolerates same-name ordinary note','list metadata trails title on 320 and 390px']};
};
