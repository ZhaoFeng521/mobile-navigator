const assert = require("node:assert/strict");

exports.run = async page => {
  await page.evaluate(async () => {
    await plugin.initializeVault(); await plugin.openCards();
    window.originalHomeLeaf = app.workspace.activeLeaf;
    window.startLeafCount = app.workspace.leaves.length;
    const plus = document.body.createEl("button", { text: "+", attr: { "aria-label": "新建标签页" } });
    // Same native plus-button sequence: insert an empty leaf, then activate it.
    plus.addEventListener("click", () => app.workspace.setActiveLeaf(app.workspace.getLeaf("tab")));
  });
  assert.equal(await page.locator('.nc-preview-icon').count(),0,'MD previews have no file badge');
  await page.locator('.nc-topbar').first().waitFor({state:'visible',timeout:1500});
  assert.equal(await page.getByRole('button',{name:'编辑目录说明',exact:true}).count(),0,'navigation has no bottom edit action');
  const textTop=await page.locator('.nc-note-preview').first().evaluate(el=>el.querySelector('.nc-preview-text').getBoundingClientRect().top-el.getBoundingClientRect().top);
  assert.ok(textTop<=11,'preview text starts at the top padding');
  assert.equal(await page.evaluate(() => plugin.settings.navigatorAsHomepage), true);
  await page.getByRole("button", { name: "新建标签页", exact: true }).click();
  await page.waitForFunction(() => app.workspace.activeLeaf !== originalHomeLeaf && app.workspace.activeLeaf.view.file?.path === "Home.md");
  assert.equal(await page.evaluate(() => app.workspace.leaves.length), await page.evaluate(() => startLeafCount + 1));
  assert.equal(await page.evaluate(() => openedMode), "preview");
  assert.deepEqual(await page.evaluate(() => app.workspace.activeLeaf.history.backHistory), []);

  // Repeated layout/activation events must reuse the tab that was just created.
  await page.evaluate(() => { for (let i = 0; i < 20; i++) { app.workspace.emit("layout-change"); app.workspace.emit("active-leaf-change", app.workspace.activeLeaf); } });
  await page.waitForTimeout(50);
  assert.equal(await page.evaluate(() => app.workspace.leaves.length), await page.evaluate(() => startLeafCount + 1));

  // Startup focuses an existing Home while keeping a restored note.
  const reuse = await page.evaluate(async () => {
    window.restoredNoteLeaf = app.workspace.getLeaf("tab");
    await restoredNoteLeaf.openFile(app.vault.getAbstractFileByPath("科研/概述.md"));
    const before = app.workspace.leaves.length;
    await Promise.all([plugin.openStartupHomepage(), plugin.openStartupHomepage()]);
    return { count: app.workspace.leaves.length - before, home: app.workspace.activeLeaf.view.file.path, note: restoredNoteLeaf.view.file.path };
  });
  assert.deepEqual(reuse, { count: 0, home: "Home.md", note: "科研/概述.md" });

  // A normal file operation that transiently activates an empty tab wins.
  const race = await page.evaluate(async () => {
    app.workspace.activateNewLeaf = true;
    const leaf = app.workspace.getLeaf("tab");
    const render = leaf.renderFile;
    leaf.renderFile = async (...args) => { await new Promise(resolve => setTimeout(resolve, 40)); return render(...args); };
    await leaf.openFile(app.vault.getAbstractFileByPath("生活/概述.md"));
    app.workspace.activateNewLeaf = false;
    return leaf.view.file.path;
  });
  assert.equal(race, "生活/概述.md");
  const background = await page.evaluate(async () => {
    const previous = app.workspace.activeLeaf;
    app.workspace.activateNewLeaf = true;
    const leaf = await plugin.openFileInBackground(app.vault.getAbstractFileByPath("科研/概述.md"));
    app.workspace.activateNewLeaf = false;
    return { path: leaf.view.file.path, sameActive: app.workspace.activeLeaf === previous };
  });
  assert.deepEqual(background, { path: "科研/概述.md", sameActive: true });

  // Sidebar empties and a tab closed before its callback are never reopened.
  const excluded = await page.evaluate(async () => {
    const sidebar = app.workspace.getLeaf("tab"); sidebar.sidebar = true;
    app.workspace.setActiveLeaf(sidebar);
    await new Promise(resolve => setTimeout(resolve, 30));
    const sidebarType = sidebar.view.getViewType();
    const closed = app.workspace.getLeaf("tab"); app.workspace.setActiveLeaf(closed); closed.detach();
    await new Promise(resolve => setTimeout(resolve, 30));
    return { sidebarType, closedType: closed.view.getViewType() };
  });
  assert.deepEqual(excluded, { sidebarType: "empty", closedType: "empty" });

  // Follow the configured Home location, and do not generate missing pages.
  await page.evaluate(() => { plugin.settings.homePath = "生活"; plugin.settings.homeFileName = "生活"; });
  await page.getByRole("button", { name: "新建标签页", exact: true }).click();
  await page.waitForFunction(() => app.workspace.activeLeaf.view.file?.path === "生活/生活.md");
  const missing = await page.evaluate(async () => {
    plugin.settings.homeFileName = "尚未生成";
    const writes = app.vault.writes;
    const opened = await plugin.openStartupHomepage();
    const leaf = app.workspace.getLeaf("tab"); app.workspace.setActiveLeaf(leaf);
    await new Promise(resolve => setTimeout(resolve, 30));
    return { opened, writes: app.vault.writes - writes, type: leaf.view.getViewType() };
  });
  assert.deepEqual(missing, { opened: false, writes: 0, type: "empty" });

  const disabled = await page.evaluate(async () => {
    plugin.settings.homePath = ""; plugin.settings.homeFileName = "Home";
    plugin.settings.navigatorAsHomepage = false;
    const leaf = app.workspace.getLeaf("tab"); app.workspace.setActiveLeaf(leaf);
    await new Promise(resolve => setTimeout(resolve, 30));
    return { startup: await plugin.openStartupHomepage(), type: leaf.view.getViewType() };
  });
  assert.deepEqual(disabled, { startup: false, type: "empty" });

  const reload = async cold => {
    await page.evaluate(async cold => {
      plugin.settings.navigatorAsHomepage = true; await plugin.saveSettings();
      const saved = structuredClone(plugin.savedData);
      plugin.onunload(); plugin.cleanups.forEach(fn => fn());
      await app.workspace.revealLeaf(restoredNoteLeaf);
      app.workspace.layoutReady = !cold;
      app.workspace.readyCallbacks = [];
      app.workspace.onLayoutReady = callback => {
        app.workspace.readyCallbacks.push(callback);
        if (app.workspace.layoutReady) callback();
      };
      window.plugin = new PluginClass(app, { id: "navigator-cards" }); plugin.savedData = saved;
      await plugin.onload();
    }, cold);
  };
  await reload(false);
  await page.waitForFunction(()=>[...plugin.cardBlocks].some(block=>block.sourcePath==="Home.md"));
  await page.waitForTimeout(50);
  assert.equal(await page.evaluate(() => app.workspace.activeLeaf.view.file.path), "科研/概述.md", "reenabling the plugin preserves the active note");
  await reload(true);
  assert.equal(await page.evaluate(() => app.workspace.activeLeaf.view.file.path), "科研/概述.md", "startup waits for workspace restoration");
  await page.evaluate(() => {
    app.workspace.layoutReady = true;
    for (const callback of app.workspace.readyCallbacks) callback();
  });
  await page.waitForFunction(() => app.workspace.activeLeaf.view.file?.path === "Home.md");
  assert.equal(await page.evaluate(() => restoredNoteLeaf.view.file.path), "科研/概述.md");

  // A restored workspace with no Home/empty tabs adds exactly one Home tab.
  const fresh = await page.evaluate(async () => {
    for (const leaf of [...app.workspace.leaves]) if (leaf !== restoredNoteLeaf) leaf.detach();
    await app.workspace.revealLeaf(restoredNoteLeaf);
    const before = app.workspace.leaves.length;
    await Promise.all([plugin.openStartupHomepage(), plugin.openStartupHomepage()]);
    return { count: app.workspace.leaves.length - before, home: app.workspace.activeLeaf.view.file.path, note: restoredNoteLeaf.view.file.path };
  });
  assert.deepEqual(fresh, { count: 1, home: "Home.md", note: "科研/概述.md" });
  // Phone cold startup can restore plain Markdown before processors and file
  // indexing are ready. A late resolved event must repair it without a reload.
  await page.evaluate(async () => {
    plugin.settings.autoRebuild=false;plugin.settings.navigatorAsHomepage=true;await plugin.saveSettings();
    const saved=structuredClone(plugin.savedData);
    window.mobileHomeLeaf=app.workspace.activeLeaf;
    const home=app.vault.getAbstractFileByPath('Home.md');
    plugin.onunload();plugin.cleanups.forEach(fn=>fn());
    const preview=mobileHomeLeaf.view.previewMode.containerEl;
    preview.empty();preview.createEl('pre',{text:home.content});
    app.isMobile=true;document.body.classList.add('is-mobile','is-phone');
    app.workspace.layoutReady=false;app.workspace.readyCallbacks=[];
    app.workspace.onLayoutReady=callback=>{app.workspace.readyCallbacks.push(callback);if(app.workspace.layoutReady)callback();};
    window.originalGetFiles=app.vault.getFiles.bind(app.vault);
    window.originalGetCache=app.metadataCache.getFileCache;
    window.originalCachedRead=app.vault.cachedRead.bind(app.vault);
    window.mobileIndexReady=false;
    app.vault.getFiles=()=>mobileIndexReady?originalGetFiles():[];
    app.metadataCache.getFileCache=file=>mobileIndexReady?originalGetCache(file):undefined;
    app.vault.cachedRead=async file=>{if(!mobileIndexReady)throw new Error('Phone cache loading');return originalCachedRead(file);};
    window.plugin=new PluginClass(app,{id:'navigator-cards'});plugin.savedData=saved;
    window.coldWrites=app.vault.writes;window.coldLeaves=app.workspace.getLeavesOfType('markdown').length;
    await plugin.onload();
    app.workspace.layoutReady=true;for(const callback of app.workspace.readyCallbacks)callback();
  });
  await page.waitForTimeout(200);
  assert.equal(await page.evaluate(()=>mobileHomeLeaf.view.previewMode.containerEl.querySelector('.nc-page')!==null),false);
  await page.evaluate(()=>{mobileIndexReady=true;app.metadataCache.emit('resolved');});
  await page.waitForFunction(()=>mobileHomeLeaf.view.previewMode.containerEl.querySelector('.nc-topbar')!==null);
  assert.equal(await page.evaluate(()=>app.workspace.getLeavesOfType('markdown').length),await page.evaluate(()=>coldLeaves),'cold repair reuses the restored Home');
  assert.equal(await page.evaluate(()=>app.vault.writes),await page.evaluate(()=>coldWrites),'startup recovery does not write notes');
  assert.equal(await page.evaluate(()=>plugin.startupHomepagePending),false);
  // Registration alone can render a managed code block before global indexing.
  await page.evaluate(async()=>{
    plugin.settings.navigatorAsHomepage=false;plugin.managedPaths.clear();
    window.earlyFolderLeaf=app.workspace.getLeaf('tab');
    await earlyFolderLeaf.openFile(app.vault.getAbstractFileByPath('科研/科研.md'));
  });
  await page.waitForFunction(()=>earlyFolderLeaf.view.previewMode.containerEl.querySelector('.nc-topbar')!==null);
  assert.equal(await page.evaluate(()=>plugin.managedPaths.has('科研/科研.md')),true);
  assert.equal(await page.locator('.nc-preview-icon').count(),0);
  assert.equal(await page.locator('.nc-footer').count(),0);
  // A delayed recognizer must not let the postprocessor hide the empty shell.
  // Also repair classes retained by a reused native section from the old build.
  const ordering = await page.evaluate(async()=>{
    const file=app.vault.getAbstractFileByPath('科研/科研.md');
    const preview=earlyFolderLeaf.view.previewMode.containerEl;
    earlyFolderLeaf.children.forEach(child=>child.unload());earlyFolderLeaf.children=[];
    preview.empty();const sizer=preview.createDiv({cls:'markdown-preview-sizer'});
    const wrapper=sizer.createDiv(),blockEl=wrapper.createDiv();
    const line=file.content.split('\n').indexOf('```navigator-cards');
    const info={text:file.content,lineStart:line,lineEnd:line+1};
    let sectionInfo=null,releaseRead;
    const ctx={sourcePath:file.path,getSectionInfo:()=>sectionInfo,addChild:child=>{earlyFolderLeaf.children.push(child);child.load();}};
    const getCache=app.metadataCache.getFileCache,read=app.vault.cachedRead;
    plugin.managedPaths.delete(file.path);
    app.metadataCache.getFileCache=()=>undefined;
    app.vault.cachedRead=f=>f===file?new Promise(resolve=>{releaseRead=()=>resolve(file.content);}):read(f);
    const pending=plugin.codeProcessor('',blockEl,ctx);
    sectionInfo=info;plugin.postprocessor(wrapper,ctx);plugin.postprocessor(blockEl,ctx);
    const prematurelyHidden=wrapper.classList.contains('nc-fallback-navigation')||blockEl.classList.contains('nc-fallback-navigation');
    wrapper.classList.add('nc-fallback-navigation');blockEl.classList.add('nc-fallback-navigation');
    releaseRead();await pending;
    app.metadataCache.getFileCache=getCache;app.vault.cachedRead=read;
    plugin.postprocessor(wrapper,ctx);
    return {prematurelyHidden,hiddenWrappers:preview.querySelectorAll('.nc-fallback-navigation').length,
      visible:!!blockEl.querySelector('.nc-topbar')?.getBoundingClientRect().height};
  });
  assert.deepEqual(ordering,{prematurelyHidden:false,hiddenWrappers:0,visible:true},'delayed and reused mobile card sections remain visible');
  // Repeated cache/layout notifications keep the current card DOM and query.
  await page.evaluate(()=>{
    window.stablePage=earlyFolderLeaf.view.previewMode.containerEl.querySelector('.nc-page');
    for(let i=0;i<10;i++){app.metadataCache.emit('resolved');app.workspace.emit('layout-change');}
  });
  await page.waitForTimeout(250);
  assert.equal(await page.evaluate(()=>earlyFolderLeaf.view.previewMode.containerEl.querySelector('.nc-page')===stablePage),true);
  // A cache-ready event arriving during an old failed read must not be lost.
  await page.evaluate(()=>{
    plugin.managedPaths.delete('科研/科研.md');
    earlyFolderLeaf.view.previewMode.containerEl.empty();
    earlyFolderLeaf.view.previewMode.containerEl.createEl('pre',{text:'restored navigator source'});
    app.metadataCache.getFileCache=file=>file.path==='科研/科研.md'?undefined:originalGetCache(file);
    window.releaseStaleRead=null;
    app.vault.cachedRead=file=>file.path==='科研/科研.md'?new Promise(resolve=>{releaseStaleRead=()=>resolve('');}):originalCachedRead(file);
    window.pendingRecovery=plugin.recoverMarkdownViews();
  });
  await page.waitForFunction(()=>typeof releaseStaleRead==='function');
  await page.evaluate(()=>{app.metadataCache.getFileCache=originalGetCache;app.vault.cachedRead=originalCachedRead;app.metadataCache.emit('resolved');});
  await page.waitForTimeout(150);
  await page.evaluate(async()=>{releaseStaleRead();await pendingRecovery;});
  await page.waitForFunction(()=>earlyFolderLeaf.view.previewMode.containerEl.querySelector('.nc-topbar')!==null);
  const stopped=await page.evaluate(async()=>{
    plugin.managedPaths.delete('科研/科研.md');
    window.releaseLateRead=null;
    app.metadataCache.getFileCache=file=>file.path==='科研/科研.md'?undefined:originalGetCache(file);
    app.vault.cachedRead=file=>file.path==='科研/科研.md'?new Promise(resolve=>{releaseLateRead=()=>resolve(file.content);}):originalCachedRead(file);
    const pending=plugin.ensureManagedNavigator('科研/科研.md');
    plugin.scheduleMarkdownRecovery();plugin.onunload();plugin.cleanups.forEach(fn=>fn());
    releaseLateRead();const result=await pending;
    return {result,timer:plugin.markdownRecoveryTimer,checks:plugin.navigatorChecks.size};
  });
  assert.deepEqual(stopped,{result:false,timer:null,checks:0},'unload cancels pending repairs and recognition');
  return { passed: true, cases: ["card shells stay visible when postprocessing precedes async rendering; reused hidden wrappers are repaired", "MD preview starts with text and navigation footer removed", "mobile cold startup repairs a pre-rendered page after delayed indexing without writes or extra tabs", "code blocks render before managed-page scanning", "repeated readiness events preserve existing DOM; in-flight cache readiness is retried; unload cancels recovery", "plus opens Home in exactly one new tab", "repeated events do not duplicate Home", "startup reuses Home and preserves restored notes", "normal and background file-opening race", "sidebar and detached leaf guards", "custom Home and missing Home without writes", "disabled preference", "reload preserves note; cold startup waits then opens Home", "startup without Home adds one tab"] };
};
