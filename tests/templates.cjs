const assert = require("node:assert/strict");

exports.run = async (page, outDir) => {
  page.setDefaultTimeout(5000);
  await page.setViewportSize({ width: 359, height: 788 });
  const source = '---\ntags: ["team","shared"]\nstatus: "open"\npriority: 0\n---\n# {{title}}\n{{folder}} {{date}} {{time}} {{date:YYYY-MM}} {{weekday}}\n{{custom}}';
  await page.evaluate(async source => {
    app.isMobile = true;
    document.body.classList.add("is-mobile","is-phone");
    plugin.settings.autoRebuild = false;
    await plugin.initializeVault();
    await app.vault.create("templates/Meeting.md", source);
    await app.vault.create("templates/Quick.md", "Quick {{title}}");
    await app.vault.create("templates/Hidden.md", "---\nautoNavigatorPages: true\n---\n");
    await plugin.workbench.update({templateFolder:"templates"});
    plugin.settingsTab.display();
    document.body.append(plugin.settingsTab.containerEl);
  }, source);
  const choose = async (selector, name) => {
    await selector.click();
    const picker = page.locator(".nc-workbench-modal");
    assert.equal(await picker.getByText("Hidden",{exact:true}).count(),0);
    assert.equal(await picker.getByText("欢迎",{exact:true}).count(),0);
    await picker.getByRole("searchbox").fill(name);
    await picker.locator(".nc-wb-search-result").first().click();
    await picker.waitFor({state:"hidden"});
  };
  const defaults = page.locator(".nc-template-default button");
  await choose(defaults.nth(0), "Meeting");
  await choose(defaults.nth(1), "Quick");
  await page.evaluate(async () => {
    plugin.settingsTab.containerEl.remove();
    await plugin.loadSettings();
    window.testDate = new Date(2026,9,6,12,34,56);
    window.showTest = kind => plugin.showCreation(kind,"科研",app.workspace.activeLeaf,testDate);
    showTest("folder-note");
  });
  const dialog = page.locator(".nc-creation-modal");
  const selected = dialog.locator(".nc-template-value");
  const submit = async () => {
    await dialog.getByRole("button",{name:"创建",exact:true}).click();
    await dialog.waitFor({state:"hidden"});
    return page.evaluate(() => {
      const file = app.workspace.activeLeaf.view.file;
      return {path:file.path,text:file.content,props:app.metadataCache.getFileCache(file).frontmatter};
    });
  };
  assert.equal(await selected.textContent(),"Meeting");
  await page.screenshot({path:outDir+"/note-template.png"});
  await dialog.getByLabel("标签",{exact:true}).fill("shared notes");
  await dialog.getByLabel("状态",{exact:true}).fill("done");
  await dialog.locator("summary").first().click();
  await dialog.locator(".nc-creation-advanced-body input").first().fill("Sync");
  const result = await submit();
  assert.equal(result.path,"科研/Sync.md");
  assert.deepEqual(result.props,{tags:["team","shared","notes"],status:"done",priority:0});
  assert.match(result.text,/# Sync\n科研 2026-10-06 12:34 2026-10 星期二\n{{custom}}$/);
  assert.equal(await page.evaluate(()=>app.vault.getAbstractFileByPath("templates/Meeting.md").content),source);
  await page.evaluate(()=>showTest("quick"));
  assert.equal(await selected.textContent(),"Quick");
  const quick = await submit();
  assert.equal(quick.text,"Quick 速记 2026-10-06 123456");
  await page.evaluate(()=>showTest("quick"));
  await choose(dialog.locator(".nc-template-select"),"Meeting");
  const second = await submit();
  assert.match(second.text,/# 速记 2026-10-06 123456-2/);
  await page.evaluate(()=>{plugin.settings.rememberTemplate=true;showTest("quick");});
  assert.equal(await selected.textContent(),"Quick");
  await choose(dialog.locator(".nc-template-select"),"空白笔记");
  assert.equal((await submit()).text,"");
  assert.deepEqual(await page.evaluate(()=>[plugin.savedData.settings.quickTemplatePath,plugin.savedData.settings.noteTemplatePath]),["","templates/Meeting.md"]);
  const state = await page.evaluate(async()=>{
    const v=app.vault;
    const named=await plugin.createItem("note","科研","Named",{},null,undefined,testDate);
    const errors=[];
    for(const path of ["templates/Missing.md","templates/Hidden.md"]) {
      try { await plugin.createItem("note","科研","Blocked",{},null,path,testDate); }
      catch(error) { errors.push(error.message); }
    }
    plugin.settings.diaryTemplatePath="templates/Meeting.md";
    const diary=await plugin.workbench.diary(testDate,null,{folder:"生活"});
    const original=diary.content;
    await v.modify(diary,"untouched");
    await plugin.workbench.diary(testDate,null,{folder:"生活"});
    await plugin.workbench.createTemplate();
    const template=app.workspace.activeLeaf.view.file;
    plugin.settings.showTemplatePicker=false;showTest("folder-note");
    return {named:named.content,errors,blocked:!!v.getAbstractFileByPath("科研/Blocked.md"),
      original,diary:diary.content,path:template.path,body:template.content};
  });
  assert.match(state.named,/# Named/);
  assert.equal(state.errors.length,2);
  assert.equal(state.blocked,false);
  assert.match(state.original,/# 2026-10-06/);
  assert.equal(state.diary,"untouched");
  assert.equal(state.path,"templates/新建模板.md");
  assert.match(state.body,/{{title}}/);
  assert.equal(await selected.count(),0);
  assert.match((await submit()).text,/tags: \["team","shared"\]/);
  return {passed:true, cases:["default templates","search and scope","optional title","variables","YAML merge","collision","blank","remember","missing/managed","diary preservation","create template","hidden picker"]};
};
