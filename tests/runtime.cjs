/* Run with NODE_PATH pointing to the bundled dependencies. All vault operations
 * below use an isolated, in-memory vault; no user notes are written or deleted. */
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const pluginDir = path.resolve(__dirname, "..");
const outDir = process.env.NAVIGATOR_TEST_OUTPUT || "/tmp/navigator-cards-test";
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
      .fixture-modal.nc-creation-modal{inset:auto;top:50%;left:50%;transform:translate(-50%,-50%);padding:20px;}
      .fixture-modal.nc-workbench-modal{inset:auto;top:50%;left:50%;transform:translate(-50%,-50%);padding:20px;height:auto}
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
          ...(header.match(/^navigatorCards:\s*(true|false)$/m) ? { navigatorCards: header.match(/^navigatorCards:\s*(true|false)$/m)[1] === "true" } : {}),
          ...(header.match(/^autoNavigatorPages:\s*(true|false)$/m) ? { autoNavigatorPages: header.match(/^autoNavigatorPages:\s*(true|false)$/m)[1] === "true" } : {}),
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
          if (file.content.includes("```navigator-cards")) {
            const ctx = { sourcePath: file.path, addChild: child => { leaf.children.push(child); child.load(); }, getSectionInfo: el => ({ text: file.content, lineStart: Number(el.dataset.line), lineEnd: Number(el.dataset.line) }) };
            const lines = file.content.split("\n");
            for (let i = 0; i < lines.length; i++) {
              if (lines[i] === "```navigator-cards") {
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
        constructor(app) { this.scope={nativeModalScope:true};this.app = app; this.modalEl = document.createElement("div"); this.modalEl.className = "fixture-modal"; this.titleEl = this.modalEl.createEl("h2"); this.contentEl = this.modalEl.createDiv(); }
        open() { document.body.appendChild(this.modalEl); this.onOpen(); }
        close() { if(!this.scope.nativeModalScope)throw new Error("Modal keyboard scope was overwritten");this.onClose?.(); this.modalEl.remove(); }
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
        setDisabled(disabled) { this.el.disabled = disabled; return this; }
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
      window.obsidian = { parseYaml, stringifyYaml, requestUrl: async () => { throw new Error("Unmocked network request"); }, requireApiVersion: () => true, Plugin, MarkdownRenderChild, ItemView, Modal, Menu, PluginSettingTab, Setting, TextAreaComponent, TFile, TFolder, MarkdownView: class {}, Notice: class { constructor(text) { notices.push(text); } }, normalizePath: path => path.replace(/\\/g, "/"), setIcon: (el, icon) => { const icons = { search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>', 'layout-grid':'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>', 'panels-top-left':'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/>', list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"/>', files:'<path d="M7 3h9l5 5v13H7zM16 3v5h5M3 7v14"/>', file:'<path d="M5 2h9l5 5v15H5zM14 2v6h5"/>', 'layout-dashboard':'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="18"/><rect x="3" y="14" width="7" height="7"/>', 'chevron-left':'<path d="m15 6-6 6 6 6"/>', x:'<path d="m6 6 12 12M18 6 6 18"/>', ellipsis:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>', folders:'<path d="M6 3h6l2 3h7v12H6zM3 7v14h15"/>', 'folder-search':'<path d="M3 7h6l2-3h9v8M3 7v14h8"/><circle cx="16" cy="16" r="4"/><path d="m19 19 3 3"/>', plus:'<path d="M12 5v14M5 12h14"/>', star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>', 'notebook-pen':'<path d="M4 3h13v18H4zM2 7h4M2 12h4M2 17h4m6-3 7-7 3 3-7 7-4 1z"/>', settings:'<path d="M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1z"/><circle cx="12" cy="12" r="3"/>', 'moon-star':'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>', folder: '<path d="M3 7h6l2-3h9a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5l3 3"/>', home:'<path d="m3 10 9-7 9 7v10H3zM9 20v-8h6v8"/>', 'file-text':'<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h8"/>', 'arrow-up-right':'<path d="M7 17 17 7M7 7h10v10"/>', 'chevron-right':'<path d="m9 6 6 6-6 6"/>', 'ellipsis-vertical':'<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>' }; el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">' + (icons[icon] || '<circle cx="12" cy="12" r="8"/>') + '</svg>'; } };
    });
    if (process.env.NAVIGATOR_TEST_ICONS) {
      await page.evaluate(icons => {
        const previous = obsidian.setIcon;
        obsidian.setIcon = (el, id) => icons[id] ? el.innerHTML = icons[id] : previous(el, id);
      }, JSON.parse(fs.readFileSync(process.env.NAVIGATOR_TEST_ICONS, "utf8")));
    }
    if (process.env.NAVIGATOR_HOME_WIDGETS === "1" || (process.env.NAVIGATOR_LANDSCAPE === "1" || process.env.NAVIGATOR_WIDGET_REMOVAL === "1" || process.env.NAVIGATOR_TOUCH_EDITOR === "1" || process.env.NAVIGATOR_CREATION === "1")) await require("./home-widgets.cjs").install(page);
    if (process.env.NAVIGATOR_FILE_PREVIEWS === "1") await require("./file-previews.cjs").install(page);
    await page.evaluate(({ mainSource, appLanguage }) => {
      obsidian.getLanguage = () => appLanguage;
      const mainModule = { exports: {} };
      new Function("require", "module", "exports", mainSource)(name => {
        if (name === "obsidian") return obsidian;
        throw new Error("Unexpected dependency: " + name);
      }, mainModule, mainModule.exports);
      window.PluginClass = mainModule.exports.default;
    }, {
      mainSource: fs.readFileSync(path.join(pluginDir, "main.js"), "utf8"),
      appLanguage: process.env.NAVIGATOR_TEST_APP_LANGUAGE ?? "zh"
    });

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
      await app.vault.create("templates/模板.md", "隐藏模板");
      window.plugin = new PluginClass(app, { id: "navigator-cards" });
      plugin.savedData.settings.workbenchEnabled = workbench;
      plugin.savedData.settings.workspaceSnapshot = true;
      plugin.savedData["workspace-snapshot"] = { version: 1, layout: { left: { children: [] } } };
      await app.workspace.getLeaf("tab").openFile(app.vault.getAbstractFileByPath("欢迎.md"));
      await plugin.onload(); await plugin.openCards();
    }, (process.env.NAVIGATOR_LANDSCAPE === "1" || process.env.NAVIGATOR_WIDGET_REMOVAL === "1" || process.env.NAVIGATOR_TOUCH_EDITOR === "1" || process.env.NAVIGATOR_CREATION === "1") || process.env.NAVIGATOR_HOME_WIDGETS === "1" || process.env.NAVIGATOR_WORKBENCH === "1" || process.env.NAVIGATOR_WORKBENCH_LAYOUT === "1" || process.env.NAVIGATOR_WORKBENCH_CONFIG === "1" || process.env.NAVIGATOR_FIXED_HOME === "1" || process.env.NAVIGATOR_APPEARANCE === "1" || process.env.NAVIGATOR_FLOATING_HEADER === "1");
    if (process.env.NAVIGATOR_TEMPLATES === "1") {
      const result = await require("./templates.cjs").run(page, outDir);
      assert.deepEqual(errors, []);
      console.log(JSON.stringify(result));
      return;
    }
    if (process.env.NAVIGATOR_LOCALIZATION === "1") {
      const result = await require("./localization-ui.cjs").run(page);
      assert.deepEqual(errors, []);
      console.log(JSON.stringify(result));
      return;
    }
    if(process.env.NAVIGATOR_DEVICE_LAYOUT==='1'){const result=await require('./device-layout.cjs').run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result));return;}
    if(process.env.NAVIGATOR_DESKTOP_PREVIEW==='1'){const result=await require('./desktop-preview.cjs').run(page,outDir);assert.deepEqual(errors,[]);console.log(JSON.stringify(result));return;}
    if(process.env.NAVIGATOR_SIDEBAR_FAB==='1'){const result=await require('./sidebar-fab.cjs').run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_BREADCRUMB_HISTORY === "1") {const result=await require("./breadcrumb-history.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_SAME_NAME_TRANSFER === "1") {const result=await require("./same-name-transfer.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if(process.env.NAVIGATOR_NAME_CONFLICTS === "1"){const result=await require("./navigator-name-conflicts.cjs").run(page,outDir);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if(process.env.NAVIGATOR_FILTER_MANAGEMENT==='1'){const result=await require('./filter-management.cjs').run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_FILTER_CHOICES === "1") {const result=await require("./filter-choices.cjs").run(page,outDir);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_CREATION_MENU === "1" || process.env.NAVIGATOR_HOME_MOTION === "1") {const result=await require("./creation-menu.cjs").run(page,outDir);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_FOLDER_HOME === "1") {const result=await require("./folder-home.cjs").run(page,outDir);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_TOP_NAV === "1") {const result=await require("./top-navigation.cjs").run(page,outDir);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_FLOATING_HEADER === "1") {const result=await require("./floating-header.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_APPEARANCE === "1") {const result=await require("./appearance.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_CALENDAR === "1") {const result=await require("./activity-calendar.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_NOTES_FOLDERS === "1") {const result=await require("./notes-folders.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_FIXED_HOME === "1") {const result=await require("./fixed-home.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_CREATION === "1") {const result=await require("./creation.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_TOUCH_EDITOR === "1") {const result=await require("./touch-editor.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_WIDGET_REMOVAL === "1") {const result=await require("./removed-widgets.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_LANDSCAPE === "1") {const result=await require("./home-landscape.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_DESKTOP_TABLET === "1") {const result=await require("./desktop-tablet.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_HOME_WIDGETS === "1") {await page.evaluate(()=>plugin.workbench.set("homeLayoutMode","mobile"));const result=await require("./home-templates.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_WORKBENCH_CONFIG === "1") {
      const result = await require("./workbench-config.cjs").run(page);
      assert.deepEqual(errors, []); console.log(JSON.stringify(result, null, 2)); return;
    }
    if (process.env.NAVIGATOR_FILE_PREVIEWS === "1") {
      const result=await require("./file-previews.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;
    }
    if (process.env.NAVIGATOR_BOTTOM_NAV === "1") {
      const result=await require("./bottom-nav.cjs").run(page);
      assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;
    }
    if (process.env.NAVIGATOR_WORKBENCH_REFINEMENTS === "1") {
      const result = await require("./workbench-refinements.cjs").run(page);
      assert.deepEqual(errors, []); console.log(JSON.stringify(result, null, 2)); return;
    }
    if (process.env.NAVIGATOR_NOTE_INSETS === "1") {const result=await require("./note-insets.cjs").run(page);assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));return;}
    if (process.env.NAVIGATOR_STRUCTURAL_SKINS === "1") {
      const result = await require("./structural-skins.cjs").run(page);
      assert.deepEqual(errors, []); console.log(JSON.stringify(result, null, 2)); return;
    }
    if (process.env.NAVIGATOR_SKIN === "1") {
      const result = await require("./skin.cjs").run(page);
      assert.deepEqual(errors, []); console.log(JSON.stringify(result, null, 2)); return;
    }
    if (process.env.NAVIGATOR_CARD_REFINEMENTS === "1") {
      const result = await require("./card-refinements.cjs").run(page);
      assert.deepEqual(errors, []); console.log(JSON.stringify(result, null, 2)); return;
    }
    if (process.env.NAVIGATOR_CARD_VIEW === "1") {
      const result = await require("./card-view.cjs").run(page);
      assert.deepEqual(errors, []); console.log(JSON.stringify(result, null, 2)); return;
    }
    if (process.env.NAVIGATOR_WORKBENCH_LAYOUT === "1") {
      const result = await require("./workbench-layout.cjs").run(page);
      assert.deepEqual(errors, []); console.log(JSON.stringify(result, null, 2)); return;
    }
    if (process.env.NAVIGATOR_WORKBENCH === "1") {
      const result = await require("./workbench.cjs").run(page);
      assert.deepEqual(errors, []); console.log(JSON.stringify(result, null, 2)); return;
    }
    if (process.env.NAVIGATOR_LIST_PREVIEWS === "1") {
      const result = await require("./list-previews.cjs").run(page);
      assert.deepEqual(errors, []); console.log(JSON.stringify(result, null, 2)); return;
    }
    if (process.env.NAVIGATOR_BATCH_DELETE === "1") {
      const result = await require("./batch-delete.cjs").run(page);
      assert.deepEqual(errors, []);
      console.log(JSON.stringify(result, null, 2));
      return;
    }
    if (process.env.NAVIGATOR_ITEM_ACTIONS === "1" || process.env.NAVIGATOR_DEVICES === "1" || process.env.NAVIGATOR_FOLDER_ICONS === "1" || process.env.NAVIGATOR_MOBILE_CHROME === "1" || process.env.NAVIGATOR_MULTISELECT === "1" || process.env.NAVIGATOR_FILE_MANAGER === "1" || process.env.NAVIGATOR_CUSTOMIZATION === "1" || process.env.NAVIGATOR_NAVIGATION === "1" || process.env.NAVIGATOR_HOMEPAGE === "1" || process.env.NAVIGATOR_LAYOUT === "1" || process.env.NAVIGATOR_OPTIONS === "1" || process.env.NAVIGATOR_FILTERS === "1" || process.env.NAVIGATOR_SETTINGS === "1") {
      const result = await require(process.env.NAVIGATOR_ITEM_ACTIONS === "1" ? "./item-actions.cjs" : process.env.NAVIGATOR_DEVICES === "1" ? "./devices.cjs" : process.env.NAVIGATOR_FOLDER_ICONS === "1" ? "./folder-icons.cjs" : process.env.NAVIGATOR_MOBILE_CHROME === "1" ? "./mobile-chrome.cjs" : process.env.NAVIGATOR_MULTISELECT === "1" ? "./multi-select.cjs" : process.env.NAVIGATOR_FILE_MANAGER === "1" ? "./file-manager.cjs" : process.env.NAVIGATOR_CUSTOMIZATION === "1" ? "./customization.cjs" : process.env.NAVIGATOR_SETTINGS === "1" ? "./settings.cjs" : process.env.NAVIGATOR_FILTERS === "1" ? "./filters.cjs" : process.env.NAVIGATOR_OPTIONS === "1" ? "./options.cjs" : process.env.NAVIGATOR_LAYOUT === "1" ? "./layout.cjs" : process.env.NAVIGATOR_HOMEPAGE === "1" ? "./homepage.cjs" : "./navigation.cjs").run(page);
      assert.deepEqual(errors, []);
      console.log(JSON.stringify(result, null, 2));
      return;
    }
    if (process.env.NAVIGATOR_BENCHMARK === "1" || process.env.NAVIGATOR_RESOURCES === "1" || process.env.NAVIGATOR_SETTINGS === "1" || process.env.NAVIGATOR_METADATA === "1") {
      const result = await require(process.env.NAVIGATOR_METADATA === "1" ? "./metadata.cjs" : process.env.NAVIGATOR_SETTINGS === "1" ? "./settings.cjs" : process.env.NAVIGATOR_RESOURCES === "1" ? "./resources.cjs" : "./performance.cjs").run(page);
      assert.deepEqual(errors, []);
      console.log(JSON.stringify(result, null, 2));
      return;
    }
    assert.equal(await page.evaluate(() => app.workspace.layoutRestores), 0, "old plugin snapshots must never replace native sidebars");
    assert.equal(await page.evaluate(() => plugin.savedData.settings.workspaceSnapshot), false);
    assert.equal(await page.evaluate(() => "workspace-snapshot" in plugin.savedData), false);
    await page.evaluate(() => {
      window.previousMarkdownLeaf = app.workspace.activeLeaf;
      app.isMobile = true;
      app.workspace.readyCallbacks.at(-1)();
    });
    await page.waitForFunction(() => app.workspace.getLeavesOfType("file-explorer").length === 1 && app.workspace.activeLeaf === previousMarkdownLeaf);
    assert.equal(await page.evaluate(() => app.workspace.leftSplit.collapsed), true, "mobile repair must preserve a closed drawer");
    await page.evaluate(async () => {
      await plugin.restoreFileExplorer(false);
      if (app.workspace.getLeavesOfType("file-explorer").length !== 1) throw new Error("Duplicate explorer");
      await plugin.restoreFileExplorer();
      if (app.workspace.activeLeaf.view.getViewType() !== "file-explorer") throw new Error("Manual restore did not reveal explorer");
      await app.workspace.revealLeaf(previousMarkdownLeaf);
      app.workspace.leaves = app.workspace.leaves.filter(leaf => leaf.view.getViewType() !== "file-explorer");
      app.internalPlugins.plugins["file-explorer"].enabled = false;
      await plugin.restoreFileExplorer(false);
      if (app.workspace.getLeavesOfType("file-explorer").length) throw new Error("Disabled core plugin was forced open");
      app.internalPlugins.plugins["file-explorer"].enabled = true;
      app.isMobile = false;
    });
    assert.equal(await page.locator(".nc-folder-card").count(), 0);
    assert.equal(await page.evaluate(() => app.vault.getMarkdownFiles().length), 5, "browsing before initialization must not write pages");
    await page.evaluate(async () => { plugin.settingsTab.display(); plugin.settingsTab.selectCategory("opening", false); plugin.settingsTab.selectCategory("navigation", false); window.settingsText = plugin.settingsTab.containerEl.textContent; await plugin.initializeVault(); await plugin.openCards(); });
    assert.ok((await page.evaluate(() => settingsText)).includes("删除全部导航页"));
    assert.ok((await page.evaluate(() => settingsText)).includes("恢复文件目录侧栏"));
    assert.ok(!(await page.evaluate(() => settingsText)).includes("恢复上次工作区"));
    await page.waitForFunction(() => document.querySelector(".nc-status")?.textContent === "实时更新已开启");
    const initial = await page.evaluate(() => {
      const files = app.vault.getMarkdownFiles();
      return { count: plugin.managedPaths.size, home: app.vault.getAbstractFileByPath("Home.md").content, research: app.vault.getAbstractFileByPath("科研/科研.md").content, life: app.vault.getAbstractFileByPath("生活/生活.md").content, backup: files.find(f => f.path.includes("项目_backup"))?.content };
    });
    assert.equal(initial.count, 8); // seven included folders + Home
    assert.ok(initial.research.includes("[[科研/概述|概述]]"));
    assert.ok(initial.life.includes("[[生活/概述|概述]]"));
    assert.equal(initial.backup, "原有项目说明，不能丢失");
    assert.ok(!initial.home.includes("templates"));
    const lifeCard = page.getByRole("link", { name: "打开文件夹：生活", exact: true });
    assert.equal(await lifeCard.locator(".nc-folder-count").textContent(), "1 个文件夹 · 2 个文件");
    assert.equal(await lifeCard.locator(".nc-folder-modified").textContent(), "最近修改 7月18日", "nested attachments count; generated navigation pages must not change the latest date");
    assert.equal(await page.getByRole("link", { name: "打开文件夹：科研", exact: true }).locator(".nc-folder-modified").textContent(), "最近修改 3月2日");
    assert.equal(await page.getByRole("link", { name: "打开文件夹：阅读", exact: true }).locator(".nc-folder-modified").textContent(), "暂无文件");
    const horizontalRows = await page.locator(".nc-folder-card").evaluateAll(cards => cards.slice(0, 2).map(card => card.getBoundingClientRect().top));
    assert.equal(horizontalRows[0], horizontalRows[1], "horizontal layout must put multiple folders in one row");
    await page.evaluate(async () => {
      const attachment = app.vault.getAbstractFileByPath("生活/旅行/行程.pdf");
      await app.vault.modify(attachment, "updated attachment fixture");
      attachment.stat.mtime = new Date(2024, 9, 1, 12).getTime();
      app.vault.emit("modify", attachment);
    });
    await page.waitForFunction(() => document.querySelector('a[aria-label="打开文件夹：生活"] .nc-folder-modified')?.textContent === "最近修改 10月1日");
    const scrollMetrics = await page.evaluate(() => {
      const preview = app.workspace.activeLeaf.view.previewMode.containerEl;
      const sizer = preview.querySelector(".markdown-preview-sizer");
      const card = sizer.querySelector(".nc-md-cards");
      const hidden = [...sizer.querySelectorAll(".nc-fallback-navigation")];
      preview.style.height = "350px"; preview.style.overflow = "auto";
      preview.scrollTop = 1e6;
      const rect = preview.getBoundingClientRect(), lastItem = [...preview.querySelectorAll(".nc-folder-card,.nc-note-card")].at(-1).getBoundingClientRect();
      const metrics = {
        readyHeight: card.offsetHeight,
        stableWrappers: hidden.every(el => getComputedStyle(el).display !== "none" && el.offsetHeight === 0),
        nextBlockTop: card.nextElementSibling.offsetTop,
        cardBottom: card.offsetTop + card.offsetHeight,
        bottomPadding: getComputedStyle(sizer).paddingBottom,
        lastItemInViewport: lastItem.bottom > rect.top && lastItem.top < rect.bottom
      };
      preview.scrollTop = 0; preview.style.height = ""; preview.style.overflow = "";
      return metrics;
    });
    assert.ok(scrollMetrics.readyHeight > 100, "openFile must await completed card rendering");
    assert.equal(scrollMetrics.stableWrappers, true, "hidden Markdown sections must keep measurable offsets");
    assert.ok(scrollMetrics.nextBlockTop >= scrollMetrics.cardBottom - 1, "virtualization must measure the full card section");
    assert.equal(scrollMetrics.bottomPadding, "24px");
    assert.equal(scrollMetrics.lastItemInViewport, true, "the scroll bottom must still show actual navigation content");
    await page.evaluate(() => {
      const leaf = app.workspace.activeLeaf;
      const block = leaf.children.find(child => child.contentEl?.classList.contains("nc-md-cards"));
      window.cachedCardElement = block.contentEl;
      // Obsidian unloads the child before detaching its cached section.
      block.unload();
      const parent = cachedCardElement.parentElement;
      cachedCardElement.remove(); parent.appendChild(cachedCardElement);
      if (!cachedCardElement.querySelector(".nc-page")) throw new Error("Off-screen cached card DOM was erased");
      // Restore the child for subsequent live-update tests.
      block.load();
    });
    await page.screenshot({ path: path.join(outDir, "cards-light.png") });
    await page.evaluate(() => document.body.classList.add("theme-dark"));
    await page.screenshot({ path: path.join(outDir, "cards-dark.png") });
    await page.evaluate(() => document.body.classList.remove("theme-dark"));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(outDir, "cards-mobile.png") });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "mobile layout must not overflow");
    const displayMenu = async title => {
      await page.getByRole("button", { name: "显示", exact: true }).click();
      await page.getByRole("button", { name: title, exact: true }).click();
    };
    await page.getByRole("button", { name: "显示", exact: true }).click();
    assert.deepEqual(await page.locator(".nc-popover-item").allTextContents(), ["图标视图", "列表视图", "修改时间", "创建时间", "首字母", "反向排序"]);
    assert.equal(await page.locator(".nc-swatch-row").textContent(), "", "color choices must contain no visible labels or emoji");
    assert.equal(await page.locator(".nc-swatch").count(), 3);
    const swatches = await page.locator(".nc-swatch-button").evaluateAll(buttons => buttons.map(el => el.getBoundingClientRect().top));
    assert.ok(swatches.every(top => top === swatches[0]), "all color controls must occupy a single row");
    await page.keyboard.press("Escape");
    assert.equal(await page.locator(".nc-popover").count(), 0);
    assert.equal(await page.getByRole("button", { name: "显示", exact: true }).evaluate(el => el === document.activeElement), true);
    await page.getByRole("button", { name: "显示", exact: true }).click();
    assert.equal(await page.getByRole("button", { name: "图标视图", exact: true }).getAttribute("aria-pressed"), "true");
    assert.equal(await page.getByRole("button", { name: "列表视图", exact: true }).locator("svg").count(), 1);
    await page.getByRole("button", { name: "列表视图", exact: true }).click();
    await page.waitForFunction(() => plugin.savedData.settings.folderLayout === "vertical" && document.querySelector(".nc-layout-vertical"));
    const verticalMobile = await page.locator(".nc-folder-card").evaluateAll(cards => cards.map(card => { const r = card.getBoundingClientRect(); return { left: r.left, top: r.top, bottom: r.bottom, width: r.width }; }));
    assert.ok(verticalMobile.every((r, i) => r.left === verticalMobile[0].left && (!i || r.top >= verticalMobile[i - 1].bottom)), "vertical mobile layout must have exactly one folder per row");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.screenshot({ path: path.join(outDir, "cards-mobile-vertical.png") });
    await page.setViewportSize({ width: 1160, height: 850 });
    const verticalDesktop = await page.locator(".nc-folder-card").evaluateAll(cards => cards.map(card => card.getBoundingClientRect().top));
    assert.ok(verticalDesktop.every((top, i) => !i || top > verticalDesktop[i - 1]), "vertical desktop layout must stay single column");
    await page.screenshot({ path: path.join(outDir, "cards-desktop-vertical.png") });
    await displayMenu("图标视图");
    await page.waitForFunction(() => plugin.savedData.settings.folderLayout === "horizontal" && document.querySelector(".nc-layout-horizontal"));
    const navigationLeafCount = await page.evaluate(() => app.workspace.leaves.length);
    await page.evaluate(() => { window.navigationLeaf = app.workspace.activeLeaf; });
    await page.getByRole("link", { name: "打开文件夹：科研", exact: true }).click();
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf === navigationLeaf), true);
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf.view.file.path), "科研/科研.md");
    assert.equal(await page.evaluate(() => app.workspace.leaves.length), navigationLeafCount);
    await page.evaluate(() => app.workspace.activeLeaf.back());
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf.view.file.path), "Home.md");
    await page.getByRole("link", { name: "打开文件夹：生活", exact: true }).click();
    await page.getByRole("link", { name: "打开文件夹：旅行", exact: true }).click();
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf.view.file.path), "生活/旅行/旅行.md");
    await page.evaluate(() => app.workspace.activeLeaf.back());
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf.view.file.path), "生活/生活.md");
    await page.evaluate(() => app.workspace.activeLeaf.back());
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf.view.file.path), "Home.md");
    await page.getByRole("link", { name: "打开文件夹：科研", exact: true }).click();
    await page.waitForFunction(() => document.querySelector(".nc-title")?.textContent === "科研");
    await page.locator(".nc-note-card").filter({ hasText: "概述" }).click();
    assert.equal(await page.evaluate(() => openedNote), "科研/概述.md");
    assert.equal(await page.evaluate(() => app.workspace.leaves.length), navigationLeafCount);
    assert.equal(await page.evaluate(() => navigationLeaf.view.file.path), "科研/概述.md");
    await page.evaluate(async () => { await navigationLeaf.back(); await app.workspace.revealLeaf(navigationLeaf); });
    await page.evaluate(async () => { plugin.settings.cardNavigation = false; plugin.refreshMarkdownViews(); });
    await page.locator('a.internal-link[data-href="科研/概述"]').click();
    assert.equal(await page.evaluate(() => app.workspace.leaves.length), navigationLeafCount);
    assert.equal(await page.evaluate(() => navigationLeaf.view.file.path), "科研/概述.md");
    await page.evaluate(async () => { await navigationLeaf.back(); await app.workspace.revealLeaf(navigationLeaf); plugin.settings.cardNavigation = true; plugin.refreshMarkdownViews(); });
    await page.evaluate(async () => { await plugin.openCards(); });
    await page.getByRole("searchbox").fill("生活");
    assert.equal(await page.locator(".nc-folder-card").count(), 1);
    await page.getByRole("searchbox").fill("不存在");
    assert.equal(await page.locator(".nc-empty").count(), 1);
    await page.getByRole("searchbox").fill("");

    await page.evaluate(() => {
      const explorer = document.getElementById("file-explorer");
      for (const path of ["Home.md", "科研/科研.md", "科研/概述.md"]) {
        explorer.createDiv({ cls: "nav-file", attr: { "data-path": path }, text: path });
        const row = explorer.createDiv({ cls: "nav-file current-layout" });
        row.createDiv({ cls: "nav-file-title", attr: { "data-path": path }, text: path });
      }
      const notebook = document.body.createDiv({ cls: "workspace-leaf-content", attr: { "data-type": "notebook-navigator" } });
      notebook.createDiv({ cls: "fixture-notebook-file", attr: { "data-path": "Home.md", "data-drag-type": "file" }, text: "Home" });
      notebook.createDiv({ cls: "fixture-notebook-folder-page", attr: { "data-path": "科研/科研.md", "data-drag-type": "file" }, text: "科研" });
    });
    assert.equal(await page.locator('.nav-file[data-path="Home.md"]').isVisible(), true);
    assert.equal(await page.locator('.nav-file[data-path="科研/科研.md"]').isVisible(), false);
    assert.equal(await page.locator('.nav-file[data-path="科研/概述.md"]').isVisible(), true);
    assert.equal(await page.locator('.current-layout:has(> .nav-file-title[data-path="Home.md"])').isVisible(), true);
    assert.equal(await page.locator('.current-layout:has(> .nav-file-title[data-path="科研/概述.md"])').isVisible(), true);
    assert.equal(await page.locator('.fixture-notebook-file').isVisible(), true);
    assert.equal(await page.locator('.fixture-notebook-folder-page').isVisible(), false);
    await page.evaluate(() => {
      plugin.settingsTab.display(); plugin.settingsTab.selectCategory("appearance", false);
      const row = [...plugin.settingsTab.containerEl.querySelectorAll(".setting-item")].find(el => el.textContent.includes("显示文件夹导航 Markdown"));
      const toggle = row.querySelector('input[type="checkbox"]');
      if (toggle.checked) throw new Error("Folder visibility should default to off for existing hidden settings");
      toggle.checked = true; toggle.dispatchEvent(new Event("change"));
    });
    await page.waitForFunction(() => plugin.savedData.settings.hideNavigatorFiles === false);
    assert.equal(await page.locator('.nav-file[data-path="科研/科研.md"]').isVisible(), true);
    assert.equal(await page.locator('.fixture-notebook-folder-page').isVisible(), true);
    assert.equal(await page.locator('.nav-file[data-path="Home.md"]').isVisible(), true);
    assert.equal(await page.locator('.current-layout:has(> .nav-file-title[data-path="Home.md"])').isVisible(), true);
    await page.evaluate(() => {
      const row = [...plugin.settingsTab.containerEl.querySelectorAll(".setting-item")].find(el => el.textContent.includes("显示文件夹导航 Markdown"));
      const toggle = row.querySelector('input[type="checkbox"]');
      toggle.checked = false; toggle.dispatchEvent(new Event("change"));
    });
    await page.waitForFunction(() => plugin.savedData.settings.hideNavigatorFiles === true);
    assert.equal(await page.locator('.nav-file[data-path="Home.md"]').isVisible(), true);
    assert.equal(await page.locator('.fixture-notebook-folder-page').isVisible(), false);
    await page.evaluate(async () => { plugin.settings.homePath = "科研"; plugin.settings.homeFileName = "科研"; await plugin.saveSettings(); });
    assert.equal(await page.locator('.nav-file[data-path="科研/科研.md"]').isVisible(), true, "configured Home is exempt regardless of its name or folder");
    await page.evaluate(async () => { plugin.settings.homePath = ""; plugin.settings.homeFileName = "Home"; await plugin.saveSettings(); });

    await page.evaluate(async () => { await app.vault.createFolder("新目录"); await app.vault.create("新目录/新增.md", "新内容"); });
    await page.waitForFunction(() => app.vault.getAbstractFileByPath("新目录/新目录.md")?.content.includes("[[新目录/新增|新增]]"));
    await page.waitForFunction(() => [...document.querySelectorAll(".nc-folder-title")].some(el => el.textContent === "新目录"));
    await page.evaluate(async () => { await app.fileManager.renameFile(app.vault.getAbstractFileByPath("新目录/新增.md"), "新目录/已改名.md"); });
    await page.waitForFunction(() => app.vault.getAbstractFileByPath("新目录/新目录.md")?.content.includes("[[新目录/已改名|已改名]]") && !app.vault.getAbstractFileByPath("新目录/新目录.md").content.includes("[[新目录/新增"));
    await page.evaluate(async () => { await app.vault.rename(app.vault.getAbstractFileByPath("新目录"), "改名目录"); });
    await page.waitForFunction(() => app.vault.getAbstractFileByPath("改名目录/改名目录.md")?.content.includes("[[改名目录/已改名|已改名]]"));
    assert.equal(await page.evaluate(() => app.vault.getAbstractFileByPath("改名目录/新目录.md")), null);
    await page.evaluate(async () => { await app.vault.trash(app.vault.getAbstractFileByPath("改名目录/已改名.md"), false); });
    await page.waitForFunction(() => !app.vault.getAbstractFileByPath("改名目录/改名目录.md").content.includes("已改名"));

    await page.evaluate(async () => {
      await app.vault.create("科研/并发1.md", "research");
      await app.vault.create("生活/并发2.md", "life");
      await app.vault.create("首页新增.md", "root");
      app.vault.maxWrites = 0;
      const before = app.vault.writes;
      await Promise.all([plugin.rebuildAll(), plugin.rebuildAll(), plugin.rebuildByPaths(["科研"])]);
      window.concurrentWrites = app.vault.writes - before;
    });
    assert.ok(await page.evaluate(() => concurrentWrites >= 3), "concurrency test must include actual changed page writes");
    assert.ok(await page.evaluate(() => app.vault.maxWrites <= 1), "navigation writes must be serialized");
    await page.evaluate(async () => {
      const managed = app.vault.getAbstractFileByPath("科研/科研.md");
      await app.vault.modify(managed, managed.content + "\n个人说明保留测试\n");
      await plugin.rebuildAll();
    });
    assert.ok(await page.evaluate(() => app.vault.getAbstractFileByPath("科研/科研.md").content.includes("个人说明保留测试")));
    await page.evaluate(() => { plugin.pendingReinitialize = plugin.initializeVault(); });
    await page.getByRole("button", { name: "取消", exact: true }).click();
    await page.evaluate(() => plugin.pendingReinitialize);
    assert.ok(await page.evaluate(() => app.vault.getAbstractFileByPath("科研/科研.md").content.includes("个人说明保留测试")), "cancel reinitialization must preserve personal content");

    await page.evaluate(async () => { await plugin.openCards(); window.creationNavigationLeaf = app.workspace.activeLeaf; });
    await page.getByRole("button", { name: "新建文件夹", exact: true }).click();
    await page.getByRole("textbox", { name: "文件夹名称", exact: true }).fill("排序测试");
    await page.getByRole("button", { name: "取消", exact: true }).click();
    assert.equal(await page.evaluate(() => app.vault.getAbstractFileByPath("排序测试")), null, "cancel creation must leave no folder");
    await page.getByRole("button", { name: "新建文件夹", exact: true }).click();
    await page.getByRole("textbox", { name: "文件夹名称", exact: true }).fill("排序测试");
    await page.getByRole("button", { name: "创建", exact: true }).click();
    await page.waitForFunction(() => app.vault.getAbstractFileByPath("排序测试/排序测试.md") && !document.querySelector(".fixture-modal"));
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf === creationNavigationLeaf), true, "folder creation must preserve the navigation tab");
    await page.getByRole("link", { name: "打开文件夹：排序测试", exact: true }).click();
    await page.getByRole("button", { name: "新建笔记", exact: true }).click();
    await page.getByRole("textbox", { name: "笔记名称", exact: true }).fill("../逃逸");
    await page.getByRole("button", { name: "创建", exact: true }).click();
    await page.waitForFunction(() => document.querySelector(".nc-create-error")?.textContent.includes("名称不能包含"));
    assert.equal(await page.evaluate(() => app.vault.getAbstractFileByPath("逃逸.md")), null);
    await page.evaluate(() => { plugin.settings.nodeFolder.enabled = true; });
    await page.getByRole("textbox", { name: "笔记名称", exact: true }).fill("Beta.md");
    await page.getByRole("button", { name: "创建", exact: true }).click();
    await page.waitForFunction(() => app.workspace.activeLeaf.view.file?.path === "排序测试/Beta.md" && !document.querySelector(".fixture-modal"));
    assert.equal(await page.evaluate(() => openedMode), "source", "new note must open in editing mode");
    assert.equal(await page.evaluate(() => creationNavigationLeaf.view.file.path), "排序测试/Beta.md");
    await page.evaluate(async () => { await creationNavigationLeaf.back(); await app.workspace.revealLeaf(creationNavigationLeaf); });
    await page.getByRole("button", { name: "新建笔记", exact: true }).click();
    await page.getByRole("textbox", { name: "笔记名称", exact: true }).fill("Beta");
    await page.getByRole("button", { name: "创建", exact: true }).click();
    await page.waitForFunction(() => document.querySelector(".nc-create-error")?.textContent.includes("已存在同名"));
    assert.equal(await page.evaluate(() => app.vault.getAbstractFileByPath("排序测试/Beta.md").content), "", "duplicate creation must never overwrite the existing note");
    await page.getByRole("button", { name: "取消", exact: true }).click();
    await page.evaluate(async () => {
      for (const name of ["alpha", "Alpha10"]) {
        await plugin.createItem("note", "排序测试", name);
        await creationNavigationLeaf.back(); await app.workspace.revealLeaf(creationNavigationLeaf);
      }
      const base = new Date(2024, 0, 1, 12).getTime();
      for (const [name, created, modified] of [["Beta", 3, 1], ["alpha", 1, 2], ["Alpha10", 2, 3]]) {
        app.vault.getAbstractFileByPath(`排序测试/${name}.md`).stat = { ctime: base + created * 86400000, mtime: base + modified * 86400000 };
      }
      for (const [name, created, modified] of [["Gamma", 3, 1], ["alpha", 1, 3], ["Beta", 2, 2]]) {
        await plugin.createItem("folder", "排序测试", name);
        app.vault.getAbstractFileByPath(`排序测试/${name}`).createdTime = base + created * 86400000;
        const file = await app.vault.create(`排序测试/${name}/说明.md`, "nested file");
        file.stat.mtime = base + modified * 86400000;
      }
      plugin.settings.nodeFolder.enabled = false;
      plugin.folderCreatedTimes.clear();
      await plugin.setSort("name", "asc");
    });
    const expectSort = async (notes, folders) => {
      await page.waitForFunction(({ notes, folders }) => {
        const texts = selector => [...document.querySelectorAll(selector)].map(el => el.textContent);
        return JSON.stringify(texts(".nc-note-title")) === JSON.stringify(notes) && JSON.stringify(texts(".nc-folder-title")) === JSON.stringify(folders);
      }, { notes, folders });
    };
    await expectSort(["alpha", "Alpha10", "Beta"], ["alpha", "Beta", "Gamma"]);
    await displayMenu("反向排序");
    await expectSort(["Beta", "Alpha10", "alpha"], ["Gamma", "Beta", "alpha"]);
    await displayMenu("创建时间");
    await expectSort(["Beta", "Alpha10", "alpha"], ["Gamma", "Beta", "alpha"]);
    await displayMenu("反向排序");
    await expectSort(["alpha", "Alpha10", "Beta"], ["alpha", "Beta", "Gamma"]);
    await displayMenu("修改时间");
    await expectSort(["Alpha10", "alpha", "Beta"], ["alpha", "Beta", "Gamma"]);
    assert.deepEqual(await page.evaluate(() => [plugin.savedData.settings.sortBy, plugin.savedData.settings.sortDirection]), ["modified", "desc"]);
    await displayMenu("反向排序");
    await expectSort(["Beta", "alpha", "Alpha10"], ["Gamma", "Beta", "alpha"]);
    await page.getByRole("button", { name: "显示", exact: true }).click();
    assert.equal(await page.getByRole("button", { name: "反向排序", exact: true }).getAttribute("aria-pressed"), "true");
    await page.getByRole("button", { name: "首字母", exact: true }).click();
    await expectSort(["alpha", "Alpha10", "Beta"], ["alpha", "Beta", "Gamma"]);
    assert.deepEqual(await page.evaluate(() => [plugin.savedData.settings.sortBy, plugin.savedData.settings.sortDirection]), ["name", "asc"]);
    assert.equal(await page.evaluate(() => app.vault.getAbstractFileByPath("排序测试/_node/Beta.md")), null, "explicit note creation must bypass automatic _node routing");
    await page.setViewportSize({ width: 390, height: 844 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "toolbar must fit on mobile");
    await page.screenshot({ path: path.join(outDir, "cards-sorting-creation-mobile.png") });
    await page.setViewportSize({ width: 1160, height: 850 });
    await page.evaluate(async () => { await plugin.setSort("name", "asc"); await plugin.openCards(); });

    // Compact document previews and persistent Finder-style labels across directories.
    await page.evaluate(async () => {
      await app.vault.createFolder("标记测试"); await app.vault.createFolder("标记测试/蓝色目录");
      window.previewOriginal = "---\nprivate: 隐藏属性\n---\n# 阅读计划\n\n这是**正文摘要**，[[知识点|链接别名]] 和 [资料](https://example.com)。\n\n```js\n隐藏代码\n```\n![[隐藏图片.png]]\n后续内容。";
      await app.vault.create("标记测试/红色笔记.md", previewOriginal);
      await app.vault.create("生活/黄色笔记.md", "黄色文件的摘要");
      await app.vault.create("标记测试/无标记.md", "不应该出现在颜色筛选中");
      await plugin.rebuildAll(); await plugin.setFolderLayout("horizontal"); await plugin.openCards("标记测试");
      window.tagNavLeaf = app.workspace.activeLeaf;
    });
    const redRow = () => page.locator('.nc-note-row[data-path="标记测试/红色笔记.md"]');
    await page.waitForFunction(() => document.querySelector('.nc-note-row[data-path="标记测试/红色笔记.md"] .nc-preview-text')?.textContent.includes("正文摘要"));
    assert.ok(await redRow().locator(".nc-preview-text").textContent().then(text => text.includes("阅读计划 这是正文摘要，链接别名 和 资料。")));
    assert.ok(!(await redRow().locator(".nc-preview-text").textContent()).includes("隐藏"), "preview must omit YAML, code blocks and images");
    await page.getByRole("button", { name: "文件操作：红色笔记.md", exact: true }).click();
    assert.equal(await page.getByRole("button", { name: "在新标签页后台打开", exact: true }).count(), 0, "icon menus prioritize color labels instead of background opening");
    await page.getByRole("button", { name: "红色标记", exact: true }).click();
    await page.waitForFunction(() => document.querySelector('.nc-note-row[data-path="标记测试/红色笔记.md"] .nc-tag-red'));
    assert.equal(await redRow().locator(".nc-tag-red").count(), 1);
    assert.equal(await redRow().locator(".nc-preview-icon").count(), 0, "Markdown preview contains text only");
    assert.equal(await page.evaluate(() => app.vault.getAbstractFileByPath("标记测试/红色笔记.md").content), await page.evaluate(() => previewOriginal), "tagging must not change note contents");
    await page.getByRole("button", { name: "文件夹操作：蓝色目录", exact: true }).click();
    await page.getByRole("button", { name: "蓝色标记", exact: true }).click();
    await page.waitForFunction(() => document.querySelector('.nc-folder-title .nc-tag-blue'));
    const blueColors = await page.getByRole("link", { name: "打开文件夹：蓝色目录", exact: true }).evaluate(card => ({ dot: getComputedStyle(card.querySelector(".nc-tag-dot")).backgroundColor, icon: getComputedStyle(card.querySelector(".nc-folder-icon")).color, fill: getComputedStyle(card.querySelector(".nc-folder-icon svg path:last-child")).fill }));
    assert.equal(blueColors.dot, blueColors.icon);
    assert.equal(blueColors.dot, blueColors.fill);
    await page.evaluate(async () => {
      await plugin.setItemColor("生活/黄色笔记.md", "yellow");
      const row = document.getElementById("file-explorer").createDiv({ cls: "nav-file-title", attr: { "data-path": "标记测试/红色笔记.md" } });
      row.createDiv({ cls: "nav-file-title-content", text: "红色笔记" });
    });
    assert.equal(await page.locator('.nav-file-title[data-path="标记测试/红色笔记.md"] .nav-file-title-content').evaluate(el => getComputedStyle(el, "::before").backgroundColor), "rgb(185, 134, 131)");
    assert.equal(await page.evaluate(() => plugin.itemColor("标记测试/蓝色目录/蓝色目录.md")), "blue", "folder navigation MD inherits its folder label");
    await displayMenu("黄色筛选");
    await page.waitForFunction(() => document.querySelector(".nc-title .nc-tag-yellow"));
    assert.deepEqual(await page.locator(".nc-note-title").allTextContents(), ["黄色笔记"], "color filters must find tagged notes outside the current folder");
    assert.equal(await page.locator(".nc-folder-card").count(), 0);
    await displayMenu("所有颜色标记");
    await page.waitForFunction(() => document.querySelectorAll(".nc-note-card").length === 2 && document.querySelectorAll(".nc-folder-card").length === 1);
    assert.ok(!(await page.locator(".nc-note-title").allTextContents()).includes("无标记"));
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf === tagNavLeaf), true, "filtering stays in the current MD page");
    await page.getByRole("link", { name: "打开文件夹：蓝色目录", exact: true }).click();
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf.view.file.path), "标记测试/蓝色目录/蓝色目录.md");
    assert.equal(await page.evaluate(() => plugin.settings.colorFilter), "", "opening a folder from tag results must show that folder's contents");
    await page.evaluate(async () => { await plugin.openCards("标记测试"); });
    await displayMenu("所有颜色标记");
    await page.waitForFunction(() => document.querySelectorAll(".nc-note-card").length === 2 && document.querySelectorAll(".nc-folder-card").length === 1);
    await page.setViewportSize({ width: 390, height: 844 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const smallWidth = await page.locator(".nc-folder-icon svg").first().evaluate(el => el.getBoundingClientRect().width);
    await page.screenshot({ path: path.join(outDir, "cards-tagged-icons-mobile.png") });
    await page.getByRole("button", { name: "显示", exact: true }).click();
    await page.screenshot({ path: path.join(outDir, "cards-swatch-display-mobile.png") });
    assert.ok(await page.locator(".nc-popover").evaluate(el => { const r = el.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; }));
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "文件操作：红色笔记.md", exact: true }).click();
    await page.screenshot({ path: path.join(outDir, "cards-swatch-file-mobile.png") });
    assert.equal(await page.locator(".nc-swatch-row").textContent(), "");
    await page.getByRole("heading", { name: "已标记的内容", exact: true }).click();
    assert.equal(await page.locator(".nc-popover").count(), 0, "outside clicks must close the popover");
    await page.evaluate(() => {
      plugin.settingsTab.display(); plugin.settingsTab.selectCategory("appearance", false);
      const row = [...plugin.settingsTab.containerEl.querySelectorAll(".setting-item")].find(el => el.textContent.includes("图标视图大小"));
      const select = row.querySelector("select"); select.value = "large"; select.dispatchEvent(new Event("change"));
    });
    await page.waitForFunction(() => plugin.savedData.settings.iconSize === "large" && document.querySelector(".nc-size-large"));
    assert.ok(await page.locator(".nc-folder-icon svg").first().evaluate(el => el.getBoundingClientRect().width) > smallWidth);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.evaluate(async () => { plugin.settings.iconSize = "small"; await plugin.saveSettings(); plugin.scheduleViewRefresh(); });
    await page.waitForFunction(() => document.querySelector(".nc-size-small"));
    await page.evaluate(() => document.body.classList.add("theme-dark"));
    await page.screenshot({ path: path.join(outDir, "cards-tagged-icons-mobile-dark.png") });
    await page.evaluate(() => document.body.classList.remove("theme-dark"));
    await displayMenu("列表视图");
    await page.waitForFunction(() => !document.querySelector(".nc-note-grid"));
    assert.equal(await page.locator(".nc-note-preview").count(), 0);
    assert.equal(await page.locator(".nc-note-title .nc-tag-dot").count(), 2);
    await page.screenshot({ path: path.join(outDir, "cards-tagged-list-mobile.png") });
    await displayMenu("图标视图");
    await page.waitForFunction(() => document.querySelector(".nc-note-grid"));
    await page.evaluate(async () => { await app.vault.modify(app.vault.getAbstractFileByPath("标记测试/红色笔记.md"), "更新后的正文摘要"); });
    await page.waitForFunction(() => document.querySelector('.nc-note-row[data-path="标记测试/红色笔记.md"] .nc-preview-text')?.textContent === "更新后的正文摘要");
    await page.evaluate(async () => { await plugin.moveFile(app.vault.getAbstractFileByPath("标记测试/红色笔记.md"), "生活"); });
    await page.waitForFunction(() => plugin.savedData.settings.itemColors["生活/红色笔记.md"] === "red");
    assert.equal(await page.evaluate(() => plugin.settings.itemColors["标记测试/红色笔记.md"]), undefined);
    await page.evaluate(async () => { await app.vault.rename(app.vault.getAbstractFileByPath("标记测试"), "标记改名"); });
    await page.waitForFunction(() => plugin.savedData.settings.itemColors["标记改名/蓝色目录"] === "blue");
    await page.evaluate(async () => { await plugin.deleteFile(app.vault.getAbstractFileByPath("生活/红色笔记.md")); });
    await page.waitForFunction(() => !plugin.savedData.settings.itemColors["生活/红色笔记.md"]);
    await page.getByRole("button", { name: "取消颜色筛选", exact: true }).click();
    await page.waitForFunction(() => plugin.savedData.settings.colorFilter === "" && !document.querySelector(".nc-filter-bar"));
    await page.evaluate(async () => { await plugin.setItemColor("生活/黄色笔记.md", ""); await plugin.setItemColor("标记改名/蓝色目录", ""); });
    await page.setViewportSize({ width: 1160, height: 850 });
    await page.evaluate(async () => { await plugin.setFolderLayout("vertical"); });

    await page.evaluate(async () => {
      await app.vault.createFolder("操作测试"); await app.vault.createFolder("操作测试/目标");
      await app.vault.create("操作测试/示例.md", "原始笔记内容");
      await app.vault.create("操作测试/目标/示例.md", "目标原有内容");
      await plugin.rebuildAll(); await plugin.openCards("操作测试");
      window.operationNavLeaf = app.workspace.activeLeaf;
      window.operationLeafCount = app.workspace.leaves.length;
    });
    const fileActions = () => page.getByRole("button", { name: "文件操作：示例.md", exact: true });
    await fileActions().click();
    assert.equal(await page.evaluate(() => app.workspace.leaves.length), await page.evaluate(() => operationLeafCount), "opening the menu must not open the file");
    await page.getByRole("button", { name: "在新标签页后台打开", exact: true }).click();
    await page.waitForFunction(() => app.workspace.leaves.length === operationLeafCount + 1 && app.workspace.leaves.at(-1).view.file?.path === "操作测试/示例.md");
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf === operationNavLeaf), true, "background file opening must preserve current tab");
    assert.equal(await page.evaluate(() => operationNavLeaf.view.file.path), "操作测试/操作测试.md");
    assert.equal(await page.evaluate(() => app.workspace.leaves.at(-1).containerEl.style.display), "none");
    await page.evaluate(() => app.workspace.leaves.at(-1).detach());
    await page.getByRole("button", { name: "文件夹操作：目标", exact: true }).click();
    await page.getByRole("button", { name: "在新标签页后台打开", exact: true }).click();
    await page.waitForFunction(() => app.workspace.leaves.at(-1).view.file?.path === "操作测试/目标/目标.md");
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf === operationNavLeaf), true, "folder navigation page can also open in the background");
    await page.evaluate(() => app.workspace.leaves.at(-1).detach());
    await page.evaluate(async () => {
      app.workspace.activateNewLeaf = true;
      const background = await plugin.openFileInBackground(app.vault.getAbstractFileByPath("操作测试/示例.md"));
      if (app.workspace.activeLeaf !== operationNavLeaf || operationNavLeaf.containerEl.style.display === "none") throw new Error("Legacy auto-activation was not restored");
      background.detach(); app.workspace.activateNewLeaf = false;
      // A legacy saved preference must not turn ordinary clicks into new tabs.
      plugin.settings.openFilesInBackground = true;
    });
    await page.locator('.nc-note-row[data-path="操作测试/示例.md"] .nc-note-card').click();
    await page.waitForFunction(() => app.workspace.activeLeaf.view.file?.path === "操作测试/示例.md");
    assert.equal(await page.evaluate(() => app.workspace.leaves.length), await page.evaluate(() => operationLeafCount));
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf === operationNavLeaf), true);
    await page.evaluate(async () => { await operationNavLeaf.back(); plugin.settings.openFilesInBackground = false; await plugin.saveSettings(); });

    await fileActions().click();
    await page.getByRole("button", { name: "移动到…", exact: true }).click();
    await page.getByRole("button", { name: "打开目标文件夹：操作测试", exact: true }).click();
    await page.getByRole("button", { name: "打开目标文件夹：操作测试/目标", exact: true }).click();
    await page.getByRole("button", { name: "确认", exact: true }).click();
    await page.waitForFunction(() => document.querySelector(".nc-create-error")?.textContent.includes("已有同名"));
    assert.equal(await page.evaluate(() => app.vault.getAbstractFileByPath("操作测试/示例.md").content), "原始笔记内容");
    assert.equal(await page.evaluate(() => app.vault.getAbstractFileByPath("操作测试/目标/示例.md").content), "目标原有内容");
    await page.getByRole("button", { name: "取消", exact: true }).click();
    await fileActions().click();
    await page.getByRole("button", { name: "移动到…", exact: true }).click();
    await page.getByRole("searchbox", { name: "搜索目标文件夹", exact: true }).fill("生活/旅行");
    await page.getByRole("button", { name: "打开目标文件夹：生活/旅行", exact: true }).click();
    await page.getByRole("button", { name: "确认", exact: true }).click();
    await page.waitForFunction(() => !document.querySelector(".fixture-modal") && app.vault.getAbstractFileByPath("生活/旅行/示例.md"));
    assert.equal(await page.evaluate(() => app.vault.getAbstractFileByPath("操作测试/示例.md")), null);
    assert.ok(await page.evaluate(() => app.fileManager.renames.some(([from, to]) => from === "操作测试/示例.md" && to === "生活/旅行/示例.md")), "move must use Obsidian FileManager for native link handling");
    assert.ok(await page.evaluate(() => !app.vault.getAbstractFileByPath("操作测试/操作测试.md").content.includes("[[操作测试/示例")));
    assert.ok(await page.evaluate(() => app.vault.getAbstractFileByPath("生活/旅行/旅行.md").content.includes("[[生活/旅行/示例|示例]]")));
    await page.waitForFunction(() => !document.querySelector('.nc-note-row[data-path="操作测试/示例.md"]'));
    assert.equal(await page.evaluate(() => app.workspace.activeLeaf === operationNavLeaf), true);
    await page.evaluate(async () => { await plugin.openCards("生活/旅行"); });
    // Obsidian's real root folder has path "/", while root files have no leading slash.
    await page.evaluate(() => { app.vault.root.path = "/"; app.vault.files.set("/", app.vault.root); });
    await fileActions().click();
    await page.getByRole("button", { name: "移动到…", exact: true }).click();
    await page.getByRole("button", { name: "确认", exact: true }).click();
    await page.waitForFunction(() => !document.querySelector(".fixture-modal") && app.vault.getAbstractFileByPath("示例.md"));
    assert.ok(await page.evaluate(() => app.vault.getAbstractFileByPath("示例.md").parent === app.vault.getRoot()));
    await page.evaluate(async () => {
      await plugin.moveFile(app.vault.getAbstractFileByPath("示例.md"), "生活/旅行");
      app.vault.root.path = ""; app.vault.files.delete("/");
    });
    await page.waitForFunction(() => document.querySelector('.nc-note-row[data-path="生活/旅行/示例.md"]'));
    await page.locator('.nc-note-row[data-path="生活/旅行/示例.md"]').click({ button: "right" });
    await page.getByRole("button", { name: "删除…", exact: true }).click();
    await page.getByRole("button", { name: "取消", exact: true }).click();
    assert.equal(await page.evaluate(() => app.vault.getAbstractFileByPath("生活/旅行/示例.md").content), "原始笔记内容");
    await fileActions().click();
    await page.getByRole("button", { name: "删除…", exact: true }).click();
    await page.getByRole("button", { name: "移至回收站", exact: true }).click();
    await page.waitForFunction(() => !document.querySelector(".fixture-modal") && !app.vault.getAbstractFileByPath("生活/旅行/示例.md"));
    assert.ok(await page.evaluate(() => app.vault.trashEntries.some(file => file.path === "生活/旅行/示例.md" && file.content === "原始笔记内容")), "deleted note content must remain recoverable in trash");
    assert.ok(await page.evaluate(() => !app.vault.getAbstractFileByPath("生活/旅行/旅行.md").content.includes("示例")));
    await page.setViewportSize({ width: 390, height: 844 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "file action buttons must fit mobile width");
    await page.screenshot({ path: path.join(outDir, "cards-file-actions-mobile.png") });
    await page.setViewportSize({ width: 1160, height: 850 });
    await page.evaluate(async () => { await plugin.openCards(); });

    await page.evaluate(() => { plugin.pendingDelete = plugin.deleteAllNavigatorPages(); });
    await page.getByRole("button", { name: "取消", exact: true }).click();
    await page.evaluate(() => plugin.pendingDelete);
    assert.equal(await page.evaluate(() => plugin.settings.initialized), true);
    await page.evaluate(async () => {
      await app.vault.create("孤立导航.md", "---\nautoNavigatorPages: true\n---\n孤立页");
      await app.vault.create("普通同名.md", "这是普通笔记，不是导航页");
      plugin.queueRebuildForPath("科研");
      plugin.pendingDelete = plugin.deleteAllNavigatorPages();
    });
    await page.getByRole("button", { name: "移至回收站", exact: true }).click();
    await page.evaluate(() => plugin.pendingDelete);
    await page.waitForTimeout(900);
    const deletion = await page.evaluate(() => ({ initialized: plugin.settings.initialized, managed: plugin.managedPaths.size, remaining: app.vault.getMarkdownFiles().map(f => f.path), trashed: app.vault.trashEntries.map(f => f.path) }));
    assert.equal(deletion.initialized, false);
    assert.equal(deletion.managed, 0);
    assert.ok(deletion.remaining.includes("科研/概述.md"));
    assert.ok(deletion.remaining.includes("普通同名.md"));
    assert.ok(deletion.remaining.some(path => path.includes("项目_backup")));
    assert.ok(deletion.trashed.includes("孤立导航.md") && deletion.trashed.includes("Home.md"));
    await page.evaluate(async () => { await plugin.initializeVault(); });
    assert.ok(await page.evaluate(() => plugin.managedPaths.has("Home.md")), "navigation must regenerate after deletion");
    await page.evaluate(() => { plugin.onunload(); plugin.cleanups.forEach(cleanup => cleanup()); });
    assert.equal(await page.locator("style[data-navigator-cards]").count(), 0);
    assert.equal(await page.locator(".nc-page").count(), 0);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ passed: true, cases: ["native Markdown navigation: same tab, nested history back, ordinary file in same tab, plaintext links", "Chinese settings", "search and empty state", "light/dark/mobile render", "async card height, stable hidden section offsets, content-limited scroll bottom, cached section survives off-screen unload", "initialization and same-name backup", "full-path graph links", "Home always visible; folder visibility toggle and persistence; custom Home path; standard explorer and Notebook Navigator", "live create/delete/note rename/folder rename", "serialized changed-page writes", "preserved custom content and cancel reinitialization", "cancel deletion", "delete all including orphans, preserve notes and backups", "no automatic regeneration after delete", "regeneration on explicit initialization", "unload cleanup"], previewDirectory: outDir }, null, 2));
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
