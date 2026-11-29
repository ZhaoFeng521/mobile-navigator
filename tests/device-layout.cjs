const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
exports.run=async page=>{
 const module={exports:{}};new Function('require','module','exports',fs.readFileSync(path.join(__dirname,'../cards.js'),'utf8'))(name=>name==="obsidian"?{Modal:class{}}:require("." + name),module,module.exports);
 const detect=(flags,ua,platform,touch,classes=[])=>module.exports.deviceProfile({isMobile:!flags.isDesktopApp},{body:{classList:{contains:x=>classes.includes(x)}}},flags,{userAgent:ua,platform,maxTouchPoints:touch});
 assert.equal(detect({isDesktopApp:true},'Macintosh','MacIntel',0).device,'desktop');
 assert.equal(detect({isMobileApp:true,isIosApp:true},'Macintosh','MacIntel',5,['is-phone']).device,'ipad');
 assert.equal(detect({isMobileApp:true,isIosApp:true},'iPhone','iPhone',5).tablet,false);
 assert.equal(detect({isMobileApp:true,isAndroidApp:true},'Android Mobile','Linux arm',5).tablet,false);
 assert.equal(detect({isMobileApp:true,isAndroidApp:true},'Android','Linux arm',5).tablet,true);
 await page.addStyleTag({content:'.is-tablet button:not(.clickable-icon){padding:4px 20px}'});
 const scenarios=[['ipad',true,'iPad','iPad',5,['is-mobile','is-ios','is-tablet']],['ipad-split',true,'Macintosh','MacIntel',5,['is-mobile','is-ios','is-phone']],['android-tablet',true,'Android','Linux arm',5,['is-mobile','is-android','is-tablet']],['android-phone',false,'Android Mobile','Linux arm',5,['is-mobile','is-android','is-phone']],['iphone',false,'iPhone','iPhone',5,['is-mobile','is-ios','is-phone']],['desktop',true,'Macintosh','MacIntel',0,[]]];
 await page.evaluate(async()=>{plugin.settings.workbenchEnabled=true;plugin.settings.autoRebuild=false;await plugin.initializeVault();});
 for(const [name,desktop,ua,platform,touch,classes] of scenarios){
  await page.setViewportSize({width:name.includes('phone')?390:1024,height:850});
  await page.evaluate(async({ua,platform,touch,classes})=>{document.body.classList.remove('is-mobile','is-ios','is-android','is-phone','is-tablet');document.body.classList.add(...classes);app.isMobile=classes.includes('is-mobile');for(const [key,value]of Object.entries({userAgent:ua,platform,maxTouchPoints:touch}))Object.defineProperty(navigator,key,{value,configurable:true});await plugin.openCards();},{ua,platform,touch,classes});
  await page.waitForTimeout(400);assert.equal(await page.locator('.nc-desktop-page').count(),desktop?1:0,name);assert.equal(await page.locator('.nc-home-main-entry').count(),2,name+' retains shared homepage');
  if(desktop){assert.equal(await page.locator('.nc-note-fab').count(),0,name+' has no phone FAB');assert.equal(await page.getByRole('button',{name:'新建速记',exact:true}).count(),1);for(const width of [1024,540]){await page.setViewportSize({width,height:850});await page.waitForTimeout(80);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,name+' responsive width '+width);assert.equal(await page.locator('.nc-desktop-page').count(),1,name+' retains tablet layout');}}
 }
 return {deviceLayout:'passed',scenarios:scenarios.map(x=>x[0])};
};
