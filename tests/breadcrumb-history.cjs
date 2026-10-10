const assert = require('node:assert/strict');
exports.run = async page => {
  await page.evaluate(async () => {
    plugin.settings.autoRebuild = false;
    await plugin.initializeVault(); await plugin.openCards();
    window.navigationLeaf = app.workspace.activeLeaf;
  });
  const path = () => page.evaluate(() => navigationLeaf.view.file.path);
  const open = folder => page.evaluate(folder => plugin.openCards(folder, false, navigationLeaf), folder);
  const back = () => page.evaluate(() => navigationLeaf.history.back());
  await open('生活'); await open('生活/旅行');
  await page.getByRole('navigation', {name:'文件夹路径'}).getByRole('button', {name:'生活',exact:true}).click();
  await page.waitForFunction(() => navigationLeaf.view.file.path === '生活/生活-mobile navigator.md');
  assert.deepEqual(await page.evaluate(() => navigationLeaf.history.backHistory), ['Home.md']);
  assert.deepEqual(await page.evaluate(() => navigationLeaf.history.forwardHistory), []);
  await back(); assert.equal(await path(), 'Home.md');
  // Entering children still pushes native history normally.
  await open('生活'); await open('生活/旅行');
  await back(); assert.equal(await path(), '生活/生活-mobile navigator.md');
  await back(); assert.equal(await path(), 'Home.md');
  // Clicking the current breadcrumb never introduces a duplicate entry.
  await open('生活');
  await page.getByRole('navigation', {name:'文件夹路径'}).getByRole('button', {name:'生活',exact:true}).click();
  await back(); assert.equal(await path(), 'Home.md');
  // An ancestor reached from a directly opened child drops that child too.
  await open('生活/旅行');
  await page.getByRole('navigation', {name:'文件夹路径'}).getByRole('button', {name:'生活',exact:true}).click();
  await page.waitForFunction(() => navigationLeaf.view.file.path === '生活/生活-mobile navigator.md');
  await back(); assert.equal(await path(), 'Home.md');
  // Obsidian stores view states, while the fixture uses file path strings.
  await open('生活'); await open('生活/旅行');
  await page.evaluate(async () => {
    navigationLeaf.history.backHistory = navigationLeaf.history.backHistory.map(file => ({title:file,state:{type:'markdown',state:{file}},eState:{}}));
    await plugin.openCards('生活', false, navigationLeaf, true);
  });
  assert.deepEqual(await page.evaluate(() => navigationLeaf.history.backHistory), [{title:'Home.md',state:{type:'markdown',state:{file:'Home.md'}},eState:{}}]);
  return {passed:true,cases:['ancestor breadcrumb removes descendants from native back history','normal child navigation and current breadcrumb','directly opened child','Obsidian view state entries']};
};
