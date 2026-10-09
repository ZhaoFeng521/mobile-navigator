const assert = require('node:assert/strict');

exports.run = async page => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addStyleTag({ content: `
    body.is-mobile { padding-top: 24px; --safe-area-inset-bottom: 12px; }
    .fixture-mobile-header { height: 60px; display:flex; justify-content:space-between; padding:12px 18px; background:var(--background-secondary); }
    .fixture-mobile-navbar { position:fixed; bottom:12px; left:16px; right:16px; height:52px; padding:14px; background:var(--background-secondary); border-radius:26px; z-index:3; }
    .fixture-view { height:100vh; display:flex; flex-direction:column; overflow:hidden; }
    .fixture-view .markdown-preview-view { flex:1; min-height:0; overflow-y:auto; padding:24px 18px 80px; }
    /* The native host reserves a row for each fixed bar. */
    body.nc-mobile-chrome-visible { height:100vh; display:flex; flex-direction:column; overflow:hidden; }
    body.nc-mobile-chrome-visible #views { flex:1; min-height:0; }
    body.nc-mobile-chrome-visible .fixture-view { height:100%; min-height:0; }
    .mobile-toolbar { position:fixed; top:0; }
  ` });
  await page.evaluate(async () => {
    await plugin.initializeVault(); await plugin.openCards();
    app.isMobile = true; document.body.classList.add('is-mobile', 'is-phone');
    window.chromeLeaf = app.workspace.activeLeaf;
    chromeLeaf.view.containerEl.classList.add('workspace-leaf-content');
    window.addNativeHeader = () => {
      const leaf = app.workspace.activeLeaf;
      if (!leaf.view.containerEl.querySelector('.view-header')) {
        const header = document.createElement('header'); header.className = 'view-header fixture-mobile-header'; header.innerHTML = '<span>目录</span><span>编辑 · 设置</span>';
        leaf.view.containerEl.prepend(header);
      }
      const source = document.createElement('div'); source.className = 'markdown-source-view'; source.style.display = 'none'; leaf.view.containerEl.append(source);
      leaf.view.sourceMode = { containerEl: source };
    };
    addNativeHeader();
    const navbar = document.body.createDiv({ cls: 'mobile-navbar fixture-mobile-navbar' }); navbar.textContent = '返回　前进　搜索　新标签　菜单';
    document.body.createDiv({ cls: 'mobile-toolbar' }).textContent = '键盘编辑工具栏';
    // Reproduce floating mobile chrome: fade masks on outer wrappers and
    // blur/white fade overlays on the native view-content container.
    document.getElementById('views').classList.add('mod-root');
    const content = chromeLeaf.view.containerEl.createDiv({cls:'view-content fixture-mobile-content'});
    content.appendChild(chromeLeaf.view.previewMode.containerEl);
    const fades=document.createElement('style');
    fades.textContent=`
      body.is-phone .mod-root { mask-image:linear-gradient(transparent,black 120px,black calc(100% - 100px),transparent); }
      body.is-phone .workspace-leaf-content > .view-content { display:flex;flex:1;min-height:0;position:relative;mask-image:linear-gradient(transparent,black 60px); }
      body.is-phone .workspace-leaf-content > .view-content > .markdown-preview-view { --view-bottom-fade-mask:linear-gradient(black 80%,transparent);mask-image:var(--view-bottom-fade-mask); }
      body.is-phone .workspace-leaf-content > .view-content::before,
      body.is-phone .workspace-leaf-content > .view-content::after { content:'';position:absolute;inset-inline:0;height:100px;z-index:2;pointer-events:none;backdrop-filter:blur(2px);background:linear-gradient(var(--background-primary),transparent); }
      body.is-phone .workspace-leaf-content > .view-content::before { top:0; }
      body.is-phone .workspace-leaf-content > .view-content::after { bottom:0;transform:rotate(180deg); }
    `;
    document.head.appendChild(fades);
    plugin.updateDocumentStyles();
  });
  const navbar = page.locator('.fixture-mobile-navbar');
  const header = page.locator('.fixture-view:visible .fixture-mobile-header');
  const menu = page.getByRole('dialog', { name: '导航设置', exact: true });
  const openMenu = () => page.getByRole('button', { name: '导航设置', exact: true }).click();
  const topBefore = await page.locator('.nc-topbar').evaluate(el => el.getBoundingClientRect().top);
  await openMenu();
  assert.equal(await menu.getByRole('button', { name: '浮动（跟随 Obsidian）', exact: true }).getAttribute('aria-pressed'), 'true');
  await menu.getByRole('button', { name: '始终隐藏', exact: true }).click();
  await page.waitForFunction(() => plugin.savedData.settings.mobileChrome === 'hidden');
  assert.equal(await navbar.isVisible(), false); assert.equal(await header.isVisible(), false);
  assert.equal(await page.locator('.mobile-toolbar').isVisible(), false);
  const topAfter = await page.locator('.nc-topbar').evaluate(el => el.getBoundingClientRect().top);
  assert.ok(topBefore - topAfter >= 70, 'navigation controls reclaim native header and top padding');
  assert.ok(topAfter >= 24, 'OS status safe area is preserved');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await page.screenshot({ path: '/tmp/navigator-cards-test/mobile-chrome-hidden.png' });
  const fadeState=()=>page.evaluate(()=>{
    const content=chromeLeaf.view.containerEl.querySelector('.view-content');
    return {
      masks:[document.getElementById('views'),chromeLeaf.view.containerEl,content,chromeLeaf.view.previewMode.containerEl].map(el=>getComputedStyle(el).maskImage),
      overlays:['::before','::after'].map(p=>getComputedStyle(content,p).content),
      color:getComputedStyle(document.querySelector('.nc-home-button')).color,
      expectedColor:getComputedStyle(document.body).color
    };
  });
  let fades=await fadeState();
  assert.deepEqual(fades.masks,['none','none','none','none'],'hidden mode removes ancestor and preview fade masks');
  assert.deepEqual(fades.overlays,['none','none'],'hidden mode removes theme blur/fade overlays');
  assert.equal(fades.color,fades.expectedColor,'top buttons keep normal theme contrast');
  await page.evaluate(()=>document.body.classList.add('theme-dark'));
  fades=await fadeState();assert.equal(fades.color,fades.expectedColor,'dark theme uses its normal text instead of hardcoded black');
  await page.screenshot({path:'/tmp/navigator-cards-test/mobile-hidden-no-fade-dark.png'});
  await page.evaluate(()=>document.body.classList.remove('theme-dark'));
  // Full-bleed mobile windows can start at y=0 underneath a status overlay.
  // Unlike the original fixture, these cases reserve no space in the body.
  const safeGeometry = () => page.evaluate(() => ({
    top: document.querySelector('.nc-topbar').getBoundingClientRect().top,
    padding: parseFloat(getComputedStyle(chromeLeaf.view.containerEl).paddingTop)
  }));
  for (const inset of [24, 48, 59]) {
    await page.evaluate(inset => {
      document.body.style.paddingTop = '0px'; document.body.style.setProperty('--safe-area-inset-top', `${inset}px`);
      plugin.updateMobileChrome();
    }, inset);
    assert.deepEqual(await safeGeometry(), { top: inset + 4, padding: inset }, 'full-bleed content clears device-reported status height');
    await page.evaluate(() => { for (let i=0;i<5;i++) plugin.updateMobileChrome(); });
    assert.deepEqual(await safeGeometry(), { top: inset + 4, padding: inset }, 'repeated layout updates never accumulate padding');
  }
  await page.evaluate(() => { document.body.style.paddingTop = '20px'; document.body.style.setProperty('--safe-area-inset-top','48px'); plugin.updateMobileChrome(); });
  assert.deepEqual(await safeGeometry(), { top: 52, padding: 28 }, 'only the missing part of the native safe area is supplied');
  await page.evaluate(() => { document.body.style.paddingTop = '48px'; plugin.updateMobileChrome(); });
  assert.deepEqual(await safeGeometry(), { top: 52, padding: 0 }, 'native safe space is never added twice');
  await page.evaluate(() => { document.body.style.paddingTop='0px'; document.body.style.setProperty('--safe-area-inset-top','0px'); plugin.updateMobileChrome(); });
  assert.deepEqual(await safeGeometry(), { top: 28, padding: 24 }, 'portrait zero-inset WebViews retain a status-bar fallback');
  await page.evaluate(() => { document.body.style.setProperty('--safe-area-inset-top','0'); plugin.updateMobileChrome(); });
  assert.deepEqual(await safeGeometry(), { top: 28, padding: 24 }, 'unitless native zero is normalized before CSS max');
  await page.evaluate(() => { document.body.style.setProperty('--safe-area-inset-top','calc(20px + 28px)'); plugin.updateMobileChrome(); });
  assert.deepEqual(await safeGeometry(), { top: 52, padding: 48 }, 'native calculated insets resolve to actual pixels');
  await page.evaluate(() => { document.body.style.setProperty('--safe-area-inset-top','48px'); plugin.updateMobileChrome(); });
  await page.setViewportSize({ width: 390, height: 520 });
  assert.deepEqual(await safeGeometry(), { top: 52, padding: 48 }, 'keyboard resize is not interpreted as a status inset');
  await page.setViewportSize({ width: 844, height: 390 });
  await page.evaluate(() => { document.body.style.setProperty('--safe-area-inset-top','18px'); window.dispatchEvent(new Event('orientationchange')); });
  await page.waitForFunction(() => Math.abs(document.querySelector('.nc-topbar').getBoundingClientRect().top - 22) < 1);
  assert.deepEqual(await safeGeometry(), { top: 22, padding: 18 }, 'landscape uses reported inset without portrait fallback');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => {
    document.body.style.setProperty('--safe-area-inset-top','48px'); plugin.updateMobileChrome();
    const bar = document.body.createDiv({ cls: 'fixture-status-overlay' });
    bar.style.cssText='position:fixed;top:0;left:0;right:0;height:48px;background:var(--background-primary);z-index:20;padding:12px 18px;pointer-events:none';
    bar.textContent='16:01　　　　　　　　　Wi-Fi　52%';
  });
  await page.screenshot({ path: '/tmp/navigator-cards-test/mobile-status-safe-area.png' });
  await page.evaluate(() => { chromeLeaf.view.previewMode.containerEl.scrollTop = 100; plugin.updateMobileChrome(); });
  assert.equal(await page.evaluate(() => chromeLeaf.view.previewMode.containerEl.getBoundingClientRect().top), 48, 'scrolling remains below the fixed status-safe boundary');
  assert.equal((await safeGeometry()).padding, 48, 'scrolling the cards does not change the reserved status inset');
  await page.evaluate(() => {
    document.querySelector('.fixture-status-overlay').remove();
    chromeLeaf.view.previewMode.containerEl.scrollTop = 0;
    document.body.style.paddingTop='24px'; document.body.style.removeProperty('--safe-area-inset-top'); plugin.updateMobileChrome();
  });
  // Persistent hidden mode must survive native attempts to show the bars.
  await page.evaluate(() => { document.querySelector('.mobile-navbar').style.display = 'block'; document.querySelector('.view-header').style.display = 'flex'; });
  assert.equal(await navbar.isVisible(), false); assert.equal(await header.isVisible(), false);
  await openMenu();
  assert.equal(await menu.getByRole('button', { name: '始终隐藏', exact: true }).getAttribute('aria-pressed'), 'true');
  await menu.getByRole('button', { name: '始终显示', exact: true }).click();
  assert.equal(await page.evaluate(() => chromeLeaf.view.containerEl.style.getPropertyValue('--nc-mobile-viewport-top')), '', 'safe-area measurement cleared on mode exit');
  await page.evaluate(() => {
    for (const el of [document.querySelector('.mobile-navbar'), document.querySelector('.view-header')]) {
      el.style.display = 'none'; el.style.opacity = '0'; el.style.transform = 'translateY(80px)'; el.style.visibility = 'hidden'; el.style.pointerEvents = 'none';
    }
  });
  assert.equal(await navbar.isVisible(), true); assert.equal(await header.isVisible(), true);
  fades=await fadeState();assert.ok(fades.masks.every(mask => mask === 'none'),'fixed native bars do not leave floating fades');
  assert.equal(fades.overlays[0],'none','fixed layout removes floating overlays');
  assert.deepEqual(await navbar.evaluate(el => { const css=getComputedStyle(el); return [css.position, css.borderRadius, el.getBoundingClientRect().width]; }), ['static','0px',390], 'always visible uses a full-width native bar');
  assert.equal(await header.evaluate(el => getComputedStyle(el).position), 'static');
  const fixedGeometry = await navbar.evaluate(el => ({ bottom: el.getBoundingClientRect().bottom, top: el.getBoundingClientRect().top, contentBottom: chromeLeaf.view.previewMode.containerEl.getBoundingClientRect().bottom }));
  assert.equal(fixedGeometry.bottom,844,'the native footer occupies the bottom row of the viewport');
  assert.ok(fixedGeometry.contentBottom <= fixedGeometry.top,'reading contents end above the fixed footer');
  await page.screenshot({path:'/tmp/navigator-cards-test/mobile-chrome-fixed.png'});
  assert.deepEqual(await navbar.evaluate(el => { const css=getComputedStyle(el); return [css.opacity, css.transform, css.visibility, css.pointerEvents]; }), ['1','none','visible','auto']);
  await openMenu(); await menu.getByRole('button', { name: '浮动（跟随 Obsidian）', exact: true }).click();
  assert.equal(await navbar.isVisible(), false, 'floating mode restores native inline visibility');
  assert.equal(await page.evaluate(() => document.body.className.includes('nc-mobile-chrome-')), false);
  await page.evaluate(() => {
    for (const el of [document.querySelector('.mobile-navbar'), document.querySelector('.view-header')]) el.removeAttribute('style');
  });
  await openMenu(); await menu.getByRole('button', { name: '始终隐藏', exact: true }).click();
  await page.getByRole('link', { name: '打开文件夹：科研', exact: true }).click();
  await page.evaluate(() => { addNativeHeader(); plugin.updateDocumentStyles(); });
  assert.equal(await navbar.isVisible(), false, 'folder pages inherit the setting');
  // Editing the same navigation MD must restore the native controls without file-open.
  await page.evaluate(() => { chromeLeaf.view.previewMode.containerEl.style.display = 'none'; chromeLeaf.view.sourceMode.containerEl.style.display = ''; });
  await page.waitForFunction(() => !document.body.classList.contains('nc-mobile-chrome-hidden'));
  assert.equal(await navbar.isVisible(), true);
  await page.evaluate(() => { chromeLeaf.view.sourceMode.containerEl.style.display = 'none'; chromeLeaf.view.previewMode.containerEl.style.display = ''; });
  await page.waitForFunction(() => document.body.classList.contains('nc-mobile-chrome-hidden'));
  await page.locator('.nc-note-row[data-path="科研/概述.md"] .nc-note-card').click();
  assert.equal(await navbar.isVisible(), true, 'ordinary notes restore bars');
  assert.equal(await page.evaluate(() => document.body.classList.contains('nc-mobile-chrome-hidden')), false);
  await page.evaluate(async () => { await plugin.openHome(); addNativeHeader(); plugin.updateDocumentStyles(); });
  assert.equal(await navbar.isVisible(), false);
  // Switching to another existing tab also restores native controls.
  await page.evaluate(async () => {
    window.ordinaryLeaf = app.workspace.getLeaf('tab'); await ordinaryLeaf.openFile(app.vault.getAbstractFileByPath('欢迎.md'));
  });
  assert.equal(await navbar.isVisible(), true);
  await page.evaluate(() => app.workspace.revealLeaf(chromeLeaf));
  assert.equal(await navbar.isVisible(), false);
  await page.evaluate(() => { plugin.settings.cardNavigation = false; plugin.refreshMarkdownViews(); });
  assert.equal(await navbar.isVisible(), true, 'turning off card navigation restores native controls');
  await page.evaluate(() => { plugin.settings.cardNavigation = true; plugin.refreshMarkdownViews(); });
  await page.waitForFunction(() => document.body.classList.contains('nc-mobile-chrome-hidden'));
  await page.evaluate(() => {
    plugin.managedPaths.delete(chromeLeaf.view.file.path);
    plugin.scheduleViewRefresh();
  });
  await page.waitForFunction(() => !document.body.classList.contains('nc-mobile-chrome-hidden'));
  assert.equal(await navbar.isVisible(), true, 'navigation status removal restores controls');
  await page.evaluate(async () => { await plugin.refreshManagedPaths(); });
  assert.equal(await navbar.isVisible(), false);
  // The same preference never changes desktop chrome; dropdown provides a recovery path.
  await page.evaluate(() => { app.isMobile = false; document.body.classList.remove('is-mobile','is-phone'); plugin.updateDocumentStyles(); plugin.settingsTab.display(); document.body.appendChild(plugin.settingsTab.containerEl); });
  assert.equal(await navbar.isVisible(), true);
  await page.getByRole('tab', { name: '显示', exact: true }).click();
  const preference = page.locator('.setting-item').filter({ has: page.locator('.setting-item-name', { hasText: /^手机导航页工具栏$/ }) }).locator('select');
  assert.equal(await preference.inputValue(), 'hidden');
  await preference.selectOption('visible');
  await page.waitForFunction(() => plugin.savedData.settings.mobileChrome === 'visible');
  await page.evaluate(() => { app.isMobile = true; document.body.classList.add('is-mobile','is-phone'); plugin.updateDocumentStyles(); });
  assert.equal(await page.evaluate(() => document.body.classList.contains('nc-mobile-chrome-visible')), true);
  await page.evaluate(() => { plugin.onunload(); plugin.cleanups.forEach(cleanup => cleanup()); });
  assert.equal(await page.evaluate(() => document.body.className.includes('nc-mobile-chrome-') || document.querySelector('.nc-mobile-navigation') !== null || plugin.mobileChromeObserver !== null || plugin.mobileSafeAreaEl !== null || plugin.mobileSafeAreaCleanup !== null || chromeLeaf.view.containerEl.style.getPropertyValue('--nc-mobile-viewport-top') !== ''), false);
  assert.equal(await navbar.isVisible(), true, 'disable/unload restores native chrome');
  return { passed: true, cases: ['floating gradient masks and blur overlays removed in hidden and fixed modes','normal button contrast in light/dark themes','mobile menu with persistent hidden/fixed/native floating states; full-width fixed footer reserves viewport space', 'full-bleed status insets at 24/48/59px', 'partial/full native insets are not added twice', 'repeated layout changes never accumulate padding', 'zero-inset portrait fallback', 'rotation and keyboard resizing', 'native visibility mutations cannot override hidden/visible', 'floating restores native styles', 'folder inheritance', 'editing same navigation note restores toolbar via mode observer', 'ordinary notes and tab switching restore toolbar', 'desktop unaffected and settings recovery', 'unload removes overrides and safe-area observers'] };
};
