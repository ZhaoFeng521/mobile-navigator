const assert=require('node:assert/strict');
exports.run=async page=>{
 await page.setViewportSize({width:359,height:788});
 await page.evaluate(async()=>{app.isMobile=true;plugin.settings.workbenchEnabled=true;plugin.settings.autoRebuild=false;await plugin.initializeVault();document.body.classList.add('is-mobile','is-phone');await plugin.openCards();});
 await page.waitForTimeout(700);
 const fab=page.locator('.nc-note-fab:visible');assert.equal(await fab.count(),1);
 const touch=async(type,x,y)=>page.evaluate(({type,x,y})=>{
  const target=document.querySelector('.fixture-view:not([hidden]) .nc-page')||document.querySelector('.nc-page');
  const e=new Event(type,{bubbles:true});Object.defineProperty(e,'touches',{value:type==='touchend'||type==='touchcancel'?[]:[{clientX:x,clientY:y}]});target.dispatchEvent(e);
 },{type,x,y});
 await touch('touchstart',2,180);assert.equal(await fab.count(),0,'Edge swipe hides on first touch');
 await touch('touchcancel',2,180);assert.equal(await fab.count(),1,'Cancelled gesture restores FAB');
 await touch('touchstart',100,180);await touch('touchmove',101,230);assert.equal(await fab.count(),1,'Vertical scrolling retains FAB');await touch('touchend',101,230);
 await fab.click();assert.equal(await page.locator('.nc-creation-menu:visible').count(),1);
 await touch('touchstart',100,180);await touch('touchmove',120,182);assert.equal(await fab.count(),0,'Horizontal swipe hides without waiting for a frame');assert.equal(await page.locator('.nc-creation-menu:visible').count(),0);
 await page.evaluate(()=>{window.drawer=document.createElement('div');drawer.className='workspace-drawer mod-left';drawer.style.cssText='position:fixed;left:0;top:0;width:280px;height:100%;display:block';document.body.append(drawer);});
 await touch('touchend',120,182);assert.equal(await fab.count(),0,'Open drawer keeps FAB hidden');
 // Existing drawers are observed from block mount.
 await page.evaluate(()=>{drawer.style.display='none';plugin.scheduleViewRefresh();});await page.waitForTimeout(700);assert.equal(await fab.count(),1);
 await page.evaluate(()=>{drawer.style.display='block';});await page.waitForTimeout(30);assert.equal(await fab.count(),0,'Toolbar opening hides FAB via mutation');
 await page.evaluate(()=>{drawer.style.display='none';});await page.waitForTimeout(30);assert.equal(await fab.count(),1,'Closing sidebar restores without scrolling');
 await page.evaluate(()=>{drawer.style.display='block';plugin.scheduleViewRefresh();});await page.waitForTimeout(700);assert.equal(await fab.count(),0,'Rerender in open drawer stays hidden');
 await page.evaluate(()=>{drawer.style.display='none';});await page.waitForTimeout(50);assert.equal(await fab.count(),1);assert.equal(await page.locator('.nc-note-fab').count(),1,'Rerenders clean up previous floating controls');
 return {passed:true,cases:['edge swipe immediately hides','horizontal swipe closes menu','vertical scrolling retains FAB','cancel restores','open/close sidebar without scrolling','rerender cleanup']};
};
