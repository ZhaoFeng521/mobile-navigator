const assert=require('node:assert/strict'),fs=require('node:fs');
exports.install=async page=>{
 await page.route('http://navigator.test/pdf/**',route=>{const name=new URL(route.request().url()).pathname.split('/').pop();return route.fulfill({body:fs.readFileSync(require.resolve('pdfjs-dist/build/'+name)),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}});});
 await page.addScriptTag({type:'module',content:'import * as lib from "http://navigator.test/pdf/pdf.mjs"; import * as worker from "http://navigator.test/pdf/pdf.worker.mjs"; window.pdfjsLib=lib;window.pdfjsWorker=worker;lib.GlobalWorkerOptions.workerSrc="http://navigator.test/pdf/pdf.worker.mjs";'});
 await page.waitForFunction(()=>window.pdfjsLib&&window.pdfjsWorker);await page.evaluate(()=>obsidian.loadPdfJs=async()=>window.pdfjsLib);
};
function pdfFixture(){
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R 5 0 R] /Count 2 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 400 600] /Resources << /Font << /F1 7 0 R >> >> /Contents 4 0 R >>',null,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 400 600] /Resources << /Font << /F1 7 0 R >> >> /Contents 6 0 R >>',null,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'];
 for(const [i,text]of [[3,'FIRST PAGE PREVIEW'],[5,'SECOND PAGE HIDDEN']]){const stream='BT /F1 24 Tf 30 540 Td ('+text+') Tj ET';objects[i]='<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream';}
 let result='%PDF-1.4\n',offsets=[0];objects.forEach((o,i)=>{offsets.push(Buffer.byteLength(result));result+=(i+1)+' 0 obj\n'+o+'\nendobj\n';});const xref=Buffer.byteLength(result);result+='xref\n0 8\n0000000000 65535 f \n'+offsets.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size 8 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF';return Array.from(Buffer.from(result));
}
exports.run=async page=>{
 const cases=[],view=s=>page.locator('.fixture-view:visible '+s),row=name=>view(`.nc-note-row[data-path="预览样例/${name}"]`);
 const settled=()=>page.waitForFunction(()=>!plugin.viewRefreshTimer&&[...plugin.cardBlocks].every(b=>!b.restoringPosition));
 await page.evaluate(async bytes=>{
  plugin.settings.autoRebuild=false;await app.vault.createFolder('预览样例');await app.vault.createBinary('预览样例/两页文档.pdf',new Uint8Array(bytes).buffer);
  await app.vault.create('预览样例/思考画布.canvas',JSON.stringify({nodes:[{id:'a',type:'text',x:0,y:0,width:260,height:180,text:'# 阅读与思考\n今天的灵感 <script>alert(1)</script>',color:'4'},{id:'b',type:'file',x:360,y:0,width:240,height:180,file:'阅读笔记.md'}],edges:[{id:'e',fromNode:'a',fromSide:'right',toNode:'b',toSide:'left'}]}));
  await app.vault.create('预览样例/损坏画布.canvas','not json');await app.vault.create('预览样例/空白画布.canvas','{"nodes":[],"edges":[]}');await app.vault.create('预览样例/损坏文档.pdf','bad pdf');
  await plugin.initializeVault();await plugin.setFolderLayout('cards');await plugin.openCards('预览样例');window.previewLeaf=app.workspace.activeLeaf;
 },pdfFixture());await settled();
 await page.waitForFunction(()=>['两页文档.pdf','思考画布.canvas','损坏画布.canvas','空白画布.canvas','损坏文档.pdf'].every(n=>plugin.filePreviewService.cache.get('预览样例/'+n)?.ready));
 const pdf=row('两页文档.pdf'),canvas=row('思考画布.canvas');assert.equal(await pdf.locator('.nc-card-summary').textContent(),'PDF · 2 页');assert.ok(!(await pdf.textContent()).includes('首页缩略图'));assert.match(await pdf.locator('.nc-item-path').textContent(),/预览样例\/两页文档.pdf/);assert.ok(!(await pdf.locator('.nc-card-summary').textContent()).includes('SECOND PAGE HIDDEN'));
 assert.match(await pdf.locator('img').getAttribute('src'),/^data:image\/png/);const pixels=await pdf.locator('img').evaluate(img=>({w:img.naturalWidth,h:img.naturalHeight,fit:getComputedStyle(img).objectFit}));assert.ok(pixels.w>300&&pixels.h>500);assert.equal(pixels.fit,'cover');const frame=await pdf.locator('.nc-card-cover').boundingBox();assert.ok(Math.abs(frame.width/frame.height-4/3)<0.02);
 const svg=decodeURIComponent(await canvas.locator('img').getAttribute('src'));assert.ok(svg.includes('<path')&&svg.includes('阅读与思考'));assert.ok(!svg.includes('<script>'));assert.ok(svg.includes('&lt;')&&svg.includes('&gt;'));assert.ok(!/<(?:script|foreignObject)\b/i.test(svg));
 assert.match(await canvas.locator('.nc-card-summary').textContent(),/阅读与思考/);assert.ok(!/个节点|条连线/.test(await canvas.textContent()));assert.match(await row('损坏画布.canvas').locator('.nc-card-summary').textContent(),/无法读取/);assert.match(await row('空白画布.canvas').locator('.nc-card-summary').textContent(),/^Canvas$/);assert.match(await row('损坏文档.pdf').locator('.nc-card-summary').textContent(),/无法生成/);
 cases.push('Real PDF.js renders page 1 as PNG, reports two pages without extracted text or preview labels; PDF cover crops to fill its frame; JSON Canvas SVG contains nodes/edges and escaped text; Canvas summaries omit node/edge counts; corrupt/empty files retain clickable fallback');
 for(const width of [320,390,1160])for(const layout of ['cards','vertical','horizontal']){
  await page.setViewportSize({width,height:900});await page.evaluate(async({width,layout})=>{app.isMobile=width<600;document.body.classList.toggle('is-mobile',width<600);await plugin.setFolderLayout(layout);await plugin.refreshMarkdownViews();},{width,layout});await settled();
  assert.ok(await pdf.locator('.nc-file-preview img').isVisible());assert.ok(await canvas.locator('.nc-file-preview img').isVisible());assert.match(await pdf.locator('.nc-item-path').textContent(),/预览样例\/两页文档.pdf/);assert.ok(await pdf.locator('.nc-item-path').isVisible());assert.ok((await pdf.textContent()).includes('PDF · 2 页'));assert.ok(!/FIRST PAGE PREVIEW|首页缩略图/.test(await pdf.textContent()));assert.ok(!/个节点|条连线/.test(await canvas.textContent()));assert.ok(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
  if(width===390)await page.screenshot({path:`/tmp/navigator-cards-test/files-${layout}.png`,fullPage:true});
 }
 for(const skin of ['paper','round','gallery','cabinet','soft','theme']){
  await page.evaluate(async skin=>{await plugin.setSkin(skin);await plugin.setFolderLayout('cards');await plugin.refreshMarkdownViews();},skin);await settled();
  assert.ok(await pdf.locator('.nc-file-preview img').isVisible());assert.ok(await canvas.locator('.nc-file-preview img').isVisible());
  assert.equal(await canvas.locator('.nc-gallery-text-cover').count(),0);
  assert.ok(await canvas.evaluate(row=>{const title=row.querySelector('.nc-note-title').getBoundingClientRect(),summary=row.querySelector('.nc-card-summary').getBoundingClientRect();return title.top<=summary.top;}));
 }
 cases.push('PDF/Canvas previews keep title before summary in all six skins, including gallery and cabinet');
 const old=await canvas.locator('img').getAttribute('src');await page.evaluate(()=>app.vault.modify(app.vault.getAbstractFileByPath('预览样例/思考画布.canvas'),JSON.stringify({nodes:[{id:'x',type:'text',x:0,y:0,width:300,height:160,text:'新的画布内容'}],edges:[]})));await settled();await page.waitForFunction(()=>plugin.filePreviewService.cache.get('预览样例/思考画布.canvas')?.ready);assert.notEqual(await canvas.locator('img').getAttribute('src'),old);
 await page.evaluate(()=>plugin.setFolderLayout('cards'));await settled();await pdf.locator('.nc-note-card').click();await page.waitForFunction(()=>previewLeaf.view.file.path==='预览样例/两页文档.pdf');await page.evaluate(()=>previewLeaf.back());await settled();assert.equal(await pdf.locator('img').count(),1);
 assert.equal(await page.evaluate(()=>plugin.filePreviewService.active),0);
 cases.push('PDF/Canvas thumbnails work in cards/list/icons at phone and desktop sizes without overflow; modify invalidates cache; native open/back restores preview; tasks release document resources');
 return {passed:true,cases};
};
