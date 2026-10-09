const assert = require('node:assert/strict');
exports.run = async page => {
  const tap = locator => process.env.NAVIGATOR_ANDROID === '1' ? locator.tap() : locator.click();
  await page.addStyleTag({content:'.is-tablet button:not(.clickable-icon){padding:4px 20px;}'});
  await page.evaluate(async () => {
    app.isMobile = true;
    document.body.classList.add('is-mobile','is-ios','is-tablet');
    await app.vault.create('示例.pdf','pdf fixture');
    await plugin.initializeVault(); await plugin.openCards();
    await plugin.setTextSize(150);
    window.itemActionFile = app.workspace.activeLeaf.view.file.path;
    window.itemActionLeaves = app.workspace.leaves.length;
  });
  const ready = layout => page.waitForFunction(layout => !plugin.viewRefreshTimer && document.querySelector('.nc-items.nc-layout-'+layout),layout);
  const folderMore = page.getByRole('button',{name:'文件夹：科研操作',exact:true});
  const noteMore = page.getByRole('button',{name:'文件：欢迎.md操作',exact:true});
  const menu = page.getByRole('dialog',{name:'文件操作',exact:true});
  const bar = page.getByRole('toolbar',{name:'批量操作',exact:true});
  const unchanged = async () => assert.equal(await page.evaluate(()=>app.workspace.activeLeaf.view.file.path===itemActionFile && app.workspace.leaves.length===itemActionLeaves),true,'menu tap must never navigate or open a tab');
  for (const layout of ['horizontal','vertical']) {
    await page.evaluate(layout=>plugin.setFolderLayout(layout),layout); await ready(layout);
    for (const width of [1024,768,390,320]) {
      await page.setViewportSize({width,height:900});
      const controls = await page.locator('.nc-item-more').evaluateAll(buttons=>buttons.map(b=>{
        const r=b.getBoundingClientRect(),p=b.parentElement.getBoundingClientRect();
        return {width:r.width,height:r.height,icon:b.querySelector('svg').getBoundingClientRect().width,inside:r.left>=p.left && r.right<=p.right && r.top>=p.top && r.bottom<=p.bottom,nested:!!b.closest('a')};
      }));
      assert.equal(controls.length,await page.locator('.nc-folder-shell,.nc-note-row').count());
      assert.ok(controls.every(c=>c.width>=40 && c.height>=40 && c.icon>=16 && c.inside && !c.nested),'all folder/note/PDF menu buttons are visible, in bounds and separate from links');
      if (layout === 'horizontal') {
        assert.ok(await page.locator('.nc-item-more').evaluateAll(buttons=>buttons.every(b=>{
          const artwork=b.parentElement.querySelector('.nc-note-preview,.nc-folder-icon svg,.nc-note-icon svg').getBoundingClientRect();
          const icon=b.querySelector('svg').getBoundingClientRect();
          const x=icon.left+icon.width/2,y=icon.top+icon.height/2;
          return x>=artwork.left && x<=artwork.right && y>=artwork.top && y<=artwork.bottom;
        })),'dots overlay the actual folder/file icon or note preview rather than a row above it');
      }
      await tap(folderMore);
      assert.equal(await menu.getByRole('button',{name:'重命名文件夹…',exact:true}).count(),1);
      assert.equal(await folderMore.getAttribute('aria-expanded'),'true'); await unchanged();
      await page.keyboard.press('Escape');
      assert.equal(await folderMore.getAttribute('aria-expanded'),'false');
      assert.equal(await folderMore.evaluate(el=>el===document.activeElement),true);
      await tap(noteMore);
      assert.equal(await menu.getByRole('button',{name:'删除…',exact:true}).count(),1); await unchanged();
      await menu.getByRole('button',{name:'多选',exact:true}).click();
      assert.deepEqual(await bar.getByRole('button').allTextContents(),['全选','移动','复制','取消']);
      const line=await bar.evaluate(el=>{
        const count=el.querySelector('.nc-selection-count').getBoundingClientRect(), buttons=[...el.querySelectorAll('button')].map(b=>b.getBoundingClientRect());
        return {oneLine:buttons.every(r=>Math.abs(r.top-buttons[0].top)<1),gap:buttons[0].left-count.right,overflow:el.scrollWidth>el.clientWidth};
      });
      assert.ok(line.oneLine && line.gap<=8 && !line.overflow,'selected count and all compact actions fit one line at 150% text size');
      await tap(folderMore); await unchanged();
      await menu.getByRole('button',{name:'多选',exact:true}).click();
      assert.equal(await bar.locator('.nc-selection-count').textContent(),'已选 2 项');
      if (width===390) await page.screenshot({path:`/tmp/navigator-cards-test/item-actions-${layout}-390.png`});
      await bar.getByRole('button',{name:'移动',exact:true}).click();
      const modal=page.locator('.fixture-modal');
      assert.equal(await modal.locator('h2').textContent(),'批量移动');
      await modal.getByRole('button',{name:'取消',exact:true}).click();
      await bar.getByRole('button',{name:'复制',exact:true}).click();
      assert.equal(await modal.locator('h2').textContent(),'批量复制');
      await modal.getByRole('button',{name:'取消',exact:true}).click();
      await bar.getByRole('button',{name:'取消',exact:true}).click();
      assert.equal(await bar.isVisible(),false);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    }
  }
  await page.setViewportSize({width:320,height:900});
  await page.evaluate(async ()=>{await plugin.setFolderLayout('horizontal');await plugin.setIconSize('small');});
  await ready('horizontal');
  await tap(noteMore); await menu.getByRole('button',{name:'多选',exact:true}).click();
  assert.ok(await page.locator('.nc-select-mark').evaluateAll(marks=>marks.every(m=>{
    const r=m.getBoundingClientRect(), p=m.closest('.nc-has-item-menu').getBoundingClientRect();
    const button=m.closest('.nc-has-item-menu').querySelector('.nc-item-more').getBoundingClientRect();
    return r.left>=p.left && (r.right<=button.left || r.left>=button.right || r.bottom<=button.top || r.top>=button.bottom);
  })),'small four-column touch tiles keep selection marks inside and separate from menu buttons');
  await page.screenshot({path:'/tmp/navigator-cards-test/item-actions-small-320.png'});
  await bar.getByRole('button',{name:'取消',exact:true}).click();
  await page.evaluate(()=>{
    plugin.settingsTab.display(); window.actionSettings=plugin.settingsTab.containerEl;
    actionSettings.id='item-action-settings'; document.body.appendChild(actionSettings);
  });
  const settings=page.locator('#item-action-settings');
  await settings.getByRole('tab',{name:'显示',exact:true}).click();
  const row=settings.locator('.setting-item').filter({has:page.locator('.setting-item-name',{hasText:/^显示文件和文件夹操作按钮$/})});
  assert.ok((await row.locator('.setting-item-description').textContent()).includes('建议 iOS 和 iPad 开启此项'));
  const heightsBefore=await page.locator('.nc-folder-card,.nc-note-card').evaluateAll(cards=>cards.map(c=>c.getBoundingClientRect().height));
  await row.getByRole('checkbox').uncheck();
  await page.waitForFunction(()=>plugin.savedData.settings.showItemMenuButton===false && document.querySelectorAll('.nc-item-more').length===0);
  assert.deepEqual(await page.locator('.nc-folder-card,.nc-note-card').evaluateAll(cards=>cards.map(c=>c.getBoundingClientRect().height)),heightsBefore,'overlay menus add no extra card height');
  await page.evaluate(()=>plugin.settingsTab.display());
  assert.equal(await row.getByRole('checkbox').isChecked(),false,'switch is persisted across reopening');
  await row.getByRole('checkbox').check();
  await page.waitForFunction(()=>plugin.savedData.settings.showItemMenuButton===true && document.querySelectorAll('.nc-item-more').length>0);
  await page.evaluate(async ()=>{await plugin.loadSettings();actionSettings.remove();});
  assert.equal(await page.evaluate(()=>plugin.settings.showItemMenuButton),true,'switch is persisted across reload');
  return {passed:true,cases:['folder, Markdown and attachment menu buttons are sibling controls with tablet touch targets','dots overlay actual artwork without adding card height','tap opens the correct menu without opening an item or changing selection','Escape restores focus and expanded state','one-line compact selection actions at 320/390/768/1024px and 150% text size','move/copy dialogs and cancel selection still work','global switch immediately toggles every item and persists on reopen/reload; iOS/iPad recommendation is visible']};
};
