/* Run with NODE_PATH pointing to the bundled dependencies. All vault operations
 * below use an isolated, in-memory vault; no user notes are written or deleted. */
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const pluginDir = path.resolve(__dirname, "..");
const outDir = process.env.NAVIGATOR_TEST_OUTPUT || "/tmp/mobile-navigator-test";
fs.mkdirSync(outDir, { recursive: true });

async function main() {
  const browser = await chromium.launch({ headless: true, ...(process.env.NAVIGATOR_CHROMIUM ? { executablePath: process.env.NAVIGATOR_CHROMIUM } : {}) });
  try {
    const page = await browser.newPage({ viewport: { width: 1160, height: 850 }, ...(process.env.NAVIGATOR_ANDROID === "1" ? { hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : {}) });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.setContent(`<!doctype html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>
      :root { --background-primary:#fcfbf8; --background-secondary:#f3f2ee; --background-modifier-border:#e8e6e0; --text-normal:#373733; --text-muted:#85847c; --text-faint:#a3a096; --interactive-accent:#997f4d; }
      * {box-sizing:border-box} body {margin:0;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;color:var(--text-normal);background:var(--background-primary)}
      button,input,textarea {font:inherit} button {border:0;border-radius:6px;padding:7px 10px;cursor:pointer} .mod-cta{background:#a88643;color:white}.mod-warning{background:#b84940;color:white}
      .theme-dark {--background-primary:#202122;--background-secondary:#292b2d;--background-modifier-border:#37393b;--text-normal:#e1dfda;--text-muted:#999995;--text-faint:#74746f;--interactive-accent:#b89b66}
      .fixture-view{min-height:100vh}.fixture-modal{position:fixed;inset:12% 20%;background:var(--background-primary);padding:28px;box-shadow:0 20px 80px #0004;z-index:10;border-radius:16px}
      .fixture-modal.mn-creation-modal{inset:auto;top:50%;left:50%;transform:translate(-50%,-50%);padding:20px;}
      .fixture-modal.mn-workbench-modal{inset:auto;top:50%;left:50%;transform:translate(-50%,-50%);padding:20px;height:auto}
      .setting-item{padding:10px 0}.setting-item-description{font-size:12px}.setting-item-control{display:flex;gap:5px}
    </style></head><body><main id="views"></main><div id="file-explorer" class="workspace-leaf-content" data-type="file-explorer"></div></body></html>`);
    await page.addStyleTag({ content: fs.readFileSync(path.join(pluginDir, "styles.css"), "utf8") });
    await page.evaluate(() => {
      window.notices = [];
      const proto = HTMLElement.prototype;
      proto.empty = function() { this.replaceChildren(); };
      proto.createEl = function(tag, options = {}) {
        const el = document.createElement(tag);
        if (options.text !== undefined) el.textContent = options.text;
        if (options.cls) el.className = options.cls;
        for (const [key, value] of Object.entries(options.attr || {})) el.setAttribute(key, value);
        this.appendChild(el); return el;
      };
      proto.createDiv = function(options) { return this.createEl("div", options); };
      proto.addClass = function(...names) { this.classList.add(...names); };
      proto.setText = function(text) { this.textContent = text; };
      window.activeDocument = document;
      class Events {
        constructor() { this.listeners = new Map(); }
        on(type, cb) { const ref = { owner: this, type, cb }; if (!this.listeners.has(type)) this.listeners.set(type, new Set()); this.listeners.get(type).add(ref); return ref; }
        offref(ref) { this.listeners.get(ref.type)?.delete(ref); }
        off(type, cb) { for (const ref of this.listeners.get(type) || []) if (ref.cb === cb) this.offref(ref); }
        emit(type, ...args) { for (const ref of [...(this.listeners.get(type) || [])]) ref.cb(...args); }
        trigger(type, ...args) { this.emit(type, ...args); }
      }
      class TFolder {
        constructor(path, parent) { this.path = path; this.parent = parent; this.children = []; this.createdTime = Date.now(); }
        get name() { return this.path.split("/").pop() || ""; }
        isRoot() { return !this.parent; }
      }
      class TFile {
        constructor(path, parent, content) { this.path = path; this.parent = parent; this.content = content; this.stat = { ctime: Date.now(), mtime: Date.now() }; }
        get name() { return this.path.split("/").pop(); }
        get extension() { return this.name.split(".").pop(); }
        get basename() { return this.name.slice(0, -this.extension.length - 1); }
      }
      class Vault extends Events {
        constructor() { super(); this.root = new TFolder("", null); this.files = new Map([["", this.root]]); this.trashEntries = []; this.writes = 0; this.activeWrites = 0; this.maxWrites = 0;
          this.hiddenFiles = new Map(); this.hiddenFolders = new Set();
          this.adapter = { list: async path => ({files:[...this.hiddenFiles.keys()].filter(p=>p.startsWith(path+'/')&&!p.slice(path.length+1).includes('/')),folders:[...this.hiddenFolders].filter(p=>p.startsWith(path+'/'))}), read: async path => {if (!this.hiddenFiles.has(path)) throw new Error('File missing');return this.hiddenFiles.get(path);}, remove: async path => {this.hiddenFiles.delete(path);}, exists: async path => this.files.has(path) || this.hiddenFiles.has(path) || this.hiddenFolders.has(path), mkdir: async path => { this.hiddenFolders.add(path); }, write: async (path, content) => { this.hiddenFiles.set(path, content); }, stat: async path => { const item = this.files.get(path); return item instanceof TFolder ? { type: "folder", ctime: item.createdTime } : item?.stat || null; } };
        }
        getRoot() { return this.root; }
        getFiles() { return [...this.files.values()].filter(f => f instanceof TFile); }
        getMarkdownFiles() { return this.getFiles().filter(f => f.extension === "md"); }
        getAbstractFileByPath(path) { return this.files.get(path) || null; }
        getConfig() { return null; }
        async cachedRead(file) { await new Promise(r => setTimeout(r, 1)); return file.content; }
        async read(file) { return this.cachedRead(file); }
        async readBinary(file) { return file.binary ? file.binary.slice(0) : new TextEncoder().encode(file.content).buffer; }
        async createBinary(path, data) {
          const file = await this.create(path, new TextDecoder().decode(data)); file.binary = data.slice(0); return file;
        }
        async createFolder(path) {
          if (this.files.has(path)) throw new Error("Folder exists " + path);
          const parentPath = path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
          const parent = this.files.get(parentPath);
          const folder = new TFolder(path, parent); parent.children.push(folder); this.files.set(path, folder); this.emit("create", folder); return folder;
        }
        async create(path, content) {
          if (this.files.has(path)) throw new Error("File exists " + path);
          const parentPath = path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
          const parent = this.files.get(parentPath); if (!parent) throw new Error("Missing parent " + parentPath);
          this.activeWrites++; this.maxWrites = Math.max(this.maxWrites, this.activeWrites);
          await new Promise(r => setTimeout(r, 2));
          const file = new TFile(path, parent, content); this.files.set(path, file); parent.children.push(file); this.writes++;
          this.emit("create", file); metadata.emit("changed", file, content); this.activeWrites--; return file;
        }
        async modify(file, content) {
          this.activeWrites++; this.maxWrites = Math.max(this.maxWrites, this.activeWrites);
          await new Promise(r => setTimeout(r, 2)); file.content = content; if (file.binary) file.binary = new TextEncoder().encode(content).buffer; file.stat.mtime = Date.now(); this.writes++;
          this.emit("modify", file); metadata.emit("changed", file, content); this.activeWrites--;
        }
        async rename(file, newPath) {
          const oldPath = file.path;
          if (this.files.has(newPath)) throw new Error("Rename collision " + newPath);
          this.files.delete(oldPath);
          file.parent.children = file.parent.children.filter(f => f !== file);
          const parentPath = newPath.includes("/") ? newPath.slice(0, newPath.lastIndexOf("/")) : "";
          file.parent = this.files.get(parentPath); file.parent.children.push(file); file.path = newPath; this.files.set(newPath, file);
          if (file instanceof TFolder) {
            for (const child of [...this.files.values()]) if (child.path.startsWith(oldPath + "/")) {
              this.files.delete(child.path); child.path = newPath + child.path.slice(oldPath.length); this.files.set(child.path, child);
            }
          }
          this.emit("rename", file, oldPath);
        }
        async trash(file, system) {
          if (system) throw new Error("Expected recoverable .trash");
          this.trashEntries.push({ path: file.path, content: file.content });
          this.files.delete(file.path); file.parent.children = file.parent.children.filter(f => f !== file); this.emit("delete", file);
        }
      }
      const metadata = new Events();
      // Small independent fixture codec: JSON scalar/flow values plus YAML scalars.
      // Production always uses Obsidian's full parseYaml/stringifyYaml APIs.
      const yamlScalar = text => { try { return JSON.parse(text); } catch { return text.replace(/^['"]|['"]$/g, ""); } };
      const parseYaml = text => Object.fromEntries(text.split(/\r?\n/).filter(line => line.trim()).map(line => {
        const match = line.match(/^("(?:[^"\\]|\\.)*"|[^:]+):\s*(.*)$/);
        if (!match) throw new Error("Invalid fixture YAML");
        return [yamlScalar(match[1].trim()), yamlScalar(match[2].trim())];
      }));
      const stringifyYaml = value => Object.entries(value).map(([key, val]) => JSON.stringify(key) + ": " + JSON.stringify(val)).join("\n") + "\n";
      metadata.getFirstLinkpathDest = target => app.vault.getAbstractFileByPath(target) || app.vault.getAbstractFileByPath(target + ".md");
      metadata.getFileCache = file => {
        const header = file.content?.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1] || "";
        return { frontmatter: {
          ...parseYaml(header),
          ...(header.match(/^mobileNavigator:\s*(true|false)$/m) ? { mobileNavigator: header.match(/^mobileNavigator:\s*(true|false)$/m)[1] === "true" } : {}),
          ...(header.match(/^mobileNavigatorPages:\s*(true|false)$/m) ? { mobileNavigatorPages: header.match(/^mobileNavigatorPages:\s*(true|false)$/m)[1] === "true" } : {}),
          ...(header.includes("autoNavigatorVersion:") ? { autoNavigatorVersion: 1 } : {}),
          ...(header.match(/^title:\s*(.+)$/m) ? { title: yamlScalar(header.match(/^title:\s*(.+)$/m)[1]) } : {})
        } };
      };
      const workspace = new Events();
      workspace.leaves = []; workspace.factories = new Map();
      workspace.getLeavesOfType = type => workspace.leaves.filter(l => l.view.getViewType?.() === type);
      workspace.getActiveViewOfType = () => null;
      workspace.readyCallbacks = [];
      workspace.layoutReady = true;
      workspace.isInSidebar = leaf => !!leaf.sidebar;
      workspace.onLayoutReady = callback => { workspace.readyCallbacks.push(callback); callback(); };
      workspace.layoutRestores = 0;
      workspace.setLayout = () => { workspace.layoutRestores++; throw new Error("Plugin must not overwrite native layout"); };
      workspace.leftSplit = { collapsed: true, collapse() { this.collapsed = true; } };
      workspace.setActiveLeaf = leaf => {
        workspace.activeLeaf = window.activeLeaf = leaf;
        if (leaf.containerEl.parentElement?.id === "views") {
          for (const other of workspace.leaves) if (other.containerEl.parentElement?.id === "views") other.containerEl.style.display = other === leaf ? "" : "none";
        }
        workspace.emit("active-leaf-change", leaf);
      };
      workspace.requestSaveLayout = () => {};
      workspace.revealLeaf = async leaf => {
        workspace.activeLeaf = window.activeLeaf = leaf;
        if (leaf.containerEl.parentElement?.id === "views") {
          for (const other of workspace.leaves) if (other.containerEl.parentElement?.id === "views") other.containerEl.style.display = other === leaf ? "" : "none";
        }
        workspace.emit("active-leaf-change", leaf);
      };
      workspace.detachLeavesOfType = type => { for (const leaf of [...workspace.leaves]) if (leaf.view.getViewType?.() === type) leaf.detach(); };
      workspace.getLeaf = mode => {
        if (mode === false && workspace.activeLeaf) return workspace.activeLeaf;
        const leaf = Object.assign(new Events(), { containerEl: document.getElementById("views").createDiv({ cls: "fixture-view" }), view: { getViewType: () => "empty" }, children: [], working: false });
        leaf.history = {
          backHistory: [], forwardHistory: [],
          pushState(state) { this.backHistory.push(state); this.forwardHistory = []; leaf.trigger("history-change"); },
          async go(direction) {
            let current = leaf.view.file?.path, target = current, next;
            while (direction > 0 && (next = this.forwardHistory.pop())) { this.backHistory.push(target); target = next; direction--; }
            while (direction < 0 && (next = this.backHistory.pop())) { this.forwardHistory.push(target); target = next; direction++; }
            if (target === current) return;
            await leaf.renderFile(app.vault.getAbstractFileByPath(target), { state: { mode: "preview" } });
            workspace.emit("file-open", leaf.view.file);
            leaf.trigger("history-change");
          },
          back() { return this.go(-1); }, forward() { return this.go(1); }
        };
        leaf.containerEl.style.display = "none";
        leaf.renderFile = async (file, options = {}) => {
          leaf.children.forEach(child => child.unload()); leaf.children = [];
          leaf.containerEl.empty();
          const preview = leaf.containerEl.createDiv({ cls: "markdown-preview-view" });
          const sizer = preview.createDiv({ cls: "markdown-preview-sizer" });
          leaf.view = { getViewType: () => "markdown", file, containerEl: leaf.containerEl,
            previewMode: { containerEl: preview, rerender: full => full ? leaf.renderFile(file, options) : undefined } };
          window.openedNote = file.path; window.openedMode = options.state?.mode;
          if (file.content.includes("```mobile-navigator")) {
            const ctx = { sourcePath: file.path, addChild: child => { leaf.children.push(child); child.load(); }, getSectionInfo: el => ({ text: file.content, lineStart: Number(el.dataset.line), lineEnd: Number(el.dataset.line) }) };
            const lines = file.content.split("\n");
            for (let i = 0; i < lines.length; i++) {
              if (lines[i] === "```mobile-navigator") {
                const block = sizer.createDiv(); block.dataset.line = i;
                const end = lines.findIndex((line, index) => index > i && line === "```");
                const pending = window.plugin.codeProcessor(lines.slice(i + 1, end < 0 ? lines.length : end).join("\n"), block, ctx);
                // Markdown sections can be postprocessed before an async code
                // processor has finished recognizing a restored mobile page.
                window.plugin.postprocessor(block, ctx);
                await pending; i = end < 0 ? lines.length : end; continue;
              }
              if (/^## |^### /.test(lines[i])) {
                const heading = sizer.createEl("h2", { text: lines[i].replace(/^#+ /, "") }); heading.dataset.line = i;
                window.plugin.postprocessor(heading, ctx);
              }
              const match = lines[i].match(/^- \[\[([^|\]]+)\|([^\]]+)\]\]/);
              if (match) {
                const row = sizer.createDiv(); row.dataset.line = i;
                row.createEl("a", { cls: "internal-link", text: match[2], attr: { "href": match[1], "data-href": match[1] } });
                window.plugin.postprocessor(row, ctx);
              }
            }
          } else sizer.textContent = file.content;
        };
        leaf.setViewState = async state => {
          const View = workspace.factories.get(state.type); leaf.view = View(leaf); await leaf.view.onOpen?.(); await leaf.view.setState(state.state || {}, {});
        };
        leaf.openFile = async (file, options = {}) => {
          leaf.working = true;
          try {
          const previousPath = leaf.view.file?.path;
          await leaf.renderFile(file, options);
          if (options.active !== false) await workspace.revealLeaf(leaf);
          else leaf.containerEl.style.display = "none";
          workspace.emit("file-open", file);
          // Obsidian records history after file-open, when setViewState finishes.
          if (previousPath && previousPath !== file.path) leaf.history.pushState(previousPath);
          } finally { leaf.working = false; }
        };
        leaf.back = () => leaf.history.back();
        leaf.detach = () => { leaf.children.forEach(child => child.unload()); leaf.containerEl.remove(); workspace.leaves = workspace.leaves.filter(other => other !== leaf); };
        workspace.leaves.push(leaf);
        if (workspace.activateNewLeaf) workspace.setActiveLeaf(leaf);
        return leaf;
      };
      const app = window.app = { vault: new Vault(), metadataCache: metadata, workspace };
      app.internalPlugins = { plugins: { "file-explorer": { enabled: true } } };
      app.commands = { executeCommandById(id) {
        if (id !== "file-explorer:open") throw new Error("Unexpected core command " + id);
        const leaf = { containerEl: document.getElementById("file-explorer"), view: { getViewType: () => "file-explorer" } };
        workspace.leaves.push(leaf); workspace.setActiveLeaf(leaf); workspace.leftSplit.collapsed = false;
        return true;
      } };
      app.fileManager = { renames: [], renameFile: (file, path) => { app.fileManager.renames.push([file.path, path]); return app.vault.rename(file, path); } };
      class Plugin {
        constructor(app, manifest) { this.app = app; this.manifest = manifest; this.commands = []; this.cleanups = []; this.savedData = { settings: { pinMocToTop: false, workspaceSnapshot: false, nodeFolder: { enabled: false } } }; }
        async loadData() { return JSON.parse(JSON.stringify(this.savedData)); }
        async saveData(data) { this.savedData = JSON.parse(JSON.stringify(data)); }
        addCommand(command) { this.commands.push(command); }
        addSettingTab(tab) { this.settingsTab = tab; }
        registerEvent(ref) { this.cleanups.push(() => ref.owner.offref(ref)); }
        register(cleanup) { this.cleanups.push(cleanup); }
        registerView(type, factory) { workspace.factories.set(type, factory); }
        registerMarkdownPostProcessor(callback) { this.postprocessor = callback; }
        registerMarkdownCodeBlockProcessor(language, callback) { this.codeProcessor = callback; }
        addRibbonIcon(icon, name, callback) { const el = document.body.createEl("button", { text: name }); el.addEventListener("click", callback); return el; }
      }
      class ItemView { constructor(leaf) { this.leaf = leaf; this.app = app; this.contentEl = leaf.containerEl.createDiv(); } async setState() {} }
      class PluginSettingTab { constructor(app, plugin) { this.app = app; this.plugin = plugin; this.containerEl = document.createElement("div"); } }
      class Modal {
        constructor(app) { this.app = app; this.modalEl = document.createElement("div"); this.modalEl.className = "fixture-modal"; this.titleEl = this.modalEl.createEl("h2"); this.contentEl = this.modalEl.createDiv({ cls: "modal-content" }); }
        open() { document.body.appendChild(this.modalEl); this.onOpen(); }
        close() { this.onClose(); this.modalEl.remove(); }
      }
      class Menu {
        constructor() { this.el = document.createElement("div"); this.el.setAttribute("role", "menu"); this.el.className = "fixture-menu"; Object.assign(this.el.style, {position:"fixed",top:"40px",right:"20px",padding:"12px",background:"var(--background-primary)",zIndex:"20",boxShadow:"0 4px 20px #0004"}); }
        addItem(callback) {
          const el = this.el.createEl("button"); el.setAttribute("role", "menuitem"); el.style.display = "block";
          const item = { setTitle(text) { el.textContent = text; return item; }, setIcon(icon) { el.dataset.icon = icon; return item; }, setChecked(checked) { el.setAttribute("aria-checked", String(checked)); return item; }, onClick: fn => { el.addEventListener("click", () => { this.el.remove(); fn(); }); return item; } };
          callback(item); return this;
        }
        addSeparator() { this.el.createEl("hr"); return this; }
        showAtPosition() { document.querySelectorAll(".fixture-menu").forEach(el => el.remove()); document.body.appendChild(this.el); return this; }
        showAtMouseEvent() { return this.showAtPosition(); }
      }
      class Control {
        constructor(el) { this.el = el; }
        setButtonText(text) { this.el.textContent = text; return this; }
        setCta() { this.el.classList.add("mod-cta"); return this; }
        setWarning() { this.el.classList.add("mod-warning"); return this; }
        setValue(value) { if (this.el.type === "checkbox") this.el.checked = value; else this.el.value = value; return this; }
        setPlaceholder(value) { this.el.placeholder = value; return this; }
        addOption(value, label) { this.el.createEl("option", { text: label, attr: { value } }); return this; }
        onChange(callback) { this.el.addEventListener("change", () => callback(this.el.type === "checkbox" ? this.el.checked : this.el.value)); return this; }
        onClick(callback) { this.el.addEventListener("click", callback); return this; }
      }
      class Setting {
        constructor(parent) { this.settingEl = parent.createDiv({ cls: "setting-item" }); this.infoEl = this.settingEl.createDiv({ cls: "setting-item-info" }); this.nameEl = this.infoEl.createDiv({ cls: "setting-item-name" }); this.descEl = this.infoEl.createDiv({ cls: "setting-item-description" }); this.controlEl = this.settingEl.createDiv({ cls: "setting-item-control" }); }
        setName(text) { this.nameEl.textContent = text; return this; }
        setDesc(text) { this.descEl.textContent = text; return this; }
        addButton(callback) { callback(new Control(this.controlEl.createEl("button"))); return this; }
        addToggle(callback) { this.settingEl.classList.add("mod-toggle"); callback(new Control(this.controlEl.createEl("input", { attr: { type: "checkbox" } }))); return this; }
        addDropdown(callback) { callback(new Control(this.controlEl.createEl("select"))); return this; }
        addText(callback) { callback(new Control(this.controlEl.createEl("input"))); return this; }
      }
      class TextAreaComponent extends Control { constructor(parent) { super(parent.createEl("textarea")); this.inputEl = this.el; } }
      class MarkdownRenderChild {
        constructor(containerEl) { this.containerEl = containerEl; }
        load() { this.onload?.(); }
        unload() { this.onunload?.(); }
      }
      window.obsidian = { parseYaml, stringifyYaml, requestUrl: async () => { throw new Error("Unmocked network request"); }, requireApiVersion: () => true, Plugin, MarkdownRenderChild, ItemView, Modal, Menu, PluginSettingTab, Setting, TextAreaComponent, TFile, TFolder, MarkdownView: class {}, Notice: class { constructor(text) { notices.push(text); } }, normalizePath: path => path.replace(/\\/g, "/"), setIcon: (el, icon) => { const icons = { settings:'<path d="M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1z"/><circle cx="12" cy="12" r="3"/>', plus:'<path d="M12 5v14M5 12h14"/>', 'folder-open':'<path d="M3 7h6l2 2h10l-3 11H2V5h7l2 2"/>', 'folder-search':'<path d="M3 7h6l2 2h9v5M3 7v13h9"/><circle cx="17" cy="17" r="4"/><path d="m20 20 3 3"/>', folder: '<path d="M3 7h6l2-3h9a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5l3 3"/>', home:'<path d="m3 10 9-7 9 7v10H3zM9 20v-8h6v8"/>', 'file-text':'<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h8"/>', 'arrow-up-right':'<path d="M7 17 17 7M7 7h10v10"/>', 'chevron-right':'<path d="m9 6 6 6-6 6"/>', 'ellipsis-vertical':'<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>' }; el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">' + (icons[icon] || '<circle cx="12" cy="12" r="8"/>') + '</svg>'; } };
    });
    if (process.env.NAVIGATOR_TEST_ICONS) {
      await page.evaluate(icons => {
        const previous = obsidian.setIcon;
        obsidian.setIcon = (el, id) => icons[id] ? el.innerHTML = icons[id] : previous(el, id);
      }, JSON.parse(fs.readFileSync(process.env.NAVIGATOR_TEST_ICONS, "utf8")));
    }
    if (process.env.NAVIGATOR_HOME_WIDGETS === "1" || (process.env.NAVIGATOR_LANDSCAPE === "1" || process.env.NAVIGATOR_WIDGET_REMOVAL === "1" || process.env.NAVIGATOR_TOUCH_EDITOR === "1" || process.env.NAVIGATOR_CREATION === "1")) await require("./home-widgets.cjs").install(page);
    if (process.env.NAVIGATOR_FILE_PREVIEWS === "1") await require("./file-previews.cjs").install(page);
    await page.evaluate(({ mainSource, cardsSource }) => {
      const cardModule = { exports: {} };
      new Function("require", "module", "exports", cardsSource)(() => obsidian, cardModule, cardModule.exports);
      const mainModule = { exports: {} };
      new Function("require", "module", "exports", mainSource)(name => name === "obsidian" ? obsidian : cardModule.exports, mainModule, mainModule.exports);
      window.PluginClass = mainModule.exports.default;
    }, { mainSource: fs.readFileSync(path.join(pluginDir, "main.js"), "utf8"), cardsSource: fs.readFileSync(path.join(pluginDir, "cards.js"), "utf8") });

    await page.evaluate(async workbench => {
      for (const folder of ["科研", "生活", "生活/旅行", "项目", "阅读", "随手记", "灵感", "templates"]) await app.vault.createFolder(folder);
      await app.vault.create("科研/概述.md", "研究方向");
      await app.vault.create("生活/概述.md", "生活计划");
      await app.vault.create("生活/旅行/行程.pdf", "attachment fixture");
      app.vault.getAbstractFileByPath("科研/概述.md").stat.mtime = new Date(2024, 2, 2, 12).getTime();
      app.vault.getAbstractFileByPath("生活/概述.md").stat.mtime = new Date(2024, 0, 5, 12).getTime();
      app.vault.getAbstractFileByPath("生活/旅行/行程.pdf").stat.mtime = new Date(2024, 6, 18, 12).getTime();
      await app.vault.create("项目/项目.md", "原有项目说明，不能丢失");
      await app.vault.create("欢迎.md", "欢迎使用笔记库");
      await app.vault.create("Mobile Navigator.md", "用户原有同名笔记");
      await app.vault.create("科研/_Mobile Navigator.md", "普通同名文件，必须保留");
      await app.vault.create("templates/模板.md", "隐藏模板");
      window.plugin = new PluginClass(app, { id: "mobile-navigator" });
      plugin.savedData.settings.workbenchEnabled = workbench;
      plugin.savedData.settings.workspaceSnapshot = true;
      plugin.savedData["workspace-snapshot"] = { version: 1, layout: { left: { children: [] } } };
      await app.workspace.getLeaf("tab").openFile(app.vault.getAbstractFileByPath("欢迎.md"));
      await plugin.onload(); await plugin.initializeVault({confirm:false}); await plugin.openCards();
    }, (process.env.NAVIGATOR_LANDSCAPE === "1" || process.env.NAVIGATOR_WIDGET_REMOVAL === "1" || process.env.NAVIGATOR_TOUCH_EDITOR === "1" || process.env.NAVIGATOR_CREATION === "1") || process.env.NAVIGATOR_HOME_WIDGETS === "1" || process.env.NAVIGATOR_WORKBENCH === "1" || process.env.NAVIGATOR_WORKBENCH_LAYOUT === "1" || process.env.NAVIGATOR_WORKBENCH_CONFIG === "1" || process.env.NAVIGATOR_FIXED_HOME === "1" || process.env.NAVIGATOR_APPEARANCE === "1" || process.env.NAVIGATOR_FLOATING_HEADER === "1");
    const result = await require("./mobile-ui.cjs").run(page,outDir);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({passed:true,...result},null,2));
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
