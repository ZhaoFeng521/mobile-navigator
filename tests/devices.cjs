const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
exports.run = async page => {
  const expectedDots = [{width:12,height:12,color:'rgb(185, 134, 131)'},{width:12,height:12,color:'rgb(186, 163, 107)'},{width:12,height:12,color:'rgb(126, 156, 175)'}];
  const quick = page.getByRole('group',{name:'快捷筛选',exact:true});
  const checkQuickColors = async () => {
    const dots = await quick.locator('.nc-quick-dot').evaluateAll(els=>els.map(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,color:getComputedStyle(el).backgroundColor})));
    assert.deepEqual(dots,expectedDots,'top quick-filter color dots remain visible with native tablet button padding');
  };
  // Native tablet text-button padding is the source of both collapsed controls.
  await page.addStyleTag({content:`:root {--size-4-1:4px;--size-4-5:20px;} .is-tablet button:not(.clickable-icon){padding:var(--size-4-1) var(--size-4-5);}`});
  const exported = {exports:{}};
  new Function('require','module','exports',fs.readFileSync(path.join(__dirname,'../cards.js'),'utf8'))(name => name === "obsidian" ? {Modal:class {}} : require("." + name),exported,exported.exports);
  const detect = (flags,ua,platform,touch,classes=[]) => exported.exports.deviceProfile({isMobile:!flags.isDesktopApp},{body:{classList:{contains:name=>classes.includes(name)}}},flags,{userAgent:ua,platform,maxTouchPoints:touch});
  assert.equal(detect({isDesktopApp:true,isMacOS:true},'Macintosh','MacIntel',0).device,'desktop');
  assert.equal(detect({isMobileApp:true,isIosApp:true,isTablet:true},'iPad','iPad',5).device,'ipad');
  assert.equal(detect({isMobileApp:true,isIosApp:true,isPhone:true},'Macintosh','MacIntel',5,['is-phone']).device,'ipad','iPad remains an iPad in narrow Split View');
  assert.equal(detect({isMobileApp:true,isIosApp:true,isPhone:true},'iPhone','iPhone',5).device,'iphone');
  assert.equal(detect({isMobileApp:true,isAndroidApp:true,isPhone:true},'Android Mobile','Linux arm',5).device,'android-phone');
  assert.equal(detect({isMobileApp:true,isAndroidApp:true,isTablet:true},'Android','Linux arm',5).device,'android-tablet');
  assert.equal(detect({isDesktopApp:true,isWin:true},'Windows','Win32',0).os,'windows');
  assert.equal(detect({isDesktopApp:true,isLinux:true},'Linux','Linux x86_64',0).os,'linux');
  assert.equal(detect({},'iPad','iPad',5,['is-mobile','is-ios','is-tablet']).device,'ipad','native body and UA fallback');
  await page.evaluate(async () => {
    app.isMobile=true; obsidian.Platform={isMobileApp:true,isIosApp:true,isTablet:true};
    document.body.classList.add('is-mobile','is-ios','is-tablet');
    await plugin.initializeVault(); await plugin.openCards(); plugin.updateDocumentStyles();
    const header=document.createElement('div');header.className='view-header fixture-ipad-header';header.textContent='原生标签页 · 侧栏';header.style.height='40px';app.workspace.activeLeaf.view.containerEl.prepend(header);
  });
  for (const width of [1024,768,430,320]) {
    await page.setViewportSize({width,height:900});
    await page.evaluate(() => plugin.updateDocumentStyles());
    const bar = page.getByRole('toolbar',{name:'导航工具栏'});
    assert.equal(await bar.isVisible(),true);
    const icons=await bar.locator('button.nc-icon-button').evaluateAll(buttons=>buttons.map(b=>({width:b.querySelector('svg').getBoundingClientRect().width,button:b.getBoundingClientRect().width,padding:getComputedStyle(b).paddingLeft})));
    assert.equal(icons.length,5); assert.ok(icons.every(i=>i.width>=16 && i.button>=40 && parseFloat(i.padding)<=10),'all tablet icons remain visible with native padding and mouse input');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width}px tablet page overflow`);
    await checkQuickColors();
    await page.evaluate(()=>plugin.setItemColor('科研',''));
    const card=page.locator('.nc-folder-card[aria-label="打开文件夹：科研"]');await card.click({button:'right'});
    const colors=page.getByRole('group',{name:'颜色标记',exact:true});
    assert.equal(await colors.getByRole('button',{name:'红色标记',exact:true}).count(),1);
    const dots=await colors.locator('.nc-swatch').evaluateAll(els=>els.map(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,color:getComputedStyle(el).backgroundColor})));
    assert.deepEqual(dots,[{width:12,height:12,color:'rgb(185, 134, 131)'},{width:12,height:12,color:'rgb(186, 163, 107)'},{width:12,height:12,color:'rgb(126, 156, 175)'}]);
    assert.ok(await colors.locator('button').evaluateAll(els=>els.every(el=>el.getBoundingClientRect().width>=40)));
    await colors.getByRole('button',{name:'红色标记',exact:true}).click();
    assert.equal(await page.evaluate(()=>plugin.settings.itemColors['科研']),'red');
    await quick.locator('[data-filter="red"]').click();
    await page.waitForFunction(()=>plugin.settings.colorFilter==='red' && document.querySelectorAll('.nc-folder-card').length===1);
    assert.equal(await quick.locator('[data-filter="red"]').getAttribute('aria-pressed'),'true');
    assert.equal(await page.locator('.nc-folder-card').getAttribute('aria-label'),'打开文件夹：科研');
    await quick.locator('[data-filter="all"]').click();
    await page.waitForFunction(()=>plugin.settings.colorFilter==='' && document.querySelectorAll('.nc-folder-card').length>1);
    for (const mode of ['hidden','visible','floating']) {
      await page.evaluate(mode=>plugin.setMobileChrome(mode),mode);
      assert.equal(await page.locator('.fixture-ipad-header').isVisible(),true,'phone chrome preferences cannot hide the native tablet navigation');
      assert.equal(await bar.isVisible(),true);
      assert.equal(await page.evaluate(()=>document.body.classList.contains('nc-mobile-chrome-hidden')||document.body.classList.contains('nc-mobile-chrome-visible')),false);
    }
    if (width === 768) await page.screenshot({path:'/tmp/navigator-cards-test/ipad-light-768.png'});
    await page.evaluate(()=>document.body.classList.add('theme-dark'));
    await checkQuickColors();
    await card.click({button:'right'});
    assert.ok(await colors.locator('.nc-swatch').evaluateAll(els=>els.every(el=>el.getBoundingClientRect().width===12)));
    await page.screenshot({path:`/tmp/navigator-cards-test/ipad-${width}.png`});
    await page.keyboard.press('Escape');await page.evaluate(()=>document.body.classList.remove('theme-dark'));
  }
  await page.evaluate(()=>{document.body.classList.remove('is-tablet');document.body.classList.add('is-phone');Object.defineProperty(navigator,'platform',{configurable:true,value:'MacIntel'});Object.defineProperty(navigator,'maxTouchPoints',{configurable:true,value:5});plugin.updateDocumentStyles();});
  assert.equal(await page.evaluate(()=>document.body.dataset.ncDevice),'ipad','desktop-looking iPad UA in phone layout is recognized');
  await page.evaluate(()=>{plugin.onunload();plugin.cleanups.forEach(cleanup=>cleanup());});
  assert.equal(await page.evaluate(()=>document.body.dataset.ncDevice),undefined);
  return {passed:true,cases:['iPad, iPhone, Android phone/tablet and desktop OS detection','Mac UA and narrow iPad Split View remain tablet','native tablet padding cannot collapse color dots or toolbar icons','top quick-filter color dots and red filter work in light/dark and 320/430/768/1024px','mouse right-click colors work in light/dark and 320/430/768/1024px','phone hidden/visible/floating preference leaves native tablet header intact','device metadata removed on unload']};
};
