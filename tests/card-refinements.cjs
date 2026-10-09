const assert = require('node:assert/strict');
exports.run = async page => {
  const cases = [], view = selector => page.locator('.fixture-view:visible '+selector);
  await page.addStyleTag({content: '.markdown-preview-view{height:600px;overflow-y:auto;padding:40px}.markdown-preview-sizer{max-width:640px;margin:auto}'});
  await page.evaluate(async()=>{
    plugin.settings.autoRebuild=false;
    await app.vault.createFolder('浏览测试');
    app.vault.getResourcePath=file=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(file.content);
    for (let i=0;i<36;i++) {
      const name=String(i).padStart(2,'0');
      await app.vault.create(`浏览测试/${name}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" width="${i%2?120:500}" height="${i%2?500:120}"><rect width="100%" height="100%" fill="#97bba9"/></svg>`);
      await app.vault.create(`浏览测试/${name} 阅读.md`,`![[浏览测试/${name}.svg]]\n\n记录日常生活和阅读的收获。\n\n${'给自己留一点思考的时间。'.repeat(i%4*20+5)}`);
    }
    await plugin.initializeVault();await plugin.setFolderLayout('cards');await plugin.openCards('浏览测试');window.testLeaf=app.workspace.activeLeaf;
  });
  const settled=async()=>{
    await page.waitForFunction(()=>!plugin.viewRefreshTimer && [...plugin.cardBlocks].every(b=>!b.restoringPosition));
    await page.waitForFunction(()=>[...document.querySelectorAll('.fixture-view:not([style*="display: none"]) .nc-layout-cards')].every(grid=>{
      const s=getComputedStyle(grid),unit=parseFloat(s.gridAutoRows),gap=parseFloat(s.rowGap);
      return [...grid.children].every(n=>n.style.gridRowEnd===`span ${Math.ceil((n.querySelector('.nc-note-card,.nc-folder-card').getBoundingClientRect().height+gap)/(unit+gap))}`);
    }));
  };
  const row = view('.nc-note-row[data-path="浏览测试/20 阅读.md"]');
  for (const width of [390,1160]) {
    await page.setViewportSize({width,height:850});
    await page.evaluate(width=>{app.isMobile=width<600;document.body.classList.toggle('is-mobile',width<600);},width);
    for (const layout of ['cards','horizontal','vertical']) {
      await page.evaluate(async layout=>{await plugin.setFolderLayout(layout);await plugin.setNavigationWidth(100);await plugin.refreshMarkdownViews();},layout);await settled();
      const full=await view('.nc-page').evaluate(n=>n.getBoundingClientRect().width);
      assert.ok(full>=width-(width<600?14:26),JSON.stringify({width,layout,full}));
      for (const percentage of [60,80]) {
        await page.evaluate(async percentage=>{await plugin.setNavigationWidth(percentage);await plugin.refreshMarkdownViews();},percentage);await settled();
        const narrow=await view('.nc-page').evaluate(n=>n.getBoundingClientRect().width);
        assert.ok(Math.abs(narrow/full-percentage/100)<.005);
        assert.ok(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),JSON.stringify({width,layout,percentage}));
      }
    }
    await page.evaluate(async()=>{await plugin.setFolderLayout('cards');await plugin.setNavigationWidth(100);await plugin.refreshMarkdownViews();});await settled();
    const covers=await view('.nc-card-cover').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {w:r.width,h:r.height,fit:getComputedStyle(n.querySelector('img')).objectFit};}));
    assert.ok(covers.every(c=>Math.abs(c.w/c.h-4/3)<.01&&c.fit==='cover'));
    assert.ok(Math.max(...covers.map(c=>c.h))-Math.min(...covers.map(c=>c.h))<1);
    assert.equal(await view('.nc-card-summary').first().evaluate(n=>getComputedStyle(n).fontSize),'11px');
    await row.scrollIntoViewIfNeeded();await settled();
    const before=await row.evaluate(n=>({offset:n.getBoundingClientRect().top-n.closest('.markdown-preview-view').getBoundingClientRect().top,top:n.closest('.markdown-preview-view').scrollTop}));
    assert.ok(before.top>400);
    await row.locator('.nc-note-card').click();await page.waitForFunction(()=>testLeaf.view.file.path==='浏览测试/20 阅读.md');
    await page.evaluate(()=>testLeaf.back());await settled();
    const after=await row.evaluate(n=>({offset:n.getBoundingClientRect().top-n.closest('.markdown-preview-view').getBoundingClientRect().top,top:n.closest('.markdown-preview-view').scrollTop}));
    assert.ok(Math.abs(after.offset-before.offset)<2,JSON.stringify({width,before,after}));
    await page.evaluate(()=>plugin.refreshMarkdownViews());await settled();
    assert.ok(Math.abs(await row.evaluate(n=>n.getBoundingClientRect().top-n.closest('.markdown-preview-view').getBoundingClientRect().top)-before.offset)<2);
  }
  cases.push('All three views fill the pane and obey 80% width at phone and desktop sizes despite theme readable-line width; no horizontal overflow');
  cases.push('Portrait and landscape covers have identical 4:3 dimensions using cover crop; medium body font is 11px');
  cases.push('Opening a lower note, native back and full Markdown rerender preserve its viewport offset after masonry settles on phone and desktop');
  await view('.nc-search-toggle').click();await view('.nc-search').fill('20 阅读');await page.waitForFunction(()=>document.querySelectorAll('.fixture-view:not([style*="display: none"]) .nc-note-row').length===1);
  await row.locator('.nc-note-card').click();await page.waitForFunction(()=>testLeaf.view.file.path==='浏览测试/20 阅读.md');await page.evaluate(()=>testLeaf.back());await settled();
  assert.equal(await view('.nc-search').inputValue(),'20 阅读');assert.equal(await view('.nc-note-row').count(),1);
  await page.evaluate(()=>plugin.openCards());await settled();
  assert.equal(await view('.markdown-preview-view').evaluate(n=>n.scrollTop),0);assert.equal(await view('.nc-search').inputValue(),'');
  cases.push('Back preserves folder search; explicitly opening Home clears the prior browsing position and search');
  await page.evaluate(async()=>{
    await app.vault.create('浏览测试/重复标题.md','# **重复标题**\n\n正文保留。\n\n## 其他章节\n重复标题');
    await app.vault.create('浏览测试/元数据标题.md','---\ntitle: 显示名称\n---\n![[浏览测试/00.svg]]\n\n# 显示名称\n\n从正文开始。');
    await app.vault.create('浏览测试/下划线标题.md','下划线标题\n===\n\n正文。');
    await app.vault.create('浏览测试/不同标题.md','# 有意义的章节\n\n正文。');
    await plugin.openCards('浏览测试');
    const block=[...plugin.cardBlocks].find(b=>b.navigationLeaf===testLeaf);
    block.query='';block.searchOpen=false;await block.render();
  });await settled();
  const summary=name=>view(`.nc-note-row[data-path="浏览测试/${name}.md"] .nc-card-summary`);
  assert.equal(await summary('重复标题').textContent(),'正文保留。\n\n其他章节\n重复标题');
  assert.equal(await summary('元数据标题').textContent(),'从正文开始。');
  assert.equal(await summary('下划线标题').textContent(),'正文。');
  assert.equal(await summary('不同标题').textContent(),'有意义的章节\n\n正文。');
  assert.equal(await page.evaluate(()=>app.vault.getAbstractFileByPath('浏览测试/重复标题.md').content),'# **重复标题**\n\n正文保留。\n\n## 其他章节\n重复标题');
  await page.evaluate(async()=>{await plugin.setFolderLayout('vertical');await plugin.refreshMarkdownViews();});await settled();
  assert.match(await view('.nc-note-row[data-path="浏览测试/重复标题.md"] .nc-list-summary').textContent(),/^重复标题 正文保留/);
  cases.push('Card body omits a matching opening title including formatted, frontmatter and setext titles; retains other headings and later mentions; source Markdown and list preview unchanged');
  await page.evaluate(()=>{document.getElementById('views').hidden=true;plugin.cardsSettings.display();document.body.appendChild(plugin.cardsSettings.containerEl);plugin.cardsSettings.containerEl.id='width-settings';});
  const settings=page.locator('#width-settings');await settings.getByRole('tab',{name:'显示',exact:true}).click();
  const widthSetting=settings.locator('.setting-item').filter({has:page.locator('.setting-item-name',{hasText:/^浏览区域宽度$/})});
  await widthSetting.getByRole('button',{name:'窄一点',exact:true}).click();await page.waitForFunction(()=>plugin.savedData.settings.navigationWidth===95);
  await widthSetting.getByRole('button',{name:'铺满',exact:true}).click();await page.waitForFunction(()=>plugin.savedData.settings.navigationWidth===100);
  await widthSetting.locator('input').fill('75');await widthSetting.locator('input').dispatchEvent('input');await page.waitForFunction(()=>plugin.savedData.settings.navigationWidth===75);
  await widthSetting.getByRole('button',{name:'宽一点',exact:true}).click();await page.waitForFunction(()=>plugin.savedData.settings.navigationWidth===80);
  await page.evaluate(()=>plugin.loadSettings());assert.equal(await page.evaluate(()=>plugin.settings.navigationWidth),80);
  cases.push('Width slider and narrower/wider/full-width buttons persist across settings reload');
  return {passed:true,cases};
};
