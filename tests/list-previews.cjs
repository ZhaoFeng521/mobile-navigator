const assert=require('node:assert/strict');
exports.run=async page=>{
 await page.evaluate(async()=>{
  plugin.settings.autoRebuild=false;plugin.settings.folderLayout='vertical';
  await app.vault.createFolder('列表样式');await app.vault.createFolder('列表样式/attachments');
  for(const [i,color] of ['#729bad','#b58d71','#789a75','#c1a85f'].entries())await app.vault.create(`列表样式/attachments/${i+1}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="210"><rect width="160" height="210" fill="${color}"/><circle cx="80" cy="90" r="40" fill="white" opacity=".4"/></svg>`);
  const resolve=app.metadataCache.getFirstLinkpathDest;
  app.metadataCache.getFirstLinkpathDest=(target,source)=>resolve(target,source)||app.vault.getAbstractFileByPath('列表样式/'+target)||app.vault.getAbstractFileByPath('列表样式/attachments/'+target);
  app.vault.getResourcePath=file=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(file.content);
  await app.vault.create('列表样式/柚子古龙.md','清凉而微酸的果香，带着阳光与水汽。记录一段日常，与想法再次相遇。\n![[1.svg|200]]\n![第二张](attachments/2.svg "标题")\n![[3.svg]]\n![[4.svg]]');
  await app.vault.create('列表样式/东京.md','温柔的木质香气，像清晨的街道。\n![第一张][photo]\n![[2.svg]]\n[photo]: <attachments/1.svg>');
  await app.vault.create('列表样式/纸之水.md','纸张的气息与淡淡的白麝香。\n```md\n![[4.svg]]\n```\n<!-- ![[3.svg]] -->\n`![[2.svg]]`\n<img src="attachments/1.svg">');
  await app.vault.create('列表样式/没有图片.md','只有正文的笔记，内容会自然占满卡片宽度。');
  await app.vault.create('列表样式/短正文.md','一行正文。');
  await app.vault.create('列表样式/长正文.md','记录今天的阅读与想法，整理知识并回顾重要内容。'.repeat(8));
  await app.vault.create('列表样式/附件.pdf','PDF 文件');
  await plugin.initializeVault();await plugin.openCards('列表样式');
 });
 const row=name=>page.locator(`.nc-note-row[data-path="列表样式/${name}.md"]`);
 await page.waitForFunction(()=>document.querySelector('.nc-note-row[data-path="列表样式/柚子古龙.md"] .nc-list-images img'));
 assert.equal(await row('柚子古龙').locator('img').count(),3);assert.equal(await row('东京').locator('img').count(),2);assert.equal(await row('纸之水').locator('img').count(),1);assert.equal(await row('没有图片').locator('img').count(),0);
 const sources=await row('柚子古龙').locator('img').evaluateAll(imgs=>imgs.map(img=>decodeURIComponent(img.src)));
 assert.ok(sources[0].includes('#729bad')&&sources[1].includes('#b58d71')&&sources[2].includes('#789a75'));
 assert.equal(await row('柚子古龙').locator('.nc-note-icon').count(),0);
 assert.match(await row('没有图片').locator('.nc-note-meta').textContent(),/^\d+月\d+日$/);
 assert.match(await row('柚子古龙').locator('.nc-list-summary').textContent(),/清凉而微酸/);
 assert.ok(!(await row('东京').locator('.nc-list-summary').textContent()).includes('[photo]'));
 for(const [width,dark] of [[390,false],[320,true],[1160,false]]){
  await page.setViewportSize({width,height:850});await page.evaluate(dark=>document.body.classList.toggle('theme-dark',dark),dark);
  await page.waitForTimeout(70);
  const metrics=await row('柚子古龙').evaluate(row=>{
   const title=row.querySelector('.nc-note-title').getBoundingClientRect(),summary=row.querySelector('.nc-list-summary').getBoundingClientRect(),date=row.querySelector('.nc-note-meta').getBoundingClientRect(),gallery=row.querySelector('.nc-list-images').getBoundingClientRect();
   return{titleBottom:title.bottom,summaryTop:summary.top,summaryBottom:summary.bottom,dateTop:date.top,galleryLeft:gallery.left,textRight:summary.right,overflow:document.documentElement.scrollWidth>innerWidth};
  });
  assert.ok(metrics.titleBottom<=metrics.summaryTop&&metrics.summaryBottom<=metrics.dateTop);assert.ok(metrics.galleryLeft>=metrics.textRight);assert.equal(metrics.overflow,false);
  const compact=await row('短正文').evaluate(row=>{
   const card=row.querySelector('.nc-note-card'),title=row.querySelector('.nc-note-title'),summary=row.querySelector('.nc-list-summary'),date=row.querySelector('.nc-note-meta');
   return {height:card.getBoundingClientRect().height,summaryHeight:summary.getBoundingClientRect().height,lineHeight:parseFloat(getComputedStyle(summary).lineHeight),titleFont:parseFloat(getComputedStyle(title).fontSize),bodyFont:parseFloat(getComputedStyle(summary).fontSize),dateGap:date.getBoundingClientRect().top-summary.getBoundingClientRect().bottom,titleGap:summary.getBoundingClientRect().top-title.getBoundingClientRect().bottom};
  });
  assert.ok(compact.height<110,`${width}px short note should shrink: ${compact.height}`);
  assert.ok(Math.abs(compact.summaryHeight-compact.lineHeight)<1,'one line reserves only one line');
  assert.ok(compact.titleFont>compact.bodyFont&&compact.dateGap<=8&&compact.titleGap<=6);
  const longHeight=await row('长正文').locator('.nc-note-card').evaluate(el=>el.getBoundingClientRect().height);
  assert.ok(longHeight>compact.height+10,'height grows with actual wrapped text');
  await page.screenshot({path:`/tmp/navigator-cards-test/list-previews-${width}.png`,fullPage:true});
 }
 // Modification must invalidate both summary and image order, including removal.
 await page.evaluate(async()=>{const file=app.vault.getAbstractFileByPath('列表样式/柚子古龙.md');await app.vault.modify(file,'新的正文\n![[3.svg]]\n![[1.svg]]');await plugin.openCards('列表样式');});
 await page.waitForFunction(()=>document.querySelector('.nc-note-row[data-path="列表样式/柚子古龙.md"] .nc-list-images')?.dataset.count==='2');
 assert.match(await row('柚子古龙').locator('img').first().getAttribute('src'),/789a75/);
 await page.evaluate(async()=>{await app.vault.modify(app.vault.getAbstractFileByPath('列表样式/柚子古龙.md'),'已移除图片');await plugin.openCards('列表样式');});
 assert.equal(await row('柚子古龙').locator('.nc-list-images').count(),0);
 // Broken resources collapse their placeholder instead of showing a broken icon.
 await row('东京').locator('img').evaluateAll(imgs=>imgs.forEach(img=>img.dispatchEvent(new Event('error'))));
 assert.equal(await row('东京').locator('.nc-list-images').count(),0);
 await page.evaluate(async()=>{plugin.settings.folderLayout='horizontal';await plugin.openCards('列表样式');});
 assert.equal(await page.locator('.nc-list-images').count(),0);assert.ok(await page.locator('.nc-note-preview').count()>0);
 return{passed:true,cases:['short text reserves one line and card shrinks below 110px','compact title/summary/date spacing, larger title, content-driven height','ordered first three images, two/one/no-image notes','wiki, inline, reference and HTML image syntax','skip code and comment images','title, summary, date and responsive right-side collage','390/320/desktop light and dark without overflow','live edits and removed images','broken thumbnails collapse','icon view remains unchanged'],screenshots:'/tmp/navigator-cards-test/list-previews-*.png'};
};
