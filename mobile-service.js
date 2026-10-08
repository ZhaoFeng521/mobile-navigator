"use strict";
const {Modal, Notice, Setting, TFile, TFolder, setIcon} = require("obsidian");
function el(parent, tag, cls = "", text) {
  const node = parent.ownerDocument.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  parent.appendChild(node); return node;
}
function action(parent, label, callback, cls = "", icon = null) {
  const node = el(parent, "button", "mn-button " + cls); node.type = "button";
  if (icon) { const mark = el(node, "span", "mn-action-icon"); mark.setAttribute("aria-hidden", "true"); setIcon(mark, icon); }
  el(node, "span", "", label);
  node.addEventListener("click", () => Promise.resolve().then(callback).catch(error => new Notice(error.message)));
  return node;
}
function input(parent, label, value = "", type = "text") {
  const wrap = el(parent, "label", "mn-field"), name = el(wrap, "span", "mn-field-label", label);
  const node = el(wrap, "input"); node.type = type; node.value = value; node.setAttribute("aria-label", label);
  return node;
}
function select(parent, label, values, value, change) {
  const wrap = el(parent, "label", "mn-field mn-select-field"); el(wrap, "span", "mn-field-label", label);
  const node = el(wrap, "select"); node.setAttribute("aria-label", label);
  for (const [id, name] of values) el(node, "option", "", name).value = id;
  node.value = value; node.addEventListener("change", () => change(node.value)); return node;
}
function uuid() { return globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + "-" + Math.random().toString(36).slice(2); }
class Sheet extends Modal {
  constructor(service, title) { super(service.app); this.service = service; this.sheetTitle = title; }
  onOpen() {
    this.titleEl.textContent = this.sheetTitle;
    this.modalEl.classList.add("mn-sheet", "mn-appearance");
    this.modalEl.dataset.mnSkin = this.service.plugin.settings.skin; this.modalEl.dataset.mnColor = this.service.plugin.settings.colorStyle;
    this.modalEl.setAttribute("aria-label", this.sheetTitle);
    this.service.sheets.add(this);
    this.body = el(this.contentEl, "div", "mn-sheet-body");
    this.error = el(this.contentEl, "p", "mn-sheet-error"); this.error.setAttribute("role", "alert");
    this.footer = el(this.contentEl, "div", "mn-sheet-footer");
    Promise.resolve(this.build()).catch(error => { if (this.error.isConnected) this.error.textContent = error.message; });
    // Keep the keyboard closed until the user chooses a field.
    this.modalEl.tabIndex = -1; this.modalEl.focus({preventScroll: true});
  }
  async run(callback) {
    if (this.busy) return;
    this.busy = true; this.error.textContent = "";
    this.footer.querySelectorAll("button").forEach(button => button.disabled = true);
    try { await callback(); } catch (error) { this.error.textContent = error.message; }
    finally { this.busy = false; this.footer.querySelectorAll("button").forEach(button => button.disabled = false); }
  }
  onClose() { this.service.sheets.delete(this); this.contentEl.replaceChildren(); }
}
class ActionSheet extends Sheet {
  constructor(service, title, items) { super(service, title); this.items = items; }
  build() {
    for (const [name, icon, callback] of this.items) action(this.body, name, () => this.run(async () => { await callback(); this.close(); }), "mn-sheet-action", icon);
    action(this.footer, "关闭", () => this.close());
  }
}
class DisplaySheet extends Sheet {
  constructor(service) { super(service, "显示方式"); }
  build() {
    this.modalEl.classList.add("mn-display-sheet");
    const plugin = this.service.plugin;
    const group = el(this.body,"div","mn-display-choices");
    for (const [id,name,icon] of [["horizontal","图标","layout-grid"],["vertical","列表","list"],["cards","卡片","panels-top-left"]]) {
      const button = action(group,name,() => this.run(async()=>{await plugin.setFolderLayout(id);this.sync();}),"mn-display-choice",icon); button.dataset.layout=id;
      const check=el(button,"span","mn-choice-check");setIcon(check,"check");check.setAttribute("aria-hidden","true");
    }
    this.segment("项目大小","size",[["small","小"],["medium","中"],["large","大"]],async value=>{
      if(plugin.settings.folderLayout === "cards") await plugin.setCardSize(value);else await plugin.setIconSize(value);
    });
    this.segment("排序","sort",[["modified","修改时间"],["name","名称"],["created","创建时间"]],value=>plugin.setSort(value,value === "name" ? "asc" : "desc"));
    const row=el(this.body,"div","mn-display-toggle-row");el(row,"span","mn-field-label","新到旧");
    this.direction=action(row,"新到旧",()=>this.run(async()=>{await plugin.setSort(plugin.settings.sortBy,plugin.settings.sortDirection === "desc" ? "asc" : "desc");this.sync();}),"mn-switch");
    this.direction.setAttribute("role","switch");
    action(this.footer,"完成",()=>this.close(),"mod-cta");this.sync();
  }
  segment(label,key,values,change) {
    const field=el(this.body,"section","mn-display-field");el(field,"div","mn-field-label",label);
    const group=el(field,"div","mn-segment");group.setAttribute("aria-label",label);
    for(const [id,name] of values){const button=action(group,name,()=>this.run(async()=>{await change(id);this.sync();}),"mn-segment-option");button.dataset[key]=id;}
  }
  sync() {
    const settings=this.service.plugin.settings;
    for(const [key,value] of [["layout",settings.folderLayout],["size",settings.folderLayout === "cards" ? settings.cardSize : settings.iconSize],["sort",settings.sortBy]])
      this.body.querySelectorAll(`[data-${key}]`).forEach(node=>node.setAttribute("aria-pressed",String(node.dataset[key]===value)));
    this.direction.setAttribute("aria-checked",String(settings.sortDirection === "desc"));
  }
}
class SavedFilterSheet extends Sheet {
  constructor(service,block,filter,collection,scan,selectedId=null) {
    super(service,"选择筛选");Object.assign(this,{block,filter,collection,scan});this.selected=selectedId || collection?.id || (filter ? "current" : "none");
  }
  build() {
    this.modalEl.classList.add("mn-saved-filter-sheet");
    const group=el(this.body,"div","mn-saved-filters");group.setAttribute("role","radiogroup");group.setAttribute("aria-label","已保存的筛选");
    const entries=[{id:"none",name:"不筛选",filter:null},...(this.filter&&!this.collection?[{id:"current",name:"当前筛选",filter:this.filter}]:[]),...this.service.plugin.settings.collections];
    for(const item of entries){
      const row=action(group,item.name,()=>{this.selected=item.id;this.sync();},"mn-saved-filter-option","folder-search");row.dataset.filterId=item.id;row.setAttribute("role","radio");
      if(item.filter)el(row,"small","mn-saved-filter-summary",this.service.filter.summary(item.filter));
      const check=el(row,"span","mn-filter-choice-check");setIcon(check,"check");check.setAttribute("aria-hidden","true");
    }
    action(this.footer,"确认",()=>this.run(async()=>{
      if(this.selected === "none"){
        if(this.block.mobilePage?.kind === "folder")await this.service.plugin.openCards(this.block.folderPath,false,this.block.navigationLeaf);
        else await this.service.openView("root",this.block.navigationLeaf);
      }else if(this.selected === "current")await this.service.openFilter(this.filter,this.block.navigationLeaf);
      else await this.service.openPage({kind:"collection",collectionId:this.selected},this.block.navigationLeaf);
      this.close();
    }),"mod-cta");
    action(this.footer,"新建",()=>{this.close();new FilterSheet(this.service,this.block,{folder:this.block.mobilePage?.kind === "folder"?this.block.folderPath:""},null,this.scan,value=>new SavedFilterSheet(this.service,this.block,null,null,this.scan,value.id).open()).open();},"mn-secondary-action","plus");
    this.sync();
  }
  sync(){this.body.querySelectorAll("[data-filter-id]").forEach(node=>node.setAttribute("aria-checked",String(node.dataset.filterId===this.selected)));}
}
class FilterSheet extends Sheet {
  constructor(service, block, filter, collection = null, scan = null, onSaved = null) {
    super(service, collection ? "编辑常用分类" : "筛选笔记"); this.block = block;
    this.draft = service.filter.normalizeFilter(filter); this.collection = collection; this.scan = scan; this.onSaved=onSaved;
  }
  async build() {
    const F = this.service.filter;
    this.name = input(this.body, "分类名称", this.collection?.name || ""); this.name.placeholder = "保存为常用时填写";
    this.tags = input(this.body, "标签", this.draft.tags.map(tag => "#" + tag).join(" "), "search"); this.tags.placeholder = "搜索标签，多个标签用空格分隔";
    this.suggestions = el(this.body, "div", "mn-tag-suggestions"); this.suggestions.setAttribute("aria-label", "标签候选");
    this.tags.addEventListener("input", () => { this.draft.tags = this.tags.value.split(/[\s,，]+/).filter(Boolean); this.suggestTags(); this.preview(); });
    select(this.body, "标签匹配", [["all","全部符合"],["any","符合任一"]], this.draft.match, value => { this.draft.match = value; this.preview(); });
    this.status = input(this.body, "状态 · status", String(this.draft.status), "search"); this.status.placeholder = "搜索已有状态；留空不限";
    this.statusList = el(this.body, "datalist"); this.statusList.id = "mn-status-" + uuid(); this.status.setAttribute("list", this.statusList.id);
    this.status.addEventListener("input", () => { this.draft.status = F.typedValue(this.status.value, this.valuesFor("status")); this.preview(); });
    this.scope = select(this.body, "文件夹范围", [["", "整个笔记库"]], this.draft.folder, value => { this.draft.folder = value; this.preview(); });
    const recursive = el(this.body, "label", "mn-check-row"), check = el(recursive, "input"); check.type = "checkbox"; check.checked = this.draft.includeSubfolders;
    el(recursive, "span", "", "包含子目录"); check.addEventListener("change", () => { this.draft.includeSubfolders = check.checked; this.preview(); });
    this.advanced = el(this.body, "details", "mn-advanced"); this.advanced.open = this.draft.properties.length > 0;
    el(this.advanced, "summary", "", "更多条件 · 任意属性");
    this.propertyList = el(this.advanced, "div", "mn-property-list");
    this.keys = el(this.advanced, "datalist"); this.keys.id = "mn-property-" + uuid();
    action(this.advanced, "添加属性条件", () => { this.draft.properties.push({key:"",op:"equals",value:""}); this.renderProperties(); }, "", "plus");
    this.count = el(this.body, "p", "mn-filter-count", "正在读取元数据…"); this.count.setAttribute("aria-live", "polite");
    action(this.footer, "重置", () => { this.draft = F.normalizeFilter(); this.tags.value = this.status.value = this.scope.value = ""; check.checked = true; this.body.querySelector('[aria-label="标签匹配"]').value = "all"; this.renderProperties(); this.preview(); });
    action(this.footer, this.collection ? "保存修改" : "保存为常用", () => this.run(() => this.save()));
    this.apply = action(this.footer, "查看结果", () => this.run(async () => { this.validate(); await this.service.openFilter(this.draft, this.block?.navigationLeaf); this.close(); }), "mod-cta");
    this.renderProperties();
    try {
      const scan = this.scan || await this.service.plugin.scanVaultWithManagedFallback();
      if (!this.service.sheets.has(this)) return;
      this.files = this.service.visible(scan).notes; this.candidates = F.candidates(this.files, this.service.app.metadataCache);
      for (const value of this.valuesFor("status")) el(this.statusList, "option").value = String(value);
      for (const key of this.candidates.properties.keys()) el(this.keys, "option").value = key;
      for (const folder of this.service.visible(scan).folders) el(this.scope, "option", "", folder.absPath).value = folder.absPath;
      if (this.draft.folder && !this.service.visible(scan).folders.some(f => f.absPath === this.draft.folder)) el(this.scope, "option", "", this.draft.folder + "（范围已失效）").value = this.draft.folder;
      this.scope.value = this.draft.folder; this.suggestTags(); this.renderProperties(); this.preview();
    } catch (error) { this.error.textContent = error.message; }
  }
  valuesFor(key) { return [...this.candidates?.properties.get(key)?.values() || []]; }
  suggestTags() {
    this.suggestions.replaceChildren();
    const terms = this.tags.value.split(/[\s,，]+/), last = terms.pop().replace(/^#/, "").toLocaleLowerCase();
    for (const tag of (this.candidates?.tags || []).filter(tag => tag.includes(last) && !terms.map(t => t.replace(/^#/, "")).includes(tag)).slice(0, 8)) {
      action(this.suggestions, "#" + tag, () => { this.tags.value = [...terms.filter(Boolean), "#" + tag].join(" ") + " "; this.draft.tags = this.tags.value.split(/\s+/).filter(Boolean); this.suggestTags(); this.preview(); }, "mn-tag-choice");
    }
  }
  renderProperties() {
    this.propertyList.replaceChildren();
    this.draft.properties.forEach((row, index) => {
      const group = el(this.propertyList, "div", "mn-property-row");
      const key = input(group, "属性名 " + (index + 1), row.key, "search"); key.setAttribute("list", this.keys.id);
      const values = el(group, "datalist"); values.id = "mn-value-" + uuid();
      const populate = () => { values.replaceChildren(); this.valuesFor(row.key).forEach(value => el(values, "option").value = String(value)); };
      select(group, "条件 " + (index + 1), [["equals","等于"],["contains","包含"],["not-equals","不等于"],["set","已设置"],["unset","未设置"]], row.op, value => { row.op = value; valueField.disabled = ["set","unset"].includes(value); this.preview(); });
      const valueField = input(group, "属性值 " + (index + 1), String(row.value), "search"); valueField.setAttribute("list", values.id); valueField.disabled = ["set","unset"].includes(row.op);
      key.addEventListener("input", () => { row.key = key.value; populate(); this.preview(); });
      valueField.addEventListener("input", () => { row.value = this.service.filter.typedValue(valueField.value, this.valuesFor(row.key)); this.preview(); });
      action(group, "删除条件", () => { this.draft.properties.splice(index,1); this.renderProperties(); this.preview(); }, "", "x"); populate();
    });
  }
  validate() {
    if (!this.service.filter.validFolder(this.draft.folder)) throw new Error("文件夹范围无效。");
    if (this.draft.properties.some(row => !row.key.trim() || !["set","unset"].includes(row.op) && row.value === "")) throw new Error("请填写完整属性条件，或删除空条件。");
  }
  preview() {
    if (!this.files || !this.count) return;
    const matched = this.files.filter(file => this.service.filter.matches(file, this.service.app.metadataCache.getFileCache(file), this.draft));
    this.count.textContent = `找到 ${matched.length} 篇 · ${this.service.filter.summary(this.draft)}`;
    this.apply.textContent = `查看 ${matched.length} 篇`;
  }
  async save() {
    this.validate(); const name = this.name.value.trim();
    if (!name || name.length > 60 || /[\r\n]/.test(name)) throw new Error("请填写 1–60 字的单行分类名称。");
    const settings = this.service.plugin.settings;
    if (settings.collections.some(c => c.name === name && c.id !== this.collection?.id)) throw new Error("已有同名分类，请换一个名称。");
    const value = {id: this.collection?.id || uuid(), name, filter: this.service.filter.normalizeFilter(this.draft)};
    const index = settings.collections.findIndex(c => c.id === value.id);
    if (index < 0) settings.collections.push(value); else settings.collections[index] = value;
    await this.service.plugin.saveSettings(); this.service.plugin.scheduleViewRefresh(); this.close(); this.onSaved?.(value);
  }
}
class MobileService {
  constructor(plugin, core) { this.plugin = plugin; this.app = plugin.app; this.core = core; this.filter = core.Filter; this.queue = Promise.resolve(); this.sheets = new Set(); }
  normalize() {
    const s = this.plugin.settings;
    if(!s.folderUiRestored){s.skin="soft";s.folderIconStyle="flat";s.folderUiRestored=true;}
    s.hideMobileTopButtons = typeof s.hideMobileTopButtons === "boolean" ? s.hideMobileTopButtons : true;
    for(const scope of ["navigation","note"]) {
      const top=scope+"TopChrome",bottom=scope+"BottomChrome";
      if(!["fixed","hidden","floating"].includes(s[top]))s[top]=scope === "navigation" && !s.hideMobileTopButtons ? "floating" : "hidden";
      if(!["fixed","hidden","floating"].includes(s[bottom]))s[bottom]=scope === "navigation" ? ({visible:"fixed",hidden:"hidden",floating:"floating"}[s.mobileChrome] || "floating") : "floating";
    }
    if(!["framed","tiles","underline"].includes(s.navigationStyle))s.navigationStyle="framed";
    s.previewTextSize = [80,90,100,110,120,130,140,150].includes(s.previewTextSize) ? s.previewTextSize : 100;
    for (const key of ["workbenchPinned","workbenchFolders"]) s[key] = Array.isArray(s[key]) ? [...new Set(s[key].filter(x => typeof x === "string"))] : [];
    s.collections = Array.isArray(s.collections) ? s.collections.filter(c => c && typeof c.id === "string" && /^[\w-]+$/.test(c.id) && typeof c.name === "string").map(c => ({id:c.id,name:c.name.slice(0,60),filter:this.filter.normalizeFilter(c.filter)})) : [];
    s.collections = s.collections.filter((c,i,a) => a.findIndex(v => v.id === c.id) === i);
    for (const key of ["mobileViews", "mobileFolderPages"]) s[key] = s[key] && typeof s[key] === "object" && !Array.isArray(s[key]) ? Object.fromEntries(Object.entries(s[key]).filter(([,v]) => typeof v === "string")) : {};
    s.mobilePageOverrides = s.mobilePageOverrides && typeof s.mobilePageOverrides === "object" && !Array.isArray(s.mobilePageOverrides) ? Object.fromEntries(Object.entries(s.mobilePageOverrides).filter(([,v]) => v?.kind === "filtered").map(([key,v]) => [key,{kind:"filtered",filter:this.filter.normalizeFilter(v.filter)}])) : {};
    if (!["directory","recent","favorites","last",...s.collections.map(c => "collection:" + c.id)].includes(s.startPage)) s.startPage = "directory";
    s.openOnMobile = typeof s.openOnMobile === "boolean" ? s.openOnMobile : true;
    s.openOnDesktop = typeof s.openOnDesktop === "boolean" ? s.openOnDesktop : false;
    s.mobileSettingsRevision = 1; s.navigationWidth = 100; s.workbenchEnabled = false;
  }
  dispose() { for (const sheet of [...this.sheets]) sheet.close(); }
  visible(scan) {
    const notes = [...scan.rootNotes], folders = [];
    const visit = node => { for (const folder of node.childFolders) { folders.push(folder); notes.push(...folder.directNotes); visit(folder); } }; visit(scan.root);
    return {notes, folders};
  }
  parsePage(source, kind, path) {
    let page = this.plugin.settings.mobilePageOverrides[path];
    if (page) return page;
    try { page = JSON.parse(source.match(/^page: (.+)$/m)?.[1] || "null"); } catch {}
    if (page && ["root","recent","favorites","collection","filtered"].includes(page.kind)) return page;
    if (kind) return {kind};
    return path === this.core.computeHomePath(this.plugin.settings) ? {kind:"directory"} : {kind:"folder"};
  }
  run(task) { const next = this.queue.then(task); this.queue = next.catch(() => {}); return next; }
  async openView(kind, leaf = null) { return this.openPage({kind: kind === "notes" || kind === "all" ? "root" : kind}, leaf); }
  async openFilter(filter, leaf) {
    const normalized = this.filter.normalizeFilter(filter);
    // Reuse only pages with exactly the same query; distinct queries retain native history identity.
    return this.openPage({kind:"filtered",filter:normalized}, leaf);
  }
  async openPage(page, leaf = null) {
    if (!["root","recent","favorites","collection","filtered"].includes(page.kind)) throw new Error("未知导航入口。");
    if (this.plugin.cardsUnloaded) return;
    if (!this.plugin.settings.initialized) await this.plugin.initializeVault({confirm:false});
    const key = page.kind === "collection" ? "collection:" + page.collectionId : page.kind === "filtered" ? "filtered:" + JSON.stringify(this.filter.normalizeFilter(page.filter)) : page.kind;
    const file = await this.run(async () => {
      const valid = async file => {
        if (!(file instanceof TFile)) return false;
        const content = await this.app.vault.cachedRead(file);
        return this.core.isManagedNavigatorPageContent(content) && JSON.stringify(this.parsePage(content,page.kind,file.path)) === JSON.stringify(page);
      };
      const saved = this.app.vault.getAbstractFileByPath(this.plugin.settings.mobileViews[key]);
      if (await valid(saved)) return saved;
      const labels = {root:"所有文件",recent:"最近",favorites:"收藏",collection:"分类",filtered:"筛选结果"};
      for (let i = 1; i <= 1000; i++) {
        const path = `Mobile Navigator · ${labels[page.kind]}${i === 1 ? "" : "-" + i}.md`, existing = this.app.vault.getAbstractFileByPath(path);
        if (path === this.core.computeHomePath(this.plugin.settings)) continue;
        if (existing && !await valid(existing)) continue;
        let result = existing;
        if (!result) {
          const json = JSON.stringify(page).replace(/`/g,"\\u0060");
          await this.plugin.runNavigationTask(() => this.plugin.writeManagedNavigatorPage(path, () => `---\nmobileNavigatorPages: true\nmobileNavigatorPageVersion: 1\n---\n\n## 自动导航\n\n\`\`\`mobile-navigator\nview: ${page.kind}\npage: ${json}\n\`\`\`\n\n---\n`));
          result = this.app.vault.getAbstractFileByPath(path);
        }
        this.plugin.managedPaths.add(path); this.plugin.settings.mobileViews[key] = path; await this.plugin.saveSettings(); return result;
      }
      throw new Error("导航文件重名过多，请调整文件名。");
    });
    return this.plugin.openNavigatorNote(file.path, leaf);
  }
  async openLegacyPage(state,leaf) {
    const page = this.core.Migration.legacyPage(state);
    if (page.kind === "directory") return this.plugin.openCards(state.folderPath || "",false,leaf);
    if (page.kind === "folder") return this.plugin.openCards(page.folder,false,leaf);
    return this.openPage(page,leaf);
  }
  async openStart(leaf) {
    const start = this.plugin.settings.startPage;
    if (start === "last") {
      const previous = this.plugin.settings.lastMobileEntry;
      if (previous?.kind === "folder" && this.app.vault.getAbstractFileByPath(previous.folder) instanceof TFolder) return this.plugin.openCards(previous.folder,false,leaf);
      if (previous && ["root","recent","favorites","filtered"].includes(previous.kind)) return this.openPage(previous,leaf);
      if (previous?.kind === "collection" && this.plugin.settings.collections.some(c => c.id === previous.collectionId)) return this.openPage(previous,leaf);
    }
    if (["recent","favorites"].includes(start)) return this.openView(start,leaf);
    if (start?.startsWith("collection:") && this.plugin.settings.collections.some(c => c.id === start.slice(11))) return this.openPage({kind:"collection",collectionId:start.slice(11)},leaf);
    return this.plugin.openNavigatorNote(this.core.computeHomePath(this.plugin.settings),leaf);
  }
  async togglePin(file) {
    const key = file instanceof TFolder ? "workbenchFolders" : "workbenchPinned", values = this.plugin.settings[key], i = values.indexOf(file.path);
    if (i < 0) values.push(file.path); else values.splice(i,1);
    await this.plugin.saveSettings(); this.plugin.scheduleViewRefresh();
  }
  migrate(oldPath,newPath) {
    const affected = path => typeof path === "string" && (path === oldPath || path.startsWith(oldPath + "/"));
    const map = path => affected(path) ? newPath + path.slice(oldPath.length) : path;
    const s = this.plugin.settings;
    for (const key of ["workbenchPinned","workbenchFolders"]) s[key] = newPath === null ? s[key].filter(path => !affected(path)) : s[key].map(map);
    if (newPath === null) {
      s.mobileViews = Object.fromEntries(Object.entries(s.mobileViews).filter(([,value]) => !affected(value)));
      s.mobilePageOverrides = Object.fromEntries(Object.entries(s.mobilePageOverrides).filter(([key]) => !affected(key)));
      s.mobileFolderPages = Object.fromEntries(Object.entries(s.mobileFolderPages).filter(([key]) => !affected(key)));
      return; // Deleted query scopes deliberately remain invalid, never broaden to all files.
    }
    s.collections.forEach(c => c.filter.folder = map(c.filter.folder));
    s.mobilePageOverrides = Object.fromEntries(Object.entries(s.mobilePageOverrides).map(([key,page]) => [map(key),{kind:"filtered",filter:{...page.filter,folder:map(page.filter.folder)}}]));
    s.mobileViews = Object.fromEntries(Object.entries(s.mobileViews).map(([key,value]) => {
      if (key.startsWith("filtered:")) {
        try { const filter = this.filter.normalizeFilter(JSON.parse(key.slice(9))); filter.folder = map(filter.folder); const page = {kind:"filtered",filter}; s.mobilePageOverrides[map(value)] = page; key = "filtered:" + JSON.stringify(filter); } catch {}
      }
      return [key,map(value)];
    }));
    s.mobileFolderPages = Object.fromEntries(Object.entries(s.mobileFolderPages).map(([key,value]) => [map(key),map(value)]));
    if (s.lastMobileEntry?.kind === "folder") s.lastMobileEntry.folder = map(s.lastMobileEntry.folder);
    if (s.lastMobileEntry?.filter?.folder) s.lastMobileEntry.filter.folder = map(s.lastMobileEntry.filter.folder);
  }
  collectionMenu(collection, block) {
    const settings = this.plugin.settings, index = settings.collections.indexOf(collection);
    const move = async step => { const target = index + step; if (target < 0 || target >= settings.collections.length) return; [settings.collections[index],settings.collections[target]] = [settings.collections[target],settings.collections[index]]; await this.plugin.saveSettings(); this.plugin.scheduleViewRefresh(); };
    new ActionSheet(this, collection.name, [
      ["编辑名称与条件","pencil", () => new FilterSheet(this,block,collection.filter,collection).open()],
      ...(index ? [["上移","arrow-up",() => move(-1)]] : []),
      ...(index < settings.collections.length-1 ? [["下移","arrow-down",() => move(1)]] : []),
      ["删除分类（保留笔记）","trash-2",async () => { settings.collections = settings.collections.filter(c => c.id !== collection.id); await this.plugin.saveSettings(); this.plugin.scheduleViewRefresh(); }]
    ]).open();
  }
  renderSettings(parent) {
    const plugin = this.plugin;
    new Setting(parent).setName("启动入口").setDesc("启动时进入指定页面；返回目录后不会再次跳转。")
      .addDropdown(d => { for (const [id,label] of [["directory","目录"],["recent","最近"],["favorites","收藏"],["last","上次导航入口"],...plugin.settings.collections.map(c => ["collection:"+c.id,c.name])]) d.addOption(id,label);
        d.setValue(plugin.settings.startPage).onChange(async value => {plugin.settings.startPage = value;await plugin.saveSettings();}); });
    for (const [key,label] of [["openOnMobile","手机启动时打开"],["openOnDesktop","电脑启动时打开"]]) new Setting(parent).setName(label).addToggle(t => t.setValue(plugin.settings[key]).onChange(async value => {plugin.settings[key] = value;await plugin.saveSettings();}));
    new Setting(parent).setName("导入 Navigator Cards 设置").setDesc("仅复制显示、可见范围、颜色标记和收藏；原插件、认证与新插件更新来源保持独立。")
      .addButton(b => b.setButtonText("导入设置…").onClick(() => new ActionSheet(this,"导入旧插件设置",[["确认导入适用字段","download",() => this.importSettings()]]).open()));
  }
  async importSettings() {
    const path = `${this.app.vault.configDir || ".obsidian"}/plugins/navigator-cards/data.json`;
    if (!await this.app.vault.adapter.exists(path)) throw new Error("未找到 Navigator Cards 的 data.json。");
    const data = JSON.parse(await this.app.vault.adapter.read(path)), old = data.settings || {};
    const fields = ["colorStyle","skin","folderLayout","iconSize","cardSize","folderIconStyle","folderIconColorMode","folderIconColor","textSize","itemColors","visibleExtensions","sortBy","sortDirection","showEmptyFolders","hideAttachmentFolders","hideWebviewsFolders","excludedFolders","excludedFolderNames","excludedFileNames","workbenchPinned","workbenchFolders"];
    for (const key of fields) if (Object.hasOwn(old,key)) this.plugin.settings[key] = structuredClone(old[key]);
    await this.plugin.saveSettings(); await this.plugin.loadSettings(); this.plugin.updateDocumentStyles(); this.plugin.scheduleViewRefresh();
    new Notice("已导入显示设置与收藏；请打开目录检查效果。");
  }
  async renderBlock(block, helpers) {
    const plugin = this.plugin, root = block.contentEl, version = ++block.renderVersion;
    if (block.navigationPositionCleanup) block.captureNavigationPosition(); block.navigationPositionCleanup?.();
    let scan;
    try { scan = await plugin.scanVaultWithManagedFallback(); } catch (error) { if (version === block.renderVersion) { root.replaceChildren(); el(root,"p","",error.message); } return; }
    if (version !== block.renderVersion || plugin.cardsUnloaded) return;
    const pageInfo = block.mobilePage || {kind: block.sourcePath === this.core.computeHomePath(plugin.settings) ? "directory" : "folder"};
    block.clearItemGestures(); block.clearFilePreviews(); block.clearCardLayouts(); block.selectableItems.clear(); root.replaceChildren();
    block.previewEl = root.closest(".markdown-preview-view"); block.previewEl?.classList.add("mn-card-document");
    block.previewEl?.classList.remove("mn-workbench-document"); if (block.previewEl) helpers.applyAppearance(block.previewEl,plugin.settings);
    const page = el(root,"div",`mn-page mn-mobile-page mn-size-${plugin.settings.iconSize} mn-card-size-${plugin.settings.cardSize}`);
    helpers.applyAppearance(page,plugin.settings); helpers.applyFolderColor(page,plugin.settings); helpers.applyDeviceProfile(page,this.app);
    page.style.width = "100%"; page.style.setProperty("--mn-text-scale",String(plugin.settings.textSize/100)); page.style.setProperty("--mn-preview-scale",String(plugin.settings.previewTextSize/100));
    page.dataset.mnNavigation=plugin.settings.navigationStyle;
    const header = el(page,"nav","mn-main-nav"); header.setAttribute("aria-label","主要导航");
    for (const [kind,label] of [["directory","目录"],["recent","最近"],["favorites","收藏"]]) {
      const button = action(header,label,() => kind === "directory" ? plugin.openCards("",false,block.navigationLeaf) : this.openView(kind,block.navigationLeaf),"mn-main-tab");
      const active = pageInfo.kind === kind || kind === "directory" && !["recent","favorites"].includes(pageInfo.kind); button.setAttribute("aria-current",active ? "page" : "false");
    }
    const gear = action(header,"设置",() => plugin.openQuickSettings(gear),"mn-nav-settings","ellipsis"); gear.setAttribute("aria-label","导航设置");
    const content = el(page,"div","mn-browser-content");
    block.renderSelectionBar(page,content);
    const all = this.visible(scan);
    if (pageInfo.kind === "directory") {
      page.classList.add("mn-directory-home");
      const row = action(content,"所有文件",() => this.openView("root",block.navigationLeaf),"mn-directory-all","folder-open"); el(row,"span","mn-entry-count",String(all.notes.length));
      const heading = (label,add) => { const h = el(content,"div","mn-directory-heading"); el(h,"h2","",label); action(h,"添加",add,"mn-add-entry","plus"); };
      heading("文件夹",() => plugin.showCreation("folder","",block.navigationLeaf));
      const group = el(content,"div","mn-directory-group"); block.renderItems(group,{...scan.root,directNotes:[]},"","vertical");
      group.querySelectorAll(".mn-folder-meta").forEach(meta => meta.textContent = meta.textContent.split(" · ")[0]);
      heading("常用分类",() => new FilterSheet(this,block,{},null,scan).open());
      const list = el(content,"div","mn-collection-list");
      if (!plugin.settings.collections.length) el(list,"p","mn-empty-hint","把常用筛选保存为分类，之后一键打开。");
      for (const collection of plugin.settings.collections) {
        const shell = el(list,"div","mn-collection-row");
        const entry = action(shell,collection.name,() => this.openPage({kind:"collection",collectionId:collection.id},block.navigationLeaf),"mn-collection-entry","folder-search");
        el(entry,"small","mn-collection-summary",this.filter.summary(collection.filter));
        el(entry,"span","mn-entry-count",String(all.notes.filter(f => this.filter.matches(f,this.app.metadataCache.getFileCache(f),collection.filter)).length));
        const more = action(shell,"…",() => this.collectionMenu(collection,block),"mn-collection-more"); more.setAttribute("aria-label","管理分类："+collection.name);
      }
    } else {
      let node = pageInfo.kind === "folder" ? this.core.findFolderByPath(scan.root,block.folderPath) : {...scan.root,directNotes:scan.rootNotes};
      if (!node) { el(content,"p","mn-empty-hint","文件夹已不存在。"); action(content,"返回目录",() => plugin.openCards("",false,block.navigationLeaf)); return; }
      const collection = pageInfo.kind === "collection" ? plugin.settings.collections.find(c => c.id === pageInfo.collectionId) : null;
      if (pageInfo.kind === "collection" && !collection) { el(content,"p","mn-empty-hint","分类已删除，笔记仍保留。"); action(content,"返回目录",() => plugin.openCards("",false,block.navigationLeaf)); return; }
      const filter = collection?.filter || (pageInfo.kind === "filtered" ? this.filter.normalizeFilter(pageInfo.filter) : null);
      if (pageInfo.kind === "recent") node = {...node,childFolders:[],directNotes:[...all.notes].sort((a,b) => b.stat.mtime-a.stat.mtime)};
      if (pageInfo.kind === "favorites") node = {...node,childFolders:all.folders.filter(f => plugin.settings.workbenchFolders.includes(f.absPath)),directNotes:all.notes.filter(f => plugin.settings.workbenchPinned.includes(f.path))};
      if (filter) node = {...node,childFolders:[],directNotes:all.notes.filter(f => this.filter.matches(f,this.app.metadataCache.getFileCache(f),filter))};
      const tools=el(content,"div","mn-compact-toolbar");
      const stats=el(tools,"div","mn-compact-stats");
      if(pageInfo.kind === "folder"){
        const parent=block.folderPath.includes("/")?block.folderPath.slice(0,block.folderPath.lastIndexOf("/")):"root";
        const back=action(stats,node.name,()=>parent === "root"?this.openView("root",block.navigationLeaf):plugin.openCards(parent,false,block.navigationLeaf),"mn-folder-location","chevron-left");back.setAttribute("aria-label","返回上级："+node.name);
      }
      el(stats,"small","mn-result-count",`${node.directNotes.length} 篇 · ${node.childFolders.length} 个文件夹`);
      const controls=el(tools,"div","mn-compact-controls");
      action(controls,({name:"名称",modified:"修改时间",created:"创建时间"})[plugin.settings.sortBy]+(plugin.settings.sortDirection === "desc"?" ↓":" ↑"),()=>plugin.setSort("modified",plugin.settings.sortDirection === "desc"?"asc":"desc"),"mn-sort-button");
      action(controls,({horizontal:"图标",vertical:"列表",cards:"卡片"})[plugin.settings.folderLayout]+" ⌄",()=>new DisplaySheet(this).open(),"mn-view-button");
      if(!["recent","favorites"].includes(pageInfo.kind)){
        const button=action(controls,"筛选",()=>new SavedFilterSheet(this,block,filter,collection,scan).open(),"mn-filter-button","filter");
        button.setAttribute("aria-label","筛选");button.setAttribute("aria-pressed",String(!!filter));button.title=collection?.name || (filter?this.filter.summary(filter):"选择已保存的筛选");
      }
      await plugin.prepareNotePreviews(node.directNotes);
      if (version !== block.renderVersion || plugin.cardsUnloaded) return;
      block.quickFilter = "all";
      const items = el(content,"div","mn-result-items");
      block.renderItems(items,node,"",plugin.settings.folderLayout);
      if (filter?.folder && !(this.app.vault.getAbstractFileByPath(filter.folder) instanceof TFolder)) el(content,"p","mn-empty-hint","分类的文件夹范围已失效，请编辑筛选范围。");
    }
    if (version !== block.renderVersion) return;
    const last = pageInfo.kind === "folder" ? {kind:"folder",folder:block.folderPath} : pageInfo;
    if (block.navigationLeaf === this.app.workspace.activeLeaf && block.navigationLeaf?.view?.file?.path === block.sourcePath && JSON.stringify(plugin.settings.lastMobileEntry) !== JSON.stringify(last)) { plugin.settings.lastMobileEntry = last; plugin.saveSettings().catch(error => new Notice(error.message)); }
    block.updateSelectionUI(); block.notifySizeChange(); block.bindNavigationPosition(); plugin.updateMobileChrome();
  }
}
module.exports = {MobileService};
