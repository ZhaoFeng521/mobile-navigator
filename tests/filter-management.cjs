const assert=require('node:assert/strict');
exports.run=async page=>{
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(async()=>{app.isMobile=true;document.body.classList.add('is-mobile');plugin.settings.autoRebuild=false;await plugin.initializeVault();await plugin.openCards();await app.vault.create('科研/保留正文.md','---\ntags: [测试]\n---\n正文保持');const file=await plugin.savedFilters.save('旧筛选',{tags:['测试']});window.filterPath=file.path;plugin.savedFilters.open(null,await plugin.savedFilters.read(file.path));});
 const edit=page.getByRole('dialog',{name:'编辑筛选文件夹',exact:true});await edit.getByLabel('名称',{exact:true}).fill('新筛选');await edit.getByRole('button',{name:'保存修改',exact:true}).click();await page.waitForFunction(()=>app.workspace.activeLeaf.view.file?.basename==='新筛选');
 assert.equal(await page.evaluate(()=>!!app.vault.getAbstractFileByPath(filterPath)),false);
 assert.ok(await page.evaluate(()=>plugin.settings.savedFilterPaths.includes('_Mobile Navigator/筛选文件夹/新筛选.md')));
 await page.evaluate(async()=>{const other=await plugin.savedFilters.save('重名',{tags:['测试']});window.otherContent=await app.vault.cachedRead(other);plugin.savedFilters.open(null,await plugin.savedFilters.read('_Mobile Navigator/筛选文件夹/新筛选.md'));});
 await edit.getByLabel('名称',{exact:true}).fill('重名');await edit.getByRole('button',{name:'保存修改',exact:true}).click();await page.waitForFunction(()=>document.querySelector('.nc-filter-error')?.textContent.includes('同名'));
 assert.equal(await page.evaluate(()=>app.vault.getAbstractFileByPath('_Mobile Navigator/筛选文件夹/重名.md').content),await page.evaluate(()=>otherContent));
 await edit.getByRole('button',{name:'删除筛选文件夹',exact:true}).click();const remove=page.getByRole('dialog',{name:'删除筛选文件夹',exact:true});await remove.getByRole('button',{name:'取消',exact:true}).click();assert.ok(await page.evaluate(()=>app.vault.getAbstractFileByPath('_Mobile Navigator/筛选文件夹/新筛选.md')));
 await edit.getByRole('button',{name:'删除筛选文件夹',exact:true}).click();await remove.getByRole('button',{name:'移入回收站',exact:true}).click();await page.waitForFunction(()=>!document.querySelector('.nc-filter-sheet'));
 assert.equal(await page.evaluate(()=>!!app.vault.getAbstractFileByPath('_Mobile Navigator/筛选文件夹/新筛选.md')),false);
 assert.equal(await page.evaluate(()=>plugin.settings.savedFilterPaths.includes('_Mobile Navigator/筛选文件夹/新筛选.md')),false);
 assert.match(await page.evaluate(()=>app.vault.getAbstractFileByPath('科研/保留正文.md').content),/正文保持/);
 return {passed:true,cases:['rename through editor updates path and registry','duplicate name does not overwrite','delete cancellation preserves page','delete removes only filter page and keeps matched notes']};
};
