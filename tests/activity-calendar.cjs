const assert=require('node:assert/strict');
exports.run=async page=>{
  const view=selector=>page.locator('.fixture-view:visible '+selector);
  await page.evaluate(async()=>{
    plugin.settings.autoRebuild=false;
    await app.vault.createFolder('日历验证');await app.vault.createFolder('日历验证/attachments');
    const now=new Date(),previous=new Date(now);previous.setDate(previous.getDate()-1);
    window.calendarToday=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    window.calendarPrevious=`${previous.getFullYear()}-${String(previous.getMonth()+1).padStart(2,'0')}-${String(previous.getDate()).padStart(2,'0')}`;
    for(const [name,type] of [['第一篇','md'],['第二篇','md'],['附件','pdf'],['画布','canvas']])await app.vault.create(`日历验证/${name}.${type}`,'日历测试正文');
    await app.vault.create('日历验证/attachments/隐藏.md','不计入');
    await plugin.initializeVault();
    // Leave only deliberately known days in this fixture.
    for(const file of app.vault.getFiles())file.stat.mtime=new Date(2023,0,1,12).getTime();
    plugin.settings.calendarFileActivity={[calendarToday]:{'日历验证/第一篇.md':new Date(now.getFullYear(),now.getMonth(),now.getDate(),10).getTime()},[calendarPrevious]:{'日历验证/第一篇.md':new Date(previous.getFullYear(),previous.getMonth(),previous.getDate(),10).getTime()}};
    plugin.settings.homeWidgetActivity={[calendarPrevious]:['日历验证/第一篇.md','日历验证/第二篇.md','日历验证/attachments/隐藏.md','Home.md','不存在.md']};
    plugin.workbench.calendar.normalize();
    app.vault.getAbstractFileByPath('日历验证/第一篇.md').stat.mtime=Date.now()-1000;
    app.vault.getAbstractFileByPath('日历验证/附件.pdf').stat.mtime=Date.now()-1000;
    await plugin.workbench.openView('calendar');window.calendarLeaf=app.workspace.activeLeaf;
  });
  await view('.nc-activity-calendar').waitFor();
  const today=await page.evaluate(()=>calendarToday),previous=await page.evaluate(()=>calendarPrevious);
  const day=key=>view(`.nc-calendar-day[data-day="${key}"]`);
  assert.equal(await view('.nc-quick-filters').isVisible(),false);
  assert.equal(await view('.nc-search-toggle').isVisible(),false);
  assert.equal(await view('.nc-display-button').isVisible(),false);
  assert.equal(await page.getByRole('navigation',{name:'主要导航'}).filter({visible:true}).getByRole('button',{name:'日历',exact:true}).getAttribute('aria-current'),'page');
  assert.equal(await day(today).getAttribute('data-count'),'2');assert.equal(await day(today).getAttribute('data-level'),'2');
  assert.equal(await view('.nc-calendar-file').count(),2);
  if(!(await day(previous).count())){await view('.nc-calendar-arrow').first().click();}
  await day(previous).click();
  assert.equal(await day(previous).getAttribute('data-count'),'2','Historical records exclude hidden, generated and missing files');
  assert.deepEqual(await view('.nc-calendar-file').evaluateAll(rows=>rows.map(row=>row.dataset.path).sort()),['日历验证/第一篇.md','日历验证/第二篇.md']);
  await view('.nc-calendar-today').click();
  await page.evaluate(async()=>{
    const file=app.vault.getAbstractFileByPath('日历验证/第一篇.md');
    await app.vault.modify(file,'第一次修改');await app.vault.modify(file,'第二次修改');
    await app.vault.modify(app.vault.getAbstractFileByPath('日历验证/第二篇.md'),'新的修改');
  });
  await page.waitForFunction(()=>document.querySelector('.fixture-view:not([style*="display: none"]) .nc-calendar-day[aria-current="date"]')?.dataset.count==='3');
  assert.equal(await day(today).getAttribute('data-count'),'3','Repeated modifications count as one file per day');
  assert.ok(await page.evaluate(()=>Object.hasOwn(plugin.settings.calendarFileActivity[calendarPrevious],'日历验证/第一篇.md')),'Later edits retain prior days');
  await page.evaluate(async()=>{for(let i=0;i<6;i++)await app.vault.create(`日历验证/新增${i}.md`,'新增正文');});
  await page.waitForFunction(()=>document.querySelector('.fixture-view:not([style*="display: none"]) .nc-calendar-day[aria-current="date"]')?.dataset.count==='9');
  assert.equal(await day(today).getAttribute('data-level'),'4');
  await page.evaluate(async()=>{await plugin.saveSettings();await plugin.loadSettings();await app.vault.rename(app.vault.getAbstractFileByPath('日历验证/第一篇.md'),'日历验证/改名.md');});
  await page.waitForFunction(()=>document.querySelector('.fixture-view:not([style*="display: none"]) .nc-calendar-file[data-path="日历验证/改名.md"]'));
  assert.ok(await page.evaluate(()=>Object.hasOwn(plugin.settings.calendarFileActivity[calendarPrevious],'日历验证/改名.md')),'Rename migrates all historical days');
  await page.evaluate(async()=>{for(let i=0;i<24;i++)await app.vault.create(`日历验证/更多记录${i}.md`,'更多记录');});
  await page.waitForFunction(()=>document.querySelector('.fixture-view:not([style*="display: none"]) .nc-calendar-day[aria-current="date"]')?.dataset.count==='33');
  for(const skin of ['paper','round','gallery','cabinet','soft','theme'])for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:900});
    await page.evaluate(async({skin,width})=>{app.isMobile=width<1100;document.body.classList.toggle('is-mobile',app.isMobile);document.body.classList.toggle('is-tablet',width===768);document.body.classList.toggle('theme-dark',width===320||width===768);await plugin.setTextSize(width===320?150:100);await plugin.setSkin(skin);await [...plugin.cardBlocks].find(block=>block.navigationView==='calendar').render();},{skin,width});
    await view('.nc-activity-calendar').waitFor();
    assert.equal(await view('nav[aria-label="主要导航"]').getByRole('button',{name:'文件',exact:true}).count(),0);
    const split=await view('.nc-activity-calendar').evaluate(root=>{const month=root.querySelector('.nc-calendar-month').getBoundingClientRect(),details=root.querySelector('.nc-calendar-details').getBoundingClientRect();return {wide:root.closest('.nc-page').dataset.ncHomeLayout==='landscape'&&root.closest('.nc-page').clientWidth>=700,left:details.left>=month.right,below:details.top>=month.bottom};});
    assert.equal(split.wide?split.left:split.below,true);
    const geometry=await view('.nc-activity-calendar').evaluate(root=>({overflow:document.documentElement.scrollWidth>innerWidth,scrolling:[...root.querySelectorAll('*')].some(node=>node.clientHeight>0&&node.scrollHeight>node.clientHeight+2&&['auto','scroll'].includes(getComputedStyle(node).overflowY)),days:[...root.querySelectorAll('.nc-calendar-day')].map(node=>{const r=node.getBoundingClientRect();return {left:r.left,right:r.right,height:r.height};})}));
    assert.equal(geometry.overflow,false,JSON.stringify({skin,width}));assert.equal(geometry.scrolling,split.wide);assert.ok(geometry.days.every(day=>day.left>=0&&day.right<=width+1&&day.height>=44));
    if(skin==='paper'&&width===390)await page.screenshot({path:'/tmp/navigator-cards-test/activity-calendar-phone.png',fullPage:true});
    if(skin==='paper'&&width===1440)await page.screenshot({path:'/tmp/navigator-cards-test/activity-calendar-desktop.png',fullPage:true});
  }
  const scrollable=view('.nc-calendar-files');await scrollable.focus();
  await scrollable.evaluate(node=>node.scrollTop=200);assert.ok(await scrollable.evaluate(node=>node.scrollTop>0));
  await page.waitForFunction(()=>!plugin.viewRefreshTimer&&[...plugin.cardBlocks].every(b=>!b.restoringPosition));
  await page.evaluate(()=>window.resizeCalendarRoot=document.querySelector('.fixture-view:not([style*="display: none"]) .nc-activity-calendar'));
  for(const width of [540,1024]){
    await page.setViewportSize({width,height:900});
    assert.equal(await view('.nc-activity-calendar').evaluate((root,width)=>{const a=root.querySelector('.nc-calendar-month').getBoundingClientRect(),b=root.querySelector('.nc-calendar-details').getBoundingClientRect();const list=root.querySelector('.nc-calendar-files');return root===resizeCalendarRoot&&(width===540?b.top>=a.bottom&&getComputedStyle(list).overflowY!=='auto':b.left>=a.right&&list.scrollHeight>list.clientHeight&&getComputedStyle(list).overflowY==='auto');},width),true);
  }
  await view('.nc-calendar-today').click();
  const oldMonth=await view('.nc-calendar-title').textContent();await view('.nc-calendar-arrow').last().click();assert.notEqual(await view('.nc-calendar-title').textContent(),oldMonth);
  await view('.nc-calendar-today').click();assert.equal(await day(today).getAttribute('aria-pressed'),'true');
  await day(today).focus();await page.keyboard.press('ArrowLeft');assert.equal(await day(previous).getAttribute('aria-pressed'),'true');
  await view('.nc-calendar-file[data-path="日历验证/改名.md"]').click();await page.waitForFunction(()=>calendarLeaf.view.file.path==='日历验证/改名.md');
  await page.evaluate(()=>calendarLeaf.back());await view('.nc-activity-calendar').waitFor();assert.equal(await day(previous).getAttribute('aria-pressed'),'true','Return restores selected date');
  return {passed:true,cases:['Calendar replaces navigation Search; month heatmap counts distinct modified files; date selection shows matching files','Previous edition activity and last modification baseline merge without duplicates; later edits retain prior days','Create/modify deduplication, persistence and rename migration; hidden/generated/missing files excluded','Six UI styles, four widths and large fonts; tablet/desktop calendar on left and files on right; phone uses one column without nested scroll, long right-hand file lists scroll independently on wide panes; next month, Today and arrow keys','Opening a daily result uses the same pane; returning restores date selection']};
};
