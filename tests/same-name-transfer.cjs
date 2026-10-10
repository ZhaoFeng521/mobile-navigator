const assert=require('node:assert/strict');
exports.run=async page=>{
 await page.evaluate(async()=>{plugin.settings.autoRebuild=false;await app.vault.createFolder('同名源');await app.vault.createFolder('同名目标');await app.vault.create('同名源/同名目标.md','原始正文');const f=app.vault.getAbstractFileByPath('同名源/同名目标.md');await plugin.moveFile(f,'同名目标');});
 assert.equal(await page.evaluate(()=>app.vault.read(app.vault.getAbstractFileByPath('同名目标/同名目标.md'))),'原始正文');
 await page.evaluate(async()=>{await app.vault.createFolder('导航目标');await app.vault.create('导航目标/正文.md','正文');await plugin.initializeVault();window.navOriginal=await app.vault.read(app.vault.getAbstractFileByPath('导航目标/导航目标.md'));await app.vault.create('同名源/导航目标.md','移动笔记');await app.vault.create('导航目标/导航目标-1.md','已有笔记');await plugin.moveFile(app.vault.getAbstractFileByPath('同名源/导航目标.md'),'导航目标');});
 assert.equal(await page.evaluate(()=>app.vault.read(app.vault.getAbstractFileByPath('导航目标/导航目标-2.md'))),'移动笔记');
 assert.equal(await page.evaluate(()=>app.vault.read(app.vault.getAbstractFileByPath('导航目标/导航目标-1.md'))),'已有笔记');
 assert.equal(await page.evaluate(async()=>{const t=await app.vault.read(app.vault.getAbstractFileByPath('导航目标/导航目标.md'));return t.includes('view:')||t.includes('```navigator-cards');}),true);
 await page.evaluate(async()=>{await app.vault.create('同名源/导航目标.md','批量笔记');await plugin.transferItems([app.vault.getAbstractFileByPath('同名源/导航目标.md')],'导航目标','move');});
 assert.equal(await page.evaluate(()=>app.vault.read(app.vault.getAbstractFileByPath('导航目标/导航目标-3.md'))),'批量笔记');
 await page.evaluate(async()=>{await app.vault.create('同名目标/保护.md','原文件');await app.vault.create('同名源/保护.md','不覆盖');let error='';try{await plugin.moveFile(app.vault.getAbstractFileByPath('同名源/保护.md'),'同名目标');}catch(e){error=e.message;}window.collisionError=error;});assert.match(await page.evaluate(()=>collisionError),/同名/);assert.equal(await page.evaluate(()=>app.vault.read(app.vault.getAbstractFileByPath('同名源/保护.md'))),'不覆盖');
 return {passed:true,cases:['same folder/name without collision','automatic navigator preserved with unique suffix','single and batch move','existing user notes protected']};
};
