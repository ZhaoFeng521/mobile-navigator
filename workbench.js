"use strict";
const { tr, languages, language, dateLabel } = require("./localization.js");
const { Modal, Notice, Setting, TFile, TFolder, setIcon } = require("obsidian");
const defaultDiaryTemplate = (locale) => [
  "---\ntype: daily\ndate: {{date}}\n---\n# {{date}} {{weekday}}",
  tr("## 今日计划", {}, locale), "- [ ] ", tr("## 今日记录", {}, locale), tr("## 今日回顾", {}, locale), ""
].join("\n\n");
const defaultDiaryTemplates = new Set(languages.map(defaultDiaryTemplate));
const MODULES = [["shortcuts", "快捷入口"], ["plugins", "插件快捷入口"]];
const VIEWS = { folders: "所有文件夹", notes: "笔记", calendar: "日历", reading: "继续阅读", tasks: "待办清单", tags: "标签漫游", search: "搜索", favorites: "收藏", all: "文件", recent: "最近", md: "MD 笔记", pdf: "PDF 文档", canvas: "Canvas", tagged: "颜色标记", red: "红色标记", yellow: "黄色标记", blue: "蓝色标记" };
const ICONS = ["calendar-days", "check-square", "columns-3", "layout-dashboard", "file-text", "folder", "star", "zap"];
const SHORTCUTS = [["tagged", "颜色标记"], ["random", "随机回顾"]];
const CONFIG = { modules: ["自定义工作台", "workbenchModules"], shortcuts: ["快捷入口自定义", "workbenchFolders"], folders: ["常用目录", "workbenchFolders"], pinned: ["置顶笔记", "workbenchPinned"], plugins: ["插件快捷入口", "workbenchCommands"] };
const LANDSCAPE_MODULES = [["tasks","待办清单","list-checks"],["reading","继续阅读","book-open"],["folders","常用目录","folder"],["recent","最近编辑","history"],["queue","待读队列","bookmark"]];
const DEFAULTS = { homeLandscapeReadingCount: 4, homeLayoutMode: "auto", homeLandscapeModules: ["tasks","reading","folders","recent"], workbenchEnabled: true, bottomNavLast: "favorites", diaryTemplatePath: "", workbenchModules: MODULES.map(([id]) => id), workbenchShortcuts: SHORTCUTS.map(([id]) => id), workbenchPinned: [], workbenchFolders: [], workbenchCommands: [], lastOpenedNote: "", workbenchViewPaths: {} };
const WRITING_FOLDERS = { diaryFolder: ["日记", "Diary"], quickNoteFolder: ["速记", "Quick Notes"] };
const usesChinesePaths = () => language() === "zh" || language() === "zh-TW";
const defaultWritingFolder = key => WRITING_FOLDERS[key][usesChinesePaths() ? 0 : 1];
function el(parent, tag, cls, text) {
  const node = parent.ownerDocument.createElement(tag); if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text; parent.appendChild(node); return node;
}
function action(parent, label, icon, callback, cls = "") {
  const b = el(parent, "button", `nc-button ${cls}`); b.type = "button";
  if (icon) setIcon(el(b, "span", "nc-wb-icon"), icon);
  el(b, "span", "", label);
  b.addEventListener("click", () => Promise.resolve().then(callback).catch(error => new Notice(error.message)));
  return b;
}
function folderPath(value) {
  if (typeof value !== "string") throw new Error(tr("请输入库内文件夹路径。"));
  const path = value.trim().replace(/\/$/, "");
  if (!path) return "";
  if (path.startsWith("/") || path.split("/").some(part => !part || part === "." || part === ".." || /[\\:*?"<>|\u0000-\u001f]/.test(part) || part.endsWith("."))) throw new Error(tr("请使用库内相对路径，例如 日记/2026；不能包含 .. 或特殊字符。"));
  return path;
}
function stamp(date) {
  const pad = n => String(n).padStart(2, "0");
  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  return { date: day, time: `${pad(date.getHours())}:${pad(date.getMinutes())}`, filenameTime: `${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`, weekday: dateLabel(date,{weekday:"long"}) };
}
function modalLayout(modal, title) {
  modal.modalEl.classList.add("nc-sheet");const close=modal.modalEl.querySelector(".modal-close-button")||action(modal.modalEl,"","x",()=>modal.close(),"nc-sheet-close");close.setAttribute("aria-label",tr("关闭"));el(modal.modalEl,"div","nc-sheet-handle");
  modal.titleEl.textContent = title;
  modal.modalEl.classList.add("nc-workbench-modal","nc-sheet"); modal.contentEl.classList.add("nc-wb-modal-content");
  modal.modalEl.setAttribute("role", "dialog"); modal.modalEl.setAttribute("aria-label", title);
}
class SearchPicker extends Modal {
  constructor(service, title, items, choose) { super(service.app); this.pickerTitle = title; this.items = items; this.choose = choose; }
  onOpen() {
    modalLayout(this, this.pickerTitle);
    this.modalEl.classList.add("nc-search-sheet");
    const win = this.modalEl.ownerDocument.defaultView;
    const viewport = win.visualViewport;
    const resize = () => {
      const height = viewport?.height || win.innerHeight;
      const bottom = Math.max(0, win.innerHeight - height - (viewport?.offsetTop || 0));
      this.modalEl.style.setProperty("--nc-visible-height", height + "px");
      this.modalEl.style.setProperty("--nc-keyboard-bottom", bottom + "px");
    };
    resize();
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    win.addEventListener("resize", resize);
    this.cleanupViewport = () => {
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
      win.removeEventListener("resize", resize);
    };
    const label = el(this.contentEl, "div", "nc-wb-field");
    this.input = el(label, "input"); this.input.type = "search"; this.input.setAttribute("aria-label", this.pickerTitle); this.input.placeholder = tr("输入名称或路径搜索…");
    this.results = el(this.contentEl, "div", "nc-wb-search-results");
    this.results.setAttribute("aria-live", "polite");
    this.input.addEventListener("input", () => this.renderResults());
    this.input.addEventListener("keydown", event => { if (event.key === "Enter" && !event.isComposing) { event.preventDefault(); this.results.querySelector("button")?.click(); } });
    action(this.contentEl, tr("取消"), null, () => this.close()); this.renderResults(); this.input.focus({ preventScroll: true });
  }
  renderResults() {
    const tokens = this.input.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const matches = this.items.filter(item => tokens.every(token => `${item.name} ${item.id}`.toLocaleLowerCase().includes(token)));
    this.results.replaceChildren(); this.results.scrollTop = 0;
    if (!matches.length) el(this.results, "p", "nc-wb-empty", tr("没有匹配的结果"));
    for (const item of matches.slice(0, 80)) {
      const b = action(this.results, item.name, null, async () => {
        if (this.choosing) return; this.choosing = true; b.disabled = true;
        try { await this.choose(item); this.close(); } finally { this.choosing = false; b.disabled = false; }
      }, "nc-wb-search-result");
      if (item.id && item.id !== item.name) el(b, "small", "", item.id);
    }
    if (matches.length > 80) el(this.results, "p", "setting-item-description", tr("共 {0} 项，显示前 80 项；继续输入可缩小范围。", [matches.length]));
  }
  onClose() { this.cleanupViewport?.(); this.contentEl.replaceChildren(); }
}
class CustomizeModal extends Modal {
  constructor(service, scope = "modules") { super(service.app); this.service = service; this.customizationScope = scope; }
  onOpen() {
    const settings = this.service.plugin.settings, [title, key] = CONFIG[this.customizationScope];
    this.key = key; modalLayout(this, tr(title));
    if (this.customizationScope === "modules") {
      this.enabled = new Set(settings.workbenchModules);
      this.order = [...settings.workbenchModules, ...MODULES.map(([id]) => id).filter(id => !this.enabled.has(id))];
      el(this.contentEl, "p", "setting-item-description", tr("选择首页显示的模块并调整顺序；各模块内容在自己的入口配置。"));
      this.list = el(this.contentEl, "div", "nc-wb-config-list"); this.renderModules();
    } else {
      this.items = settings[key].map(item => typeof item === "string" ? item : { ...item });
      if (this.customizationScope === "shortcuts") {
        this.shortcuts = new Set(settings.workbenchShortcuts);
        for (const [id, name] of SHORTCUTS) {
          const label = el(this.contentEl, "label", "nc-wb-config-row"); const input = el(label, "input"); input.type = "checkbox"; input.checked = this.shortcuts.has(id); el(label, "span", "", tr(name));
          input.addEventListener("change", () => input.checked ? this.shortcuts.add(id) : this.shortcuts.delete(id));
        }
        el(this.contentEl, "h3", "", tr("常用目录"));
      }
      this.list = el(this.contentEl, "div", "nc-wb-config-list"); this.renderItems();
      if (this.customizationScope === "plugins") {
        el(this.contentEl, "p", "setting-item-description", tr("搜索已启用插件的命令名称或 ID。禁用或卸载后入口显示为不可用。"));
        const name = el(this.contentEl, "label", "nc-wb-field", tr("入口名称（选填）")); this.commandName = el(name, "input"); this.commandName.maxLength = 60;
        const icon = el(this.contentEl, "label", "nc-wb-field", tr("入口图标")); this.commandIcon = el(icon, "select");
        for (const [index, label] of [tr("日历"), tr("任务"), tr("看板"), tr("工作台"), tr("笔记"), tr("文件夹"), tr("收藏"), tr("闪电")].entries()) el(this.commandIcon, "option", "", label).value = ICONS[index];
      }
      const kind = this.customizationScope === "plugins" ? "commands" : this.customizationScope === "pinned" ? "notes" : "folders";
      action(this.contentEl, kind === "commands" ? tr("搜索并添加命令") : kind === "notes" ? tr("搜索并添加笔记") : tr("搜索并添加目录"), "search", async () => {
        const candidates = await this.service.candidates(kind);
        new SearchPicker(this.service, kind === "commands" ? tr("搜索命令") : kind === "notes" ? tr("搜索笔记") : tr("搜索目录"), candidates.filter(item => !this.items.some(value => (typeof value === "string" ? value : value.id) === item.id)), item => {
          this.items.push(kind === "commands" ? { id: item.id, name: this.commandName.value.trim() || item.name, icon: this.commandIcon.value } : item.id);
          if (this.commandName) this.commandName.value = "";
          this.renderItems();
        }).open();
      });
    }
    this.error = el(this.contentEl, "p", "nc-create-error"); this.error.setAttribute("role", "alert");
    const buttons = el(this.contentEl, "div", "nc-modal-actions");
    this.cancel = action(buttons, tr("取消"), null, () => this.close());
    this.save = action(buttons, tr("保存"), "check", () => this.submit(), "mod-cta");
  }
  moveButtons(row, index, values, render) {
    for (const [step, label, icon] of [[-1, tr("上移"), "arrow-up"], [1, tr("下移"), "arrow-down"]]) {
      const b = action(row, label, icon, () => { const target = index + step; [values[index], values[target]] = [values[target], values[index]]; render.call(this); });
      const item = this.customizationScope === "modules"
        ? tr(MODULES.find(([id]) => id === values[index])[1])
        : typeof values[index] === "string" ? values[index] : values[index].name;
      b.setAttribute("aria-label", tr("{0}{1}", [label, item]));
      b.disabled = index + step < 0 || index + step >= values.length;
    }
  }
  renderModules() {
    this.list.replaceChildren();
    this.order.forEach((id, index) => {
      const row = el(this.list, "div", "nc-wb-config-row"), label = el(row, "label"), input = el(label, "input"); input.type = "checkbox"; input.checked = this.enabled.has(id);
      el(label, "span", "", tr(MODULES.find(([key]) => key === id)[1]));
      input.addEventListener("change", () => input.checked ? this.enabled.add(id) : this.enabled.delete(id));
      this.moveButtons(row, index, this.order, this.renderModules);
    });
  }
  renderItems() {
    this.list.replaceChildren();
    if (!this.items.length) el(this.list, "p", "nc-wb-empty", tr("尚未添加，可通过搜索选择。"));
    this.items.forEach((item, index) => {
      const row = el(this.list, "div", "nc-wb-config-row"), text = el(row, "span", "", typeof item === "string" ? item : item.name);
      if (typeof item === "string" && !this.service.app.vault.getAbstractFileByPath(item)) el(text, "small", "", tr("（已不存在）"));
      this.moveButtons(row, index, this.items, this.renderItems);
      action(row, tr("移除"), "x", () => { this.items.splice(index, 1); this.renderItems(); });
    });
  }
  async submit() {
    if (this.saving) return; this.saving = true; this.save.disabled = this.cancel.disabled = true;
    const values = { [this.key]: this.customizationScope === "modules" ? this.order.filter(id => this.enabled.has(id)) : this.items };
    if (this.customizationScope === "shortcuts") values.workbenchShortcuts = SHORTCUTS.map(([id]) => id).filter(id => this.shortcuts.has(id));
    try { await this.service.update(values); this.close(); }
    catch (error) { this.error.textContent = error.message; }
    finally { this.saving = false; this.save.disabled = this.cancel.disabled = false; }
  }
  onClose() { this.contentEl.replaceChildren(); }
}

class WorkbenchService {
  constructor(plugin, core) { this.plugin = plugin; this.app = plugin.app; this.core = core; this.queue = Promise.resolve(); this.widgets = new core.HomeWidgetsService(plugin, this); this.calendar = new core.ActivityCalendarService(plugin, this); }
  normalize() {
    const s = this.plugin.settings;
    if (JSON.stringify(s.workbenchModules) === JSON.stringify(["browse", "shortcuts", "recent", "pinned", "plugins", "inbox"]) && !s.workbenchLayoutRevision) s.workbenchModules = MODULES.map(([id]) => id);
    s.workbenchLayoutRevision = 2;
    for (const [key, value] of Object.entries(DEFAULTS)) if (s[key] === undefined || s[key] === null) s[key] = Array.isArray(value) ? [...value] : value;
    if (typeof s.workbenchEnabled !== "boolean") s.workbenchEnabled = true;
    s.customWritingFolders = Object.fromEntries(Object.keys(WRITING_FOLDERS).filter(key => s.customWritingFolders?.[key] === true).map(key => [key, true]));
    for (const [key, defaults] of Object.entries(WRITING_FOLDERS)) {
      try {
        s[key] = folderPath(s[key]);
        if (!s.customWritingFolders[key] && defaults.includes(s[key])) s[key] = defaultWritingFolder(key);
      } catch {
        delete s.customWritingFolders[key];
        s[key] = defaultWritingFolder(key);
      }
    }
    if (typeof s.diaryTemplate !== "string" || !s.diaryTemplate.trim() || defaultDiaryTemplates.has(s.diaryTemplate)) s.diaryTemplate = defaultDiaryTemplate();
    if (typeof s.diaryTemplatePath !== "string") s.diaryTemplatePath = "";
    s.workbenchShortcuts = Array.isArray(s.workbenchShortcuts) ? [...new Set(s.workbenchShortcuts.filter(id => SHORTCUTS.some(([key]) => key === id)))] : [...DEFAULTS.workbenchShortcuts];
    for (const key of ["workbenchPinned", "workbenchFolders"]) s[key] = Array.isArray(s[key]) ? [...new Set(s[key].filter(x => typeof x === "string" && x.trim()).map(x => x.trim()))] : [];
    s.workbenchModules = Array.isArray(s.workbenchModules) ? [...new Set(s.workbenchModules.filter(id => MODULES.some(([key]) => key === id)))] : [...DEFAULTS.workbenchModules];
    s.workbenchCommands = Array.isArray(s.workbenchCommands) ? s.workbenchCommands.filter(x => x && typeof x.id === "string" && typeof x.name === "string").map(x => ({ id: x.id, name: x.name.slice(0, 60), icon: ICONS.includes(x.icon) ? x.icon : "star" })) : [];
    if (typeof s.lastOpenedNote !== "string") s.lastOpenedNote = "";
    if (!["favorites","diary","recent"].includes(s.bottomNavLast)) s.bottomNavLast = "favorites";
    s.workbenchViewPaths = Object.fromEntries(Object.entries(s.workbenchViewPaths || {}).filter(([id, path]) => VIEWS[id] && typeof path === "string"));
    s.homeLandscapeReadingCount = [2,4,6].includes(Number(s.homeLandscapeReadingCount)) ? Number(s.homeLandscapeReadingCount) : 4;
    if (!["auto","mobile","landscape"].includes(s.homeLayoutMode)) s.homeLayoutMode = "auto";
    s.homeLandscapeModules = Array.isArray(s.homeLandscapeModules) ? [...new Set(s.homeLandscapeModules.filter(id => LANDSCAPE_MODULES.some(([key]) => key === id)))] : [...DEFAULTS.homeLandscapeModules];
    this.plugin.templates.normalize();
    this.widgets.normalize();
    this.calendar.normalize();
  }
  run(task) { const result = this.queue.then(task); this.queue = result.catch(() => {}); return result; }
  async cleanLegacyWritingFolders() {
    if (usesChinesePaths()) return;
    const vault = this.app.vault;
    const s = this.plugin.settings;
    const configuredPaths = [s.homePath, s.diaryFolder, s.quickNoteFolder, s.diaryTemplatePath, s.templateFolder, s.noteTemplatePath, s.quickTemplatePath, ...s.workbenchFolders];
    for (const [path] of Object.values(WRITING_FOLDERS)) {
      const folder = vault.getAbstractFileByPath(path);
      if (!(folder instanceof TFolder) || folder.children.length
        || configuredPaths.some(configured => configured === path || configured?.startsWith(path + "/"))) continue;
      // The vault index omits hidden files. Check the adapter before moving the folder.
      const entries = await vault.adapter.list(path).catch(() => null);
      if (!entries || entries.files.length || entries.folders.length || folder.children.length
        || vault.getAbstractFileByPath(path) !== folder || this.plugin.cardsUnloaded) continue;
      await vault.trash(folder, false);
    }
  }
  async ensureFolder(path) {
    let current = "";
    for (const part of path.split("/").filter(Boolean)) {
      current = current ? `${current}/${part}` : part;
      let item = this.app.vault.getAbstractFileByPath(current);
      if (!item) {
        try { await this.app.vault.createFolder(current); } catch (error) { if (!(this.app.vault.getAbstractFileByPath(current) instanceof TFolder)) throw error; }
        item = this.app.vault.getAbstractFileByPath(current);
      }
      if (!(item instanceof TFolder)) throw new Error(tr("“{0}”是文件，不能作为保存文件夹。", [current]));
    }
  }
  assertDestination(path) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (path === this.core.computeHomePath(this.plugin.settings) || this.core.isManagedNavigatorFile(file, this.app.metadataCache, this.plugin.managedPaths)) throw new Error(tr("保存位置与导航页冲突，请更换文件夹。"));
    const parts = path.split("/"); if (parts.length > 1 && parts.at(-1).replace(/\.md$/, "") === parts.at(-2)) throw new Error(tr("文件名与目录导航页同名，请更换保存文件夹。"));
    if (file && !(file instanceof TFile)) throw new Error(tr("保存位置已有同名文件夹。"));
    return file;
  }
  async create(path, content) {
    this.plugin.navigatorCreatedPaths.add(path);
    try { return await this.app.vault.create(path, content); }
    finally { this.plugin.navigatorCreatedPaths.delete(path); }
  }
  async openView(id, leaf) {
    if (!VIEWS[id]) throw new Error(tr("未知导航分类。"));
    const file = await this.run(async () => {
      const valid = async file => file instanceof TFile && file.extension === "md" && this.core.isManagedNavigatorPageContent(await this.app.vault.cachedRead(file)) && new RegExp("^view: " + id + "\\s*$", "m").test(await this.app.vault.cachedRead(file));
      const saved = this.app.vault.getAbstractFileByPath(this.plugin.settings.workbenchViewPaths[id]);
      if (await valid(saved)) return saved;
      const base = VIEWS[id] + "导航";
      for (let index = 1; index <= 1000; index++) {
        const path = base + (index === 1 ? "" : "-" + index) + ".md";
        const existing = this.app.vault.getAbstractFileByPath(path);
        if (await valid(existing)) { this.plugin.settings.workbenchViewPaths[id] = path; await this.plugin.saveSettings(); return existing; }
        if (existing || path === this.core.computeHomePath(this.plugin.settings)) continue;
        const heading = tr("## 自动导航");
        const file = await this.create(path, "---\nnavigatorCards: true\nautoNavigatorPages: true\n---\n" + heading + "\n\n```navigator-cards\nview: " + id + "\n```\n\n---\n");
        this.plugin.managedPaths.add(path); this.plugin.settings.workbenchViewPaths[id] = path;
        await this.plugin.saveSettings(); return file;
      }
      throw new Error(tr("导航页重名过多，请调整已有文件名。"));
    });
    return this.plugin.openNavigatorNote(file.path, leaf);
  }
  async diary(now = new Date(), leaf = null, options = {}) {
    const info = stamp(now), folder = folderPath(options.folder ?? this.plugin.settings.diaryFolder), path = `${folder ? folder + "/" : ""}${info.date}.md`;
    const file = await this.run(async () => {
      const existing = this.assertDestination(path); if (existing) return existing;
      let template = this.plugin.settings.diaryTemplate || defaultDiaryTemplate();
      if (this.plugin.settings.diaryTemplatePath) {
        const source = this.app.vault.getAbstractFileByPath(this.plugin.settings.diaryTemplatePath);
        if (!(source instanceof TFile) || source.extension !== "md") throw new Error(tr("日记模板已不存在，请在设置中重新选择或打开模板。"));
        if (source.path === path) throw new Error(tr("日记与模板不能使用同一路径，请更换日记目录。"));
        template = await this.app.vault.read(source);
      }
      await this.ensureFolder(folder);
      const again = this.assertDestination(path); if (again) return again;
      const body = this.plugin.templates.body(template, path, now, info, options.properties, options.form);
      try { return await this.create(path, body); }
      catch (error) { const found = this.assertDestination(path); if (found) return found; throw error; }
    });
    this.plugin.scheduleViewRefresh(); await this.plugin.openOrdinaryFile(file, "source", false, leaf); return file;
  }
  async capture(title, content, now = new Date()) {
    if (this.captureBusy) throw new Error(tr("正在保存速记，请稍候。"));
    if (typeof content !== "string" || !content.trim()) throw new Error(tr("请先输入速记内容。"));
    const name = typeof title === "string" ? title.trim() : ""; if (name.length > 100) throw new Error(tr("标题最多 100 个字符。")); if (name && (name === "." || name === ".." || /[/\\:*?"<>|\u0000-\u001f]/.test(name) || name.endsWith("."))) throw new Error(tr("标题不能包含路径或特殊字符。"));
    const folder = folderPath(this.plugin.settings.quickNoteFolder), info = stamp(now);
    this.captureBusy = true;
    try {
      return await this.run(async () => {
        await this.ensureFolder(folder);
        const label = name || tr("速记 {0} {1}", [info.date, info.filenameTime]);
        for (let index = 1; index <= 10000; index++) {
          const path = `${folder ? folder + "/" : ""}${label}${index === 1 ? "" : "-" + index}.md`;
          if (this.app.vault.getAbstractFileByPath(path)) continue;
          this.assertDestination(path);
          try {
            const file = await this.create(path, `# ${name || tr("速记")}\n\n${info.date} ${info.time}\n\n${content.trim()}\n`);
            this.plugin.scheduleViewRefresh(); return file;
          } catch (error) { if (!this.app.vault.getAbstractFileByPath(path)) throw error; }
        }
        throw new Error(tr("重名文件过多，请换一个标题。"));
      });
    } finally { this.captureBusy = false; }
  }
  quickNote(leaf, now = new Date(), options = {}) {
    if (this.quickOpening) return this.quickOpening;
    this.quickOpening = this.run(async () => {
      const folder = folderPath(options.folder ?? this.plugin.settings.quickNoteFolder), info = stamp(now);
      const title = (options.title || "").trim().replace(/\.md$/i, "").trim();
      if (title && (title === "." || title === ".." || /[/\\:*?"<>|\u0000-\u001f]/.test(title) || title.endsWith("."))) throw new Error(tr("名称不能包含路径或特殊字符。"));
      const autoTitle = options.regular ? tr("笔记") + " " + info.date + " " + info.filenameTime : tr("速记 {0} {1}", [info.date, info.filenameTime]);
      const template = await this.plugin.templates.read(options.templatePath ?? this.plugin.templates.defaultPath(options.regular ? "note" : "quick"));
      await this.ensureFolder(folder);
      for (let index = 1; index <= 10000; index++) {
        const path = `${folder ? folder + "/" : ""}${title || autoTitle}${index === 1 ? "" : "-" + index}.md`;
        if (this.app.vault.getAbstractFileByPath(path)) continue;
        this.assertDestination(path);
        const body = this.plugin.templates.body(template, path, now, info, options.properties, options.form);
        try { return await this.create(path, body); }
        catch (error) { if (!this.app.vault.getAbstractFileByPath(path)) throw error; }
      }
      throw new Error(tr("重名文件过多，请稍后重试。"));
    }).then(async file => { this.plugin.scheduleViewRefresh(); await this.plugin.openOrdinaryFile(file, "source", false, leaf); return file; }).finally(() => { this.quickOpening = null; });
    return this.quickOpening;
  }
  customize(scope = "modules") { new CustomizeModal(this, CONFIG[scope] ? scope : "modules").open(); }
  async candidates(kind) {
    if (kind === "commands") return this.commands();
    if (kind === "templates") return this.app.vault.getMarkdownFiles().filter(file => !this.core.isManagedNavigatorFile(file, this.app.metadataCache, this.plugin.managedPaths)).map(file => ({ id: file.path, name: file.basename })).sort((a, b) => a.id.localeCompare(b.id));
    const visible = this.visible(await this.plugin.scanVaultWithManagedFallback());
    return (kind === "folders" ? visible.folders.map(folder => ({ id: folder.absPath, name: folder.name || folder.absPath.split("/").pop() })) : visible.notes.map(file => ({ id: file.path, name: file.basename }))).sort((a, b) => a.id.localeCompare(b.id));
  }
  update(values) {
    return this.run(async () => {
      const before = Object.fromEntries(Object.keys(values).map(key => [key, this.plugin.settings[key]]));
      Object.assign(this.plugin.settings, values);
      try { await this.plugin.saveSettings(); }
      catch (error) { Object.assign(this.plugin.settings, before); throw error; }
      this.plugin.scheduleViewRefresh();
    });
  }
  togglePin(item) {
    return this.run(async () => {
      const current = this.app.vault.getAbstractFileByPath(item.path);
      if (current !== item || (!(item instanceof TFolder) && !(item instanceof TFile))) throw new Error(tr("笔记或目录已不存在。"));
      const key = item instanceof TFolder ? "workbenchFolders" : "workbenchPinned", before = this.plugin.settings[key], pinned = before.includes(item.path);
      this.plugin.settings[key] = pinned ? before.filter(path => path !== item.path) : [...before, item.path];
      try { await this.plugin.saveSettings(); }
      catch (error) { this.plugin.settings[key] = before; throw error; }
      this.plugin.scheduleViewRefresh(); new Notice(pinned ? tr("已取消置顶") : item instanceof TFolder ? tr("已置顶到常用目录") : tr("已置顶到工作台"));
    });
  }
  async editDiaryTemplate(leaf = null) {
    const file = await this.run(async () => {
      const saved = this.app.vault.getAbstractFileByPath(this.plugin.settings.diaryTemplatePath);
      if (saved instanceof TFile && saved.extension === "md") return saved;
      const folder = this.plugin.settings.templateFolder;
      const basename = usesChinesePaths() ? "日记模板" : "Diary Template";
      await this.ensureFolder(folder);
      for (let index = 1; index <= 1000; index++) {
        const path = `${folder}/${basename}${index === 1 ? "" : "-" + index}.md`;
        if (this.app.vault.getAbstractFileByPath(path)) continue;
        this.assertDestination(path);
        const file = await this.create(path, this.plugin.settings.diaryTemplate || defaultDiaryTemplate());
        const before = this.plugin.settings.diaryTemplatePath; this.plugin.settings.diaryTemplatePath = path;
        try { await this.plugin.saveSettings(); } catch (error) { this.plugin.settings.diaryTemplatePath = before; throw error; }
        this.plugin.scheduleViewRefresh(); return file;
      }
      throw new Error(tr("模板重名过多，请先选择已有模板。"));
    });
    this.app.setting?.close(); await this.plugin.openOrdinaryFile(file, "source", false, leaf); return file;
  }
  async pickTemplate(choose) {
    new SearchPicker(this, tr("选择模板"), await this.plugin.templates.choices(), item => choose(item.id)).open();
  }
  async saveTemplateCopy(name, content) {
    const folder = folderPath(this.plugin.settings.templateFolder);
    if (!folder) throw new Error(tr("请输入文件夹名称。"));
    await this.ensureFolder(folder);
    for (let i = 1; i <= 1000; i++) {
      const basename = name + (i === 1 ? "" : "-" + i);
      const path = folder + "/" + basename + ".md";
      if (basename === folder.split("/").pop() || path === this.core.computeHomePath(this.plugin.settings)) continue;
      if (this.app.vault.getAbstractFileByPath(path) || await this.app.vault.adapter.exists(path)) continue;
      return this.create(path, content);
    }
    throw new Error(tr("模板重名过多，请先选择已有模板。"));
  }
  async createTemplate(closeSettings) {
    const example = '---\ntags: []\nlabel: ""\nstatus: ""\n---\n# {{title}}\n\n{{date}} · {{time}}\n\n';
    const file = await this.run(() => this.saveTemplateCopy(tr("新建模板"), example));
    if (closeSettings) closeSettings();
    else this.app.setting?.close();
    return this.plugin.openOrdinaryFile(file, "source");
  }
  async claimTemplate(path) {
    return this.run(async () => {
      const content = await this.plugin.templates.read(path, { importing: true });
      if (this.plugin.templates.contains(path)) return this.app.vault.getAbstractFileByPath(path);
      return this.saveTemplateCopy(path.split("/").pop().slice(0, -3), content);
    });
  }
  async chooseImport() {
    const items = (await this.candidates("templates")).filter(item => !this.plugin.templates.contains(item.id));
    new SearchPicker(this, tr("认领模板"), items, async item => {
      const copy = await this.claimTemplate(item.id);
      new Notice(tr("已复制到模板文件夹：{0}", [copy.path]));
    }).open();
  }
  renderTemplateSettings(parent, closeSettings) {
    const s = this.plugin.settings;
    const folder = new Setting(parent).setName(tr("模板文件夹")).setDesc(tr("目录及子目录中的 Markdown 文件自动可用。认领模板会复制所选笔记，保留原文件。"));
    folder.settingEl.classList.add("nc-wb-template-setting","nc-template-folder");
    const rows = new Map();
    folder.addDropdown(d => {
      const paths = new Set([s.templateFolder, ...this.plugin.allVaultFolders().map(f => f.path).filter(path => path && path !== "/")]);
      for (const path of paths) d.addOption(path, path);
      d.setValue(s.templateFolder).onChange(async value => {
        try {
          const next = { templateFolder: value };
          for (const key of rows.keys()) if (!this.plugin.templates.contains(s[key], value)) next[key] = "";
          await this.update(next);
          for (const [key,row] of rows) row.setDesc(s[key] || tr("空白笔记"));
        } catch (error) { d.setValue(s.templateFolder); new Notice(error.message); }
      });
    });
    action(folder.controlEl, tr("新建模板"), "file-plus", () => this.createTemplate(closeSettings));
    action(folder.controlEl, tr("认领模板"), "copy", () => this.chooseImport());
    for (const [key, name] of [["noteTemplatePath", "新建笔记默认模板"], ["quickTemplatePath", "速记默认模板"]]) {
      const row = new Setting(parent).setName(tr(name)).setDesc(this.plugin.templates.contains(s[key]) ? s[key] : tr("空白笔记"));
      rows.set(key, row);
      row.settingEl.classList.add("nc-wb-template-setting", "nc-template-default");
      action(row.controlEl, tr("选择模板"), "file-text", () => this.pickTemplate(async path => {
        await this.update({ [key]: path });
        row.setDesc(path || tr("空白笔记"));
      }));
    }
    new Setting(parent).setName(tr("一键速记")).setDesc(tr("跳过表单，按默认模板在速记文件夹中创建并打开笔记。"))
      .addToggle(t => t.setValue(s.instantQuickNote).onChange(v => this.set("instantQuickNote", v)));
    new Setting(parent).setName(tr("新建时显示模板选择"))
      .addToggle(t => t.setValue(s.showTemplatePicker).onChange(v => this.set("showTemplatePicker", v)));
    new Setting(parent).setName(tr("记住上次使用的模板")).setDesc(tr("创建成功后，分别更新普通笔记和速记的默认模板。"))
      .addToggle(t => t.setValue(s.rememberTemplate).onChange(v => this.set("rememberTemplate", v)));
  }
  async chooseDiaryTemplate() {
    new SearchPicker(this, tr("搜索日记模板"), await this.candidates("templates"), async item => {
      await this.update({ diaryTemplatePath: item.id }); this.plugin.cardsSettings?.display();
    }).open();
  }
  commands() {
    const commands = this.app.commands;
    const list = commands?.listCommands?.() || Object.values(commands?.commands || {});
    return list.filter(item => item?.id && item.name && !/navigator-cards:(?:delete|rebuild|initialize)/.test(item.id)).sort((a, b) => a.name.localeCompare(b.name));
  }
  async execute(id) {
    if (!this.commands().some(command => command.id === id)) throw new Error(tr("对应插件未启用或命令已不存在，请重新配置入口。"));
    if (this.app.commands.executeCommandById(id) === false) throw new Error(tr("这个命令当前不可用。"));
  }
  async set(key, value) {
    const s = this.plugin.settings;
    const before = s[key], previousFolders = s.customWritingFolders;
    try {
      if (Object.hasOwn(WRITING_FOLDERS, key)) {
        value = folderPath(value);
        s.customWritingFolders = { ...previousFolders, [key]: true };
      }
      s[key] = value;
      await this.plugin.saveSettings();
      this.plugin.scheduleViewRefresh();
    } catch (error) {
      s[key] = before;
      s.customWritingFolders = previousFolders;
      new Notice(tr("设置未保存：{0}", [error.message]));
    }
  }
  renderSettings(home, writing, closeSettings) {
    new Setting(home).setName(tr("首页使用工作台")).setDesc(tr("固定展示继续阅读、待办、标签和笔记库统计，自动适配窄屏和宽屏。关闭后恢复文件夹首页。")).addToggle(t => t.setValue(this.plugin.settings.workbenchEnabled).onChange(v => this.set("workbenchEnabled", v)));
    new Setting(home).setName(tr("底栏最后一个按钮")).setDesc(tr("选择收藏、日记或最近；收藏集中展示置顶笔记与常用目录。")).addDropdown(d => { for (const [id,name] of [["favorites",tr("收藏")],["diary",tr("日记")],["recent",tr("最近")]]) d.addOption(id,name); d.setValue(this.plugin.settings.bottomNavLast).onChange(v => this.set("bottomNavLast",v)); });
    for (const [scope, label] of [["pinned", tr("置顶笔记")], ["folders", tr("常用目录")]]) new Setting(home).setName(label).setDesc(tr("仅配置{0}。", [label])).addButton(b => b.setButtonText(tr("配置")).onClick(() => this.customize(scope)));
    for (const [key, name] of [["diaryFolder", tr("日记保存文件夹")], ["quickNoteFolder", tr("速记保存文件夹")]]) {
      new Setting(writing).setName(name).setDesc(tr("库内相对路径；可选择已有文件夹，也可输入新路径，首次保存时自动创建。留空表示库根目录。"))
        .addText(t => t.setValue(this.plugin.settings[key]).setPlaceholder(defaultWritingFolder(key)).onChange(v => this.set(key, v)))
        .addDropdown(d => {
          d.addOption("", tr("库根目录"));
          const paths = new Set(this.plugin.allVaultFolders().map(f => f.path).filter(Boolean)); if (this.plugin.settings[key]) paths.add(this.plugin.settings[key]);
          for (const path of [...paths].sort()) d.addOption(path, path);
          d.setValue(this.plugin.settings[key]).onChange(async v => { await this.set(key, v); this.plugin.cardsSettings?.display(); });
        });
    }
    this.renderTemplateSettings(writing, closeSettings);
    const row = new Setting(writing).setName(tr("日记模板")).setDesc(tr("新建日记时使用；支持 {{date}}、{{time}}、{{weekday}}。当天文件已存在时只打开，不改写内容。"));
    row.settingEl.classList.add("nc-wb-template-setting");
    el(row.infoEl, "div", "setting-item-description", this.plugin.settings.diaryTemplatePath || tr("首次打开会将现有模板保存为 Markdown 页面。"));
    action(row.controlEl, tr("打开模板页面"), "file-pen-line", () => this.editDiaryTemplate());
    action(row.controlEl, tr("选择已有模板"), "search", () => this.chooseDiaryTemplate());
    new Setting(writing).setName(tr("打开今日日记")).setDesc(tr("文件名为 YYYY-MM-DD.md；当天已有日记直接继续写，否则按模板新建。")).addButton(b => b.setButtonText(tr("写日记")).onClick(() => this.plugin.showCreation("diary")));
  }
  visible(scan) {
    const folders = [], notes = [...scan.rootNotes];
    const visit = node => { for (const child of node.childFolders) { folders.push(child); notes.push(...child.directNotes); visit(child); } }; visit(scan.root);
    return { folders, notes: notes.filter(file => file.path !== this.plugin.settings.diaryTemplatePath && !this.core.isManagedNavigatorFile(file, this.app.metadataCache, this.plugin.managedPaths)) };
  }
  moduleFiles(id, notes, visibleNotes) {
    const s = this.plugin.settings;
    if (id === "recent") return [...notes].filter(f => f.stat?.mtime && Date.now() - f.stat.mtime <= 30 * 86400000).sort((a, b) => b.stat.mtime - a.stat.mtime).slice(0, 3);
    if (id === "pinned") return s.workbenchPinned.map(path => visibleNotes.get(path)).filter(Boolean);
    if (id === "inbox") return notes.filter(f => f.extension.toLowerCase() === "md" && (s.quickNoteFolder ? f.path.startsWith(s.quickNoteFolder + "/") : !f.path.includes("/"))).sort((a, b) => b.stat.mtime - a.stat.mtime).slice(0, 3);
    return [];
  }
  async prepare(scan) {
    const visible = this.visible(scan);
    this.calendar.seed(visible.notes);
    return { ...visible, widgets: await this.widgets.prepare(visible.notes) };
  }

  migrate(oldPath, newPath) {
    const s = this.plugin.settings, match = path => path === oldPath || path.startsWith(oldPath + "/");
    let changed = this.widgets.migrate(oldPath, newPath);
    changed = this.calendar.migrate(oldPath, newPath) || changed;
    for (const [id, path] of Object.entries(s.workbenchViewPaths)) if (match(path)) { changed = true; if (newPath === null) delete s.workbenchViewPaths[id]; else s.workbenchViewPaths[id] = newPath + path.slice(oldPath.length); }
    for (const key of ["workbenchPinned", "workbenchFolders"]) {
      if (!s[key].some(match)) continue; changed = true;
      s[key] = s[key].flatMap(path => match(path) ? newPath === null ? [] : [newPath + path.slice(oldPath.length)] : [path]);
    }
    for (const key of ["lastOpenedNote", "diaryFolder", "quickNoteFolder", "diaryTemplatePath", "noteTemplatePath", "quickTemplatePath", "templateFolder"]) {
      if (!s[key] || !match(s[key])) continue;
      if (newPath === null && !["lastOpenedNote", "templateFolder", "noteTemplatePath", "quickTemplatePath"].includes(key)) continue;
      changed = true; s[key] = newPath === null ? (key === "templateFolder" ? (usesChinesePaths() ? "模板" : "Templates") : "") : newPath + s[key].slice(oldPath.length);
    }
    if (changed) this.plugin.saveSettings().catch(error => console.error(tr("[navigator-cards] 工作台路径更新失败"), error));
  }
  async renderFavorites(block, parent, scan, query, version) {
    const visible = this.visible(scan), match = value => !query || value.toLocaleLowerCase().includes(query);
    const folders = visible.folders.filter(f => this.plugin.settings.workbenchFolders.includes(f.absPath) && match(f.absPath));
    const byPath = new Map(visible.notes.map(f => [f.path,f]));
    const notes = this.plugin.settings.workbenchPinned.map(p => byPath.get(p)).filter(f => f && match(f.path));
    await this.plugin.prepareNotePreviews(notes);
    if (!parent.isConnected || block.filterVersion !== version) return;
    for (const [label,scope,items,isFolder] of [[tr("置顶笔记"),"pinned",notes,false],[tr("常用目录"),"folders",folders,true]]) {
      const section=el(parent,"section","nc-favorites-section"); const head=el(section,"div","nc-wb-heading");el(head,"h2","",label);
      action(head,tr("管理"),null,()=>this.customize(scope),"nc-wb-customize");
      block.renderItems(section,{...scan.root,childFolders:isFolder?items:[],directNotes:isFolder?[]:items},"",this.plugin.settings.folderLayout);
    }
  }
  async render(block, parent, scan, openFilter, model) {
    return this.widgets.render(block, parent, model.widgets);
  }
}
module.exports = { WorkbenchService, folderPath, stamp };
