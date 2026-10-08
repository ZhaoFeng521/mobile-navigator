"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => AutoMocNavigatorPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian5 = require("obsidian");

// src/settings.ts
var import_obsidian = require("obsidian");

// src/utils.ts
function normalizePath(p) {
  if (!p)
    return "";
  let s = p.replace(/\\/g, "/");
  if (s.startsWith("/"))
    s = s.substring(1);
  if (s.endsWith("/"))
    s = s.substring(0, s.length - 1);
  return s;
}
function getExt(name) {
  const i = name.lastIndexOf(".");
  if (i <= 0)
    return "";
  return name.substring(i + 1).toLowerCase();
}
function getBaseName(name) {
  const i = name.lastIndexOf(".");
  return i > 0 ? name.substring(0, i) : name;
}
function isPathExcluded(absFolderPath, excludedFolders) {
  const target = normalizePath(absFolderPath);
  for (const raw of excludedFolders) {
    const ex = normalizePath(raw);
    if (!ex)
      continue;
    if (target === ex || target.startsWith(ex + "/"))
      return true;
  }
  return false;
}
function isFolderNameExcluded(folderName, excludedFolderNames) {
  const n = folderName.toLowerCase();
  for (const raw of excludedFolderNames) {
    if (raw && raw.toLowerCase() === n)
      return true;
  }
  return false;
}
function isFileNameExcluded(fileName, excludedFileNames) {
  const base = getBaseName(fileName).toLowerCase();
  for (const raw of excludedFileNames) {
    if (raw && raw.toLowerCase() === base)
      return true;
  }
  return false;
}
function isExtensionExcluded(fileName, excludedExtensions) {
  const ext = getExt(fileName);
  for (const raw of excludedExtensions) {
    if (raw && raw.toLowerCase() === ext)
      return true;
  }
  return false;
}
function isFileExcluded(file, settings, parentFolderPath) {
  const name = file.name;
  if (name.startsWith("_"))
    return true;
  if (isPathExcluded(parentFolderPath, settings.excludedFolders))
    return true;
  const segs = normalizePath(parentFolderPath).split("/");
  if (settings.hideWebviewsFolders && segs.some((s) => /^webviews$/i.test(s)))
    return true;
  if (settings.hideAttachmentFolders && segs.some((s) => /^(?:attachments?|attenments)$/i.test(s)))
    return true;
  if (segs.some((s) => isFolderNameExcluded(s, settings.excludedFolderNames)))
    return true;
  if (isFileNameExcluded(name, settings.excludedFileNames))
    return true;
  if (Array.isArray(settings.visibleExtensions)) {
    const extension = /\.excalidraw\.md$/i.test(name) ? "excalidraw" : getExt(name);
    if (!settings.visibleExtensions.includes(extension)) return true;
  } else if (isExtensionExcluded(name, settings.excludedExtensions)) return true;
  return false;
}
function isFolderExcluded(folder, settings) {
  const abs = folder.path;
  if (isPathExcluded(abs, settings.excludedFolders))
    return true;
  if (settings.nodeFolder?.enabled && settings.nodeFolder.excludeFromMoc && folder.name === settings.nodeFolder.name) {
    return true;
  }
  const segs = normalizePath(abs).split("/").filter(Boolean);
  if (settings.hideWebviewsFolders && segs.some((s) => /^webviews$/i.test(s)))
    return true;
  if (settings.hideAttachmentFolders && segs.some((s) => /^(?:attachments?|attenments)$/i.test(s)))
    return true;
  if (segs.some((s) => isFolderNameExcluded(s, settings.excludedFolderNames)))
    return true;
  return false;
}
function parseListInput(input) {
  if (!input)
    return [];
  return Array.from(
    new Set(
      input.split(/\r?\n/).map((s) => s.replace(/^\uFEFF/, "").trim()).filter(Boolean)
    )
  );
}

// src/settings.ts
var MANAGED_PAGE_FLAG = "mobileNavigatorPages";
var MANAGED_PAGE_VERSION = "mobileNavigatorPageVersion";
var NAVIGATOR_TEXT = {
  en: {
    navigatorHeading: "## Auto Navigator",
    navigatorNotice: "> This section is maintained automatically by 笔记浏览器. Please do not edit this section manually.",
    templateHeading: "## Description",
    templateDescription: "Write folder notes, project background, or useful links here. The plugin will not edit this section.",
    parentHeading: "### Parent",
    childFoldersHeading: "### Child folders",
    notesHeading: "### Notes",
    settingsTitle: "笔记浏览器",
    sectionHome: "Home",
    homePathName: "Home folder",
    homePathDesc: "Relative to the vault root. Leave empty to use the vault root.",
    homePathPlaceholder: "(vault root)",
    homeFileName: "Home file name",
    homeFileDesc: "Without extension. Default: Home.",
    sectionExcludes: "Exclude Rules",
    excludedFoldersName: "Excluded folders (path prefixes)",
    excludedFoldersDesc: "One vault-relative folder path per line. Subfolders are included. For example, Daily/2024 excludes Daily/2024 and everything below it.",
    excludedFolderNamesName: "Excluded folder names (any level)",
    excludedFolderNamesDesc: "Match folder names at any level. Case-insensitive.",
    excludedFileNamesName: "Excluded file names (basename)",
    excludedFileNamesDesc: "Match file names without extension. Case-insensitive.",
    excludedExtensionsName: "Excluded extensions",
    excludedExtensionsDesc: "Without dot, lowercase. Example: excalidraw excludes .excalidraw.md and .excalidraw.",
    resetDefault: "Reset to default",
    sectionInitialize: "Initialize",
    initializeName: "Initialize current vault",
    initializeDesc: "First initialization backs up existing same-name navigator pages, then creates plugin-managed navigator pages. Re-initialization asks for confirmation, then overwrites all plugin-managed pages with the current template.",
    reinitializeButton: "Re-initialize",
    initializeButton: "Initialize current vault",
    sectionActions: "Actions",
    rebuildAllName: "Rebuild all now",
    rebuildAllDesc: "Scan the vault and rebuild all navigator pages and Home. Existing managed content will be overwritten.",
    rebuildAllButton: "Rebuild all",
    sectionBehavior: "Behavior",
    autoRebuildName: "Auto rebuild on file changes",
    autoRebuildDesc: "Listen to vault file events and rebuild affected navigator pages automatically.",
    ribbonIconName: "Home ribbon icon",
    ribbonIconDesc: "Show a Home button in the ribbon. Click it to open Home.md in a new tab.",
    sectionMaintenance: "Navigator Page Maintenance",
    createMissingMocName: "Create missing navigator pages automatically",
    createMissingMocDesc: "After initialization, automatically create plugin-managed navigator pages when a folder has no same-name navigator page.",
    pinMocName: "Pin navigator pages to the top of their folders",
    pinMocDesc: "After writing navigator pages, call the file explorer pin API so they appear at the top of their folder lists. Disable this to avoid forced pinning. Uses an internal Obsidian API, so some versions may require compatibility updates.",
    templateName: "Navigator page template",
    templateDesc: "Used to create plugin-managed navigator pages. Must contain {{navigator}}. The plugin only updates the generated navigator section.",
    templateMissingNotice: "Navigator page template must contain {{navigator}}.",
    sectionNode: "_node subfolder (new note collection)",
    nodeEnabledName: "Enable _node auto collection",
    nodeEnabledDesc: "Only when a new note is created from an ordinary note through [[wiki links]], move that new note into the current folder's _node subfolder. Notes created from navigator pages or the file explorer stay in their original folder so they can be used as first-level notes.",
    nodeNameName: "_node subfolder name",
    nodeNameDesc: "Subfolder name used under each folder for collected new notes. Empty values fall back to _node. Renaming this keeps old folders untouched.",
    nodeExcludeName: "Exclude _node from navigator scans",
    nodeExcludeDesc: "When enabled, the scanner skips subfolders named _node, so notes inside them do not appear in the parent navigator page's direct notes. Disable to include them.",
    sectionAdvanced: "Advanced / Workspace Restore",
    workspaceSnapshotName: "Restore previous workspace",
    workspaceSnapshotDesc: "Automatically save workspace snapshots and restore the tabs and window layout that were open when Obsidian was last closed.",
    saveWorkspaceName: "Save workspace snapshot",
    saveWorkspaceButton: "Save now",
    sectionDebug: "Debug",
    debugLogName: "Debug logs",
    debugLogDesc: "Print [moc-nav] logs to the console.",
    commandInitialize: "Initialize current vault",
    commandOpenHome: "Open Home",
    commandRebuildCurrent: "Rebuild current navigator page",
    commandRebuildAll: "Rebuild all navigator pages",
    commandCleanOrphans: "Clean orphan navigator pages",
    commandSaveWorkspace: "Save workspace snapshot",
    ribbonOpenHome: "Open Home",
    workspaceSaved: "Workspace snapshot saved.",
    workspaceSaveFailed: "Failed to save workspace snapshot. Check the console logs.",
    reinitializeConfirm: "Re-initialization will overwrite all plugin-managed navigator pages with the current navigator page template, including user-editable areas. Same-name notes not managed by the plugin will still not be overwritten directly. Continue?",
    confirmUnavailableReinitialize: "Cannot show the confirmation dialog. Re-initialization canceled.",
    notInitialized: "笔记浏览器 has not been initialized. Run \"Initialize current vault\" first.",
    rebuildSummary: "Processed {mocCount} navigator pages and Home (created {createdCount}, backed up {backupCount}).",
    noOrphans: "No orphan navigator pages found.",
    confirmUnavailableClean: "Cannot show the confirmation dialog. Cleanup canceled.",
    cleanOrphansConfirm: "Move {count} orphan navigator pages to the system trash:\n{preview}\n\nContinue?",
    cleanedOrphans: "Moved {count} orphan navigator pages to the system trash.",
    pinnedMocs: "Pinned {count} navigator pages.",
    unpinnedMocs: "Unpinned {count} navigator pages.",
    openHomeFailed: "Failed to open Home."
  },
  zh: {
    navigatorHeading: "## 自动导航",
    navigatorNotice: "> 此区域由笔记浏览器自动维护，请不要手动修改本节内容。",
    templateHeading: "## 说明",
    templateDescription: "可以在这里写目录说明、项目背景、常用链接。插件不会修改本节内容。",
    parentHeading: "### 上级",
    childFoldersHeading: "### 子目录",
    notesHeading: "### 笔记",
    settingsTitle: "笔记浏览器",
    sectionHome: "Home",
    homePathName: "Home 所在目录",
    homePathDesc: "相对库根目录，留空表示根目录。",
    homePathPlaceholder: "(库根目录)",
    homeFileName: "Home 文件名",
    homeFileDesc: "不含扩展名，默认 Home。",
    sectionExcludes: "排除规则",
    excludedFoldersName: "排除目录（路径前缀）",
    excludedFoldersDesc: "每行一个相对库根目录的路径，包含子目录。例如 Daily/2024 会排除 Daily/2024 及以下。",
    excludedFolderNamesName: "排除目录名（任意层级）",
    excludedFolderNamesDesc: "任意层级的目录名匹配，大小写不敏感。",
    excludedFileNamesName: "排除文件名（basename）",
    excludedFileNamesDesc: "匹配文件名（不含扩展），大小写不敏感。",
    excludedExtensionsName: "排除扩展名",
    excludedExtensionsDesc: "不含点，小写。例：excalidraw 会排除 .excalidraw.md / .excalidraw。",
    resetDefault: "恢复默认",
    sectionInitialize: "初始化",
    initializeName: "初始化当前库",
    initializeDesc: "首次初始化会备份已有同名目录页，然后创建由插件托管的导航页。重新初始化会先确认，然后用当前模板覆盖插件托管页的全部内容。",
    reinitializeButton: "重新初始化",
    initializeButton: "初始化当前库",
    sectionActions: "操作",
    rebuildAllName: "立即全量重建",
    rebuildAllDesc: "扫描全库重建所有导航页与 Home。会覆盖现有托管内容。",
    rebuildAllButton: "立即全量重建",
    sectionBehavior: "行为",
    autoRebuildName: "文件变更时自动重建",
    autoRebuildDesc: "监听库内文件事件，自动重建受影响的导航页。",
    ribbonIconName: "侧边栏 Home 图标",
    ribbonIconDesc: "在 ribbon 显示 Home 按钮，点击新标签页打开 Home.md。",
    sectionMaintenance: "导航页自动维护",
    createMissingMocName: "自动创建缺失的导航页",
    createMissingMocDesc: "初始化后，当目录里没有同名导航页时，自动创建插件托管的导航页。",
    pinMocName: "把目录页固定在目录最上方",
    pinMocDesc: "每次写完导航页后调用文件浏览器的置顶接口，使其显示在所属目录列表的最上方。关闭则不强制置顶。使用 Obsidian 私有 API，少数版本可能失效。",
    templateName: "目录页模板",
    templateDesc: "用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。",
    templateMissingNotice: "目录页模板必须包含 {{navigator}}。",
    sectionNode: "_node 子目录（新建笔记自动归集）",
    nodeEnabledName: "启用 _node 自动归集",
    nodeEnabledDesc: "仅当从普通笔记中通过 [[xxx]] 创建新笔记时，才会将新笔记移动到当前目录的 _node。从导航页或文件浏览器创建的笔记保持在原目录，便于作为一级笔记使用。",
    nodeNameName: "_node 子目录名",
    nodeNameDesc: "在每个目录下用于归集新笔记的子目录名。留空则使用 _node。改名前会保留旧目录。",
    nodeExcludeName: "把 _node 排除出导航页扫描",
    nodeExcludeDesc: "开启后扫描器会跳过名为 _node 的子目录，里面的笔记不会出现在父目录导航页的直接笔记中；关闭则会列出。",
    sectionAdvanced: "高级 / 工作区恢复",
    workspaceSnapshotName: "恢复上次工作区",
    workspaceSnapshotDesc: "自动保存工作区快照，并在重新打开 Obsidian 时恢复上次关闭前打开的标签页和窗口布局。",
    saveWorkspaceName: "保存工作区快照",
    saveWorkspaceButton: "立即保存",
    sectionDebug: "调试",
    debugLogName: "调试日志",
    debugLogDesc: "在 console 打印 [moc-nav] 日志。",
    commandInitialize: "初始化当前库",
    commandOpenHome: "打开 Home",
    commandRebuildCurrent: "重建当前导航页",
    commandRebuildAll: "全量重建导航页",
    commandCleanOrphans: "清理孤立导航页",
    commandSaveWorkspace: "保存工作区快照",
    ribbonOpenHome: "打开 Home",
    workspaceSaved: "工作区快照已保存。",
    workspaceSaveFailed: "工作区快照保存失败，请查看控制台日志。",
    reinitializeConfirm: "重新初始化会用当前目录页模板覆盖所有插件托管的导航页，包括用户可编辑区域。未由插件托管的同名笔记仍不会被直接覆盖。是否继续？",
    confirmUnavailableReinitialize: "无法显示确认框，已取消重新初始化。",
    notInitialized: "笔记浏览器尚未初始化，请先运行“初始化当前库”。",
    rebuildSummary: "已处理 {mocCount} 个导航页和 Home（新建 {createdCount}，备份 {backupCount}）",
    noOrphans: "未发现孤立导航页。",
    confirmUnavailableClean: "无法显示确认框，已取消清理。",
    cleanOrphansConfirm: "将移动到回收站 {count} 个孤立导航页：\n{preview}\n\n是否继续？",
    cleanedOrphans: "已移动到回收站 {count} 个孤立导航页。",
    pinnedMocs: "已置顶 {count} 个目录页。",
    unpinnedMocs: "已取消置顶 {count} 个目录页。",
    openHomeFailed: "打开 Home 失败。"
  }
};
function normalizeNavigatorLanguage(language) {
  return language === "zh" ? "zh" : "en";
}
function formatNavigatorText(value, vars = {}) {
  return value.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ""));
}
function navigatorText(language, key, vars = {}) {
  const lang = normalizeNavigatorLanguage(language);
  return formatNavigatorText(NAVIGATOR_TEXT[lang]?.[key] ?? NAVIGATOR_TEXT.en[key] ?? key, vars);
}
function languageFromLocale(locale) {
  const normalized = String(locale || "").trim().toLowerCase();
  return normalized.startsWith("zh") ? "zh" : "en";
}
function detectNavigatorLanguage(app) {
  const candidates = [];
  try {
    const getConfig = app?.vault?.getConfig;
    if (typeof getConfig === "function") {
      candidates.push(getConfig.call(app.vault, "locale"));
      candidates.push(getConfig.call(app.vault, "language"));
    }
  } catch {
  }
  try {
    const momentLocale = globalThis?.moment?.locale?.() ?? (typeof window !== "undefined" ? window?.moment?.locale?.() : void 0);
    candidates.push(momentLocale);
  } catch {
  }
  try {
    candidates.push(globalThis?.navigator?.language);
    candidates.push(typeof window !== "undefined" ? window?.navigator?.language : void 0);
  } catch {
  }
  const hit = candidates.find((locale) => String(locale || "").trim());
  return languageFromLocale(hit);
}
function getDefaultNavigatorPageTemplate(language) {
  return [
    navigatorText(language, "templateHeading"),
    "",
    navigatorText(language, "templateDescription"),
    "",
    "{{navigator}}"
  ].join("\n");
}
var NAVIGATOR_HEADING = navigatorText("zh", "navigatorHeading");
var NAVIGATOR_HEADINGS = [navigatorText("zh", "navigatorHeading"), navigatorText("en", "navigatorHeading")];
var DEFAULT_NAVIGATOR_PAGE_TEMPLATE = getDefaultNavigatorPageTemplate("zh");
var DEFAULT_SETTINGS = {
  homePath: "",
  homeFileName: "Mobile Navigator",
  excludedFolders: [],
  excludedFolderNames: ["templates"],
  excludedFileNames: ["README"],
  excludedExtensions: ["excalidraw", "canvas"],
  autoRebuild: true,
  workspaceSnapshot: false,
  ribbonIcon: true,
  createMissingMoc: true,
  backupExistingMoc: false,
  pinMocToTop: true,
  warningText: "\u8BF7\u52FF\u4FEE\u6539\u76EE\u5F55\u9875\uFF0C\u81EA\u884C\u5199\u5165\u7684\u5185\u5BB9\u4F1A\u88AB\u5220\u9664\uFF01",
  initialized: false,
  navigatorPageTemplate: DEFAULT_NAVIGATOR_PAGE_TEMPLATE,
  nodeFolder: {
    enabled: false,
    name: "_node",
    excludeFromMoc: true
  },
  debugLog: false
};
var MOCNavigatorSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    const lang = this.plugin.getLanguage();
    const tr = (key, vars) => navigatorText("zh", key, vars);
    const defaultTemplate = getDefaultNavigatorPageTemplate(lang);
    containerEl.empty();
    containerEl.createEl("h2", { text: tr("settingsTitle") });
    containerEl.createEl("h3", { text: tr("sectionHome") });
    new import_obsidian.Setting(containerEl).setName(tr("homePathName")).setDesc(tr("homePathDesc")).addText(
      (text) => text.setPlaceholder(tr("homePathPlaceholder")).setValue(this.plugin.settings.homePath).onChange(async (v) => {
        this.plugin.settings.homePath = v.trim();
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.mnSetting = "homePath";
    new import_obsidian.Setting(containerEl).setName(tr("homeFileName")).setDesc(tr("homeFileDesc")).addText(
      (text) => text.setPlaceholder("Home").setValue(this.plugin.settings.homeFileName).onChange(async (v) => {
        this.plugin.settings.homeFileName = (v.trim() || "Home").replace(/\.md$/i, "");
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.mnSetting = "homeFileName";
    containerEl.createEl("h3", { text: tr("sectionExcludes") });
    const addListSetting = (name, desc, key, placeholder, resetValue) => {
      const setting = new import_obsidian.Setting(containerEl).setName(name).setDesc(desc);
      setting.settingEl.dataset.mnSetting = key;
      setting.settingEl.addClass("auto-navigator-pages-list-setting");
      setting.settingEl.style.display = "block";
      if (setting.controlEl)
        setting.controlEl.style.display = "none";
      const editor = setting.settingEl.createDiv({ cls: "auto-navigator-pages-list-editor" });
      editor.style.marginTop = "8px";
      const ta = editor.createEl("textarea", {
        attr: { rows: "4", placeholder }
      });
      ta.style.width = "100%";
      ta.style.boxSizing = "border-box";
      ta.style.fontFamily = "monospace";
      ta.value = this.plugin.settings[key].join("\n");
      ta.addEventListener("change", async () => {
        this.plugin.settings[key] = parseListInput(ta.value);
        await this.plugin.saveSettings();
      });
      const btnRow = editor.createDiv({ attr: { style: "margin:8px 0 0 0;display:flex;justify-content:flex-end;" } });
      new import_obsidian.Setting(btnRow).addButton(
        (b) => b.setButtonText(tr("resetDefault")).onClick(async () => {
          this.plugin.settings[key] = [...resetValue];
          ta.value = resetValue.join("\n");
          await this.plugin.saveSettings();
        })
      );
    };
    addListSetting(
      tr("excludedFoldersName"),
      tr("excludedFoldersDesc"),
      "excludedFolders",
      "Daily/2024\nArchive",
      []
    );
    addListSetting(
      tr("excludedFolderNamesName"),
      tr("excludedFolderNamesDesc"),
      "excludedFolderNames",
      "templates",
      ["templates"]
    );
    addListSetting(
      tr("excludedFileNamesName"),
      tr("excludedFileNamesDesc"),
      "excludedFileNames",
      "README",
      ["README"]
    );
    if (typeof this.plugin.renderFileTypeSettings === "function") {
      this.plugin.renderFileTypeSettings(containerEl);
    } else addListSetting(
      tr("excludedExtensionsName"),
      tr("excludedExtensionsDesc"),
      "excludedExtensions",
      "excalidraw\ncanvas",
      ["excalidraw", "canvas"]
    );
    containerEl.createEl("h3", { text: tr("sectionInitialize") });
    new import_obsidian.Setting(containerEl).setName(tr("initializeName")).setDesc(tr("initializeDesc")).addButton(
      (b) => b.setButtonText(this.plugin.settings.initialized ? tr("reinitializeButton") : tr("initializeButton")).setCta().onClick(async () => {
        const reinitialize = !!this.plugin.settings.initialized;
        await this.plugin.initializeVault({ forceTemplate: reinitialize, confirm: reinitialize });
      })
    ).settingEl.dataset.mnSetting = "initialize";
    containerEl.createEl("h3", { text: tr("sectionActions") });
    new import_obsidian.Setting(containerEl).setName(tr("rebuildAllName")).setDesc(tr("rebuildAllDesc")).addButton(
      (b) => b.setButtonText(tr("rebuildAllButton")).setWarning().onClick(async () => {
        await this.plugin.rebuildAll();
      })
    ).settingEl.dataset.mnSetting = "rebuildAll";
    containerEl.createEl("h3", { text: tr("sectionBehavior") });
    new import_obsidian.Setting(containerEl).setName(tr("autoRebuildName")).setDesc(tr("autoRebuildDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.autoRebuild).onChange(async (v) => {
        this.plugin.settings.autoRebuild = v;
        await this.plugin.saveSettings();
        this.plugin.refreshEventBindings();
      })
    ).settingEl.dataset.mnSetting = "autoRebuild";
    new import_obsidian.Setting(containerEl).setName(tr("ribbonIconName")).setDesc(tr("ribbonIconDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.ribbonIcon).onChange(async (v) => {
        this.plugin.settings.ribbonIcon = v;
        await this.plugin.saveSettings();
        this.plugin.refreshRibbonIcon();
      })
    ).settingEl.dataset.mnSetting = "ribbonIcon";
    containerEl.createEl("h3", { text: tr("sectionMaintenance") });
    new import_obsidian.Setting(containerEl).setName(tr("createMissingMocName")).setDesc(tr("createMissingMocDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.createMissingMoc).onChange(async (v) => {
        this.plugin.settings.createMissingMoc = v;
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.mnSetting = "createMissingMoc";
    new import_obsidian.Setting(containerEl).setName(tr("pinMocName")).setDesc(tr("pinMocDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.pinMocToTop).onChange(async (v) => {
        this.plugin.settings.pinMocToTop = v;
        await this.plugin.saveSettings();
        if (v) {
          await this.plugin.pinAllMocs();
        } else {
          await this.plugin.unpinAllMocs();
        }
      })
    ).settingEl.dataset.mnSetting = "pinMocToTop";
    new import_obsidian.Setting(containerEl).setName(tr("templateName")).setDesc(tr("templateDesc")).settingEl.dataset.mnSetting = "navigatorPageTemplate";
    const templateInputWrapper = containerEl.createDiv({ cls: "auto-navigator-pages-template-editor" });
    templateInputWrapper.style.marginTop = "8px";
    templateInputWrapper.style.marginBottom = "16px";
    const templateText = new import_obsidian.TextAreaComponent(templateInputWrapper);
    templateText.inputEl.rows = 18;
    templateText.inputEl.style.width = "100%";
    templateText.inputEl.style.minHeight = "320px";
    templateText.inputEl.style.fontFamily = "var(--font-monospace)";
    templateText.inputEl.style.resize = "vertical";
    templateText.setPlaceholder(defaultTemplate).setValue(this.plugin.settings.navigatorPageTemplate).onChange(async (v) => {
        if (!v.includes("{{navigator}}")) {
          new import_obsidian.Notice(tr("templateMissingNotice"));
          return;
        }
        this.plugin.settings.navigatorPageTemplate = v;
        await this.plugin.saveSettings();
    });
    const templateActions = templateInputWrapper.createDiv({ cls: "auto-navigator-pages-template-actions" });
    templateActions.style.marginTop = "8px";
    templateActions.style.display = "flex";
    templateActions.style.justifyContent = "flex-end";
    new import_obsidian.Setting(templateActions).addButton(
      (b) => b.setButtonText(tr("resetDefault")).onClick(async () => {
        this.plugin.settings.navigatorPageTemplate = defaultTemplate;
        templateText.setValue(defaultTemplate);
        await this.plugin.saveSettings();
      })
    );
    containerEl.createEl("h3", { text: tr("sectionNode") });
    new import_obsidian.Setting(containerEl).setName(tr("nodeEnabledName")).setDesc(tr("nodeEnabledDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.nodeFolder.enabled).onChange(async (v) => {
        this.plugin.settings.nodeFolder.enabled = v;
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.mnSetting = "nodeEnabled";
    new import_obsidian.Setting(containerEl).setName(tr("nodeNameName")).setDesc(tr("nodeNameDesc")).addText(
      (text) => text.setPlaceholder("_node").setValue(this.plugin.settings.nodeFolder.name).onChange(async (v) => {
        this.plugin.settings.nodeFolder.name = (v.trim() || "_node").replace(/[\/\\]/g, "");
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.mnSetting = "nodeName";
    new import_obsidian.Setting(containerEl).setName(tr("nodeExcludeName")).setDesc(tr("nodeExcludeDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.nodeFolder.excludeFromMoc).onChange(async (v) => {
        this.plugin.settings.nodeFolder.excludeFromMoc = v;
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.mnSetting = "nodeExclude";
    containerEl.createEl("h3", { text: tr("sectionDebug") });
    new import_obsidian.Setting(containerEl).setName(tr("debugLogName")).setDesc(tr("debugLogDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.debugLog).onChange(async (v) => {
        this.plugin.settings.debugLog = v;
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.mnSetting = "debugLog";
  }
};

// src/scanner.ts
var import_obsidian2 = require("obsidian");
function scanVault(vault, settings, metadataCache, managedPaths) {
  const rootFolder = vault.getRoot();
  return {
    root: scanFolder(rootFolder, vault, settings, true, metadataCache, managedPaths),
    rootNotes: collectRootNotes(vault, settings, metadataCache, managedPaths)
  };
}
function scanFolder(folder, vault, settings, isRoot = false, metadataCache, managedPaths) {
  const absPath = normalizePath(folder.path);
  const name = folder.name || (isRoot ? "" : absPath.split("/").pop() || "");
  const node = {
    name: isRoot ? "" : name,
    absPath: isRoot ? "" : absPath,
    isRoot,
    hasMoc: false,
    mocPath: void 0,
    directNotes: [],
    childFolders: []
  };
  let expectedMocName = null;
  if (!isRoot) {
    const known = settings.mobileFolderPages?.[absPath];
    const candidates = [known, ...Array.from({length: 1000}, (_, i) => `${absPath}/_Mobile Navigator${i ? "-" + (i + 1) : ""}.md`)].filter(Boolean);
    for (const path of candidates) {
      if (!path.startsWith(absPath + "/") || path.slice(absPath.length + 1).includes("/")) continue;
      const item = vault.getAbstractFileByPath(path);
      if (!item || isManagedNavigatorFile(item, metadataCache, managedPaths)) {
        node.mocPath = path; node.hasMoc = !!item; expectedMocName = path.slice(absPath.length + 1);
        (settings.mobileFolderPages ||= {})[absPath] = path; break;
      }
    }
  }
  for (const child of folder.children) {
    if (child instanceof import_obsidian2.TFolder) {
      if (isFolderExcluded(child, settings))
        continue;
      node.childFolders.push(scanFolder(child, vault, settings, false, metadataCache, managedPaths));
    } else if (child instanceof import_obsidian2.TFile) {
      if (!isRoot && child.name === expectedMocName)
        continue;
      if (isManagedNavigatorFile(child, metadataCache, managedPaths) || metadataCache?.getFileCache?.(child)?.frontmatter?.autoNavigatorPages === true)
        continue;
      if (isFileExcluded(child, settings, absPath))
        continue;
      node.directNotes.push(child);
    }
  }
  node.directNotes.sort((a, b) => a.name.localeCompare(b.name));
  node.childFolders.sort((a, b) => a.name.localeCompare(b.name));
  return node;
}
function collectRootNotes(vault, settings, metadataCache, managedPaths) {
  const root = vault.getRoot();
  const out = [];
  for (const child of root.children) {
    if (child instanceof import_obsidian2.TFile) {
      if (isManagedNavigatorFile(child, metadataCache, managedPaths) || metadataCache?.getFileCache?.(child)?.frontmatter?.autoNavigatorPages === true)
        continue;
      if (isFileExcluded(child, settings, ""))
        continue;
      out.push(child);
    }
  }
  out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}
function isManagedNavigatorFile(file, metadataCache, managedPaths) {
  if (!file) return false;
  if (managedPaths?.has?.(file.path))
    return true;
  const frontmatter = metadataCache?.getFileCache?.(file)?.frontmatter;
  return frontmatter?.[MANAGED_PAGE_FLAG] === true || frontmatter?.[MANAGED_PAGE_FLAG] === "true";
}
function collectManagedNavigatorFiles(vault, metadataCache, managedPaths) {
  const files = typeof vault.getFiles === "function" ? vault.getFiles() : collectMarkdownFilesFromFolder(vault.getRoot());
  return files.filter((file) => file instanceof import_obsidian2.TFile && file.extension === "md" && isManagedNavigatorFile(file, metadataCache, managedPaths));
}
async function collectManagedNavigatorPathSet(vault, metadataCache) {
  const files = typeof vault.getFiles === "function" ? vault.getFiles() : collectMarkdownFilesFromFolder(vault.getRoot());
  const paths = /* @__PURE__ */ new Set();
  for (const file of files) {
    if (!(file instanceof import_obsidian2.TFile) || file.extension !== "md")
      continue;
    if (isManagedNavigatorFile(file, metadataCache)) {
      paths.add(file.path);
      continue;
    }
    if (typeof vault.cachedRead !== "function")
      continue;
    try {
      const content = await vault.cachedRead(file);
      if (isManagedNavigatorPageContent(content))
        paths.add(file.path);
    } catch {
    }
  }
  return paths;
}
function collectMarkdownFilesFromFolder(folder) {
  const out = [];
  for (const child of folder.children ?? []) {
    if (child instanceof import_obsidian2.TFile) {
      out.push(child);
    } else if (child instanceof import_obsidian2.TFolder) {
      out.push(...collectMarkdownFilesFromFolder(child));
    }
  }
  return out;
}
function computeHomePath(settings) {
  const base = settings.homeFileName.replace(/\.md$/i, "") + ".md";
  if (!settings.homePath)
    return base;
  return normalizePath(settings.homePath) + "/" + base;
}
function collectAllMocPaths(result, homePath) {
  const set = /* @__PURE__ */ new Set();
  walk(result.root, (node) => {
    if (node.mocPath)
      set.add(node.mocPath);
  });
  set.add(homePath);
  return Array.from(set);
}
function walk(node, fn) {
  fn(node);
  for (const c of node.childFolders)
    walk(c, fn);
}
function mocPathForNode(node) {
  if (!node || node.isRoot)
    return null;
  return node.mocPath ?? (node.absPath ? `${node.absPath}/_Mobile Navigator.md` : `_Mobile Navigator.md`);
}
function isDefaultUntitledName(name) {
  return /^(未命名|Untitled)(?: \d+)?$/i.test((name ?? "").trim());
}
function shouldCreateMissingNavigatorForNode(node) {
  return !!node && !node.isRoot && !isDefaultUntitledName(node.name);
}
function collectAffectedMocs(absPath, scan, homePath, settings) {
  const result = /* @__PURE__ */ new Set();
  const norm = normalizePath(absPath);
  const folderChain = [];
  if (norm) {
    const segs = norm.split("/");
    let acc = "";
    for (const seg of segs) {
      acc = acc ? acc + "/" + seg : seg;
      folderChain.push(acc);
    }
  }
  for (const folderPath of folderChain) {
    const node = findFolderByPath(scan.root, folderPath);
    const mocPath = node?.mocPath ?? (settings.createMissingMoc && shouldCreateMissingNavigatorForNode(node) ? mocPathForNode(node) : null);
    if (mocPath)
      result.add(mocPath);
  }
  result.add(homePath);
  return Array.from(result);
}
function findFolderByPath(root, absPath) {
  if (root.isRoot && !absPath)
    return root;
  if (normalizePath(root.absPath) === normalizePath(absPath))
    return root;
  for (const c of root.childFolders) {
    const hit = findFolderByPath(c, absPath);
    if (hit)
      return hit;
  }
  return null;
}
function getMocPathForFolder(scan, folderAbsPath) {
  const node = findFolderByPath(scan.root, folderAbsPath);
  return node?.mocPath ?? null;
}

// src/generator.ts
var DIVIDER = "---";
function bulletLink(name) {
  return `- [[${name}]]`;
}
function bulletPathLink(path, alias) {
  const target = path.replace(/\.md$/i, "");
  return alias ? `- [[${target}|${alias}]]` : `- [[${target}]]`;
}
function relativeNavigatorLink(path, basePath) {
  const normalized = path.replace(/\.md$/i, "");
  if (basePath && normalized.startsWith(basePath + "/"))
    return normalized.substring(basePath.length + 1);
  return normalized;
}
function isManagedNavigatorPageContent(content) {
  if (!content)
    return false;
  const match = content.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/);
  if (!match)
    return false;
  return new RegExp(`^${MANAGED_PAGE_FLAG}:\\s*true\\s*$`, "mi").test(match[1]);
}
function ensureManagedFrontmatter(content) {
  const body = (content ?? "").replace(/^\s+/, "");
  const frontmatter = `---\n${MANAGED_PAGE_FLAG}: true\n${MANAGED_PAGE_VERSION}: 1\n---`;
  if (!body.startsWith("---\n"))
    return `${frontmatter}\n\n${body}`.trimEnd() + "\n";
  const end = body.indexOf("\n---", 4);
  if (end < 0)
    return `${frontmatter}\n\n${body}`.trimEnd() + "\n";
  const fmEnd = body.indexOf("\n", end + 4);
  const header = body.substring(4, end);
  const rest = fmEnd >= 0 ? body.substring(fmEnd + 1) : "";
  const lines = header.split(/\r?\n/).filter((line) => !new RegExp(`^${MANAGED_PAGE_FLAG}:`, "i").test(line) && !new RegExp(`^${MANAGED_PAGE_VERSION}:`, "i").test(line));
  lines.push(`${MANAGED_PAGE_FLAG}: true`);
  lines.push(`${MANAGED_PAGE_VERSION}: 1`);
  return `---\n${lines.join("\n")}\n---\n${rest}`.trimEnd() + "\n";
}
function buildNavigatorSection(node, parentMocName, language = "zh") {
  const out = [];
  out.push(DIVIDER);
  out.push("");
  out.push(navigatorText(language, "navigatorHeading"));
  out.push("");
  out.push("```mobile-navigator");
  out.push("```");
  out.push("");
  out.push(navigatorText(language, "navigatorNotice"));
  if (parentMocName) {
    out.push("");
    out.push(navigatorText(language, "parentHeading"));
    out.push("");
    if (typeof parentMocName === "object" && parentMocName.path) {
      out.push(bulletPathLink(parentMocName.path, parentMocName.alias));
    } else if (typeof parentMocName === "string" && node?.absPath?.includes("/")) {
      const parts = node.absPath.split("/");
      parts.pop();
      const alias = parts[parts.length - 1];
      out.push(bulletPathLink(`${parts.join("/")}/_Mobile Navigator.md`, alias));
    } else {
      out.push(bulletLink(parentMocName));
    }
  }
  const folderLinks = node.childFolders.map((c) => bulletPathLink(c.mocPath ?? (node.absPath ? `${node.absPath}/${c.name}/_Mobile Navigator.md` : `${c.name}/_Mobile Navigator.md`), c.name));
  if (folderLinks.length > 0) {
    out.push("");
    out.push(navigatorText(language, "childFoldersHeading"));
    out.push("");
    out.push(...folderLinks);
  }
  const noteLinks = node.directNotes.map((f) => bulletPathLink(f.path, f.basename));
  if (noteLinks.length > 0) {
    out.push("");
    out.push(navigatorText(language, "notesHeading"));
    out.push("");
    out.push(...noteLinks);
  }
  out.push("");
  out.push(DIVIDER);
  return out.join("\n");
}
function findManagedNavigatorHeading(source) {
  let best = null;
  for (const heading of NAVIGATOR_HEADINGS) {
    const index = source.indexOf(heading);
    if (index >= 0 && (!best || index < best.index)) {
      best = { index, heading };
    }
  }
  return best;
}
function replaceManagedNavigatorSection(content, navigatorSection) {
  const source = ensureManagedFrontmatter(content ?? "");
  const headingMatch = findManagedNavigatorHeading(source);
  if (!headingMatch)
    return `${source.trimEnd()}\n\n${navigatorSection.trimEnd()}\n`;
  const headingIndex = headingMatch.index;
  const beforeDivider = source.lastIndexOf(`\n${DIVIDER}\n`, headingIndex);
  const start = beforeDivider >= 0 ? beforeDivider + 1 : headingIndex;
  const afterHeading = headingIndex + headingMatch.heading.length;
  const endDivider = source.indexOf(`\n${DIVIDER}`, afterHeading);
  const end = endDivider >= 0 ? source.indexOf("\n", endDivider + 1) : -1;
  const tail = end >= 0 ? source.substring(end + 1).replace(/^\n+/, "") : "";
  return `${source.substring(0, start).trimEnd()}\n\n${navigatorSection.trimEnd()}\n${tail ? "\n" + tail.trimStart() : ""}`.trimEnd() + "\n";
}
function renderNavigatorPageContent(node, parentMocName, settings, existingContent, options = {}) {
  const language = normalizeNavigatorLanguage(settings.language);
  const defaultTemplate = getDefaultNavigatorPageTemplate(language);
  const template = (settings.navigatorPageTemplate || defaultTemplate).includes("{{navigator}}") ? settings.navigatorPageTemplate || defaultTemplate : defaultTemplate;
  const navigator = buildNavigatorSection(node, parentMocName, language);
  const body = template.replace("{{navigator}}", navigator).trimEnd() + "\n";
  if (!options.forceTemplate && existingContent && isManagedNavigatorPageContent(existingContent))
    return replaceManagedNavigatorSection(existingContent, navigator);
  return ensureManagedFrontmatter(body);
}
function generateMocContent(node, parentMocName, options) {
  if (options.settings)
    return renderNavigatorPageContent(node, parentNavigatorForNode(node, options.settings) ?? parentMocName, options.settings, options.existingContent, options);
  const warning = options.warningText?.trim() ?? "";
  const section1 = parentMocName ? [`\u8FD4\u56DE\u4E0A\u7EA7\uFF1A[[${parentMocName}]]`] : [""];
  const section2 = node.childFolders.map((c) => bulletLink(c.name));
  const section3 = node.directNotes.map((f) => bulletLink(f.basename));
  const sections = [section1, section2, section3];
  const out = [];
  out.push("");
  const nonEmpty = [];
  for (const sec of sections) {
    if (sec.length > 0)
      nonEmpty.push(sec);
  }
  for (let i = 0; i < nonEmpty.length; i++) {
    if (i > 0) {
      out.push("");
      out.push(DIVIDER);
    }
    out.push(...nonEmpty[i]);
  }
  if (warning) {
    out.push("");
    out.push(DIVIDER);
    out.push(`**${warning}**`);
  }
  return out.join("\n") + "\n";
}
function generateHomeContent(scan, homeFileName, options) {
  if (options.settings) {
    const node = {
      name: homeFileName,
      absPath: "",
      childFolders: scan.root.childFolders,
      directNotes: scan.rootNotes.filter((f) => f.basename !== homeFileName)
    };
    return renderNavigatorPageContent(node, void 0, options.settings, options.existingContent, options);
  }
  const warning = options.warningText?.trim() ?? "";
  const section1 = scan.root.childFolders.filter((c) => c.mocPath).map((c) => bulletLink(c.name));
  const section2 = scan.rootNotes.filter((f) => f.basename !== homeFileName).map((f) => bulletLink(f.basename));
  const sections = [section1, section2];
  const out = [];
  out.push("");
  const nonEmpty = [];
  for (const sec of sections) {
    if (sec.length > 0)
      nonEmpty.push(sec);
  }
  for (let i = 0; i < nonEmpty.length; i++) {
    if (i > 0) {
      out.push("");
      out.push(DIVIDER);
    }
    out.push(...nonEmpty[i]);
  }
  if (warning) {
    out.push("");
    out.push(DIVIDER);
    out.push(`**${warning}**`);
  }
  return out.join("\n") + "\n";
}
function parentMocNameFor(node, homeFileName) {
  if (node.isRoot)
    return void 0;
  if (node.absPath.includes("/")) {
    const parts = node.absPath.split("/");
    parts.pop();
    return parts[parts.length - 1];
  }
  return homeFileName;
}
function parentNavigatorForNode(node, settings) {
  if (!node || node.isRoot)
    return void 0;
  if (node.absPath.includes("/")) {
    const parts = node.absPath.split("/");
    parts.pop();
    const alias = parts[parts.length - 1];
    return {
      path: settings.mobileFolderPages?.[parts.join("/")] || `${parts.join("/")}/_Mobile Navigator.md`,
      alias
    };
  }
  return {
    path: computeHomePath(settings),
    alias: settings.homeFileName
  };
}

// src/writer.ts
var import_obsidian3 = require("obsidian");
var MOCWriter = class {
  constructor(app, debug) {
    this.app = app;
    this.debug = debug;
    /** 本次运行写入过的文件路径集合，避免重复写 */
    this.written = /* @__PURE__ */ new Set();
    /** 当前正在写入的路径，用于回调去重 */
    this.writing = /* @__PURE__ */ new Set();
    /** 已生成的备份路径，避免时间戳碰撞 */
    this.backups = /* @__PURE__ */ new Set();
  }
  reset() {
    this.written.clear();
    this.writing.clear();
    this.backups.clear();
  }
  /**
   * 如果内容相同则跳过；否则按 options 写入或「备份+重建」。
   * 返回是否真的写入了。
   */
  async writeIfChanged(absPath, content, options = { backupExisting: false }) {
    if (this.writing.has(absPath))
      return false;
    if (this.written.has(absPath))
      return false;
    const existing = this.app.vault.getAbstractFileByPath(absPath);
    if (existing instanceof import_obsidian3.TFile) {
      const oldContent = await this.app.vault.cachedRead(existing);
      if (oldContent === content) {
        this.debug(`[moc-nav] skip (unchanged): ${absPath}`);
        this.written.add(absPath);
        return false;
      }
      this.writing.add(absPath);
      try {
        if (options.backupExisting) {
          const backupPath = await this.backupFile(existing);
          if (backupPath) {
            await this.app.vault.create(absPath, content);
            this.debug(`[moc-nav] backup+create: ${existing.path} \u2192 ${backupPath}; new ${absPath}`);
          } else {
            throw new Error(`无法备份同名笔记，已保留原文件：${absPath}`);
          }
        } else {
          await this.app.vault.modify(existing, content);
          this.debug(`[moc-nav] modify: ${absPath}`);
        }
      } finally {
        this.writing.delete(absPath);
      }
    } else if (!existing) {
      this.writing.add(absPath);
      try {
        await this.app.vault.create(absPath, content);
        this.debug(`[moc-nav] create: ${absPath}`);
      } finally {
        this.writing.delete(absPath);
      }
    } else {
      this.debug(`[moc-nav] skip (not a file): ${absPath}`);
      this.written.add(absPath);
      return false;
    }
    this.written.add(absPath);
    return true;
  }
  /**
   * 把文件备份为 `<basename>_backup_YYYYMMDDHHmmss[_N].md`，返回新路径（失败返回 null）。
   */
  async backupFile(file) {
    const dir = file.path.includes("/") ? file.path.substring(0, file.path.lastIndexOf("/")) : "";
    const dot = file.name.lastIndexOf(".");
    const base = dot > 0 ? file.name.substring(0, dot) : file.name;
    const ext = dot > 0 ? file.name.substring(dot) : ".md";
    const stamp = this.timestamp();
    let candidate = `${dir ? dir + "/" : ""}${base}_backup_${stamp}${ext}`;
    let n = 1;
    while (this.backups.has(candidate) || this.app.vault.getAbstractFileByPath(candidate)) {
      candidate = `${dir ? dir + "/" : ""}${base}_backup_${stamp}_${n}${ext}`;
      n++;
      if (n > 99)
        break;
    }
    this.backups.add(candidate);
    try {
      await this.app.fileManager.renameFile(file, candidate);
      return candidate;
    } catch (e) {
      this.debug(`[moc-nav] backup rename failed: ${e.message}`);
      return null;
    }
  }
  timestamp() {
    const d = /* @__PURE__ */ new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return d.getFullYear().toString() + pad(d.getMonth() + 1) + pad(d.getDate()) + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());
  }
  /** 是否正在写入某个文件（给事件回调用于自我跳过） */
  isWriting(absPath) {
    return this.writing.has(absPath);
  }
  /** 已处理（写过或跳过）的文件数，给上层用于统计 */
  getWrittenCount() {
    return this.written.size;
  }
  /** 安全创建中间目录（如果缺） */
  async ensureFolder(absPath) {
    if (!absPath)
      return;
    const parts = absPath.split("/");
    let acc = "";
    for (const p of parts) {
      acc = acc ? acc + "/" + p : p;
      const f = this.app.vault.getAbstractFileByPath(acc);
      if (!f) {
        try {
          await this.app.vault.createFolder(acc);
        } catch (e) {
        }
      }
    }
  }
};

// src/workspace.ts
var SNAPSHOT_KEY = "workspace-snapshot";
var SNAPSHOT_VERSION = 1;
var WorkspaceManager = class {
  constructor(app, debug) {
    this.app = app;
    this.debug = debug;
    this.saveDebounceTimer = null;
  }
  /**
   * 立即保存当前工作区布局到 plugin data
   */
  async saveSnapshotNow(plugin) {
    try {
      const layout = this.app.workspace.getLayout();
      const snapshot = {
        version: SNAPSHOT_VERSION,
        savedAt: Date.now(),
        layout
      };
      const existing = await plugin.loadData();
      const next = { ...existing || {}, [SNAPSHOT_KEY]: snapshot };
      await plugin.saveData(next);
      this.debug(`[moc-nav] workspace snapshot saved`);
      return true;
    } catch (e) {
      this.debug(`[moc-nav] save snapshot failed: ${e?.message ?? e}`);
      return false;
    }
  }
  /**
   * debounce 保存（挂在 layout-change 上）
   */
  scheduleSave(plugin, delay = 1e3) {
    if (this.saveDebounceTimer !== null) {
      window.clearTimeout(this.saveDebounceTimer);
    }
    this.saveDebounceTimer = window.setTimeout(() => {
      this.saveDebounceTimer = null;
      this.saveSnapshotNow(plugin);
    }, delay);
  }
  cancelPending() {
    if (this.saveDebounceTimer !== null) {
      window.clearTimeout(this.saveDebounceTimer);
      this.saveDebounceTimer = null;
    }
  }
  async loadSnapshot(plugin) {
    try {
      const data = await plugin.loadData();
      if (!data || !data[SNAPSHOT_KEY])
        return null;
      const s = data[SNAPSHOT_KEY];
      if (s.version !== SNAPSHOT_VERSION) {
        this.debug(`[moc-nav] snapshot version mismatch, skip restore`);
        return null;
      }
      return s;
    } catch (e) {
      this.debug(`[moc-nav] load snapshot failed: ${e.message}`);
      return null;
    }
  }
  restoreSnapshot(snapshot) {
    if (!snapshot || !snapshot.layout)
      return;
    try {
      const ws = this.app.workspace;
      if (typeof ws.setLayout === "function") {
        ws.setLayout(snapshot.layout);
        this.debug(`[moc-nav] workspace snapshot restored`);
      } else {
        this.debug(`[moc-nav] setLayout unavailable in this Obsidian version`);
      }
    } catch (e) {
      this.debug(`[moc-nav] setLayout failed: ${e.message}`);
    }
  }
};

// src/filepin.ts
var FilePin = class {
  constructor(app, debug) {
    this.app = app;
    this.debug = debug;
  }
  /** 获取所有 file explorer view（含 multiple workspaces 兜底） */
  getViews() {
    const out = [];
    try {
      const leaves = this.app.workspace.getLeavesOfType("file-explorer");
      for (const leaf of leaves) {
        const v = leaf.view;
        if (v)
          out.push(v);
      }
    } catch (e) {
      this.debug(`[moc-nav] getLeavesOfType failed: ${e.message}`);
    }
    const appAny = this.app;
    if (appAny.fileExplorer && !out.includes(appAny.fileExplorer)) {
      out.push(appAny.fileExplorer);
    }
    return out;
  }
  getItem(ex, file) {
    const items = ex.fileItems;
    if (!items)
      return null;
    const key = file.path;
    if (typeof items.get === "function") {
      return items.get(key) ?? null;
    }
    return items[key] ?? null;
  }
  tryPin(ex, file, pinned) {
    let ok = false;
    if (typeof ex.pinFile === "function") {
      try {
        const r = ex.pinFile.call(ex, file, pinned);
        ok = true;
        this.debug(`[moc-nav] pin via pinFile(file,${pinned}): ${file.path}`);
      } catch (e1) {
        this.debug(`[moc-nav] pinFile(file,${pinned}) failed: ${e1.message}`);
        try {
          ex.pinFile.call(ex, file);
          ok = true;
          this.debug(`[moc-nav] pin via pinFile(file): ${file.path}`);
        } catch (e2) {
          this.debug(`[moc-nav] pinFile(file) failed: ${e2.message}`);
        }
      }
    }
    const item = this.getItem(ex, file);
    if (item) {
      try {
        if (item.info && typeof item.info === "object") {
          item.info.pinned = pinned;
          this.debug(`[moc-nav] pin via fileItems[path].info.pinned=${pinned}: ${file.path}`);
          ok = true;
        }
      } catch (e) {
        this.debug(`[moc-nav] fileItems[path].info.pinned failed: ${e.message}`);
      }
      if (!ok) {
        try {
          item.pinned = pinned;
          this.debug(`[moc-nav] pin via fileItems[path].pinned=${pinned}: ${file.path}`);
          ok = true;
        } catch (e) {
          this.debug(`[moc-nav] fileItems[path].pinned failed: ${e.message}`);
        }
      }
    }
    if (ok && typeof ex.requestSort === "function") {
      try {
        ex.requestSort();
      } catch (e) {
        this.debug(`[moc-nav] requestSort failed: ${e.message}`);
      }
    }
    return ok;
  }
  async pinFile(file) {
    const views = this.getViews();
    if (views.length === 0) {
      this.debug(`[moc-nav] pin: no file explorer view found`);
      return false;
    }
    let anyOk = false;
    for (const v of views) {
      if (this.tryPin(v, file, true))
        anyOk = true;
    }
    return anyOk;
  }
  async unpinFile(file) {
    const views = this.getViews();
    if (views.length === 0)
      return false;
    let anyOk = false;
    for (const v of views) {
      if (this.tryPin(v, file, false))
        anyOk = true;
    }
    return anyOk;
  }
};

// node_modules/monkey-around/dist/index.mjs
function around(obj, factories) {
  const removers = Object.keys(factories).map((key) => around1(obj, key, factories[key]));
  return removers.length === 1 ? removers[0] : function() {
    removers.forEach((r) => r());
  };
}
function around1(obj, method, createWrapper) {
  const inherited = obj[method], hadOwn = obj.hasOwnProperty(method), original = hadOwn ? inherited : function() {
    return Object.getPrototypeOf(obj)[method].apply(this, arguments);
  };
  let current = createWrapper(original);
  if (inherited)
    Object.setPrototypeOf(current, inherited);
  Object.setPrototypeOf(wrapper, current);
  obj[method] = wrapper;
  return remove;
  function wrapper(...args) {
    if (current === original && obj[method] === wrapper)
      remove();
    return current.apply(this, args);
  }
  function remove() {
    if (obj[method] === wrapper) {
      if (hadOwn)
        obj[method] = original;
      else
        delete obj[method];
    }
    if (current === original)
      return;
    current = original;
    Object.setPrototypeOf(wrapper, inherited || Function);
  }
}

// src/sort-patcher.ts
function isFolderSortItem(item) {
  return Array.isArray(item?.file?.children);
}
function isMarkdownFileSortItem(item) {
  return !isFolderSortItem(item) && (item?.file?.extension ?? "").toLowerCase() === "md";
}
function isUnderscorePrefixedSortItem(item) {
  return (item?.file?.name ?? "").startsWith("_");
}
function appendUnderscoreLastByKind(target, items) {
  const normalFolders = [];
  const underscoreFolders = [];
  const normalFiles = [];
  const underscoreFiles = [];
  for (const item of items) {
    const isUnderscore = isUnderscorePrefixedSortItem(item);
    if (isFolderSortItem(item)) {
      (isUnderscore ? underscoreFolders : normalFolders).push(item);
    } else {
      (isUnderscore ? underscoreFiles : normalFiles).push(item);
    }
  }
  target.push(...normalFolders, ...underscoreFolders, ...normalFiles, ...underscoreFiles);
  return target;
}
function reorderWithMocs(items, folder) {
  if (!items || items.length === 0)
    return items;
  const folderName = folder?.name;
  const moc = [];
  const rest = [];
  for (const item of items) {
    const base = item?.file?.basename ?? (item?.file?.name ?? "").replace(/\.md$/i, "");
    if (folderName && isMarkdownFileSortItem(item) && base === folderName) {
      moc.push(item);
    } else {
      rest.push(item);
    }
  }
  moc.sort((a, b) => a.file.path.localeCompare(b.file.path));
  return appendUnderscoreLastByKind(moc, rest);
}
async function installSortPatch(plugin) {
  const leaf = plugin.app.workspace.getLeavesOfType("file-explorer")[0];
  if (!leaf)
    return null;
  const leafAny = leaf;
  if (leafAny.isDeferred && typeof leafAny.loadIfDeferred === "function") {
    try {
      await leafAny.loadIfDeferred();
    } catch {
    }
  }
  const view = leaf.view;
  if (!view || typeof view.getSortedFolderItems !== "function")
    return null;
  const proto = Object.getPrototypeOf(view);
  const uninstaller = around(proto, {
    getSortedFolderItems(original) {
      return function(folder) {
        const result = original.call(this, folder);
        return reorderWithMocs(result, folder);
      };
    }
  });
  return uninstaller;
}

// src/node-folder.ts
var import_obsidian4 = require("obsidian");
function configFromSettings(settings) {
  return {
    enabled: settings.nodeFolder.enabled,
    name: settings.nodeFolder.name || "_node",
    excludeFromMoc: settings.nodeFolder.excludeFromMoc
  };
}
async function ensureNodeFolder(app, parent, config, writer) {
  const nodeName = config.name;
  const path = parent.path ? `${parent.path}/${nodeName}` : nodeName;
  const existing = app.vault.getAbstractFileByPath(path);
  if (existing instanceof import_obsidian4.TFolder)
    return existing;
  await writer.ensureFolder(path);
  const created = app.vault.getAbstractFileByPath(path);
  if (created instanceof import_obsidian4.TFolder)
    return created;
  throw new Error(`[moc-nav] Failed to create ${nodeName} folder at ${path}`);
}
function isTaken(app, path) {
  return !!app.vault.getAbstractFileByPath(path);
}
function uniqueName(app, folder, base, ext) {
  const join = (n) => folder.path ? `${folder.path}/${n}` : n;
  let candidate = `${base}${ext}`;
  if (!isTaken(app, join(candidate)))
    return candidate;
  for (let n = 1; n <= 999; n++) {
    candidate = `${base} ${n}${ext}`;
    if (!isTaken(app, join(candidate)))
      return candidate;
  }
  return `${base} ${Date.now()}${ext}`;
}
function hasWikiLinkToFile(content, file) {
  if (!content)
    return false;
  const target = file.basename;
  const re = /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g;
  let match;
  while ((match = re.exec(content)) !== null) {
    const raw = match[1].trim();
    const normalized = raw.replace(/\.md$/i, "");
    const last = normalized.includes("/") ? normalized.substring(normalized.lastIndexOf("/") + 1) : normalized;
    if (normalized === target || last === target)
      return true;
  }
  return false;
}
function shouldAutoRouteNewFileToNodeFolder(context) {
  return !!context.sourceFile && !context.sourceIsManagedNavigator && !!context.sourceLinksToNewFile;
}
async function autoRouteNewFileToNodeFolder(app, file, config, settings, writer, sourceFile = null) {
  if (!settings.initialized)
    return null;
  if (!config.enabled)
    return null;
  if (file.extension !== "md")
    return null;
  const parent = file.parent;
  if (!parent || parent.isRoot())
    return null;
  let p = parent;
  while (p && !p.isRoot()) {
    if (p.name === config.name)
      return null;
    p = p.parent;
  }
  if (isPathExcluded(parent.path, settings.excludedFolders))
    return null;
  if (isFolderNameExcluded(parent.name, settings.excludedFolderNames))
    return null;
  if (file.extension === "md" && file.basename === parent.name) {
    return null;
  }
  const homePath = computeHomePath(settings);
  if (file.path === homePath) {
    return null;
  }
  let sourceIsManagedNavigator = false;
  let sourceLinksToNewFile = false;
  if (sourceFile && sourceFile.path !== file.path) {
    try {
      const sourceContent = await app.vault.cachedRead(sourceFile);
      sourceIsManagedNavigator = isManagedNavigatorPageContent(sourceContent);
      sourceLinksToNewFile = hasWikiLinkToFile(sourceContent, file);
    } catch {
      sourceIsManagedNavigator = false;
      sourceLinksToNewFile = false;
    }
  }
  if (!shouldAutoRouteNewFileToNodeFolder({ sourceFile, sourceIsManagedNavigator, sourceLinksToNewFile })) {
    return null;
  }
  let content = "";
  try {
    content = await app.vault.cachedRead(file);
  } catch {
    return null;
  }
  if (content.length > 0) {
    return null;
  }
  const ctime = file.stat?.ctime;
  if (typeof ctime === "number") {
    const ageMs = Date.now() - ctime;
    if (ageMs > 5e3) {
      return null;
    }
  } else {
    return null;
  }
  const nodeFolder = await ensureNodeFolder(app, parent, config, writer);
  const ext = file.extension ? `.${file.extension}` : ".md";
  const newName = uniqueName(app, nodeFolder, file.basename, ext);
  const newPath = nodeFolder.path ? `${nodeFolder.path}/${newName}` : newName;
  if (file.path === newPath)
    return null;
  await app.fileManager.renameFile(file, newPath);
  const moved = app.vault.getAbstractFileByPath(newPath);
  return moved instanceof import_obsidian4.TFile ? moved : null;
}

// main.ts
var AutoMocNavigatorPlugin = class extends import_obsidian5.Plugin {
  constructor() {
    super(...arguments);
    this.settings = DEFAULT_SETTINGS;
    // 事件去抖
    this.eventDebounceTimer = null;
    this.pendingPaths = /* @__PURE__ */ new Set();
    // ribbon
    this.ribbonEl = null;
    // 事件回调引用（用于卸载）
    this.createHandler = null;
    this.deleteHandler = null;
    this.renameHandler = null;
    this.vaultEventRefs = [];
    this.layoutChangeRef = null;
    // ===== Sort Patch =====
    this.sortPatchUninstaller = null;
    this.sortPatchRetryRef = null;
    // ===== Scan Cache =====
    this.lastScan = null;
  }
  async onload() {
    await this.loadSettings();
    this.writer = new MOCWriter(this.app, (msg) => this.debug(msg));
    this.workspaceMgr = new WorkspaceManager(this.app, (msg) => this.debug(msg));
    this.pinMgr = new FilePin(this.app, (msg) => this.debug(msg));
    this.addSettingTab(new MOCNavigatorSettingTab(this.app, this));
    this.refreshRibbonIcon();
    this.addCommand({
      id: "auto-navigator-pages:initialize",
      name: this.t("commandInitialize"),
      callback: () => this.initializeVault()
    });
    this.addCommand({
      id: "moc-nav:open-home",
      name: this.t("commandOpenHome"),
      callback: () => this.openHome()
    });
    this.addCommand({
      id: "moc-nav:rebuild-current",
      name: this.t("commandRebuildCurrent"),
      checkCallback: (checking) => {
        const view = this.app.workspace.getActiveViewOfType(import_obsidian5.MarkdownView);
        const file = view?.file;
        if (!file)
          return false;
        const folder = file.parent?.path ?? "";
        const mocPath = getMocPathForFolder(this.quickScanForLookup(), folder);
        if (!mocPath)
          return false;
        if (!checking)
          this.rebuildOne(mocPath);
        return true;
      }
    });
    this.addCommand({
      id: "moc-nav:rebuild-all",
      name: this.t("commandRebuildAll"),
      callback: () => this.rebuildAll()
    });
    this.addCommand({
      id: "moc-nav:clean-orphans",
      name: this.t("commandCleanOrphans"),
      callback: () => this.cleanOrphans()
    });
    this.refreshEventBindings();
    this.registerEvent(
      this.app.vault.on("create", (f) => {
        if (!this.settings.initialized || this.bulkDeleting || this.cardsUnloaded)
          return;
        if (!(f instanceof import_obsidian5.TFile))
          return;
        // A note explicitly created from the navigator stays in that directory.
        if (this.navigatorCreatedPaths?.has(f.path))
          return;
        if (this.writer.isWriting(f.path))
          return;
        const config = configFromSettings(this.settings);
        if (!config.enabled)
          return;
        const sourceFile = this.app.workspace.getActiveViewOfType(import_obsidian5.MarkdownView)?.file ?? null;
        window.setTimeout(() => {
          if (!this.settings.initialized || this.bulkDeleting || this.cardsUnloaded)
            return;
          if (!(f instanceof import_obsidian5.TFile))
            return;
          if (!this.app.vault.getAbstractFileByPath(f.path))
            return;
          autoRouteNewFileToNodeFolder(
            this.app,
            f,
            config,
            this.settings,
            this.writer,
            sourceFile
          ).then((moved) => {
            if (moved) {
              this.debug(
                `[moc-nav] auto-routed: ${f.path} \u2192 ${moved.path}`
              );
            }
          }).catch(
            (e) => this.debug(
              `[moc-nav] auto-route failed: ${e.message}`
            )
          );
        }, 0);
      })
    );
    this.installSortPatchWithRetry();
    this.app.workspace.onLayoutReady(() => {
      window.setTimeout(() => {
        if (!this.cardsUnloaded && this.settings.initialized && this.settings.autoRebuild) {
          this.rebuildAll().catch((e) => this.debug(`[moc-nav] initial rebuild failed: ${e}`));
        }
      }, 1500);
    });
  }
  onunload() {
    this.detachEvents();
    this.workspaceMgr.cancelPending();
    if (this.ribbonEl) {
      this.ribbonEl.remove();
      this.ribbonEl = null;
    }
    if (this.sortPatchUninstaller) {
      try {
        this.sortPatchUninstaller();
      } catch (e) {
        this.debug(`[moc-nav] sort patch uninstall failed: ${e.message}`);
      }
      this.sortPatchUninstaller = null;
    }
    if (this.sortPatchRetryRef) {
      this.app.workspace.offref(this.sortPatchRetryRef);
      this.sortPatchRetryRef = null;
    }
  }
  /**
   * 安装 sort patch；如果 file explorer 还没加载（deferred view），
   * 则在 layout-change 时重试。
   */
  installSortPatchWithRetry() {
    const tryInstall = () => {
      installSortPatch(this).then((uninstaller) => {
        if (uninstaller) {
          this.sortPatchUninstaller = uninstaller;
          this.debug(`[moc-nav] sort patch installed`);
          this.stopSortPatchRetry();
        } else {
          this.scheduleSortPatchRetry();
        }
      }).catch((e) => {
        this.debug(`[moc-nav] installSortPatch failed: ${e.message}`);
        this.scheduleSortPatchRetry();
      });
    };
    this.app.workspace.onLayoutReady(() => tryInstall());
  }
  scheduleSortPatchRetry() {
    if (this.sortPatchRetryRef)
      return;
    this.sortPatchRetryRef = this.app.workspace.on(
      "layout-change",
      () => {
        if (!this.sortPatchUninstaller) {
          installSortPatch(this).then((u) => {
            if (u) {
              this.sortPatchUninstaller = u;
              this.debug(`[moc-nav] sort patch installed (retry)`);
              this.stopSortPatchRetry();
            }
          }).catch(() => {
          });
        }
      },
      void 0
    );
    this.registerEvent(this.sortPatchRetryRef);
  }
  stopSortPatchRetry() {
    if (this.sortPatchRetryRef) {
      this.app.workspace.offref(this.sortPatchRetryRef);
      this.sortPatchRetryRef = null;
    }
  }
  async loadSettings() {
    const data = await this.loadData();
    const loadedSettings = data?.settings ?? {};
    const hasSavedTemplate = typeof loadedSettings.navigatorPageTemplate === "string";
    this.settings = Object.assign({}, DEFAULT_SETTINGS, loadedSettings, {
      nodeFolder: Object.assign({}, DEFAULT_SETTINGS.nodeFolder, loadedSettings.nodeFolder ?? {})
    });
    this.settings.language = this.getLanguage();
    if (!this.settings.navigatorPageTemplate || !this.settings.navigatorPageTemplate.includes("{{navigator}}")) {
      this.settings.navigatorPageTemplate = getDefaultNavigatorPageTemplate(this.settings.language);
    } else if (!hasSavedTemplate) {
      this.settings.navigatorPageTemplate = getDefaultNavigatorPageTemplate(this.settings.language);
    }
  }
  async saveSettings() {
    await this.saveData({ settings: this.settings });
  }
  getLanguage() {
    return detectNavigatorLanguage(this.app);
  }
  refreshLanguage() {
    this.settings.language = this.getLanguage();
  }
  t(key, vars = {}) {
    return navigatorText(this.getLanguage(), key, vars);
  }
  debug(msg) {
    if (this.settings.debugLog)
      console.log(msg);
  }
  // ===== Ribbon =====
  refreshRibbonIcon() {
    if (this.ribbonEl) {
      this.ribbonEl.remove();
      this.ribbonEl = null;
    }
    if (!this.settings.ribbonIcon)
      return;
    this.ribbonEl = this.addRibbonIcon("home", this.t("ribbonOpenHome"), () => this.openHome());
  }
  // ===== Event Bindings =====
  refreshEventBindings() {
    this.detachEvents();
    if (!this.settings.initialized || !this.settings.autoRebuild)
      return;
    this.createHandler = (f) => {
      if (this.writer.isWriting(f.path))
        return;
      this.queueRebuildForPath(f.path);
    };
    this.deleteHandler = (f) => {
      const parent = f.path.includes("/") ? f.path.substring(0, f.path.lastIndexOf("/")) : "";
      this.queueRebuildForPath(parent || "");
    };
    this.renameHandler = (f, oldPath) => {
      if (this.writer.isWriting(oldPath) || this.writer.isWriting(f.path))
        return;
      const oldParent = oldPath.includes("/") ? oldPath.substring(0, oldPath.lastIndexOf("/")) : "";
      this.queueRebuildForPath(oldParent || "");
      this.queueRebuildForPath(f.path);
    };
    const createRef = this.app.vault.on("create", this.createHandler);
    const deleteRef = this.app.vault.on("delete", this.deleteHandler);
    const renameRef = this.app.vault.on("rename", this.renameHandler);
    this.vaultEventRefs.push(createRef, deleteRef, renameRef);
    this.registerEvent(createRef);
    this.registerEvent(deleteRef);
    this.registerEvent(renameRef);
  }
  detachEvents() {
    for (const ref of this.vaultEventRefs) {
      try {
        this.app.vault.offref(ref);
      } catch (e) {
        this.debug(`[moc-nav] vault event detach failed: ${e.message}`);
      }
    }
    this.vaultEventRefs = [];
    this.createHandler = null;
    this.deleteHandler = null;
    this.renameHandler = null;
  }
  queueRebuildForPath(absPath) {
    this.pendingPaths.add(absPath);
    if (this.eventDebounceTimer !== null) {
      window.clearTimeout(this.eventDebounceTimer);
    }
    this.eventDebounceTimer = window.setTimeout(() => {
      this.eventDebounceTimer = null;
      const paths = Array.from(this.pendingPaths);
      this.pendingPaths.clear();
      this.rebuildByPaths(paths).catch((e) => this.debug(`[moc-nav] event rebuild failed: ${e}`));
    }, 500);
  }
  // ===== Workspace Bindings =====
  refreshWorkspaceBindings() {
    if (this.layoutChangeRef) {
      this.app.workspace.off("layout-change", this.layoutChangeRef);
      this.layoutChangeRef = null;
    }
    if (!this.settings.workspaceSnapshot)
      return;
    this.layoutChangeRef = () => this.workspaceMgr.scheduleSave(this);
    this.app.workspace.on("layout-change", this.layoutChangeRef);
  }
  restoreWorkspaceOnReady() {
    if (!this.settings.workspaceSnapshot)
      return;
    this.workspaceMgr.loadSnapshot(this).then((snap) => {
      this.workspaceMgr.restoreSnapshot(snap);
    });
  }
  async saveWorkspaceSnapshotNow() {
    const saved = await this.workspaceMgr.saveSnapshotNow(this);
    new import_obsidian5.Notice(saved ? this.t("workspaceSaved") : this.t("workspaceSaveFailed"));
  }
  quickScanForLookup() {
    return scanVault(this.app.vault, this.settings, this.app.metadataCache);
  }
  async scanVaultWithManagedFallback() {
    const managedPaths = await collectManagedNavigatorPathSet(this.app.vault, this.app.metadataCache);
    return scanVault(this.app.vault, this.settings, this.app.metadataCache, managedPaths);
  }
  async readFileContent(path) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof import_obsidian5.TFile))
      return null;
    try {
      return await this.app.vault.cachedRead(file);
    } catch {
      return null;
    }
  }
  async writeManagedNavigatorPage(path, contentFactory, options = {}) {
    const existing = this.app.vault.getAbstractFileByPath(path);
    const existingContent = existing instanceof import_obsidian5.TFile ? await this.readFileContent(path) : null;
    const isManaged = existingContent !== null && isManagedNavigatorPageContent(existingContent);
    if (existing instanceof import_obsidian5.TFile && !isManaged && !options.initializing) {
      this.debug(`[moc-nav] skip unmanaged navigator page: ${path}`);
      return { changed: false, skippedUnmanaged: true };
    }
    const content = contentFactory(existingContent);
    const before = this.writer.getWrittenCount();
    await this.writer.writeIfChanged(path, content, {
      backupExisting: existing instanceof import_obsidian5.TFile && !isManaged && !!options.initializing
    });
    return {
      changed: this.writer.getWrittenCount() > before,
      skippedUnmanaged: false
    };
  }
  async initializeVault(options = {}) {
    this.refreshLanguage();
    const wasInitialized = !!this.settings.initialized;
    const forceTemplate = options.forceTemplate ?? wasInitialized;
    const needsConfirmation = options.confirm ?? forceTemplate;
    if (needsConfirmation) {
      const message = this.t("reinitializeConfirm");
      const confirmFn = typeof globalThis !== "undefined" && typeof globalThis.confirm === "function" ? globalThis.confirm.bind(globalThis) : null;
      if (!confirmFn) {
        new import_obsidian5.Notice(this.t("confirmUnavailableReinitialize"));
        return;
      }
      if (!confirmFn(message))
        return;
    }
    this.settings.initialized = true;
    await this.saveSettings();
    await this.rebuildAll({ initializing: true, forceTemplate });
    this.refreshEventBindings();
  }
  // ===== Rebuild =====
  async rebuildAll(options = {}) {
    this.refreshLanguage();
    if (!this.settings.initialized && !options.initializing) {
      new import_obsidian5.Notice(this.t("notInitialized"));
      return;
    }
    this.writer.reset();
    const scan = await this.scanVaultWithManagedFallback();
    this.lastScan = scan;
    const homePath = computeHomePath(this.settings);
    const homeDir = this.settings.homePath;
    if (homeDir)
      await this.writer.ensureFolder(normalizePath(homeDir));
    const folderMocs = [];
    const collect = (node) => {
      folderMocs.push(node);
      for (const c of node.childFolders)
        collect(c);
    };
    collect(scan.root);
    let createdCount = 0;
    let backupCount = 0;
    for (let i = folderMocs.length - 1; i >= 0; i--) {
      const node = folderMocs[i];
      if (node.isRoot)
        continue;
      if (!node.hasMoc && (!this.settings.createMissingMoc || !shouldCreateMissingNavigatorForNode(node)))
        continue;
      const parentName = parentMocNameFor(node, this.settings.homeFileName);
      const mocPath = mocPathForNode(node);
      const isAutoCreate = !node.hasMoc;
      const result = await this.writeManagedNavigatorPage(mocPath, (existingContent) => generateMocContent(node, parentName, {
        settings: this.settings,
        existingContent,
        forceTemplate: !!options.forceTemplate
      }), {
        initializing: !!options.initializing
      });
      if (result.changed) {
        if (isAutoCreate)
          createdCount++;
        else if (options.initializing)
          backupCount++;
        const file = this.app.vault.getAbstractFileByPath(mocPath);
        if (file instanceof import_obsidian5.TFile && this.settings.pinMocToTop) {
          await this.pinMgr.pinFile(file);
        }
      }
    }
    const homeResult = await this.writeManagedNavigatorPage(homePath, (existingContent) => generateHomeContent(scan, this.settings.homeFileName, {
      settings: this.settings,
      existingContent,
      forceTemplate: !!options.forceTemplate
    }), {
      initializing: !!options.initializing
    });
    const homeChanged = homeResult.changed;
    const homeBackedUp = homeChanged && !!options.initializing;
    if (homeChanged) {
      const homeFile = this.app.vault.getAbstractFileByPath(homePath);
      if (homeFile instanceof import_obsidian5.TFile && this.settings.pinMocToTop) {
        await this.pinMgr.pinFile(homeFile);
      }
    }
    const mocCount = folderMocs.filter((n) => n.hasMoc).length + createdCount;
    const summary = this.t("rebuildSummary", {
      mocCount,
      createdCount,
      backupCount: backupCount + (homeBackedUp ? 1 : 0)
    });
    new import_obsidian5.Notice(summary);
    this.debug(`[moc-nav] ${summary}`);
  }
  async rebuildOne(mocPath) {
    this.refreshLanguage();
    if (!this.settings.initialized) {
      new import_obsidian5.Notice(this.t("notInitialized"));
      return;
    }
    const scan = await this.scanVaultWithManagedFallback();
    this.lastScan = scan;
    const homePath = computeHomePath(this.settings);
    if (mocPath === homePath) {
      const result = await this.writeManagedNavigatorPage(homePath, (existingContent) => generateHomeContent(scan, this.settings.homeFileName, {
        settings: this.settings,
        existingContent
      }));
      if (result.changed && this.settings.pinMocToTop) {
        const f = this.app.vault.getAbstractFileByPath(homePath);
        if (f instanceof import_obsidian5.TFile)
          await this.pinMgr.pinFile(f);
      }
      return;
    }
    const node = findNodeByMocPath(scan.root, mocPath);
    if (!node) {
      this.debug(`[moc-nav] rebuildOne: node not found for ${mocPath}`);
      return;
    }
    const parentName = parentMocNameFor(node, this.settings.homeFileName);
    const result = await this.writeManagedNavigatorPage(mocPath, (existingContent) => generateMocContent(node, parentName, {
      settings: this.settings,
      existingContent
    }));
    if (result.changed && this.settings.pinMocToTop) {
      const f = this.app.vault.getAbstractFileByPath(mocPath);
      if (f instanceof import_obsidian5.TFile)
        await this.pinMgr.pinFile(f);
    }
  }
  async rebuildByPaths(absPaths) {
    this.refreshLanguage();
    if (!this.settings.initialized)
      return;
    this.writer.reset();
    const scan = await this.scanVaultWithManagedFallback();
    this.lastScan = scan;
    const homePath = computeHomePath(this.settings);
    const affected = /* @__PURE__ */ new Set();
    for (const p of absPaths) {
      for (const m of collectAffectedMocs(p, scan, homePath, this.settings)) {
        affected.add(m);
      }
    }
    if (affected.has(homePath)) {
      const result = await this.writeManagedNavigatorPage(homePath, (existingContent) => generateHomeContent(scan, this.settings.homeFileName, {
        settings: this.settings,
        existingContent
      }));
      if (result.changed && this.settings.pinMocToTop) {
        const f = this.app.vault.getAbstractFileByPath(homePath);
        if (f instanceof import_obsidian5.TFile)
          await this.pinMgr.pinFile(f);
      }
      affected.delete(homePath);
    }
    for (const m of affected) {
      const node = findNodeByMocPath(scan.root, m);
      if (!node)
        continue;
      const parentName = parentMocNameFor(node, this.settings.homeFileName);
      const result = await this.writeManagedNavigatorPage(m, (existingContent) => generateMocContent(node, parentName, {
        settings: this.settings,
        existingContent
      }));
      if (result.changed && this.settings.pinMocToTop) {
        const f = this.app.vault.getAbstractFileByPath(m);
        if (f instanceof import_obsidian5.TFile)
          await this.pinMgr.pinFile(f);
      }
    }
  }
  async cleanOrphans() {
    this.refreshLanguage();
    const managedPaths = await collectManagedNavigatorPathSet(this.app.vault, this.app.metadataCache);
    const scan = scanVault(this.app.vault, this.settings, this.app.metadataCache, managedPaths);
    this.lastScan = scan;
    const homePath = computeHomePath(this.settings);
    const validMocs = new Set([...collectAllMocPaths(scan, homePath), ...Object.values(this.settings.mobileViews || {})]);
    const managedFiles = collectManagedNavigatorFiles(this.app.vault, this.app.metadataCache, managedPaths);
    const orphans = [];
    for (const file of managedFiles) {
      const m = file.path;
      if (m === homePath || validMocs.has(m))
        continue;
      const af = this.app.vault.getAbstractFileByPath(m);
      if (!(af instanceof import_obsidian5.TFile))
        continue;
      orphans.push(m);
    }
    if (orphans.length === 0) {
      new import_obsidian5.Notice(this.t("noOrphans"));
      return;
    }
    const preview = orphans.join("\n");
    const confirmFn = typeof globalThis !== "undefined" && typeof globalThis.confirm === "function" ? globalThis.confirm.bind(globalThis) : null;
    if (!confirmFn) {
      new import_obsidian5.Notice(this.t("confirmUnavailableClean"));
      return;
    }
    const ok = confirmFn(
      this.t("cleanOrphansConfirm", { count: orphans.length, preview })
    );
    if (!ok)
      return;
    for (const o of orphans) {
      const f = this.app.vault.getAbstractFileByPath(o);
      if (f instanceof import_obsidian5.TFile) {
        await this.pinMgr.unpinFile(f);
        try {
          await this.app.fileManager.trashFile(f);
        } catch (e) {
          this.debug(`[moc-nav] trash failed for ${o}: ${e.message}`);
        }
      }
    }
    new import_obsidian5.Notice(this.t("cleanedOrphans", { count: orphans.length }));
  }
  /**
   * 把当前库内所有导航页和 Home 全部置顶一遍（设置项开启时由设置面板触发）。
   */
  async pinAllMocs() {
    this.refreshLanguage();
    const scan = await this.scanVaultWithManagedFallback();
    const homePath = computeHomePath(this.settings);
    const paths = /* @__PURE__ */ new Set();
    walkFolders(scan.root, (node) => {
      if (node.mocPath)
        paths.add(node.mocPath);
    });
    paths.add(homePath);
    let pinned = 0;
    for (const p of paths) {
      const f = this.app.vault.getAbstractFileByPath(p);
      if (f instanceof import_obsidian5.TFile && await this.pinMgr.pinFile(f))
        pinned++;
    }
    new import_obsidian5.Notice(this.t("pinnedMocs", { count: pinned }));
  }
  /**
   * 取消所有导航页和 Home 的置顶（设置项关闭时由设置面板触发）。
   */
  async unpinAllMocs() {
    this.refreshLanguage();
    const scan = await this.scanVaultWithManagedFallback();
    const homePath = computeHomePath(this.settings);
    const paths = /* @__PURE__ */ new Set();
    walkFolders(scan.root, (node) => {
      if (node.mocPath)
        paths.add(node.mocPath);
    });
    paths.add(homePath);
    let unpinned = 0;
    for (const p of paths) {
      const f = this.app.vault.getAbstractFileByPath(p);
      if (f instanceof import_obsidian5.TFile && await this.pinMgr.unpinFile(f))
        unpinned++;
    }
    new import_obsidian5.Notice(this.t("unpinnedMocs", { count: unpinned }));
  }
  async openHome() {
    this.refreshLanguage();
    const homePath = computeHomePath(this.settings);
    const dir = this.settings.homePath;
    if (dir)
      await this.writer.ensureFolder(normalizePath(dir));
    let file = this.app.vault.getAbstractFileByPath(homePath);
    if (!file) {
      if (!this.settings.initialized) {
        new import_obsidian5.Notice(this.t("notInitialized"));
        return;
      }
      const scan = await this.scanVaultWithManagedFallback();
      this.lastScan = scan;
      await this.writeManagedNavigatorPage(homePath, (existingContent) => generateHomeContent(scan, this.settings.homeFileName, {
        settings: this.settings,
        existingContent
      }));
      file = this.app.vault.getAbstractFileByPath(homePath);
    }
    if (!(file instanceof import_obsidian5.TFile)) {
      new import_obsidian5.Notice(this.t("openHomeFailed"));
      return;
    }
    if (this.settings.pinMocToTop) {
      await this.pinMgr.pinFile(file);
    }
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.openFile(file);
  }
};
function findNodeByMocPath(root, mocPath) {
  if (root.mocPath === mocPath || mocPathForNode(root) === mocPath)
    return root;
  for (const c of root.childFolders) {
    const hit = findNodeByMocPath(c, mocPath);
    if (hit)
      return hit;
  }
  return null;
}
function folderPathForMoc(mocPath) {
  const i = mocPath.lastIndexOf("/");
  return i < 0 ? "" : mocPath.substring(0, i);
}
function walkFolders(node, fn) {
  fn(node);
  for (const c of node.childFolders)
    walkFolders(c, fn);
}

/* nosourcemap */

const mobileMigration = (() => { const module = { exports: {} }; const exports = module.exports;
"use strict";
// The public 1.0.0 release stored settings directly in data.json.
function legacyPage(page = {}) {
  if (["recent","favorites"].includes(page.tab)) return {kind:page.tab};
  if (page.kind === "all") return {kind:"root"};
  if (page.kind === "folder") return {kind:"folder",folder:page.folder || ""};
  if (page.kind === "collection") return {kind:"collection",collectionId:page.collectionId};
  if (page.kind === "filtered") return {kind:"filtered",filter:legacyFilter(page.filter)};
  return {kind:"directory"};
}
function legacyFilter(raw = {}) {
  return {...raw,includeSubfolders:true,properties:(raw.properties || []).map(row => ({...row,op:({isset:"set",missing:"unset"})[row.op] || row.op}))};
}
function migrateSettings(raw, isFolder) {
  if (!raw || raw.settings || !Array.isArray(raw.favorites) || !Array.isArray(raw.collections) || typeof raw.startupPage !== "string") return null;
  const keys = ["folderLayout","iconSize","cardSize","skin","colorStyle","textSize","folderIconStyle","folderIconColorMode","folderIconColor","showItemMenuButton","showEmptyFolders","hideNavigatorFiles","hideAttachmentFolders","hideWebviewsFolders","visibleExtensions","excludedFolders","excludedFolderNames","excludedFileNames","sortBy","sortDirection","updateDelay","itemColors","openOnMobile","openOnDesktop"];
  const settings = Object.fromEntries(keys.filter(key => raw[key] !== undefined).map(key => [key,raw[key]]));
  const favorites = raw.favorites.filter(path => typeof path === "string");
  settings.workbenchFolders = favorites.filter(isFolder);
  settings.workbenchPinned = favorites.filter(path => !isFolder(path));
  settings.collections = raw.collections.map(c => ({...c,filter:legacyFilter(c.filter)}));
  settings.startPage = raw.startupPage;
  settings.lastMobileEntry = legacyPage(raw.lastPage);
  settings.mobileLegacyMigration = {from:"1.0.0",revision:1};
  return settings;
}
module.exports = {migrateSettings,legacyPage};

return module.exports; })();

const mobileFilter = (() => { const module = { exports: {} }; const exports = module.exports;
"use strict";
const OPS = ["equals", "contains", "not-equals", "set", "unset"];
const tagName = value => String(value).trim().replace(/^#+/, "").toLocaleLowerCase();
const inFolder = (path, folder, recursive = true) => !folder || (recursive ? path.startsWith(folder + "/") : path.slice(0, path.lastIndexOf("/")) === folder);
const validFolder = value => typeof value === "string" && !value.startsWith("/") && !/[\\\u0000-\u001f]/.test(value) && (!value || value.split("/").every(part => part && part !== "." && part !== ".."));
function normalizeFilter(raw = {}) {
  raw = raw && typeof raw === "object" ? raw : {};
  return {
    tags: [...new Set((Array.isArray(raw.tags) ? raw.tags : []).filter(x => typeof x === "string").map(tagName).filter(Boolean))],
    match: raw.match === "any" ? "any" : "all",
    status: ["string", "number", "boolean"].includes(typeof raw.status) ? raw.status : "",
    folder: typeof raw.folder === "string" ? raw.folder.replace(/\/$/, "") : "",
    includeSubfolders: raw.includeSubfolders !== false,
    properties: (Array.isArray(raw.properties) ? raw.properties : []).filter(row => row && typeof row.key === "string" && row.key.trim() && OPS.includes(row.op)).map(row => ({key: row.key.trim(), op: row.op, value: row.value ?? ""}))
  };
}
function tagsFor(cache) {
  const fm = cache?.frontmatter || {}, raw = Array.isArray(fm.tags) ? fm.tags : typeof fm.tags === "string" ? fm.tags.split(/[\s,，]+/) : [];
  return [...new Set([...raw, ...(cache?.tags || []).map(item => item.tag)].filter(x => typeof x === "string").map(tagName).filter(Boolean))];
}
const isSet = value => value !== undefined && value !== null && value !== "" && (!Array.isArray(value) || value.length > 0);
const equals = (left, right) => typeof left === typeof right && left === right;
function propertyMatches(value, op, expected) {
  if (op === "set") return isSet(value);
  if (op === "unset") return !isSet(value);
  const same = Array.isArray(value) ? value.some(item => equals(item, expected)) : equals(value, expected);
  if (op === "equals") return same;
  if (op === "not-equals") return !same;
  if (op === "contains") return Array.isArray(value) ? same : typeof value === "string" && typeof expected === "string" && value.includes(expected);
  return false;
}
function matches(file, cache, input) {
  const filter = normalizeFilter(input);
  if (!validFolder(filter.folder) || !inFolder(file.path, filter.folder, filter.includeSubfolders)) return false;
  const constrained = filter.tags.length || filter.status !== "" || filter.properties.length;
  if (!constrained) return true;
  if (file.extension !== "md") return false;
  const fm = cache?.frontmatter || {}, tags = tagsFor(cache);
  if (filter.tags.length) {
    const hit = tag => tags.some(candidate => candidate === tag || candidate.startsWith(tag + "/"));
    if (!(filter.match === "any" ? filter.tags.some(hit) : filter.tags.every(hit))) return false;
  }
  if (filter.status !== "" && !propertyMatches(fm.status, "equals", filter.status)) return false;
  return filter.properties.every(row => propertyMatches(Object.hasOwn(fm, row.key) ? fm[row.key] : undefined, row.op, row.value));
}
function candidates(files, metadata) {
  const tags = new Set(), properties = new Map();
  for (const file of files) {
    if (file.extension !== "md") continue;
    const cache = metadata.getFileCache(file);
    tagsFor(cache).forEach(tag => tags.add(tag));
    for (const [key, raw] of Object.entries(cache?.frontmatter || {})) {
      if (["position", "mobileNavigatorPages", "mobileNavigatorPageVersion", "autoNavigatorPages", "navigatorCards"].includes(key)) continue;
      if (!properties.has(key)) properties.set(key, new Map());
      for (const value of Array.isArray(raw) ? raw : [raw]) if (["string", "number", "boolean"].includes(typeof value)) properties.get(key).set(JSON.stringify(value), value);
    }
  }
  return {tags: [...tags].sort(), properties};
}
function typedValue(text, values = []) {
  const found = values.filter(value => String(value) === text);
  if (found.length === 1) return found[0];
  // Quotes explicitly select a string when values of multiple types coexist.
  try { const value = JSON.parse(text); if (["string", "number", "boolean"].includes(typeof value)) return value; } catch {}
  return text;
}
function summary(input) {
  const f = normalizeFilter(input), labels = f.tags.map(tag => "#" + tag);
  if (f.tags.length > 1) labels.push(f.match === "any" ? "任一标签" : "全部标签");
  if (f.status !== "") labels.push("status: " + f.status);
  const ops = {equals: "=", contains: "包含", "not-equals": "≠", set: "已设置", unset: "未设置"};
  f.properties.forEach(row => labels.push(`${row.key} ${ops[row.op]}${["set", "unset"].includes(row.op) ? "" : " " + row.value}`));
  if (f.folder) labels.push(f.folder + (f.includeSubfolders ? "（含子目录）" : "（本层）"));
  return labels.join(" · ") || "全部可见文件";
}
module.exports = {OPS, normalizeFilter, matches, candidates, typedValue, summary, tagsFor, propertyMatches, inFolder, validFolder};

return module.exports; })();

const mobileService = (() => { const module = { exports: {} }; const exports = module.exports;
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

return module.exports; })();

const navigatorCardsUpdater = (() => { const module = { exports: {} }; const exports = module.exports;
"use strict";
const { requestUrl, requireApiVersion } = require("obsidian");
const BUILTIN_READ_CREDENTIAL = Object.freeze({ repository: "ZhaoFeng521/mobile-navigator", token: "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" });
const FILES = ["main.js", "styles.css", "manifest.json"];
const VERSION = /^(?:v)?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
function versionParts(value) {
  const match = typeof value === "string" && value.trim().match(VERSION);
  if (!match) throw new Error("版本号需为 x.y.z，例如 1.2.1");
  return match.slice(1).map(Number);
}
function compareVersions(a, b) {
  const left = versionParts(a), right = versionParts(b);
  for (let i = 0; i < 3; i++) if (left[i] !== right[i]) return left[i] > right[i] ? 1 : -1;
  return 0;
}
function repositoryName(input) {
  const value = String(input || "").trim().replace(/^https:\/\/github\.com\//i, "").replace(/\/$/, "").replace(/\.git$/, "");
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})\/[A-Za-z0-9_.-]+$/.test(value) || [".", ".."].includes(value.split("/")[1])) throw new Error("请填写 GitHub 用户名/仓库名，或对应的仓库链接");
  return value;
}
function assetAddress(asset, repository, authenticated = false) {
  if (!asset || !FILES.includes(asset.name)) throw new Error("Release 缺少插件安装文件");
  if (authenticated) {
    const prefix = `https://api.github.com/repos/${repository}/releases/assets/`;
    if (typeof asset.url !== "string" || !asset.url.toLowerCase().startsWith(prefix.toLowerCase()) || !/^\d+$/.test(asset.url.slice(prefix.length))) throw new Error("私有安装文件必须使用所选仓库的 GitHub API 下载地址");
    if (asset.size > 8 * 1024 * 1024) throw new Error(`${asset.name} 超过 8 MB，无法安装`);
    return asset.url;
  }
  let url;
  try { url = new URL(asset.browser_download_url); } catch { throw new Error("Release 的下载地址无效"); }
  const prefix = `/${repository}/releases/download/`.toLowerCase();
  if (url.protocol !== "https:" || url.hostname !== "github.com" || url.username || url.password || !url.pathname.toLowerCase().startsWith(prefix) || decodeURIComponent(url.pathname.split("/").at(-1)) !== asset.name) throw new Error("安装文件必须来自所选 GitHub 仓库的 Release");
  if (asset.size > 8 * 1024 * 1024) throw new Error(`${asset.name} 超过 8 MB，无法安装`);
  return url.href;
}
class GithubUpdater {
  constructor(plugin, request = requestUrl, compatible = requireApiVersion, builtinCredential = BUILTIN_READ_CREDENTIAL) {
    this.plugin = plugin; this.request = request; this.compatible = compatible;
    this.builtinCredential = builtinCredential;
    this.checking = false; this.installing = false;
  }
  async saveCredential(repository, token) {
    if (this.checking || this.installing) throw new Error("正在检查或安装更新，请稍候再保存令牌");
    const value = String(token || "").trim();
    if (!value || /\s/.test(value) || value.length > 4096) throw new Error("请输入有效的 GitHub 令牌");
    await this.persistCredential({ repository: repositoryName(repository), token: value });
  }
  async persistCredential(credential) {
    const root = this.plugin.manifest.dir || `${this.plugin.app.vault.configDir || ".obsidian"}/plugins/${this.plugin.manifest.id}`;
    await this.plugin.app.vault.adapter.write(`${root}/.update-auth.json`, JSON.stringify(credential));
    this.credentialPromise = null;
  }
  async activate(repository, token) {
    if (this.checking || this.installing) throw new Error("正在检查或安装更新，请稍候再激活。");
    const selected = repositoryName(repository);
    let value = String(token || "").trim();
    if (!value) {
      const existing = await this.credential();
      if (existing?.repository.toLowerCase() === selected.toLowerCase()) value = existing.token;
    }
    if (!value || /\s/.test(value) || value.length > 4096) throw new Error("请输入有效的 GitHub Token 密钥。");
    if (this.checking || this.installing) throw new Error("正在检查或安装更新，请稍候再激活。");
    this.checking = true;
    try {
      const credential = { repository: selected, token: value };
      // Verify the supplied key in memory. Failed activation never overwrites
      // a working key, and even same-version releases must validate the manifest.
      const response = await this.download(`https://api.github.com/repos/${selected}/releases/latest`, true, credential);
      const release = response.json;
      if (release?.draft || release?.prerelease || !release?.tag_name) throw new Error("暂时无法验证更新服务，请稍后重试。");
      versionParts(release.tag_name);
      for (const name of FILES) assetAddress(release.assets?.find(asset => asset.name === name && asset.state === "uploaded"), selected, true);
      const asset = release.assets.find(asset => asset.name === "manifest.json");
      const manifestResponse = await this.download(assetAddress(asset, selected, true), false, credential);
      await this.verify(asset, manifestResponse);
      this.validateManifest(JSON.parse(manifestResponse.text), release.tag_name);
      credential.activatedAt = Date.now();
      await this.persistCredential(credential);
      return { activatedAt: credential.activatedAt };
    } finally { this.checking = false; }
  }
  builtInCredential() {
    const value = this.builtinCredential;
    return value?.repository?.toLowerCase() === repositoryName(this.plugin.settings.updateRepository).toLowerCase() ? {...value,activatedAt:null} : null;
  }
  async credential() {
    if (!this.credentialPromise) this.credentialPromise = (async () => {
      const { manifest, app } = this.plugin, adapter = app.vault.adapter;
      const root = manifest.dir || `${app.vault.configDir || ".obsidian"}/plugins/${manifest.id}`;
      const path = `${root}/.update-auth.json`;
      if (!await adapter.exists(path)) return this.builtInCredential();
      try {
        const data = JSON.parse(await adapter.read(path));
        if (typeof data.token !== "string" || !data.token.trim()) return this.builtInCredential();
        return { repository: repositoryName(data.repository), token: data.token.trim(), activatedAt: Number.isFinite(data.activatedAt) && data.activatedAt > 0 ? data.activatedAt : null };
      } catch { throw new Error("本地更新认证配置无效，请在插件更新设置中重新保存令牌"); }
    })();
    return this.credentialPromise;
  }
  async authenticationReady(repository) {
    const credential = await this.credential();
    return !!credential && credential.repository.toLowerCase() === repository.toLowerCase();
  }
  async installedAt() {
    const { manifest, app } = this.plugin;
    const root = manifest.dir || `${app.vault.configDir || ".obsidian"}/plugins/${manifest.id}`;
    try {
      const installed = JSON.parse(await app.vault.adapter.read(`${root}/manifest.json`));
      return installed.version === manifest.version && Number.isFinite(installed.updatedAt) && installed.updatedAt > 0 ? installed.updatedAt : null;
    } catch { return null; }
  }
  async assetDownload(asset, repository) {
    return this.download(assetAddress(asset, repository, await this.authenticationReady(repository)));
  }
  async download(url, json = false, credentialOverride = undefined) {
    let timer;
    try {
      const headers = { Accept: json ? "application/vnd.github+json" : "application/octet-stream" };
      const credential = credentialOverride === undefined ? await this.credential() : credentialOverride;
      if (credential) {
        const prefix = `https://api.github.com/repos/${credential.repository}/`.toLowerCase();
        if (url.toLowerCase().startsWith(prefix)) { headers.Authorization = `Bearer ${credential.token}`; headers["X-GitHub-Api-Version"] = "2022-11-28"; }
      }
      const result = await Promise.race([this.request({ url, headers, throw: false }), new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("连接 GitHub 超时，请稍后重试")), 20000); })]);
      if (result.status === 404) throw new Error("暂无可用的正式 Release 或安装文件；本地测试版发布到 GitHub 后即可更新。也请检查仓库地址和读取权限。");
      if (result.status === 401) throw new Error("GitHub 认证已失效，请在插件更新设置中更换令牌");
      if ([403, 429].includes(result.status)) {
        const headers = Object.fromEntries(Object.entries(result.headers || {}).map(([key,value]) => [key.toLowerCase(),String(value)]));
        const message = result.json?.message || "";
        if (/resource not accessible|permission|forbidden/i.test(message) && !/rate limit/i.test(message)) throw new Error("GitHub 拒绝访问：更新密钥可能没有此仓库的读取权限。");
        const reset = Number(headers["x-ratelimit-reset"]);
        const suffix = headers["x-ratelimit-remaining"] === "0" && reset > 0 ? `，预计 ${new Date(reset * 1000).toLocaleTimeString()} 恢复` : headers["retry-after"] ? `，请等待 ${headers["retry-after"]} 秒` : "，请稍后重试";
        throw new Error("GitHub 请求受限" + suffix);
      }
      if (result.status !== 200) throw new Error(`GitHub 下载失败（${result.status}）`);
      if (result.text.length > 8 * 1024 * 1024) throw new Error("下载内容过大，已取消");
      return result;
    } finally { clearTimeout(timer); }
  }
  validateManifest(manifest, releaseVersion) {
    if (manifest?.id !== this.plugin.manifest.id) throw new Error("在线插件 ID 与当前插件不一致，已取消更新");
    if (compareVersions(manifest.version, releaseVersion) !== 0 || !/^\d+\.\d+\.\d+$/.test(manifest.version)) throw new Error("Release 标签与 manifest.json 的版本不一致");
    if (typeof manifest.minAppVersion !== "string" || !this.compatible?.(manifest.minAppVersion)) throw new Error(`此版本需要 Obsidian ${manifest.minAppVersion || "更新版本"} 或更高版本`);
    if (this.plugin.app.isMobile && manifest.isDesktopOnly === true) throw new Error("此版本仅支持电脑，不能安装到手机");
    if (!manifest.name || !manifest.author || typeof manifest.description !== "string") throw new Error("在线 manifest.json 缺少必要信息");
  }
  async verify(asset, response) {
    if (!asset.digest) return;
    if (!/^sha256:[0-9a-f]{64}$/i.test(asset.digest)) throw new Error(`${asset.name} 的校验信息无效`);
    if (!globalThis.crypto?.subtle || !response.arrayBuffer) throw new Error("当前环境无法校验下载文件，请更新 Obsidian 后重试");
    const hash = await crypto.subtle.digest("SHA-256", response.arrayBuffer);
    const actual = [...new Uint8Array(hash)].map(byte => byte.toString(16).padStart(2, "0")).join("");
    if (actual !== asset.digest.slice(7).toLowerCase()) throw new Error(`${asset.name} 校验失败，已取消更新`);
  }
  async listVersions() {
    if (this.checking || this.installing) throw new Error("正在检查或安装更新，请稍候");
    this.checking = true;
    try {
      const repository = repositoryName(this.plugin.settings.updateRepository), versions = new Map();
      const authenticated = await this.authenticationReady(repository);
      for (let page = 1; page <= 10; page++) {
        const response = await this.download(`https://api.github.com/repos/${repository}/releases?per_page=100&page=${page}`, true);
        if (!Array.isArray(response.json)) throw new Error("版本列表无效，请稍后重试");
        for (const release of response.json) {
          if (release.draft || release.prerelease || !VERSION.test(release.tag_name)) continue;
          try {
            for (const name of FILES) assetAddress(release.assets?.find(item => item.name === name && item.state === "uploaded"), repository, authenticated);
            const version = release.tag_name.replace(/^v/, "");
            if (!versions.has(version)) versions.set(version, { version, tag: release.tag_name });
          } catch { /* Incomplete releases cannot be installed. */ }
        }
        if (response.json.length < 100) break;
      }
      return [...versions.values()].sort((a, b) => compareVersions(b.version, a.version));
    } finally { this.checking = false; }
  }
  async check(tag = null) {
    if (this.checking || this.installing) throw new Error("正在检查或安装更新，请稍候");
    this.checking = true;
    try {
      const repository = repositoryName(this.plugin.settings.updateRepository);
      const selected = tag !== null;
      if (selected) versionParts(tag);
      const response = await this.download(`https://api.github.com/repos/${repository}/releases/${selected ? "tags/" + encodeURIComponent(tag) : "latest"}`, true);
      const release = response.json;
      if (release?.draft || release?.prerelease || !release?.tag_name) throw new Error("暂时没有可用的正式 Release");
      versionParts(release.tag_name);
      if (selected && compareVersions(tag, release.tag_name) !== 0) throw new Error("返回的版本与所选版本不一致");
      const difference = compareVersions(release.tag_name, this.plugin.manifest.version);
      const result = { repository, current: this.plugin.manifest.version, latest: release.tag_name.replace(/^v/, ""), notes: typeof release.body === "string" ? release.body : "", newer: difference > 0, selected, downgrade: difference < 0, installable: selected || difference > 0, assets: {}, blocked: "", manifest: null };
      if (!result.installable) return Object.freeze(result);
      try {
        const authenticated = await this.authenticationReady(repository);
        for (const name of FILES) { const asset = release.assets?.find(item => item.name === name && item.state === "uploaded"); assetAddress(asset, repository, authenticated); result.assets[name] = asset; }
        const downloaded = await this.assetDownload(result.assets["manifest.json"], repository);
        await this.verify(result.assets["manifest.json"], downloaded);
        result.manifest = JSON.parse(downloaded.text);
        this.validateManifest(result.manifest, result.latest);
      } catch (error) { result.blocked = error.message; }
      return Object.freeze(result);
    } finally { this.checking = false; }
  }
  async install(candidate, progress = () => {}) {
    if (this.installing || this.checking) throw new Error("已有更新任务正在执行");
    if ((!candidate.newer && !candidate.selected) || candidate.blocked) throw new Error(candidate.blocked || "请先选择并检查要安装的版本");
    if (repositoryName(this.plugin.settings.updateRepository) !== candidate.repository) throw new Error("更新来源已改变，请重新检查更新");
    this.installing = true;
    const { app, manifest } = this.plugin, adapter = app.vault.adapter;
    const root = manifest.dir || `${app.vault.configDir || ".obsidian"}/plugins/${manifest.id}`;
    const backup = `${root}/update-backups/${manifest.version}-${Date.now()}`;
    const originals = new Map(), changed = [];
    let reloadStarted = false;
    try {
      const downloaded = {};
      // Finish downloading and validating everything before touching local files.
      for (const name of FILES) {
        progress(`下载 ${name}…`);
        const asset = candidate.assets[name], response = await this.assetDownload(asset, candidate.repository);
        await this.verify(asset, response);
        downloaded[name] = response.text;
      }
      const online = JSON.parse(downloaded["manifest.json"]);
      this.validateManifest(online, candidate.latest);
      if (!candidate.selected && compareVersions(online.version, manifest.version) <= 0) throw new Error("在线版本不高于当前版本，已取消安装");
      // Historical releases keep their original code, while the installed
      // plugin retains the current product name and author after a rollback.
      online.name = manifest.name; online.author = manifest.author;
      // Keep the installation time with the manifest, so failed writes or
      // reloads restore the original version and its timestamp together.
      online.updatedAt = Date.now();
      downloaded["manifest.json"] = JSON.stringify(online, null, 2) + "\n";
      if (!downloaded["main.js"].trim() || !downloaded["styles.css"].trim()) throw new Error("安装文件为空，已取消更新");
      new Function("require", "module", "exports", downloaded["main.js"]); // Parse only; never execute downloaded code during validation.
      progress("备份当前版本…");
      const parent = `${root}/update-backups`;
      if (!await adapter.exists(parent)) await adapter.mkdir(parent);
      await adapter.mkdir(backup);
      for (const name of FILES) {
        const path = `${root}/${name}`;
        const value = await adapter.exists(path) ? await adapter.read(path) : null;
        originals.set(name, value);
        if (value !== null) await adapter.write(`${backup}/${name}`, value);
      }
      if (this.plugin.cardsUnloaded) throw new Error("插件已停用，请重新启用后再更新");
      progress("安装更新…");
      await this.plugin.workQueue; await this.plugin.settingsSaveQueue;
      for (const name of FILES) { changed.push(name); await adapter.write(`${root}/${name}`, downloaded[name]); }
      const manager = app.plugins;
      if (!["unloadPlugin", "loadManifests", "loadPlugin"].every(key => typeof manager?.[key] === "function")) return { version: online.version, backup, restartRequired: true };
      progress("重新加载插件…"); reloadStarted = true;
      await manager.unloadPlugin(manifest.id);
      await manager.loadManifests();
      await manager.loadPlugin(manifest.id);
      if (manager.plugins?.[manifest.id]?.manifest.version !== online.version) throw new Error("新版插件加载失败");
      return { version: online.version, backup, restartRequired: false };
    } catch (error) {
      const failures = [];
      // A partially failed write can also change its file, so it is included.
      for (const name of changed.reverse()) {
        try { const value = originals.get(name); if (value === null) { if (await adapter.exists(`${root}/${name}`)) await adapter.remove(`${root}/${name}`); } else await adapter.write(`${root}/${name}`, value); }
        catch { failures.push(name); }
      }
      if (reloadStarted && !failures.length) {
        try { await app.plugins.unloadPlugin(manifest.id); await app.plugins.loadManifests(); await app.plugins.loadPlugin(manifest.id); }
        catch { failures.push("旧版本重新加载"); }
      }
      if (failures.length) throw new Error(`更新失败：${error.message}。恢复未完成：${failures.join("、")}。备份位置：${backup}`);
      throw new Error(`更新失败：${error.message}${changed.length ? "；已恢复原版本" : ""}`);
    } finally { this.installing = false; }
  }
}
module.exports = { GithubUpdater, compareVersions, repositoryName };

return module.exports; })();

const navigatorFilePreviews = (() => { const module = { exports: {} }; const exports = module.exports;
"use strict";
const { loadPdfJs } = require("obsidian");
const escapeSvg = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const cleanText = value => String(value ?? "").replace(/!\[\[[^\]]*\]\]/g, "").replace(/^\s*>\s?/gm, "").replace(/[#*_`]/g, "").replace(/\s+/g," ").trim();
const PALETTE = {1:"#f5c5c5",2:"#f6d3b0",3:"#f4e5ad",4:"#c9e2c9",5:"#c4deef",6:"#dbceee"};
function canvasPreview(content) {
 const data=JSON.parse(content);if(!data||typeof data!=="object"||Array.isArray(data))throw new Error("Invalid Canvas");
 const all=Array.isArray(data.nodes)?data.nodes:[], edges=Array.isArray(data.edges)?data.edges:[];
 const nodes=all.filter(n=>n&&[n.x,n.y,n.width,n.height].every(Number.isFinite)&&n.width>0&&n.height>0).slice(0,200);
 const labels=all.slice(0,200).map(n=>cleanText(n?.text||n?.label||n?.file?.split('/').pop()||n?.url)).filter(Boolean);
 const text=labels.length?labels.join("\n").slice(0,1100):"Canvas";
 if(!nodes.length)return {thumbnail:"",text};
 const x=Math.min(...nodes.map(n=>n.x))-20,y=Math.min(...nodes.map(n=>n.y))-20;
 const w=Math.max(...nodes.map(n=>n.x+n.width))-x+20,h=Math.max(...nodes.map(n=>n.y+n.height))-y+20;
 const map=new Map(nodes.map(n=>[n.id,n]));const point=(n,side)=>side==='left'?[n.x,n.y+n.height/2]:side==='right'?[n.x+n.width,n.y+n.height/2]:side==='top'?[n.x+n.width/2,n.y]:[n.x+n.width/2,n.y+n.height];
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="640" height="480"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f4f6f5"/>`;
 for(const e of edges.slice(0,400)){const a=map.get(e?.fromNode),b=map.get(e?.toNode);if(!a||!b)continue;const [ax,ay]=point(a,e.fromSide),[bx,by]=point(b,e.toSide);svg+=`<path d="M${ax} ${ay} L${bx} ${by}" fill="none" stroke="#8c9d94" stroke-width="3"/>`;}
 for(const n of nodes){const label=cleanText(n.text||n.label||n.file?.split('/').pop()||n.url||""),color=PALETTE[n.color]||(/^#[a-fA-F0-9]{6}$/.test(n.color||"")?n.color:"#ffffff");const font=Math.min(22,Math.max(12,n.width/18)),chars=Math.max(2,Math.floor((n.width-24)/font));svg+=`<rect x="${n.x}" y="${n.y}" width="${n.width}" height="${n.height}" rx="8" fill="${color}" fill-opacity="${n.type==='group'?'.35':'1'}" stroke="#84958b" stroke-width="2"/>`;for(let line=0;line<Math.min(4,Math.floor((n.height-16)/(font*1.4)));line++){const part=Array.from(label).slice(line*chars,(line+1)*chars).join('');if(!part)break;svg+=`<text x="${n.x+12}" y="${n.y+font+12+line*font*1.4}" font-family="sans-serif" font-size="${font}" fill="#28382f">${escapeSvg(part)}</text>`;}}
 return {thumbnail:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg+'</svg>'),text};
}
class FilePreviewService {
 constructor(plugin){this.plugin=plugin;this.cache=new Map();this.queue=[];this.active=0;this.library=null;}
 entry(file){const signature=`${file.stat?.mtime}:${file.stat?.size}`,cached=this.cache.get(file.path);if(cached?.signature===signature){this.cache.delete(file.path);this.cache.set(file.path,cached);return cached;}const entry={signature,text:file.extension==='pdf'?'PDF':'Canvas · 画布预览加载中',thumbnail:'',ready:false};this.cache.set(file.path,entry);this.trimCache();return entry;}
 load(file,doc){const entry=this.entry(file);if(entry.pending)return entry.pending;if(entry.ready)return Promise.resolve(entry);entry.pending=new Promise(resolve=>{this.queue.push({file,doc,entry,resolve});this.pump();});return entry.pending;}
 pump(){while(this.active<2&&this.queue.length){const job=this.queue.shift();this.active++;this.generate(job.file,job.doc).then(result=>Object.assign(job.entry,result)).catch(error=>{job.entry.thumbnail='';job.entry.text=job.file.extension==='pdf'?(error?.name==='PasswordException'?'PDF · 需要密码，点击打开阅读':'PDF · 暂时无法生成预览，点击打开阅读'):'Canvas · 无法读取画布，点击打开查看';}).finally(()=>{job.entry.ready=true;job.resolve(job.entry);this.active--;this.trimCache();this.pump();});}}
 async generate(file,doc){if(this.plugin.cardsUnloaded)throw new Error('Unloaded');if(file.extension==='canvas'){if(file.stat?.size>4*1024*1024)return {thumbnail:'',text:'Canvas · 画布较大，点击打开查看'};return canvasPreview(await this.plugin.app.vault.cachedRead(file));}
  if(file.stat?.size>64*1024*1024)return {thumbnail:'',text:'PDF · 文件较大，点击打开阅读'};
  if(!this.library)this.library=(typeof loadPdfJs==='function'?loadPdfJs():Promise.resolve(doc.defaultView.pdfjsLib)).catch(error=>{this.library=null;throw error;});
  const library=await this.library;if(!library?.getDocument)throw new Error('PDF renderer unavailable');
  const bytes=new Uint8Array(await this.plugin.app.vault.readBinary(file));let task,pdf;
  try{task=library.getDocument({data:bytes,isEvalSupported:false});task.onPassword=()=>{task.passwordRequired=true;task.destroy();};pdf=await task.promise;if(this.plugin.cardsUnloaded)throw new Error('Unloaded');const page=await pdf.getPage(1),original=page.getViewport({scale:1}),scale=Math.min(640/original.width,900/original.height),viewport=page.getViewport({scale});const canvas=doc.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);const context=canvas.getContext('2d');await page.render({canvasContext:context,viewport,background:'#ffffff'}).promise;const thumbnail=canvas.toDataURL('image/png');canvas.width=canvas.height=0;return {thumbnail,text:`PDF · ${pdf.numPages} 页`};}
  catch(error){if(task?.passwordRequired)error.name='PasswordException';throw error;}
  finally{if(pdf)await pdf.destroy();else if(task)await task.destroy();}
 }
 trimCache(){for(const [path,value] of this.cache){if(this.cache.size<=48)break;if(value.ready)this.cache.delete(path);}}
 clear(){this.cache.clear();}
}
module.exports={FilePreviewService,canvasPreview};

return module.exports; })();

const navigatorCardsExtension = (() => { const module = { exports: {} }; const exports = module.exports;
"use strict";

// Local extension of Auto Navigator Pages 0.1.3. The managed-page marker stays
// compatible so existing navigator pages can be displayed, updated and removed.
const { ItemView, MarkdownRenderChild, Modal, Notice, Setting, TFile, TFolder, setIcon, Platform, parseYaml, stringifyYaml } = require("obsidian");
const VIEW_TYPE = "mobile-navigator-view";
const DEFAULTS = { showEmptyFolders: true, hideNavigatorFiles: true, hideAttachmentFolders: true, hideWebviewsFolders: true, visibleExtensions: ["md", "canvas", "pdf"], cardNavigation: true, navigatorAsHomepage: true, openFilesInBackground: false, folderLayout: "vertical", iconSize: "medium", cardSize: "medium", skin: "soft", navigationWidth: 100, folderIconStyle: "flat", folderIconColorMode: "theme", folderIconColor: "#7e9caf", textSize: 100, mobileChrome: "floating", showItemMenuButton: true, itemColors: {}, colorFilter: "", sortBy: "modified", sortDirection: "desc", updateDelay: 250, updateRepository: "ZhaoFeng521/mobile-navigator" };
const MOBILE_CHROME_MODES = [["hidden", "始终隐藏"], ["visible", "始终显示"], ["floating", "浮动（跟随 Obsidian）"]];
const SKINS = [["paper", "纸页书架"], ["round", "轻盈圆角"], ["gallery", "无框画廊"], ["soft", "柔和圆润"], ["theme", "经典布局"]];
const COLOR_STYLES = [["theme", "跟随 Obsidian"]];
const MULTICOLOR_STYLES = new Set();
function normalizeAppearance(settings) {
  if (!SKINS.some(([id])=>id===settings.skin)) settings.skin = "soft";
  settings.colorStyle = "theme";
  if (!FOLDER_ICON_STYLES.some(([id])=>id===settings.folderIconStyle)) settings.folderIconStyle = "flat";
  settings.folderIconColorMode = "theme";
  settings.colorFilter = "";
}
function applyAppearance(container, settings) {
  container.classList.add("mn-appearance");
  container.dataset.mnSkin = settings.skin;
  container.dataset.mnColor = settings.colorStyle;
}
function deviceProfile(app, doc, platform = Platform || {}, nav = doc.defaultView.navigator) {
  const classes = doc.body.classList;
  const ua = nav.userAgent || "";
  const desktop = platform.isDesktopApp === true;
  const mobile = !!(app.isMobile || platform.isMobileApp || platform.isMobile || classes.contains("is-mobile") || classes.contains("emulate-mobile"));
  const ios = mobile && !!(platform.isIosApp || classes.contains("is-ios") || /iPad|iPhone|iPod/i.test(ua) || nav.platform === "MacIntel" && nav.maxTouchPoints > 1);
  const android = mobile && !!(platform.isAndroidApp || classes.contains("is-android") || /Android/i.test(ua));
  // iPadOS may present a Mac UA and use phone layout in Split View. Device
  // identity stays separate from the host's current available-screen layout.
  const emulated = classes.contains("emulate-mobile");
  const ipad = ios && (/iPad/i.test(ua) || nav.platform === "MacIntel" && nav.maxTouchPoints > 1 || platform.isTablet || classes.contains("is-tablet"));
  const tablet = mobile && (emulated ? classes.contains("is-tablet") : !!(ipad || platform.isTablet || classes.contains("is-tablet") || android && /Android/i.test(ua) && !/Mobile/i.test(ua)));
  const os = ios ? "ios" : android ? "android" : mobile ? "mobile" : platform.isWin ? "windows" : platform.isLinux ? "linux" : platform.isMacOS ? "macos" : "desktop";
  const device = mobile ? ios ? tablet ? "ipad" : "iphone" : android ? tablet ? "android-tablet" : "android-phone" : tablet ? "tablet" : "phone" : "desktop";
  return { device, os, mobile, tablet };
}
function applyDeviceProfile(el, app) {
  const profile = deviceProfile(app, el.ownerDocument);
  el.dataset.mnDevice = profile.device;
  el.dataset.mnOs = profile.os;
  el.dataset.mnForm = profile.tablet ? "tablet" : profile.mobile ? "phone" : "desktop";
  return profile;
}
const FILE_TYPES = [
  ["md", "Markdown · MD"], ["canvas", "Canvas"], ["pdf", "PDF"], ["base", "Bases · BASE"], ["excalidraw", "Excalidraw"],
  ...["png", "jpg", "jpeg", "webp", "gif", "svg", "bmp", "avif", "mp3", "wav", "m4a", "ogg", "flac", "webm", "3gp", "mp4", "mkv", "mov", "ogv", "txt"].map(extension => [extension, extension.toUpperCase()])
];
const ICON_SIZES = [["large", "大"], ["medium", "中"], ["small", "小"]];
const VIEW_LAYOUTS = [["horizontal", "图标视图", "layout-grid"], ["vertical", "列表视图", "list"], ["cards", "卡片视图", "panels-top-left"]];
const FOLDER_ICON_STYLES = [["flat", "平面"], ["outline", "线框"], ["rounded", "圆润"], ["duotone", "双色"], ["layered", "叠层"], ["soft", "柔光"], ["3d", "立体"], ["glass", "玻璃"]];
const validFolderColor = color => typeof color === "string" && /^#[0-9a-f]{6}$/i.test(color);
function applyFolderColor(container) {
  container.style.setProperty("--mn-folder-color", "var(--interactive-accent)");
}
function folderPaletteSlots(folders) {
  // Sort by path so changing the display order does not recolor siblings.
  // Resolve collisions across ten muted colors before reusing a color.
  const slots = new Map(), used = new Set();
  for (const folder of [...folders].sort((a, b) => a.absPath < b.absPath ? -1 : a.absPath > b.absPath ? 1 : 0)) {
    let hash = 0;
    for (const char of folder.absPath) hash = (Math.imul(hash, 31) + char.codePointAt(0)) >>> 0;
    let slot = hash % 10;
    if (used.size === 10) used.clear();
    while (used.has(slot)) slot = (slot + 1) % 10;
    used.add(slot); slots.set(folder.absPath, slot);
  }
  return slots;
}

// Original vector designs share one canvas and a consistent visual footprint.
// Colors resolve through currentColor, including gradients, so a theme change
// updates existing icons immediately without rebuilding images or reading files.
let folderGlyphSequence = 0;
function folderGlyph(parent, style) {
  const doc = parent.ownerDocument, ns = "http://www.w3.org/2000/svg";
  const add = (tag, attrs, target) => {
    const node = doc.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    target.appendChild(node); return node;
  };
  const svg = add("svg", { viewBox: "0 0 64 64", class: "mn-folder-glyph", "data-style": style, "aria-hidden": "true", focusable: "false", fill: "none" }, parent);
  const draw = (d, attrs = {}) => add("path", { d, ...attrs }, svg);
  const body = "M5 20a7 7 0 0 1 7-7h12a6 6 0 0 1 4.5 2l4 4H52a7 7 0 0 1 7 7v21a7 7 0 0 1-7 7H12a7 7 0 0 1-7-7Z";
  const front = "M5 27a6 6 0 0 1 6-6h42a6 6 0 0 1 6 6v20a7 7 0 0 1-7 7H12a7 7 0 0 1-7-7Z";
  const gradient = stops => {
    const id = `mn-folder-shade-${++folderGlyphSequence}`;
    const defs = add("defs", {}, svg);
    const paint = add("linearGradient", { id, x1: "0", y1: "0", x2: "0.3", y2: "1" }, defs);
    for (const [offset, color, opacity] of stops) add("stop", { offset, "stop-color": color, "stop-opacity": opacity }, paint);
    return `url(#${id})`;
  };
  switch (style) {
    case "outline":
      draw(body, { stroke: "currentColor", "stroke-width": 2.6, "stroke-linejoin": "round" });
      draw("M6.5 25h51", { stroke: "currentColor", "stroke-width": 2.6, "stroke-linecap": "round" });
      break;
    case "rounded":
      draw("M5 25c0-8 4-12 12-12h6c4 0 5 1 8 5l2 2h14c8 0 12 4 12 12v10c0 8-4 12-12 12H17C9 54 5 50 5 42Z", { fill: "currentColor" });
      draw("M12 27h40", { stroke: "white", "stroke-opacity": .28, "stroke-width": 2, "stroke-linecap": "round" });
      break;
    case "duotone":
      draw(body, { fill: "currentColor", opacity: .32 });
      draw(front, { fill: "currentColor" });
      draw("M15 44h13", { stroke: "white", "stroke-opacity": .75, "stroke-width": 3, "stroke-linecap": "round" });
      break;
    case "layered":
      draw(body, { fill: "currentColor", opacity: .65 });
      add("rect", { x: 11, y: 19, width: 42, height: 24, rx: 3, fill: "var(--background-primary)", stroke: "currentColor", "stroke-opacity": .25 }, svg);
      draw("M16 24h31M16 28h25", { stroke: "currentColor", "stroke-opacity": .28, "stroke-width": 1.5, "stroke-linecap": "round" });
      draw("M5 33a6 6 0 0 1 6-6h42a6 6 0 0 1 6 6v14a7 7 0 0 1-7 7H12a7 7 0 0 1-7-7Z", { fill: "currentColor" });
      break;
    case "soft":
      draw(body, { fill: "currentColor", opacity: .8 });
      draw(front, { fill: "currentColor" });
      draw(front, { fill: gradient([["0%", "white", .38], ["55%", "white", .05], ["100%", "black", .12]]) });
      draw("M12 23h40", { stroke: "white", "stroke-opacity": .35, "stroke-width": 1.4, "stroke-linecap": "round" });
      break;
    case "3d": {
      const face = "M5 31a5 5 0 0 1 5-5h38a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H12a7 7 0 0 1-7-7Z";
      draw(body, { fill: "currentColor" });
      draw("M54 27l5-3v23c0 4-3 7-7 7h-5l7-6Z", { fill: "black", opacity: .18 });
      draw("M10 26l7-5h36l-5 5Z", { fill: "white", opacity: .22 });
      draw(face, { fill: "currentColor" });
      draw(face, { fill: gradient([["0%", "white", .32], ["100%", "black", .18]]) });
      draw("M12 28h33", { stroke: "white", "stroke-opacity": .35, "stroke-width": 1.5, "stroke-linecap": "round" });
      break;
    }
    case "glass":
      draw(body, { fill: "currentColor", opacity: .32 });
      draw(front, { fill: "currentColor", "fill-opacity": .24, stroke: "currentColor", "stroke-opacity": .72, "stroke-width": 1.4 });
      draw(front, { fill: gradient([["0%", "white", .55], ["50%", "white", .1], ["100%", "currentColor", .24]]) });
      draw("M12 24h39M9 30v14", { stroke: "white", "stroke-opacity": .65, "stroke-width": 1.5, "stroke-linecap": "round" });
      break;
    default:
      draw(body, { fill: "currentColor", opacity: .75 });
      draw(front, { fill: "currentColor" });
  }
  return svg;
}
const SORT_LABELS = { name: "首字母", created: "创建时间", modified: "修改时间" };
const COLORS = {};
const QUICK_FILTERS = [["all", "所有"], ["recent", "最近"], ["md", "MD 文件"], ["pdf", "PDF 文件"], ["canvas", "Canvas 文件"], ...Object.entries(COLORS).map(([color, info]) => [color, info.label + "标记"])];
const RECENT_GROUPS = ["最近三天", "最近一周", "最近一个月"];

function recentBucket(timestamp, now) {
  const age = now - timestamp;
  if (!Number.isFinite(timestamp) || timestamp <= 0 || age < 0) return -1;
  return [3, 7, 30].findIndex(days => age <= days * 86400000);
}

function cssString(value) {
  return '"' + value.replace(/["\\\n\r\f]/g, char => "\\" + char.codePointAt(0).toString(16) + " ") + '"';
}
function plainPreview(markdown, limit = 180, multiline = false) {
  const text = markdown.slice(0, 12000).replace(/^\uFEFF/, "")
    .replace(/^---\s*\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "")
    .split(/^## (?:自动导航|Auto Navigator)\s*$/m)[0]
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^\s*(```|~~~)[\s\S]*?^\s*\1[^\n]*$/gm, "")
    .replace(/!\[\[[^\]]*\]\]|!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/^\s{0,3}\[[^\]]+\]:[^\n]*$/gm, "")
    .replace(/!\[[^\]]*\](?:\[[^\]]*\])?/g, "")
    .replace(/\[\[([^\]|]*)(?:\|([^\]]*))?\]\]/g, (_, target, label) => label || target)
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^[ \t]*(?:#{1,6}[ \t]+|>[ \t]*|[-*+][ \t]+(?:\[[ xX]\][ \t]*)?|\d+[.)][ \t]+)/gm, prefix => {
      if (!multiline) return "";
      const indent = " ".repeat(Math.min(8, (prefix.match(/^[ \t]*/)?.[0] || "").replace(/\t/g,"  ").length));
      const marker = prefix.trim();
      if (/\[[ xX]\]/.test(marker)) return indent + (/\[[xX]\]/.test(marker) ? "☑ " : "☐ ");
      if (/^[-*+]/.test(marker)) return indent + "• ";
      if (/^\d/.test(marker)) return indent + marker + " ";
      if (marker.startsWith('>')) return indent + "› ";
      return indent;
    })
    .replace(/<[^>]*>/g, "").replace(/[`*_~]/g, "")
    .replace(/\r\n?/g, "\n");
  return (multiline ? text.split("\n").map(line => { const indent = (line.match(/^[ \t]*/)?.[0] || "").replace(/\t/g,"  ").slice(0,8); return indent + line.trim().replace(/[ \t]+/g," "); }).join("\n").replace(/\n[ \t]+(?=\n|$)/g,"\n").replace(/\n{3,}/g, "\n\n") : text.replace(/\s+/g, " ")).trim().slice(0, limit);
}
function cardBodyPreview(preview, title) {
  if (!preview) return "";
  const lines = preview.split("\n");
  const normalize = value => plainPreview(value, 12000).normalize("NFKC").replace(/[ \t]+#+$/, "").replace(/\s+/g, " ").trim().toLocaleLowerCase();
  if (normalize(lines[0]) !== normalize(title)) return preview;
  lines.shift();
  if (/^[ \t]*(?:=+|-+)[ \t]*$/.test(lines[0] || "")) lines.shift();
  return lines.join("\n").trim();
}
// Extract image destinations in document order, excluding non-content examples.
// Resolve vault paths at render time so cached summaries do not retain stale URLs.
function previewImages(markdown) {
  const body = markdown.replace(/^\uFEFF/, "")
    .replace(/^---\s*\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^\s*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\s*\1\s*$/gm, "")
    .replace(/(`+)[^\n]*?\1/g, "");
  const references = new Map();
  const destination = value => {
    const trimmed = value.trim();
    if (trimmed.startsWith("<")) return trimmed.slice(1, trimmed.indexOf(">"));
    return trimmed.replace(/\s+["'][\s\S]*$/, "").replace(/\\([()\s])/g, "$1");
  };
  for (const match of body.matchAll(/^\s{0,3}\[([^\]]+)\]:\s*(.+)$/gm)) references.set(match[1].trim().toLowerCase(), destination(match[2]));
  const images = [];
  const tokens = /!\[\[([^\]]+)\]\]|!\[([^\]]*)\](?:\(((?:\\.|[^()\n]|\([^()\n]*\))*)\)|\[([^\]]*)\])?|<img\b[^>]*>/gi;
  for (const match of body.matchAll(tokens)) {
    let target;
    if (match[1] !== undefined) target = match[1].split("|")[0];
    else if (match[3] !== undefined) target = destination(match[3]);
    else if (match[2] !== undefined) target = references.get((match[4] || match[2]).trim().toLowerCase());
    else target = match[0].match(/\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/i)?.slice(1).find(Boolean);
    if (target) images.push(target.replace(/&amp;/g, "&"));
  }
  return images;
}
function imageSource(app, file, target) {
  if (/^https?:\/\//i.test(target)) return target;
  if (/^[a-z][a-z\d+.-]*:/i.test(target) || target.startsWith("//")) return null;
  let path = target.split("#")[0];
  try { path = decodeURIComponent(path); } catch { /* Literal percent in a vault name. */ }
  const image = app.metadataCache.getFirstLinkpathDest(path, file.path);
  if (!(image instanceof TFile) || !/^(png|jpe?g|gif|webp|svg|bmp|avif)$/i.test(image.extension)) return null;
  return app.vault.getResourcePath(image);
}
function colorDot(parent, color) {
  if (!COLORS[color]) return;
  const dot = element(parent, "span", `mn-tag-dot mn-tag-${color}`);
  dot.style.backgroundColor = COLORS[color].value;
  dot.setAttribute("aria-label", `${COLORS[color].label}标记`);
}
function cardColor(card, color) {
  if (!COLORS[color]) return;
  card.dataset.tag = color;
  card.style.setProperty("--mn-item-color", COLORS[color].value);
}

function updateFolderStats(node) {
  let fileCount = node.directNotes.length;
  let latestModified = 0;
  for (const file of node.directNotes) {
    const modified = file.stat?.mtime;
    if (Number.isFinite(modified) && modified > latestModified) latestModified = modified;
  }
  for (const folder of node.childFolders) {
    const stats = updateFolderStats(folder);
    fileCount += stats.fileCount;
    latestModified = Math.max(latestModified, stats.latestModified);
  }
  return node.fileStats = { fileCount, latestModified };
}

function monthDay(timestamp) {
  const date = new Date(timestamp);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function element(parent, tag, className, text) {
  const el = parent.ownerDocument.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  parent.appendChild(el);
  return el;
}
function button(parent, label, icon, callback, className = "") {
  const el = element(parent, "button", `mn-button ${className}`.trim());
  el.type = "button";
  // Match native icon-button semantics: tablet text-button padding must not
  // squeeze the empty swatch or SVG inside a compact fixed-width control.
  if (/\bmn-(?:(?:icon|swatch)-button|quick-color)\b/.test(className)) el.classList.add("clickable-icon");
  el.setAttribute("aria-label", label);
  el.title = label;
  if (icon) setIcon(element(el, "span", "mn-button-icon"), icon);
  element(el, "span", "mn-button-label", label);
  el.addEventListener("click", event => {
    try { Promise.resolve(callback(event)).catch(error => new Notice(`操作失败：${error.message}`)); }
    catch (error) { new Notice(`操作失败：${error.message}`); }
  });
  return el;
}

// HTML popovers allow a single row of actual color swatches on desktop and mobile.
class CardsPopover {
  constructor(plugin, anchor, label, event = null) {
    plugin.popover?.close(false);
    this.plugin = plugin; this.anchor = anchor;
    this.doc = anchor?.ownerDocument || event?.target?.ownerDocument || document;
    this.el = element(this.doc.body, "div", "mn-popover");
    applyAppearance(this.el, plugin.settings);
    applyDeviceProfile(this.el, plugin.app);
    this.el.setAttribute("role", "dialog"); this.el.setAttribute("aria-label", label);
    this.el.style.visibility = "hidden";
    this.event = event; plugin.popover = this;
  }
  pick(callback) { this.close(true); return callback(); }
  addItem(label, icon, selected, callback) {
    const item = button(this.el, label, icon, () => this.pick(callback), "mn-popover-item");
    if (selected !== null) item.setAttribute("aria-pressed", String(selected));
    if (selected) setIcon(element(item, "span", "mn-popover-check"), "check");
    return item;
  }
  separator() { element(this.el, "div", "mn-popover-separator"); }
  colors(selected, filter, callback) {
    const row = element(this.el, "div", "mn-swatch-row");
    row.setAttribute("role", "group"); row.setAttribute("aria-label", filter ? "颜色筛选" : "颜色标记");
    for (const [color, info] of Object.entries(COLORS)) {
      const swatch = button(row, `${info.label}${filter ? "筛选" : "标记"}`, null, () => this.pick(() => callback(selected === color ? "" : color)), "mn-swatch-button");
      swatch.removeAttribute("title"); swatch.querySelector(".mn-button-label").remove();
      swatch.setAttribute("aria-pressed", String(selected === color));
      const dot = element(swatch, "span", "mn-swatch");
      dot.style.backgroundColor = info.value;
      dot.setAttribute("aria-hidden", "true");
    }
    if (filter) {
      const all = button(row, "所有颜色标记", null, () => this.pick(() => callback(selected === "all" ? "" : "all")), "mn-swatch-button");
      all.removeAttribute("title"); all.querySelector(".mn-button-label").remove();
      all.setAttribute("aria-pressed", String(selected === "all"));
      const dots = element(all, "span", "mn-swatch-all");
      for (const color of Object.keys(COLORS)) colorDot(dots, color);
    }
    const clear = button(row, filter ? "取消颜色筛选" : "清除颜色标记", "x", () => this.pick(() => callback("")), "mn-swatch-button mn-swatch-clear");
    clear.removeAttribute("title"); clear.querySelector(".mn-button-label").remove();
  }
  show() {
    const win = this.doc.defaultView, rect = this.anchor?.getBoundingClientRect();
    const x = rect?.left ?? this.event?.clientX ?? 8, y = rect?.bottom ?? this.event?.clientY ?? 8;
    const bounds = this.el.getBoundingClientRect();
    const top = y + bounds.height + 8 > win.innerHeight ? (rect?.top ?? y) - bounds.height - 4 : y + 4;
    this.el.style.left = `${Math.max(8, Math.min(x, win.innerWidth - bounds.width - 8))}px`;
    this.el.style.top = `${Math.max(8, Math.min(top, win.innerHeight - bounds.height - 8))}px`;
    this.el.style.visibility = "";
    this.anchor?.setAttribute("aria-expanded", "true");
    this.anchor?.setAttribute("aria-haspopup", "dialog");
    this.outside = event => { if (!this.el.contains(event.target) && !this.anchor?.contains(event.target)) this.close(false); };
    this.key = event => {
      if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); this.close(true); return; }
      if (this.doc.activeElement?.matches("select,input,textarea")) return;
      if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key) || !this.el.contains(this.doc.activeElement)) return;
      event.preventDefault(); event.stopPropagation();
      const buttons = [...this.el.querySelectorAll("button")], index = buttons.indexOf(this.doc.activeElement);
      const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (index + (["ArrowUp", "ArrowLeft"].includes(event.key) ? -1 : 1) + buttons.length) % buttons.length;
      buttons[next]?.focus();
    };
    // A scroll queued by bringing a card into view can arrive after its menu
    // opens. Close only when the scroll position actually changes afterward.
    const scrollPositions = new Map();
    for (let node = this.anchor || this.event?.target; node; node = node.parentNode) scrollPositions.set(node, [node.scrollLeft || 0, node.scrollTop || 0]);
    scrollPositions.set(this.doc, [win.scrollX, win.scrollY]);
    this.scroll = event => {
      if (this.el.contains(event.target)) return;
      const previous = scrollPositions.get(event.target), current = event.target === this.doc ? [win.scrollX, win.scrollY] : [event.target.scrollLeft || 0, event.target.scrollTop || 0];
      if (previous && previous[0] === current[0] && previous[1] === current[1]) return;
      this.close(false);
    };
    this.resize = () => this.close(false);
    this.doc.addEventListener("pointerdown", this.outside, true);
    this.doc.addEventListener("focusin", this.outside, true);
    this.doc.addEventListener("keydown", this.key, true);
    this.doc.addEventListener("scroll", this.scroll, true);
    win.addEventListener("resize", this.resize);
    this.el.querySelector("button")?.focus({ preventScroll: true });
  }
  close(restoreFocus = false) {
    this.doc.removeEventListener("pointerdown", this.outside, true);
    this.doc.removeEventListener("focusin", this.outside, true);
    this.doc.removeEventListener("keydown", this.key, true);
    this.doc.removeEventListener("scroll", this.scroll, true);
    this.doc.defaultView.removeEventListener("resize", this.resize);
    this.el.remove(); this.anchor?.setAttribute("aria-expanded", "false");
    if (this.plugin.popover === this) this.plugin.popover = null;
    if (restoreFocus && this.anchor?.isConnected) this.anchor.focus({ preventScroll: true });
  }
}

class DeletePagesModal extends Modal {
  constructor(plugin, files, resolve) {
    super(plugin.app);
    this.plugin = plugin;
    this.files = files;
    this.resolve = resolve;
    this.confirmed = false;
  }
  onOpen() {
    this.titleEl.textContent = "删除全部导航页";
    element(this.contentEl, "p", "", `将 ${this.files.length} 篇由插件生成的导航页（含 Home）移到 Obsidian 的 .trash 回收站。`);
    element(this.contentEl, "p", "", "导航页中的自写说明也会一并移入回收站。普通笔记和备份文件不会删除，自动生成会暂停。再次点击“生成导航页”可以重新建立导航。");
    const list = element(this.contentEl, "div", "mn-delete-preview");
    for (const file of this.files) element(list, "div", "", file.path);
    const actions = element(this.contentEl, "div", "mn-modal-actions");
    button(actions, "取消", null, () => this.close());
    button(actions, "移至回收站", "trash-2", () => {
      this.confirmed = true;
      this.close();
    }, "mod-warning");
  }
  onClose() {
    this.contentEl.empty();
    this.resolve(this.confirmed);
  }
}

class ReinitializeModal extends Modal {
  constructor(app, resolve) { super(app); this.resolve = resolve; this.confirmed = false; }
  onOpen() {
    this.titleEl.textContent = "重新生成全部导航页";
    element(this.contentEl, "p", "", "重新生成会用当前模板替换所有托管导航页，包括你在目录说明中写的内容。仅更新目录链接时，请使用“更新导航页”。");
    const actions = element(this.contentEl, "div", "mn-modal-actions");
    button(actions, "取消", null, () => this.close());
    button(actions, "用模板重新生成", "refresh-cw", () => { this.confirmed = true; this.close(); }, "mod-warning");
  }
  onClose() { this.contentEl.empty(); this.resolve(this.confirmed); }
}

class CreationProperties {
  constructor(plugin, container) {
    this.plugin = plugin;
    this.container = element(container, "div", "mn-creation-properties");
    element(this.container, "h3", "", "笔记属性");
    this.fields = {};
    this.suggestions = {};
    this.rows = [];
    for (const [key, label] of [["tags", "标签"], ["status", "状态"]]) {
      const field = element(this.container, "label", "mn-creation-field", label);
      const input = this.fields[key] = element(field, "input", "mn-create-input");
      input.placeholder = key === "tags" ? "输入标签，空格或逗号分隔" : "输入或选择状态";
      input.setAttribute("aria-label", label);
      this.suggestions[key] = element(this.container, "div", "mn-creation-suggestions");
      input.addEventListener("input", () => { this.suggest(key); this.preview(); });
    }
    this.custom = element(this.container, "div", "mn-creation-custom");
    button(this.container, "添加属性", "plus", () => this.addRow());
    this.previewEl = element(this.container, "pre", "mn-creation-preview");
    this.preview();
    this.load().catch(() => {});
  }
  addRow() {
    const row = element(this.custom, "div", "mn-creation-property-row");
    const key = element(row, "input", "mn-create-input"), value = element(row, "input", "mn-create-input");
    key.placeholder = "属性名"; key.setAttribute("aria-label", "属性名");
    value.placeholder = "属性值"; value.setAttribute("aria-label", "属性值");
    const entry = { row, key, value }; this.rows.push(entry);
    for (const input of [key, value]) input.addEventListener("input", () => this.preview());
    button(row, "删除属性", "x", () => { this.rows = this.rows.filter(x => x !== entry); row.remove(); this.preview(); });
    key.focus();
  }
  get() {
    const properties = Object.create(null);
    const tags = [...new Set(this.fields.tags.value.split(/[\s,，]+/).map(x => x.replace(/^#+/, "")).filter(Boolean))];
    if (tags.some(tag => !/^[\p{L}\p{N}_/-]+$/u.test(tag) || /^\d+$/.test(tag))) throw new Error("标签请使用文字、数字、下划线、短横线或 /，不能只有数字。");
    if (tags.length) properties.tags = tags;
    if (this.fields.status.value.trim()) properties.status = this.fields.status.value.trim();
    for (const { key, value } of this.rows) {
      const name = key.value.trim();
      if (!name && !value.value.trim()) continue;
      if (!name || /[\r\n]/.test(name) || ["__proto__", "constructor", "prototype"].includes(name)) throw new Error("请输入有效的属性名。");
      if (name in properties || ["tags", "status"].includes(name)) throw new Error("属性名重复，请合并后再创建。");
      properties[name] = value.value.trim();
    }
    return properties;
  }
  preview() {
    try { const values = this.get(); this.previewEl.textContent = Object.keys(values).length ? `---\n${stringifyYaml(values).trimEnd()}\n---` : "未填写属性，直接创建笔记。"; }
    catch (error) { this.previewEl.textContent = error.message; }
  }
  async load() {
    this.values = { tags: new Map(), status: new Map() };
    const visible = this.plugin.mobile.visible(await this.plugin.scanVaultWithManagedFallback());
    const add = (key, value) => { if (typeof value !== "string" || !value.trim()) return; value = value.trim().replace(key === "tags" ? /^#/ : /$^/, ""); this.values[key].set(value, (this.values[key].get(value) || 0) + 1); };
    for (const file of visible.notes) {
      const cache = this.plugin.app.metadataCache.getFileCache(file), front = cache?.frontmatter || {};
      for (const tag of Array.isArray(front.tags) ? front.tags : typeof front.tags === "string" ? front.tags.split(/[\s,，]+/) : []) add("tags", tag);
      for (const tag of cache?.tags || []) add("tags", tag.tag);
      add("status", front.status); add("status", front["状态"]);
    }
    if (this.container.isConnected) for (const key of ["tags", "status"]) this.suggest(key);
  }
  suggest(key) {
    const list = this.suggestions[key]; list.replaceChildren();
    const input = this.fields[key], query = (key === "tags" ? input.value.split(/[\s,，]+/).pop().replace(/^#/, "") : input.value).toLocaleLowerCase();
    const selected = new Set(this.fields.tags.value.split(/[\s,，]+/).map(x => x.replace(/^#/, "")));
    const matches = [...this.values?.[key] || []].filter(([value]) => value.toLocaleLowerCase().includes(query) && (key !== "tags" || !selected.has(value))).sort((a, b) => b[1] - a[1]).slice(0, 8);
    for (const [value, count] of matches) button(list, `${key === "tags" ? "#" : ""}${value} · ${count}`, null, () => {
      if (key === "tags") { const parts = input.value.split(/[\s,，]+/); if (query) parts.pop(); input.value = [...parts.filter(Boolean), value].join(" ") + " "; }
      else input.value = value;
      this.suggest(key); this.preview(); input.focus();
    });
  }
}

class CreateItemModal extends Modal {
  constructor(plugin, kind, folderPath, leaf = null, now = new Date()) {
    super(plugin.app);
    this.plugin = plugin;
    this.kind = kind;
    this.folderPath = folderPath;
    this.leaf = leaf; this.now = now;
    this.creating = false;
  }
  onOpen() {
    const label = this.kind === "folder" ? "文件夹" : this.kind === "diary" ? "日记" : this.kind === "quick" ? "速记" : "笔记";
    this.titleEl.textContent = `新建${label}`;
    this.modalEl.classList.add("mn-creation-modal");
    applyAppearance(this.modalEl, this.plugin.settings);
    const location = element(this.contentEl, "div", "mn-creation-location");
    this.location = element(location, "span", "setting-item-description", `位置：${this.folderPath || "根目录"}`);
    button(location, "选择文件夹", "folder-open", () => this.plugin.chooseCreationFolder(this.folderPath, path => { this.folderPath = path; this.location.textContent = `位置：${path || "根目录"}`; }));
    if (this.kind === "note" || this.kind === "folder") {
      this.input = element(this.contentEl, "input", "mn-create-input");
      this.input.type = "text";
      this.input.placeholder = `输入${label}名称`;
      this.input.setAttribute("aria-label", `${label}名称`);
      this.input.addEventListener("keydown", event => {
        if (event.key === "Enter" && !event.isComposing) { event.preventDefault(); this.submit(); }
      });
    } else {
      element(this.contentEl, "p", "setting-item-description", this.kind === "diary"
        ? `文件名：${this.plugin.creationDate(this.now)}.md`
        : "速记按日期和时间自动命名。");
    }
    if (this.kind === "diary") element(this.contentEl, "p", "setting-item-description", "属性用于新日记；当天已有日记时直接打开，保留原有内容和属性。");
    if (this.kind !== "folder") this.properties = new CreationProperties(this.plugin, this.contentEl);
    this.errorEl = element(this.contentEl, "p", "mn-create-error");
    this.errorEl.setAttribute("role", "alert");
    const actions = element(this.contentEl, "div", "mn-modal-actions");
    button(actions, "取消", null, () => this.close());
    this.createButton = button(actions, "创建", null, () => this.submit(), "mod-cta");
    // Focus the dialog, not a text field: mobile users see the entire form
    // before choosing to type, without opening the software keyboard.
    this.modalEl.tabIndex = -1;
    this.modalEl.focus({ preventScroll: true });
  }
  async submit() {
    if (this.creating) return;
    this.creating = true;
    this.createButton.disabled = true;
    this.errorEl.textContent = "";
    try {
      const properties = this.properties?.get() || {};
      await this.plugin.createItem(this.kind, this.folderPath, this.input.value, properties, this.leaf);
      this.close();
    } catch (error) {
      this.errorEl.textContent = error.message;
    } finally {
      this.creating = false;
      this.createButton.disabled = false;
    }
  }
  onClose() { this.contentEl.empty(); }
}

function enhance(BasePlugin, core) {
  class UpdateAccessPanel {
    constructor(plugin, container, statusSlot) { this.plugin = plugin; this.container = container; this.statusSlot = statusSlot; }
    dispose() { this.disposed = true; }
    async render() {
      const plugin = this.plugin;
      this.container.replaceChildren(); this.statusSlot.replaceChildren();
      new Setting(this.container).setName(`当前版本 ${plugin.manifest.version}`).setDesc("私密自用版已内置指定仓库的只读更新密钥，无需填写。支持选择历史版本；安装失败会恢复原程序，保留笔记和设置。")
        .addButton(b => b.setButtonText("检查更新").setCta().onClick(() => plugin.showPluginUpdate()));
      new Setting(this.container).setName("更新仓库").setDesc("填写 GitHub 用户名/仓库名。尚未发布正式 Release 时，会提示暂无可用版本。")
        .addText(input => input.setValue(plugin.settings.updateRepository).onChange(async value => {
          try { plugin.settings.updateRepository = core.repositoryName(value); plugin.updater.credentialPromise = null; await plugin.saveSettings(); }
          catch { /* Keep the last valid repository while typing. */ }
        }));
    }
  }
  class PluginUpdateModal extends Modal {
    constructor(plugin) { super(plugin.app); this.plugin = plugin; this.busy = false; this.closed = false; this.finished = false; this.candidate = null; }
    onOpen() {
      this.titleEl.textContent = "插件更新"; this.modalEl.addClass("mn-update-modal");
      this.versions = element(this.contentEl, "p", "mn-update-versions", `当前版本 ${this.plugin.manifest.version}`);
      const picker = element(this.contentEl, "label", "mn-update-version-picker");
      element(picker, "span", "", "安装版本");
      this.versionSelect = element(picker, "select", "mn-update-version-select");
      this.versionSelect.setAttribute("aria-label", "选择安装版本");
      element(this.versionSelect, "option", "", "最新正式版").value = "";
      this.versionSelect.addEventListener("change", () => this.check());
      this.versionHint = element(this.contentEl, "p", "setting-item-description", "选择历史版本可回退，选择当前版本可重新安装；安装前会备份现有程序，保留笔记和设置。");
      this.status = element(this.contentEl, "p", "mn-update-status"); this.status.setAttribute("aria-live", "polite");
      this.notes = element(this.contentEl, "div", "mn-update-notes"); this.notes.hidden = true;
      const actions = element(this.contentEl, "div", "mn-modal-actions");
      this.closeButton = button(actions, "关闭", null, () => this.close());
      this.checkButton = button(actions, "重新检查", "refresh-cw", () => this.check());
      this.installButton = button(actions, "安装更新", "download", () => this.install(), "mod-cta");
      this.installButton.disabled = true; this.check(true);
    }
    async check(refreshVersions = false) {
      if (this.busy || this.finished) return;
      this.busy = true; this.candidate = null; this.status.textContent = "正在检查更新…";
      this.checkButton.disabled = this.installButton.disabled = this.versionSelect.disabled = true; this.notes.hidden = true;
      try {
        const result = await this.plugin.updater.check(this.versionSelect.value || null);
        if (this.closed) return;
        this.candidate = result;
        this.versions.textContent = `当前版本 ${result.current} → 在线版本 ${result.latest}`;
        this.status.textContent = result.blocked ? `此版本暂时无法安装：${result.blocked}` : result.downgrade && result.selected ? "将回退到所选版本，安装前会备份当前程序。" : result.selected && !result.newer ? "已选择当前版本，可以重新安装。" : result.newer ? "发现新版本，可以安装更新。" : "当前版本无需更新。";
        this.installButton.querySelector(".mn-button-label").textContent = result.selected ? result.downgrade ? "回退安装" : result.newer ? "安装所选版本" : "重新安装" : "安装更新";
        this.installButton.setAttribute("aria-label", this.installButton.textContent);
        this.notes.textContent = result.notes; this.notes.hidden = !result.notes;
        if (refreshVersions || !this.versionListLoaded) {
          try {
            const versions = await this.plugin.updater.listVersions();
            if (this.closed) return;
            for (const { version, tag } of versions) {
              const option = element(this.versionSelect, "option", "", version + (version === result.current ? "（当前）" : "")); option.value = tag;
            }
            this.versionListLoaded = true;
          } catch (error) { this.versionHint.textContent = `版本列表加载失败：${error.message}。仍可检查和安装最新正式版。`; }
        }
      } catch (error) { if (!this.closed) this.status.textContent = `检查失败：${error.message}`; }
      finally { this.busy = false; if (!this.closed) { this.checkButton.disabled = this.versionSelect.disabled = false; this.installButton.disabled = !(this.candidate?.newer || this.candidate?.selected) || !!this.candidate?.blocked; } }
    }
    async install() {
      if (this.busy || this.finished || !(this.candidate?.newer || this.candidate?.selected) || this.candidate.blocked) return;
      this.busy = true; this.closeButton.disabled = this.checkButton.disabled = this.installButton.disabled = this.versionSelect.disabled = true;
      try {
        const result = await this.plugin.updater.install(this.candidate, message => { this.status.textContent = message; });
        this.finished = true;
        if (result.restartRequired) this.status.textContent = `已安装 ${result.version}，请重新启动 Obsidian 后使用新版。`;
        else { new Notice(`Mobile Navigator已更新至 ${result.version}`); this.close(); }
      } catch (error) { if (!this.closed) this.status.textContent = error.message; }
      finally {
        this.busy = false;
        if (!this.closed) { this.closeButton.disabled = false; this.checkButton.disabled = this.versionSelect.disabled = this.finished; this.installButton.disabled = this.finished; }
      }
    }
    onClose() { this.closed = true; this.contentEl.empty(); }
  }

  class RenameFolderModal extends Modal {
    constructor(plugin, folder) { super(plugin.app); this.plugin = plugin; this.folder = folder; this.renaming = false; }
    onOpen() {
      this.titleEl.textContent = "重命名文件夹";
      element(this.contentEl, "p", "setting-item-description", this.folder.path);
      this.input = element(this.contentEl, "input", "mn-create-input");
      this.input.type = "text"; this.input.value = this.folder.name;
      this.input.setAttribute("aria-label", "文件夹名称");
      this.errorEl = element(this.contentEl, "p", "mn-create-error"); this.errorEl.setAttribute("role", "alert");
      const actions = element(this.contentEl, "div", "mn-modal-actions");
      button(actions, "取消", null, () => this.close());
      this.renameButton = button(actions, "重命名", "pencil", () => this.submit(), "mod-cta");
      this.input.addEventListener("keydown", event => {
        if (event.key === "Enter" && !event.isComposing) { event.preventDefault(); this.submit(); }
      });
      this.input.focus({ preventScroll: true }); this.input.select();
    }
    async submit() {
      if (this.renaming) return;
      this.renaming = true; this.renameButton.disabled = true; this.errorEl.textContent = "";
      try { await this.plugin.renameFolder(this.folder, this.input.value); this.close(); }
      catch (error) { this.errorEl.textContent = error.message; }
      finally { this.renaming = false; this.renameButton.disabled = false; }
    }
    onClose() { this.contentEl.empty(); }
  }

  class MoveItemModal extends Modal {
    constructor(plugin, file, operation = "move", block = null) {
      super(plugin.app);
      this.plugin = plugin; this.items = Array.isArray(file) ? file : [file]; this.batch = Array.isArray(file);
      this.file = this.items[0]; this.operation = operation; this.block = block; this.targetPath = ""; this.moving = false;
    }
    onOpen() {
      const action = this.operation === "copy" ? "复制" : "移动";
      this.titleEl.textContent = this.operation === "choose" ? "选择创建位置" : this.batch ? `批量${action}` : this.file instanceof TFolder ? "移动文件夹" : "移动文件";
      this.modalEl.addClass("mn-file-action-modal");
      applyAppearance(this.modalEl, this.plugin.settings);
      applyFolderColor(this.modalEl, this.plugin.settings);
      if (this.operation !== "choose") element(this.contentEl, "p", "", this.batch ? `已选择 ${this.items.length} 个项目` : this.file.path);
      this.search = element(this.contentEl, "input", "mn-create-input");
      this.search.type = "search"; this.search.placeholder = "搜索所有可见文件夹";
      this.search.setAttribute("aria-label", "搜索目标文件夹");
      this.navigation = element(this.contentEl, "nav", "mn-picker-navigation");
      this.navigation.setAttribute("aria-label", "目标文件夹路径");
      this.homeButton = button(this.navigation, "首页", "home", () => this.openFolder(""));
      this.upButton = button(this.navigation, "上一级", "arrow-up", () => this.openFolder(this.targetPath.split("/").slice(0, -1).join("/")));
      this.pathEl = element(this.navigation, "span", "mn-picker-path");
      this.list = element(this.contentEl, "div", "mn-folder-picker");
      this.targetEl = element(this.contentEl, "p", "setting-item-description");
      this.targetEl.setAttribute("aria-live", "polite");
      this.errorEl = element(this.contentEl, "p", "mn-create-error"); this.errorEl.setAttribute("role", "alert");
      const actions = element(this.contentEl, "div", "mn-modal-actions");
      this.cancelButton = button(actions, "取消", null, () => this.close());
      this.moveButton = button(actions, "确认", this.operation === "copy" ? "copy" : "folder-input", () => this.submit(), "mod-cta");
      this.search.addEventListener("input", () => this.renderFolders());
      this.renderFolders();
    }
    openFolder(path) {
      if (this.moving) return;
      this.targetPath = path; this.search.value = ""; this.errorEl.textContent = "";
      this.search.blur(); this.renderFolders(); this.list.scrollTop = 0;
    }
    validFolder(folder) {
      return !this.items.some(item => item instanceof TFolder && (folder === item || folder.path.startsWith(item.path + "/")));
    }
    renderFolders() {
      this.list.replaceChildren();
      const query = this.search.value.trim().toLocaleLowerCase();
      const folders = this.plugin.visibleTransferFolders();
      const current = this.targetPath ? this.app.vault.getAbstractFileByPath(this.targetPath) : this.app.vault.getRoot();
      const valid = folders.includes(current) && this.validFolder(current);
      const sameParent = valid && this.items.some(item => item.parent === current);
      this.pathEl.textContent = this.targetPath || "首页"; this.pathEl.title = this.targetPath || "库根目录";
      this.homeButton.disabled = this.moving;
      this.upButton.disabled = this.moving || !this.targetPath;
      this.search.disabled = this.cancelButton.disabled = this.moving;
      this.moveButton.disabled = this.moving || !valid || sameParent;
      this.targetEl.textContent = !valid ? "当前目标文件夹已不存在或已隐藏，请重新选择。"
        : `${this.operation === "choose" ? "创建位置" : this.operation === "copy" ? "复制到" : "移动到"}：${this.targetPath || "首页（库根目录）"}${sameParent ? "（所选项目已在此目录，请选择其他目录）" : ""}`;
      for (const folder of folders) {
        const path = folder.isRoot() ? "" : folder.path;
        if (!this.validFolder(folder)) continue;
        if (query ? !(path || "首页 根目录").toLocaleLowerCase().includes(query) : folder.isRoot() || folder.parent !== current) continue;
        const label = query ? path || "首页（库根目录）" : folder.name;
        const row = button(this.list, label, "folder", () => this.openFolder(path), "mn-picker-folder");
        const icon = row.querySelector(".mn-button-icon"); icon.replaceChildren();
        folderGlyph(icon, this.plugin.settings.folderIconStyle);
        row.setAttribute("aria-label", `打开目标文件夹：${path || "根目录"}`);
        row.title = path || "库根目录";
        setIcon(element(row, "span", "mn-picker-arrow"), "chevron-right");
        row.disabled = this.moving;
      }
      if (!this.list.children.length) element(this.list, "p", "setting-item-description", query ? "没有匹配的文件夹" : "此目录没有可选的子文件夹");
    }
    async submit() {
      if (this.moving) return;
      this.renderFolders();
      if (this.moveButton.disabled) return;
      this.moving = true; this.renderFolders(); this.errorEl.textContent = "";
      try {
        if (this.operation === "choose") this.onChoose(this.targetPath);
        else if (this.batch) {
          await this.plugin.transferItems(this.items, this.targetPath, this.operation);
          this.block?.endSelection();
        } else await (this.file instanceof TFolder ? this.plugin.moveFolder(this.file, this.targetPath) : this.plugin.moveFile(this.file, this.targetPath));
        this.close();
      }
      catch (error) {
        this.errorEl.textContent = error.message;
        if (this.block) for (const selected of this.block.selectedItems) {
          if ((error.completedItems || []).some(item => item === selected || item instanceof TFolder && selected.path.startsWith(item.path + "/"))) this.block.selectedItems.delete(selected);
        }
        this.block?.updateSelectionUI();
      }
      finally { this.moving = false; if (this.contentEl.isConnected && this.list.isConnected) this.renderFolders(); }
    }
    onClose() { this.contentEl.empty(); }
  }

  class DeleteFileModal extends Modal {
    constructor(plugin, file) { super(plugin.app); this.plugin = plugin; this.file = file; this.deleting = false; }
    onOpen() {
      this.titleEl.textContent = "删除文件";
      element(this.contentEl, "p", "", `将 ${this.file.path} 移入笔记库的 .trash 回收站。`);
      this.errorEl = element(this.contentEl, "p", "mn-create-error"); this.errorEl.setAttribute("role", "alert");
      const actions = element(this.contentEl, "div", "mn-modal-actions");
      button(actions, "取消", null, () => this.close());
      this.deleteButton = button(actions, "移至回收站", "trash-2", () => this.submit(), "mod-warning");
    }
    async submit() {
      if (this.deleting) return;
      this.deleting = true; this.deleteButton.disabled = true;
      try { await this.plugin.deleteFile(this.file); this.close(); }
      catch (error) { this.errorEl.textContent = error.message; }
      finally { this.deleting = false; this.deleteButton.disabled = false; }
    }
    onClose() { this.contentEl.empty(); }
  }

  class CardsSettings extends core.MOCNavigatorSettingTab {
    display() {
      super.display();
      const root = this.containerEl;
      const inherited = new Map([...root.querySelectorAll("[data-mn-setting]")].map(el => [el.dataset.mnSetting, el]));
      const templateEditor = root.querySelector(".auto-navigator-pages-template-editor");
      root.empty(); root.classList.add("mn-settings");
      applyDeviceProfile(root, this.app);
      element(root, "h2", "mn-settings-title", "Mobile Navigator");
      const tabs = element(root, "div", "mn-settings-tabs");
      tabs.setAttribute("role", "tablist"); tabs.setAttribute("aria-label", "设置分类");
      const categories = [["home", "主页", "home"], ["display", "显示", "layout-grid"], ["filter", "筛选", "filter"], ["automation", "自动化", "refresh-cw"]];
      const panels = new Map(), buttons = new Map();
      const instance = this.plugin.settingsPanelSequence = (this.plugin.settingsPanelSequence || 0) + 1;
      const select = (id, focus = false) => {
        this.activeCategory = id;
        for (const [key, panel] of panels) panel.hidden = key !== id;
        for (const [key, tab] of buttons) {
          tab.setAttribute("aria-selected", String(key === id)); tab.tabIndex = key === id ? 0 : -1;
        }
        const tab = buttons.get(id);
        if (focus) tab.focus({ preventScroll: true });
        const rect = tab.getBoundingClientRect(), bounds = tabs.getBoundingClientRect();
        if (rect.left < bounds.left) tabs.scrollLeft -= bounds.left - rect.left;
        else if (rect.right > bounds.right) tabs.scrollLeft += rect.right - bounds.right;
      };
      for (const [id, label, icon] of categories) {
        const tab = button(tabs, label, icon, () => select(id), "mn-settings-tab");
        tab.id = `mn-settings-tab-${instance}-${id}`; tab.setAttribute("role", "tab");
        const panel = element(root, "div", "mn-settings-panel");
        panel.id = `mn-settings-panel-${instance}-${id}`; panel.dataset.category = id;
        panel.setAttribute("role", "tabpanel"); panel.setAttribute("aria-labelledby", tab.id);
        tab.setAttribute("aria-controls", panel.id); panels.set(id, panel); buttons.set(id, tab);
      }
      tabs.addEventListener("keydown", event => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const index = categories.findIndex(([id]) => buttons.get(id) === root.ownerDocument.activeElement);
        const next = event.key === "Home" ? 0 : event.key === "End" ? categories.length - 1 : (index + (event.key === "ArrowLeft" ? -1 : 1) + categories.length) % categories.length;
        select(categories[next][0], true);
      });
      const group = (category, title) => {
        const section = element(panels.get(category), "section", "mn-settings-group");
        element(section, "h3", "mn-settings-group-title", title); return section;
      };
      const take = (key, parent) => {
        const item = inherited.get(key);
        if (!item) throw new Error(`缺少设置项：${key}`);
        parent.appendChild(item); inherited.delete(key); return item;
      };
      const updates = group("home", "插件更新");
      const updateHeading = element(updates, "div", "mn-update-heading");
      updateHeading.appendChild(updates.querySelector(".mn-settings-group-title"));
      const updateStatus = element(updateHeading, "div", "mn-update-status-slot");
      this.updateAccess?.dispose();
      this.updateAccess = new UpdateAccessPanel(this.plugin, element(updates, "div", "mn-update-access-slot"), updateStatus);
      this.updateAccess.render();
      const home = group("home", "首页设置");
      const initialize = take("initialize", home);
      initialize.querySelector(".setting-item-name").textContent = "初始化当前库";
      element(home, "p", "mn-settings-description", "笔记在当前标签页打开并逐层返回；只有回到目录首页才清空当前标签页的前进与后退历史。");
      new Setting(home).setName("打开Mobile Navigator").setDesc("从这里或左侧首页图标进入文件夹卡片。").addButton(b => b.setButtonText("打开导航").setCta().onClick(() => this.plugin.openCards()));
      new Setting(home).setName("使用导航页作为默认主页").setDesc("启动 Obsidian 和点击加号新建标签页时，打开导航首页。默认开启。").addToggle(t => t.setValue(this.plugin.settings.navigatorAsHomepage).onChange(async value => {
        this.plugin.settings.navigatorAsHomepage = value;
        await this.plugin.saveSettings(); if (value) this.plugin.scheduleEmptyHomepage();
      }));
      take("homePath", home); take("homeFileName", home);
      take("ribbonIcon", home).querySelector(".setting-item-description").textContent = "在左侧工具栏显示首页入口，点击在当前标签页打开导航首页。";
      this.plugin.mobile.renderSettings(group("home", "启动与导入"));
      const pages = group("home", "导航页管理");
      take("navigatorPageTemplate", pages).querySelector(".setting-item-description").textContent = "用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。";
      pages.appendChild(templateEditor);
      const textarea = templateEditor.querySelector("textarea"); textarea.rows = 10; textarea.style.minHeight = "200px";
      take("rebuildAll", pages);
      new Setting(pages).setName("删除全部导航页").setDesc("包含 Home 和孤立导航页。移至 .trash 后暂停自动生成，不删除普通笔记。").addButton(b => b.setButtonText("删除全部导航页…").setWarning().onClick(() => this.plugin.deleteAllNavigatorPages()));
      const display = group("display", "卡片与文件列表");
      new Setting(display).setName("浏览视图").setDesc("选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。").addDropdown(d => {
        for (const [layout, label] of VIEW_LAYOUTS) d.addOption(layout, label);
        d.setValue(this.plugin.settings.folderLayout).onChange(value => this.plugin.setFolderLayout(value));
      });
      new Setting(display).setName("显示文件和文件夹操作按钮").setDesc("在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。").addToggle(t => t.setValue(this.plugin.settings.showItemMenuButton).onChange(value => this.plugin.setItemMenuButton(value)));
      new Setting(display).setName("文件夹 UI").addDropdown(d=>{for(const [id,label] of SKINS)d.addOption(id,label);d.setValue(this.plugin.settings.skin).onChange(v=>this.plugin.setSkin(v));});
      new Setting(display).setName("文件夹图标").addDropdown(d=>{for(const [id,label] of FOLDER_ICON_STYLES)d.addOption(id,label);d.setValue(this.plugin.settings.folderIconStyle).onChange(v=>this.plugin.setFolderAppearance({style:v}));});
      new Setting(display).setName("顶部导航样式").addDropdown(d=>{for(const [id,label] of [["framed","分段框架"],["tiles","独立模块"],["underline","标签栏"]])d.addOption(id,label);d.setValue(this.plugin.settings.navigationStyle).onChange(async v=>{this.plugin.settings.navigationStyle=v;await this.plugin.saveSettings();this.plugin.scheduleViewRefresh();});});
      for(const [scope,label] of [["navigation","导航"],["note","笔记"]]) for(const [edge,name] of [["Top","上方操作按钮"],["Bottom","下方操作按钮"]]) {
        const key=scope+edge+"Chrome";
        new Setting(display).setName(label+" · "+name).addDropdown(d=>{for(const [id,title] of [["fixed","固定"],["hidden","隐藏"],["floating","浮动"]])d.addOption(id,title);d.setValue(this.plugin.settings[key]).onChange(async v=>{this.plugin.settings[key]=v;await this.plugin.saveSettings();this.plugin.updateMobileChrome();});});
      }
      const previewSetting = new Setting(display).setName("Markdown 预览文字大小").setDesc("独立调整列表摘要、卡片正文和普通笔记阅读文字，不改变编辑器字号。");
      const previewSlider = element(previewSetting.controlEl,"input"); previewSlider.type="range"; previewSlider.min="80"; previewSlider.max="150"; previewSlider.step="10"; previewSlider.value=String(this.plugin.settings.previewTextSize); previewSlider.setAttribute("aria-label","Markdown 预览文字大小");
      const previewValue = element(previewSetting.controlEl,"output","",previewSlider.value+"%");
      previewSlider.addEventListener("input",async () => {const value=Number(previewSlider.value);previewValue.textContent=value+"%";this.plugin.settings.previewTextSize=value;await this.plugin.saveSettings();this.plugin.updateDocumentStyles();this.plugin.scheduleViewRefresh();});
      new Setting(display).setName("图标视图大小").setDesc("手机小／中／大分别每行显示 4／3／2 个项目，也可在导航页的“显示”菜单调整；列表视图不受影响。").addDropdown(d => {
        for (const [size, label] of ICON_SIZES) d.addOption(size, label);
        d.setValue(this.plugin.settings.iconSize).onChange(value => this.plugin.setIconSize(value));
      });
      new Setting(display).setName("卡片视图大小").setDesc("小、中、大显示约 6、10、14 行正文；手机小／中为双列、大为单列；无框画廊的文字封面按比例裁切。").addDropdown(d => {
        for (const [size, label] of ICON_SIZES) d.addOption(size, label);
        d.setValue(this.plugin.settings.cardSize).onChange(value => this.plugin.setCardSize(value));
      });
      const textSetting = new Setting(display).setName("导航界面文字大小").setDesc("调整入口、文件夹名称、标题和控件文字；正文预览字号独立设置。");
      const textControl = element(textSetting.controlEl, "div", "mn-text-size-control");
      const textValue = element(textControl, "output", "mn-text-size-value");
      textValue.setAttribute("aria-live", "polite");
      const slider = element(textControl, "input", "mn-text-size-slider");
      slider.type = "range"; slider.min = "80"; slider.max = "150"; slider.step = "10";
      slider.value = String(this.plugin.settings.textSize); slider.setAttribute("aria-label", "文字大小");
      const ticks = element(textControl, "div", "mn-text-size-ticks");
      ticks.setAttribute("role", "group"); ticks.setAttribute("aria-label", "文字大小刻度");
      const textPreview = element(textControl, "div", "mn-text-size-preview");
      textPreview.setAttribute("aria-label", "文字大小实时预览");
      element(textPreview, "div", "mn-text-preview-title", "我的笔记 · Reading Notes");
      element(textPreview, "div", "mn-text-preview-meta", "10月3日 · 12 项");
      element(textPreview, "div", "mn-text-preview-body", "记录想法，整理知识，随时回顾。");
      const updateTextSize = value => {
        slider.value = String(value); slider.setAttribute("aria-valuetext", `${value}%`);
        textValue.textContent = `${value}%`;
        textPreview.style.setProperty("--mn-text-scale", String(value / 100));
        for (const tick of ticks.children) tick.setAttribute("aria-pressed", String(Number(tick.dataset.size) === value));
      };
      for (let size = 80; size <= 150; size += 10) {
        const tick = button(ticks, String(size), null, () => {
          updateTextSize(size); return this.plugin.setTextSize(size);
        }, "mn-text-size-tick");
        tick.dataset.size = String(size); tick.setAttribute("aria-label", `文字大小：${size}%`);
      }
      updateTextSize(this.plugin.settings.textSize);
      slider.addEventListener("input", () => {
        const value = Number(slider.value); updateTextSize(value);
        this.plugin.setTextSize(value).catch(error => new Notice(`文字大小保存失败：${error.message}`));
      });
      new Setting(display).setName("显示文件夹导航 Markdown").setDesc("在文件列表中显示各文件夹的导航页；关闭则隐藏。主页始终显示。").addToggle(t => t.setValue(!this.plugin.settings.hideNavigatorFiles).onChange(async value => {
        this.plugin.settings.hideNavigatorFiles = !value; this.plugin.updateHiddenFileStyles(); await this.plugin.saveSettings();
      }));
      take("pinMocToTop", display);
      const types = group("filter", "文件类型"); take("visibleExtensions", types);
      const hidden = group("filter", "隐藏文件夹");
      new Setting(hidden).setName("显示 0 项文件夹").setDesc("关闭后隐藏没有可浏览文件的目录；包含子目录中的文件，按当前文件类型和隐藏规则计数。").addToggle(t => t.setValue(this.plugin.settings.showEmptyFolders !== false).onChange(async value => {
        this.plugin.settings.showEmptyFolders = value; await this.plugin.saveSettings(); this.plugin.scheduleViewRefresh();
      }));
      new Setting(hidden).setName("隐藏附件文件夹").setDesc("自动隐藏任意层级的 attachments、Attachments、attachment 和 attenments 文件夹及其中的内容。默认开启。").addToggle(t => t.setValue(this.plugin.settings.hideAttachmentFolders).onChange(async value => {
        this.plugin.settings.hideAttachmentFolders = value; await this.plugin.saveSettings(); this.plugin.scheduleNavigationSettingsRefresh();
      }));
      new Setting(hidden).setName("隐藏 webviews 文件夹").setDesc("自动隐藏任意层级的 webviews 工具数据目录及其中的内容，名称不区分大小写。默认开启。").addToggle(t => t.setValue(this.plugin.settings.hideWebviewsFolders).onChange(async value => {
        this.plugin.settings.hideWebviewsFolders = value; await this.plugin.saveSettings(); this.plugin.scheduleNavigationSettingsRefresh();
      }));
      const excludes = group("filter", "自定义排除");
      for (const key of ["excludedFolders", "excludedFolderNames", "excludedFileNames"]) take(key, excludes);
      const update = group("automation", "导航自动更新"); take("autoRebuild", update);
      new Setting(update).setName("实时更新等待时间").setDesc("文件变化后合并更新。默认 250 毫秒；连续操作会排队，避免同时写入。").addDropdown(d => d.addOption("100", "100 毫秒").addOption("250", "250 毫秒").addOption("500", "500 毫秒").addOption("1000", "1 秒").setValue(String(this.plugin.settings.updateDelay)).onChange(async value => {
        this.plugin.settings.updateDelay = Number(value); await this.plugin.saveSettings();
      }));
      take("createMissingMoc", update);
      select(panels.has(this.activeCategory) ? this.activeCategory : "home");
    }
  }

  // This component belongs to a native MarkdownView; it never owns a tab.
  class CardsBlock extends MarkdownRenderChild {
    constructor(containerEl, plugin, sourcePath, navigationView = "") {
      super(containerEl);
      this.plugin = plugin;
      this.app = plugin.app;
      this.contentEl = containerEl;
      plugin.cardElements.add(containerEl);
      this.sourcePath = sourcePath;
      this.navigationView = navigationView;
      this.folderPath = navigationView || sourcePath === core.computeHomePath(plugin.settings)
        ? "" : sourcePath.slice(0, sourcePath.lastIndexOf("/"));
      this.query = "";
      this.searchOpen = false;
      this.quickFilter = plugin.settings.colorFilter === "all" ? "tagged" : plugin.settings.colorFilter || "all";
      if (navigationView) this.quickFilter = ["notes","search","favorites","calendar","reading","tasks","tags"].includes(navigationView) ? "all" : navigationView;
      if (navigationView === "search") this.searchOpen = true;
      this.lastColorFilter = plugin.settings.colorFilter;
      this.filterVersion = 0;
      this.renderVersion = 0;
      const selectionLeaf = plugin.leafForElement(containerEl);
      const selectionFile = this.app.vault.getAbstractFileByPath(sourcePath);
      this.navigationLeaf = selectionLeaf; this.navigationFile = selectionFile;
      this.navigationState = plugin.navigationStates.get(selectionLeaf)?.get(selectionFile);
      if (!this.folderPath && selectionLeaf) {
        const saved = plugin.homeStates.get(selectionLeaf);
        this.homeState = saved?.file === selectionFile ? saved : { file: selectionFile };
        plugin.homeStates.set(selectionLeaf, this.homeState);
        Object.assign(this, Object.fromEntries(["query", "quickFilter", "searchOpen", "homeBrowse"].filter(key => this.homeState[key] !== undefined).map(key => [key, this.homeState[key]])));
      }
      if (this.navigationState) Object.assign(this, this.navigationState.filters);
      const previousSelection = selectionLeaf && plugin.selectionStates.get(selectionLeaf);
      this.selectionState = previousSelection?.file === selectionFile ? previousSelection : { file: selectionFile, mode: false, items: new Set() };
      if (selectionLeaf) plugin.selectionStates.set(selectionLeaf, this.selectionState);
      this.selectedItems = this.selectionState.items;
      this.selectableItems = new Map();
      // A restored section may have been classified as fallback Markdown while
      // this async code processor was still recognizing its source file.
      for (let el = containerEl; el && !el.classList.contains("markdown-preview-view"); el = el.parentElement) {
        el.classList.remove("mn-fallback-navigation");
      }
      containerEl.classList.add("mn-md-cards");
    }
    get selectionMode() { return this.selectionState.mode; }
    set selectionMode(value) { this.selectionState.mode = value; }
    onload() {
      this.cardLifecycleActive = true;
      this.plugin.cardElements.add(this.contentEl);
      this.plugin.cardBlocks.add(this);
      this.ready = this.render().catch(error => new Notice(`导航显示失败：${error.message}`));
    }
    onunload() {
      this.cardLifecycleActive = false;
      this.plugin.cardElements.delete(this.contentEl);
      this.captureNavigationPosition(); this.navigationPositionCleanup?.();
      this.renderVersion++;
      this.filterVersion++;
      this.breadcrumbObserver?.disconnect();
      this.searchViewportCleanup?.();
      this.bottomNavCleanup?.();
      this.mobileMobileCleanup?.();
      // Native Markdown can reuse this section after temporarily unloading it.
      // Leave its greeting in the statistics section while dropping listeners.
      this.homeWidgetsCleanup?.(false);
      this.mobileClockCleanup?.();
      // Cached Markdown sections can reattach after their child unloads.
      // Keep their layout observer until the owning preview is replaced.
      if (this.plugin.cardsUnloaded) this.clearCardLayouts();
      this.clearItemGestures();
      this.clearFilePreviews();
      this.plugin.cardBlocks.delete(this);
      if (!this.plugin.cardsUnloaded) this.plugin.scheduleMarkdownRecovery();
      // Native Markdown also unloads components before temporarily detaching
      // a section. It reuses that section's DOM on scroll, so never erase it here.
      // Document styles are reset by file-open or plugin unload instead.
    }
    notifySizeChange() {
      const leaf = this.app.workspace.getLeavesOfType("markdown").find(leaf => leaf.view.containerEl?.contains(this.contentEl));
      const preview = leaf?.view.previewMode;
      if (!preview?.containerEl?.contains(this.contentEl)) { leaf?.onResize?.(); return; }
      // Reading mode caches individual section heights. A normal preview
      // rerender can reuse that stale height, so invalidate just this section.
      // Guard internal helpers for compatibility with other Obsidian versions.
      const renderer = preview.renderer;
      const section = renderer?.getSectionForElement?.(this.contentEl);
      if (typeof section?.resetCompute === "function" && typeof renderer.queueRender === "function") {
        section.resetCompute();
        renderer.queueRender();
      } else preview.rerender(false);
    }
    scrollHost() {
      const doc = this.contentEl.ownerDocument, win = doc.defaultView;
      for (let el = this.contentEl.parentElement; el; el = el.parentElement) {
        if (el === doc.body || el === doc.documentElement) break;
        if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll|overlay/.test(win.getComputedStyle(el).overflowY)) return el;
      }
      return doc.scrollingElement;
    }
    captureNavigationPosition(anchorPath = null) {
      if (!this.contentEl.isConnected || this.restoringPosition || this.leavingNavigation || this.navigationLeaf?.view.file !== this.navigationFile) return;
      const host = this.scrollHost(); if (!host) return;
      const doc = this.contentEl.ownerDocument, top = host === doc.scrollingElement ? 0 : host.getBoundingClientRect().top;
      const rows = [...this.contentEl.querySelectorAll(".mn-note-row,.mn-folder-shell")];
      const anchor = rows.find(row => row.dataset.path === anchorPath) || rows.find(row => row.getBoundingClientRect().bottom > top + 80);
      const state = { top: host.scrollTop, anchorPath: anchor?.dataset.path, offset: anchor ? anchor.getBoundingClientRect().top - top : 0, filters: Object.fromEntries(["query", "quickFilter", "searchOpen", "homeBrowse"].map(key => [key, this[key]])) };
      let states = this.plugin.navigationStates.get(this.navigationLeaf);
      if (!states) { states = new Map(); this.plugin.navigationStates.set(this.navigationLeaf, states); }
      states.delete(this.navigationFile); states.set(this.navigationFile, state);
      if (states.size > 40) states.delete(states.keys().next().value);
      this.navigationState = state;
    }
    bindNavigationPosition() {
      this.navigationPositionCleanup?.();
      const doc = this.contentEl.ownerDocument, win = doc.defaultView, saved = this.navigationState;
      const timers = new Set(); let frame = null, disposed = false;
      this.restoringPosition = !!saved;
      const restore = () => {
        frame = null;
        if (disposed || !this.restoringPosition || !this.contentEl.isConnected || this.navigationLeaf?.view.file !== this.navigationFile) return;
        const host = this.scrollHost(); if (!host) return;
        const anchor = [...this.contentEl.querySelectorAll(".mn-note-row,.mn-folder-shell")].find(row => row.dataset.path === saved.anchorPath);
        const top = host === doc.scrollingElement ? 0 : host.getBoundingClientRect().top;
        host.scrollTop = Math.max(0, anchor ? host.scrollTop + anchor.getBoundingClientRect().top - top - saved.offset : saved.top);
      };
      const schedule = () => { if (!disposed && this.restoringPosition && frame === null) frame = win.requestAnimationFrame(restore); };
      const cancel = () => {
        for (const timer of timers) win.clearTimeout(timer); timers.clear();
        if (frame !== null) win.cancelAnimationFrame(frame); frame = null; this.restoringPosition = false;
      };
      const intent = () => cancel();
      const scroll = event => { if (event.target === this.scrollHost() || event.target === doc) this.captureNavigationPosition(); };
      const observer = win.ResizeObserver ? new win.ResizeObserver(schedule) : null;
      if (saved) {
        observer?.observe(this.contentEl); schedule();
        for (const delay of [80, 200, 450, 900]) timers.add(win.setTimeout(schedule, delay));
        timers.add(win.setTimeout(() => { restore(); cancel(); this.captureNavigationPosition(); }, 1200));
      }
      doc.addEventListener("scroll", scroll, true);
      // Capture before item controls stop bubbling (especially the three-dot
      // button). Opening a menu is user intent and must stop pending restores.
      for (const type of ["wheel", "touchstart", "pointerdown", "contextmenu", "keydown", "input"]) this.contentEl.addEventListener(type, intent, { passive: true, capture: true });
      this.contentEl.addEventListener("load", schedule, true);
      this.navigationPositionCleanup = () => {
        disposed = true; cancel(); observer?.disconnect(); doc.removeEventListener("scroll", scroll, true);
        for (const type of ["wheel", "touchstart", "pointerdown", "contextmenu", "keydown", "input"]) this.contentEl.removeEventListener(type, intent, true);
        this.contentEl.removeEventListener("load", schedule, true); this.navigationPositionCleanup = null;
      };
    }
    bindSearchViewport(search) {
      this.searchViewportCleanup?.();
      const doc = search.ownerDocument, win = doc.defaultView;
      if (!win.matchMedia("(pointer: coarse)").matches && !doc.body.classList.contains("is-mobile")) return;
      const preview = this.plugin.leafForElement(search)?.view.previewMode;
      const originalResize = preview?.onResize;
      const listeners = [], timers = new Set();
      let positions = null, closingUntil = 0, disposed = false;
      const capture = () => {
        const elements = new Set();
        for (let el = search.parentElement; el; el = el.parentElement) {
          if (el === this.previewEl || el.scrollHeight > el.clientHeight && /auto|scroll|hidden|overlay/.test(win.getComputedStyle(el).overflowY)) elements.add(el);
        }
        elements.add(doc.scrollingElement);
        return [...elements].filter(Boolean).map(el => ({ el, top: el.scrollTop, left: el.scrollLeft }));
      };
      const cancel = () => { for (const timer of timers) win.clearTimeout(timer); timers.clear(); };
      const active = () => !disposed && (doc.activeElement === search || Date.now() < closingUntil);
      const restore = () => {
        if (!search.isConnected || !active() || !positions) return;
        for (const { el, top, left } of positions) { el.scrollTop = top; el.scrollLeft = left; }
        if (doc.activeElement !== search) return;
        // Keep the field above the keyboard, moving only as far as necessary.
        const viewport = win.visualViewport;
        const rect = search.getBoundingClientRect();
        const top = viewport?.offsetTop || 0, bottom = top + (viewport?.height || win.innerHeight);
        const delta = rect.bottom > bottom - 12 ? rect.bottom - bottom + 12 : rect.top < top + 12 ? rect.top - top - 12 : 0;
        const scroller = positions.find(({ el }) => el.scrollHeight > el.clientHeight)?.el;
        if (delta && scroller) { scroller.scrollTop += delta; positions = capture(); }
      };
      const settle = () => {
        if (!active()) return;
        positions ||= capture();
        cancel();
        for (const delay of [0, 60, 180, 360, 700]) {
          const timer = win.setTimeout(() => { timers.delete(timer); restore(); }, delay);
          timers.add(timer);
        }
      };
      const begin = () => { cancel(); closingUntil = 0; positions = capture(); settle(); };
      const listen = (target, event, callback, options) => {
        target?.addEventListener(event, callback, options);
        listeners.push(() => target?.removeEventListener(event, callback, options));
      };
      listen(search, "pointerdown", event => {
        if (doc.activeElement === search || event.button !== 0) return;
        begin();
        event.preventDefault();
        search.focus({ preventScroll: true });
      });
      listen(search, "focus", begin);
      listen(search, "blur", () => { positions = capture(); closingUntil = Date.now() + 750; settle(); });
      // Explicit scrolling remains available while typing; don't fight a swipe.
      const userScroll = () => { cancel(); positions = null; };
      listen(doc, "touchmove", userScroll, { passive: true });
      listen(doc, "wheel", userScroll, { passive: true });
      listen(win, "resize", settle);
      listen(win.visualViewport, "resize", settle);
      for (const event of ["keyboardWillShow", "keyboardDidShow", "keyboardWillHide", "keyboardDidHide"]) listen(win, event, settle);
      // Native reading mode restores a Markdown line on resize. One generated
      // section contains the entire card grid, so that line can land at its end.
      // During search, resize the renderer and keep pixel offsets instead.
      const resize = function(...args) {
        if (!active() || typeof this.renderer?.onResize !== "function") return originalResize.apply(this, args);
        positions ||= capture();
        this.renderer.onResize();
        restore(); settle();
      };
      if (typeof originalResize === "function") preview.onResize = resize;
      this.searchViewportCleanup = () => {
        disposed = true;
        cancel();
        for (const remove of listeners) remove();
        if (preview?.onResize === resize) preview.onResize = originalResize;
        this.searchViewportCleanup = null;
      };
    }
    async goTo(path) {
      if (!path) { this.homeBrowse = false; this.query = ""; this.quickFilter = "all"; this.plugin.homeStates.delete(this.plugin.leafForElement(this.contentEl)); }
      if (this.plugin.settings.colorFilter) await this.plugin.setColorFilter("");
      return this.plugin.openCards(path, false, this.plugin.leafForElement(this.contentEl));
    }
    filteredNode(scan, node, now) {
      const filter = this.quickFilter;
      const fileType = ["md", "pdf", "canvas"].includes(filter);
      // Notes / All opens the vault as directories; only an active search
      // flattens those directories into global matching results.
      if (this.navigationView === "notes" && filter === "all" && !this.query.trim()) return node;
      if (!fileType && filter !== "recent" && !COLORS[filter] && filter !== "tagged" && !["notes","search"].includes(this.navigationView) && !(this.folderPath === "" && this.query.trim())) return node;
      const folders = [], notes = [...scan.rootNotes];
      const visit = folder => {
        for (const child of folder.childFolders) { folders.push(child); notes.push(...child.directNotes); visit(child); }
      };
      visit(scan.root);
      if (filter === "all") return { ...node, childFolders: folders, directNotes: notes };
      if (fileType) {
        return { ...node, childFolders: [], directNotes: notes.filter(file => file.extension.toLowerCase() === filter) };
      }
      if (filter === "recent") {
        return { ...node, childFolders: [], directNotes: notes.filter(file => recentBucket(file.stat?.mtime, now) >= 0) };
      }
      const tagged = path => filter === "tagged" ? !!this.plugin.itemColor(path) : this.plugin.itemColor(path) === filter;
      return { ...node, childFolders: folders.filter(folder => tagged(folder.absPath)), directNotes: notes.filter(file => tagged(file.path)) };
    }
    renderFilteredItems(content, node, query, now) {
      if (this.quickFilter !== "recent") { this.renderItems(content, node, query); return; }
      let groups = 0;
      RECENT_GROUPS.forEach((title, bucket) => {
        const notes = node.directNotes.filter(file => recentBucket(file.stat?.mtime, now) === bucket && (!query || this.noteTitle(file).toLocaleLowerCase().includes(query)));
        if (!notes.length) return;
        const group = element(content, "section", "mn-recent-group");
        element(group, "h2", "mn-recent-heading", title);
        this.renderItems(group, { ...node, childFolders: [], directNotes: notes }, query);
        groups++;
      });
      if (!groups) this.renderItems(content, { ...node, childFolders: [], directNotes: [] }, query);
    }
    renderBreadcrumbs(page) {
      this.breadcrumbObserver?.disconnect();
      const parts = this.folderPath.split("/").filter(Boolean);
      if (this.navigationView && !parts.length) {
        const crumbs = element(page, "nav", "mn-breadcrumbs"); crumbs.setAttribute("aria-label", "分类导航");
        button(crumbs, "首页", null, () => this.goTo(""), "mn-breadcrumb"); element(crumbs, "span", "mn-breadcrumb-divider", "/");
        element(crumbs, "span", "mn-view-title", ({ notes: "笔记", calendar: "日历", reading: "继续阅读", tasks: "待办清单", tags: "标签漫游", search: "搜索", favorites: "收藏", all: "文件", recent: "最近", md: "MD 笔记", pdf: "PDF 文档", canvas: "Canvas", tagged: "颜色标记", red: "红色标记", yellow: "黄色标记", blue: "蓝色标记" })[this.navigationView]);
        return;
      }
      if (!parts.length) return;
      const breadcrumbs = element(page, "nav", "mn-breadcrumbs");
      breadcrumbs.setAttribute("aria-label", "文件夹路径");
      const home = button(breadcrumbs, "返回首页", null, () => this.goTo(""), "mn-breadcrumb");
      home.querySelector(".mn-button-label").textContent = "首页";
      const collapsedDivider = element(breadcrumbs, "span", "mn-breadcrumb-divider", "/");
      let hiddenCount = 0;
      const collapsed = button(breadcrumbs, "展开上级目录", null, event => {
        const menu = new CardsPopover(this.plugin, event.currentTarget, "上级目录");
        parts.slice(0, hiddenCount).forEach((part, index) => {
          const item = menu.addItem(part, "folder", null, () => this.goTo(parts.slice(0, index + 1).join("/")));
          item.title = parts.slice(0, index + 1).join("/");
        });
        menu.show();
      }, "mn-breadcrumb mn-breadcrumb-overflow");
      collapsed.querySelector(".mn-button-label").textContent = "…";
      collapsed.hidden = collapsedDivider.hidden = true;
      const entries = parts.map((part, index) => {
        const divider = element(breadcrumbs, "span", "mn-breadcrumb-divider", "/");
        const path = parts.slice(0, index + 1).join("/");
        const item = button(breadcrumbs, part, null, () => this.goTo(path), "mn-breadcrumb");
        item.dataset.path = path;
        const chars = Array.from(part);
        item.querySelector(".mn-button-label").textContent = chars.length > 12 ? chars.slice(0, 11).join("") + "…" : part;
        if (index === parts.length - 1) item.setAttribute("aria-current", "page");
        return { item, divider };
      });
      const fit = () => {
        if (!breadcrumbs.isConnected || !breadcrumbs.clientWidth) return;
        hiddenCount = 0;
        collapsed.hidden = collapsedDivider.hidden = true;
        for (const { item, divider } of entries) item.hidden = divider.hidden = false;
        while (breadcrumbs.scrollWidth > breadcrumbs.clientWidth + 1 && hiddenCount < entries.length - 1) {
          const { item, divider } = entries[hiddenCount++];
          item.hidden = divider.hidden = true;
          collapsed.hidden = collapsedDivider.hidden = false;
        }
        collapsed.title = parts.slice(0, hiddenCount).join(" / ");
      };
      fit();
      const Observer = page.ownerDocument.defaultView.ResizeObserver;
      if (Observer) {
        this.breadcrumbObserver = new Observer(fit);
        this.breadcrumbObserver.observe(breadcrumbs);
      }
    }
    async render() {
      return this.plugin.mobile.renderBlock(this, { element, button, applyAppearance, applyFolderColor, applyDeviceProfile, folderGlyph, folderPaletteSlots, MULTICOLOR_STYLES, VIEW_LAYOUTS, SORT_LABELS });
    }
    renderSelectionBar(page, before) {
      this.selectionBar = element(page, "div", "mn-selection-bar");
      page.insertBefore(this.selectionBar, before);
      this.selectionBar.setAttribute("role", "toolbar"); this.selectionBar.setAttribute("aria-label", "批量操作");
      this.selectionCount = element(this.selectionBar, "span", "mn-selection-count");
      this.selectionCount.setAttribute("aria-live", "polite");
      button(this.selectionBar, "全选", null, () => {
        for (const item of this.selectableItems.values()) this.selectedItems.add(item);
        this.updateSelectionUI();
      });
      this.moveSelection = button(this.selectionBar, "移动", null, () => this.openSelectionTransfer("move"));
      this.copySelection = button(this.selectionBar, "复制", null, () => this.openSelectionTransfer("copy"));
      button(this.selectionBar, "取消", null, () => this.endSelection());
      this.updateSelectionUI();
    }
    startSelection(item) {
      if (!(item instanceof TFile) && !(item instanceof TFolder)) return;
      this.selectionMode = true; this.selectedItems.add(item); this.updateSelectionUI(); this.notifySizeChange();
    }
    endSelection() {
      this.selectionMode = false; this.selectedItems.clear(); this.updateSelectionUI(); this.notifySizeChange();
    }
    toggleSelection(item) {
      if (!(item instanceof TFile) && !(item instanceof TFolder)) return;
      if (this.selectedItems.has(item)) this.selectedItems.delete(item); else this.selectedItems.add(item);
      this.updateSelectionUI();
    }
    bindSelectable(card, item, label) {
      if (!(item instanceof TFile) && !(item instanceof TFolder)) return;
      card.classList.add("mn-selectable"); card.dataset.path = item.path; card.dataset.selectionLabel = label;
      this.selectableItems.set(item.path, item);
      const mark = element(card, "span", "mn-select-mark"); mark.setAttribute("aria-hidden", "true"); setIcon(mark, "check");
      card.addEventListener("keydown", event => {
        if (this.selectionMode && event.key === " ") { event.preventDefault(); event.stopPropagation(); this.toggleSelection(item); }
      });
    }
    updateSelectionUI() {
      for (const item of this.selectedItems) if (this.app.vault.getAbstractFileByPath(item.path) !== item) this.selectedItems.delete(item);
      if (this.selectionBar) {
        this.selectionBar.hidden = !this.selectionMode;
        this.selectionCount.textContent = `已选 ${this.selectedItems.size} 项`;
        this.copySelection.disabled = this.moveSelection.disabled = this.selectedItems.size === 0;
      }
      for (const card of this.contentEl.querySelectorAll(".mn-selectable")) {
        const selected = this.selectedItems.has(this.selectableItems.get(card.dataset.path));
        card.classList.toggle("mn-selection-active", this.selectionMode); card.classList.toggle("mn-selected", this.selectionMode && selected);
        if (this.selectionMode) {
          card.setAttribute("role", "checkbox"); card.setAttribute("aria-checked", String(selected));
          card.setAttribute("aria-label", `选择${card.dataset.selectionLabel}`);
        } else {
          card.removeAttribute("role"); card.removeAttribute("aria-checked");
          card.setAttribute("aria-label", `打开${card.dataset.selectionLabel}`);
        }
      }
    }
    openSelectionTransfer(operation) {
      if (this.selectedItems.size) new MoveItemModal(this.plugin, [...this.selectedItems], operation, this).open();
    }
    clearItemGestures() {
      for (const cancel of this.itemGestures || []) cancel();
      this.itemGestures = [];
    }
    bindItemMenu(card, openMenu) {
      const win = card.ownerDocument.defaultView;
      let timer = null, origin = null, suppressUntil = 0, heldMenu = false;
      const cancel = () => { if (timer !== null) win.clearTimeout(timer); timer = null; };
      (this.itemGestures ||= []).push(cancel);
      card.addEventListener("contextmenu", event => {
        event.preventDefault(); event.stopPropagation(); cancel();
        if (Date.now() < suppressUntil) return;
        if (origin || event.pointerType === "touch") { suppressUntil = Date.now() + 1000; heldMenu = true; }
        openMenu(event, null);
      });
      card.addEventListener("keydown", event => {
        if (event.key !== "ContextMenu" && !(event.shiftKey && event.key === "F10")) return;
        event.preventDefault(); event.stopPropagation(); openMenu(event, card);
      });
      card.addEventListener("pointerdown", event => {
        cancel(); origin = null; heldMenu = false; suppressUntil = 0;
        if (!["touch", "pen"].includes(event.pointerType) || !event.isPrimary) return;
        origin = { x: event.clientX, y: event.clientY };
        timer = win.setTimeout(() => {
          timer = null;
          if (!card.isConnected) return;
          suppressUntil = Date.now() + 1000; heldMenu = true;
          openMenu(event, card);
        }, 550);
      });
      card.addEventListener("pointermove", event => {
        if (origin && Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > 10) { cancel(); origin = null; }
      });
      for (const name of ["pointerup", "pointercancel", "pointerleave"]) card.addEventListener(name, () => {
        cancel(); origin = null;
        if (heldMenu) { suppressUntil = Date.now() + 1000; heldMenu = false; }
      });
      card.addEventListener("click", event => {
        if (Date.now() < suppressUntil) { event.preventDefault(); event.stopImmediatePropagation(); }
      }, true);
    }
    addItemMenuButton(parent, label, openMenu) {
      if (!this.plugin.settings.showItemMenuButton) return;
      parent.classList.add("mn-has-item-menu");
      if (parent.querySelector(".mn-note-preview")) parent.classList.add("mn-item-menu-preview");
      // Keep the control beside the card link so tapping never opens the item
      // or starts the card's long-press gesture.
      const more = button(parent, `${label}操作`, "ellipsis-vertical", event => {
        event.preventDefault(); event.stopPropagation();
        openMenu(event, event.currentTarget);
      }, "mn-icon-button mn-item-more");
      more.setAttribute("aria-haspopup", "dialog");
      more.setAttribute("aria-expanded", "false");
      more.addEventListener("pointerdown", event => event.stopPropagation());
      more.addEventListener("contextmenu", event => {
        event.preventDefault(); event.stopPropagation();
      });
    }
    clearFilePreviews() { for (const cleanup of this.filePreviewCleanups || []) cleanup(); this.filePreviewCleanups=[]; }
    bindFilePreview(card,file,iconView,cardView) {
      const cover=element(card,"span",iconView?"mn-note-preview mn-file-preview":cardView?"mn-card-cover mn-file-preview":"mn-list-images mn-file-preview");
      cover.classList.add(`mn-file-${file.extension}`);cover.setAttribute("aria-hidden","true");cover.dataset.count="1";
      if(iconView||cardView)card.insertBefore(cover,card.firstChild);
      const placeholder=element(cover,"span","mn-file-placeholder",file.extension.toUpperCase());
      const image=element(cover,"img",cardView?"mn-card-image":iconView?"mn-file-image":"mn-list-image");image.alt="";image.hidden=true;image.decoding="async";image.draggable=false;
      const summary=card.querySelector('.mn-card-summary,.mn-list-summary') || (iconView && file.extension==='pdf' ? element(card.querySelector('.mn-note-text'),'span','mn-note-meta') : null),initial=this.plugin.filePreviewService.entry(file);
      if(iconView&&summary)card.querySelector('.mn-note-title')?.after(summary);
      if(summary){if(summary.classList.contains('mn-gallery-text-cover')){summary.classList.remove('mn-gallery-text-cover');card.querySelector('.mn-note-title')?.after(summary);}summary.textContent=initial.text;}
      let alive=true,observer=null;const start=()=>{
        observer?.disconnect();this.plugin.filePreviewService.load(file,card.ownerDocument).then(entry=>{
          if(!alive||!card.isConnected)return;const changed=summary&&summary.textContent!==entry.text;if(summary)summary.textContent=entry.text;
          if(entry.thumbnail){image.src=entry.thumbnail;image.hidden=false;placeholder.hidden=true;}else placeholder.textContent=file.extension.toUpperCase();
          if(changed)this.notifySizeChange();
        });
      };
      const win=card.ownerDocument.defaultView;
      if(initial.ready||!win.IntersectionObserver)start();else{observer=new win.IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))start();},{rootMargin:'250px'});observer.observe(cover);}
      this.filePreviewCleanups??=[];this.filePreviewCleanups.push(()=>{alive=false;observer?.disconnect();});
    }
    clearCardLayouts() {
      for (const cleanup of this.cardLayoutCleanups || []) cleanup();
      this.cardLayoutCleanups = [];
    }
    bindCardLayout(items) {
      const win = items.ownerDocument.defaultView;
      const leaf = this.plugin.leafForElement(this.contentEl);
      let frame = null, disposed = false;
      const sync = () => {
        frame = null;
        if (disposed || !items.isConnected || !items.clientWidth) return;
        const style = win.getComputedStyle(items), unit = parseFloat(style.gridAutoRows), gap = parseFloat(style.rowGap) || 0;
        if (!unit) return;
        let changed = false;
        for (const row of items.children) {
          const card = row.querySelector(".mn-note-card,.mn-folder-card"), height = card?.getBoundingClientRect().height;
          if (!height) continue;
          const span = `span ${Math.ceil((height + gap) / (unit + gap))}`;
          if (row.style.gridRowEnd !== span) { row.style.gridRowEnd = span; changed = true; }
        }
        if (changed) this.notifySizeChange();
      };
      const schedule = () => { if (!disposed && frame === null) frame = win.requestAnimationFrame(sync); };
      const observer = win.ResizeObserver ? new win.ResizeObserver(schedule) : null;
      observer?.observe(items);
      for (const card of items.querySelectorAll(".mn-note-card,.mn-folder-card")) observer?.observe(card);
      win.addEventListener("resize", schedule);
      items.addEventListener("load", schedule, true); items.addEventListener("error", schedule, true);
      const controller = { leaf, preview: leaf?.view.previewMode?.containerEl, path: this.sourcePath, items };
      controller.dispose = () => {
        disposed = true; observer?.disconnect(); if (frame !== null) win.cancelAnimationFrame(frame);
        win.removeEventListener("resize", schedule); items.removeEventListener("load", schedule, true); items.removeEventListener("error", schedule, true);
        this.plugin.cardLayoutControllers.delete(controller);
      };
      this.plugin.cardLayoutControllers.add(controller);
      (this.cardLayoutCleanups ||= []).push(controller.dispose);
      schedule();
    }
    renderItems(parent, node, query, layout = this.plugin.settings.folderLayout, preserveOrder = false, presentation = "") {
      const match = text => !query || text.toLocaleLowerCase().includes(query);
      const compare = (a, b, folder) => {
        const name = item => folder ? item.name : this.noteTitle(item);
        const direction = this.plugin.settings.sortDirection === "asc" ? 1 : -1;
        const byName = () => this.plugin.nameCollator.compare(name(a), name(b)) || a.absPath?.localeCompare(b.absPath) || a.path?.localeCompare(b.path) || 0;
        if (!folder && this.quickFilter === "recent") return b.stat.mtime - a.stat.mtime || byName();
        if (this.plugin.settings.sortBy === "name") return byName() * direction;
        const time = item => {
          const value = folder
            ? (this.plugin.settings.sortBy === "created" ? item.createdTime : item.fileStats.latestModified)
            : (this.plugin.settings.sortBy === "created" ? item.stat?.ctime : item.stat?.mtime);
          return Number.isFinite(value) && value > 0 ? value : 0;
        };
        const left = time(a), right = time(b);
        // Unknown dates stay at the end in either direction.
        if (!left || !right) return left ? -1 : right ? 1 : byName();
        return (left - right) * direction || byName();
      };
      const folders = node.childFolders.filter(f => match(f.name)).sort((a, b) => compare(a, b, true));
      const notes = node.directNotes.filter(f => match(this.noteTitle(f)));
      if (!preserveOrder) notes.sort((a, b) => compare(a, b, false));
      const iconView = layout === "horizontal";
      const cardView = layout === "cards";
      const items = folders.length || notes.length
        ? element(parent, "div", `mn-items mn-folder-grid mn-note-list${iconView ? " mn-note-grid" : ""} mn-layout-${layout}`) : null;
      if (folders.length) {
        const paletteSlots = MULTICOLOR_STYLES.has(this.plugin.settings.colorStyle) && this.plugin.settings.folderIconColorMode !== "custom" ? folderPaletteSlots(folders) : null;
        folders.forEach(folder => {
          const shell = element(items, "div", "mn-folder-shell");
          shell.dataset.path = folder.absPath;
          const card = element(shell, "a", "mn-folder-card");
          card.title = folder.absPath;
          cardColor(card, this.plugin.itemColor(folder.absPath));
          if (paletteSlots)
            card.style.setProperty("--mn-folder-color", `var(--mn-folder-${paletteSlots.get(folder.absPath)})`);
          const path = core.mocPathForNode(folder);
          card.setAttribute("href", path);
          card.dataset.href = path;
          card.setAttribute("aria-label", `打开文件夹：${folder.name}`);
          const icon = element(card, "span", "mn-folder-icon");
          folderGlyph(icon, this.plugin.settings.folderIconStyle);
          const info = element(card, "span", "mn-folder-info");
          const title = element(info, "span", "mn-folder-title");
          colorDot(title, this.plugin.itemColor(folder.absPath));
          element(title, "span", "", folder.name);
          if (this.plugin.settings.colorFilter) element(info, "span", "mn-item-path", folder.absPath);
          element(info, "span", "mn-folder-meta", `${folder.fileStats.fileCount} 项${folder.fileStats.latestModified ? " · " + monthDay(folder.fileStats.latestModified) : ""}`);
          const folderItem = this.app.vault.getAbstractFileByPath(folder.absPath);
          this.bindSelectable(card, folderItem, `文件夹：${folder.name}`);
          const openMenu = (event, anchor) => this.plugin.showFileMenu(this.app.vault.getAbstractFileByPath(path), event, anchor, true, folder.absPath, this);
          this.bindItemMenu(card, openMenu);
          this.addItemMenuButton(shell, `文件夹：${folder.name}`, openMenu);
          card.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();
            if (this.selectionMode) { this.toggleSelection(folderItem); return; }
            this.goTo(folder.absPath).catch(error => new Notice(`打开导航失败：${error.message}`));
          });
        });
      }
      if (notes.length) {
        notes.forEach(file => {
          const row = element(items, "div", "mn-note-row"); row.dataset.path = file.path;if(file.extension === "pdf")row.classList.add("mn-note-pdf");
          const card = element(row, "a", "mn-note-card");
          card.title = file.path;
          cardColor(card, this.plugin.itemColor(file.path));
          card.setAttribute("href", file.path);
          card.dataset.href = file.path;
          if (cardView) card.setAttribute("aria-label", `打开笔记：${this.noteTitle(file)}`);
          if (presentation) setIcon(element(card, "span", "mn-wb-note-icon"), presentation === "workbench-pinned" ? "pin" : "file-text");
          if (iconView && file.extension === "md") {
            const preview = element(card, "span", "mn-note-preview");
            preview.setAttribute("aria-hidden", "true");
            element(preview, "span", "mn-preview-text", this.plugin.notePreviews.get(file.path)?.text || "暂无正文");
          } else if (iconView) setIcon(element(card, "span", "mn-note-icon"), "file");
          if (cardView) {
            const target = this.plugin.notePreviews.get(file.path)?.images?.[0];
            const src = target ? imageSource(this.app, file, target) : ["png", "jpg", "jpeg", "webp", "gif", "svg", "avif", "bmp"].includes(file.extension.toLowerCase()) ? this.app.vault.getResourcePath(file) : null;
            if (src) {
              const cover = element(card, "span", "mn-card-cover"); cover.setAttribute("aria-hidden", "true");
              const image = element(cover, "img", "mn-card-image"); image.alt = ""; image.loading = "lazy"; image.decoding = "async"; image.draggable = false;
              image.addEventListener("error", () => {
                cover.remove(); row.classList.add("mn-card-no-image");
                if (this.plugin.settings.skin === "gallery") {
                  const summary = card.querySelector(".mn-card-summary"), title = card.querySelector(".mn-note-title");
                  if (summary && title) { summary.classList.add("mn-gallery-text-cover"); title.parentElement.insertBefore(summary, title); }
                }
                this.notifySizeChange();
              }, { once: true });
              image.src = src;
            } else row.classList.add("mn-card-no-image");
          }
          const text = element(card, "span", "mn-note-text");
          const title = element(text, "span", "mn-note-title");
          colorDot(title, this.plugin.itemColor(file.path));
          element(title, "span", "", this.noteTitle(file));
          if (!iconView && presentation !== "workbench-pinned") {
            const summary = element(text, "span", cardView ? "mn-card-summary" : "mn-list-summary", file.extension === "md" ? (cardView ? cardBodyPreview(this.plugin.notePreviews.get(file.path)?.cardText, this.noteTitle(file)) : this.plugin.notePreviews.get(file.path)?.text) || "暂无正文" : `${file.extension.toUpperCase()} 文件`);
            if (cardView && this.plugin.settings.skin === "gallery" && !card.querySelector(".mn-card-cover")) {
              summary.classList.add("mn-gallery-text-cover"); text.insertBefore(summary, title);
            }
          }
          if (this.plugin.settings.colorFilter || cardView || file.extension === "pdf") element(text, "span", "mn-item-path", file.path);
          if (presentation === "workbench-recent" && file.stat?.mtime) {
            const meta = element(text, "span", "mn-note-meta"), date = new Date(file.stat.mtime), pad = n => String(n).padStart(2, "0");
            element(meta, "span", "mn-wb-desktop-date", `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${pad(date.getHours())}:${pad(date.getMinutes())}`);
            element(meta, "span", "mn-wb-mobile-date", monthDay(file.stat.mtime));
          } else if (presentation !== "workbench-pinned" && file.extension !== "pdf") element(text, "span", "mn-note-meta", `${iconView ? file.extension.toUpperCase() : ""}${file.stat?.mtime ? (iconView ? " · " : "") + monthDay(file.stat.mtime) : ""}`);
          if (!iconView && !cardView && presentation !== "workbench-pinned" && file.extension === "md") {
            const sources = [];
            for (const target of this.plugin.notePreviews.get(file.path)?.images || []) {
              const src = imageSource(this.app, file, target);
              if (src) sources.push(src);
              if (sources.length === 3) break;
            }
            if (sources.length) {
              const gallery = element(card, "span", "mn-list-images");
              gallery.dataset.count = String(sources.length); gallery.setAttribute("aria-hidden", "true");
              for (const src of sources) {
                const image = element(gallery, "img", "mn-list-image");
                image.alt = ""; image.loading = "lazy"; image.decoding = "async"; image.draggable = false;
                image.addEventListener("error", () => {
                  image.remove(); gallery.dataset.count = String(gallery.children.length);
                  if (!gallery.children.length) gallery.remove();
                  this.notifySizeChange();
                }, { once: true });
                image.src = src;
              }
            }
          }
          if (["pdf","canvas"].includes(file.extension) && presentation !== "workbench-pinned") {
            card.querySelector(".mn-note-icon")?.remove();row.classList.remove("mn-card-no-image");this.bindFilePreview(card,file,iconView,cardView);
          }
          if (iconView) setIcon(element(card, "span", "mn-note-arrow"), "chevron-right");
          this.bindSelectable(card, file, `文件：${file.name}`);
          const openMenu = (event, anchor) => this.plugin.showFileMenu(file, event, anchor, false, file.path, this);
          this.bindItemMenu(card, openMenu);
          this.addItemMenuButton(row, `文件：${file.name}`, openMenu);
          card.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();
            if (this.selectionMode) { this.toggleSelection(file); return; }
            this.captureNavigationPosition(file.path);
            this.plugin.openOrdinaryFile(file, null, false, this.plugin.leafForElement(this.contentEl)).catch(error => new Notice(`打开文件失败：${error.message}`));
          });
        });
      }
      if (cardView && items) this.bindCardLayout(items);
      if (!folders.length && !notes.length) {
        const empty = element(parent, "div", "mn-empty");
        setIcon(element(empty, "span", "mn-empty-icon"), query ? "search" : "folder-open");
        element(empty, "p", "", query ? "没有匹配的文件夹或笔记" : this.quickFilter === "recent" ? "最近一个月没有修改的文件" : this.quickFilter !== "all" ? "没有符合筛选条件的内容" : "这个目录还没有笔记");
      }
    }
    noteTitle(file) {
      const title = this.app.metadataCache.getFileCache(file)?.frontmatter?.title;
      return typeof title === "string" && title.trim() ? title : file.basename;
    }
  }

  return class NavigatorCardsPlugin extends BasePlugin {
    constructor(...args) {
      super(...args);
      this.managedPaths = new Set();
      this.workQueue = Promise.resolve();
      this.bulkDeleting = false;
      this.cardsUnloaded = false;
      this.hiddenStyleEl = null;
      this.viewRefreshTimer = null;
      this.cardBlocks = new Set();
      this.cardLayoutControllers = new Set();
      this.noteReadingContainers = new Set();
      this.cardElements = new WeakSet();
      this.selectionStates = new WeakMap();
      this.homeStates = new WeakMap();
      this.navigationStates = new WeakMap();
      this.folderCreatedTimes = new Map();
      this.notePreviews = new Map();
      this.settingsSaveQueue = Promise.resolve();
      this.updater = new core.GithubUpdater(this);
      this.mobile = new core.MobileService(this, core);
      this.filePreviewService = new core.FilePreviewService(this);
      this.colorStyleEl = null;
      this.appPaletteDocuments = new Map();
      this.popover = null;
      this.navigatorCreatedPaths = new Set();
      this.fileOperations = new Set();
      this.historyLeaves = new WeakSet();
      this.homepageReady = false;
      this.homepageTimer = null;
      this.startupHomepagePromise = null;
      this.navigationSettingsTimer = null;
      this.mobileChromeView = null;
      this.mobileChromeObserver = null;
      this.mobileSafeAreaEl = null;
      this.mobileSafeAreaCleanup = null;
      this.markdownRecoveryTimer = null;
      this.markdownRecoveryPromise = null;
      this.markdownRecoveryAgain = false;
      this.navigatorChecks = new Map();
      this.startupHomepagePending = false;
      this.nameCollator = new Intl.Collator("zh-CN-u-co-pinyin", { numeric: true, sensitivity: "base" });
    }
    getLanguage() { return "zh"; }
    t(key, vars = {}) {
      if (key === "ribbonOpenHome" && this.settings.cardNavigation) return "打开Mobile Navigator";
      return super.t(key, vars);
    }
    addSettingTab(tab) {
      if (tab instanceof core.MOCNavigatorSettingTab) {
        // Obsidian registers the tab without assigning plugin.settingsTab.
        this.cardsSettings = new CardsSettings(this.app, this);
        return super.addSettingTab(this.cardsSettings);
      }
      return super.addSettingTab(tab);
    }
    async loadSettings() {
      const legacy = await this.loadData();
      const migrated = core.Migration.migrateSettings(legacy, path => this.app.vault.getAbstractFileByPath(path) instanceof TFolder);
      if (migrated) {
        const root = this.manifest.dir || `${this.app.vault.configDir || ".obsidian"}/plugins/${this.manifest.id}`;
        const backupDir = `${root}/migration-backups`;
        if (!await this.app.vault.adapter.exists(backupDir)) await this.app.vault.adapter.mkdir(backupDir);
        const backup = `${backupDir}/mobile-navigator-1.0.0-${Date.now()}.json`;
        await this.app.vault.adapter.write(backup, JSON.stringify(legacy,null,2));
        migrated.mobileLegacyMigration.backup = backup;
        await this.saveData({settings:migrated});
      }
      await super.loadSettings();
      this.settings.cardNavigation = true;
      this.settings.nodeFolder = { ...this.settings.nodeFolder, enabled: false };
      this.settings = { ...this.settings, ...Object.fromEntries(Object.entries(DEFAULTS).map(([key, fallback]) => [key, this.settings[key] ?? fallback])) };
      this.mobile.normalize();
      normalizeAppearance(this.settings);
      if (![100, 250, 500, 1000].includes(this.settings.updateDelay)) this.settings.updateDelay = 250;
      if (!VIEW_LAYOUTS.some(([id]) => id === this.settings.folderLayout)) this.settings.folderLayout = "horizontal";
      if (!["small", "medium", "large"].includes(this.settings.iconSize)) this.settings.iconSize = DEFAULTS.iconSize;
      if (!["small", "medium", "large"].includes(this.settings.cardSize)) this.settings.cardSize = DEFAULTS.cardSize;
      if (!Number.isInteger(this.settings.navigationWidth) || this.settings.navigationWidth < 60 || this.settings.navigationWidth > 100 || this.settings.navigationWidth % 5) this.settings.navigationWidth = 100;
      if (!FOLDER_ICON_STYLES.some(([style]) => style === this.settings.folderIconStyle)) this.settings.folderIconStyle = DEFAULTS.folderIconStyle;
      if (!["theme", "custom"].includes(this.settings.folderIconColorMode)) this.settings.folderIconColorMode = DEFAULTS.folderIconColorMode;
      if (!validFolderColor(this.settings.folderIconColor)) this.settings.folderIconColor = DEFAULTS.folderIconColor;
      if (!MOBILE_CHROME_MODES.some(([mode]) => mode === this.settings.mobileChrome)) this.settings.mobileChrome = DEFAULTS.mobileChrome;
      if (typeof this.settings.showItemMenuButton !== "boolean") this.settings.showItemMenuButton = DEFAULTS.showItemMenuButton;
      try { this.settings.updateRepository = core.repositoryName(this.settings.updateRepository || DEFAULTS.updateRepository); }
      catch { this.settings.updateRepository = DEFAULTS.updateRepository; }
      if (!Number.isInteger(this.settings.textSize) || this.settings.textSize < 80 || this.settings.textSize > 150 || this.settings.textSize % 10) this.settings.textSize = DEFAULTS.textSize;
      this.settings.visibleExtensions = Array.isArray(this.settings.visibleExtensions)
        ? [...new Set(this.settings.visibleExtensions.filter(extension => typeof extension === "string").map(extension => extension.trim().replace(/^\./, "").toLowerCase()).filter(Boolean))]
        : [...DEFAULTS.visibleExtensions];
      const savedColors = this.settings.itemColors;
      this.settings.itemColors = Object.fromEntries(savedColors && typeof savedColors === "object" && !Array.isArray(savedColors)
        ? Object.entries(savedColors).filter(([, color]) => Object.hasOwn(COLORS, color)) : []);
      if (!["", "all", ...Object.keys(COLORS)].includes(this.settings.colorFilter)) this.settings.colorFilter = "";
      if (!Object.prototype.hasOwnProperty.call(SORT_LABELS, this.settings.sortBy)) this.settings.sortBy = "name";
      if (!["asc", "desc"].includes(this.settings.sortDirection)) this.settings.sortDirection = "asc";
      // Obsidian already persists device-specific workspaces. An inherited
      // plugin snapshot can overwrite desktop tabs or empty a mobile drawer.
      const savedData = await this.loadData();
      if (this.settings.workspaceSnapshot || savedData?.["workspace-snapshot"]) {
        this.settings.workspaceSnapshot = false;
        await this.saveSettings();
      }
    }
    async saveSettings() {
      const save = this.settingsSaveQueue.then(() => super.saveSettings());
      this.settingsSaveQueue = save.catch(() => {});
      await save;
      // Home may be renamed or moved through the original Home settings.
      this.updateHiddenFileStyles();
    }
    availableFileTypes() {
      const types = new Map(FILE_TYPES);
      for (const file of this.app.vault.getFiles()) {
        const extension = /\.excalidraw\.md$/i.test(file.name) ? "excalidraw" : file.extension.toLowerCase();
        if (extension && !types.has(extension)) types.set(extension, extension.toUpperCase());
      }
      for (const extension of this.settings.visibleExtensions) {
        if (!types.has(extension)) types.set(extension, extension.toUpperCase());
      }
      return [...types];
    }
    renderFileTypeSettings(parent) {
      const setting = new Setting(parent).setName("显示的文件类型").setDesc("勾选并点亮的类型会显示，未选中的类型隐藏。默认仅显示 Markdown、Canvas 和 PDF。");
      setting.settingEl.classList.add("mn-file-type-setting");
      setting.settingEl.dataset.mnSetting = "visibleExtensions";
      setting.controlEl.hidden = true;
      const choices = element(setting.settingEl, "div", "mn-file-types");
      choices.setAttribute("role", "group"); choices.setAttribute("aria-label", "显示的文件类型");
      const controls = new Map();
      const sync = () => {
        for (const [extension, { input, label }] of controls) {
          input.checked = this.settings.visibleExtensions.includes(extension);
          label.classList.toggle("is-selected", input.checked);
        }
      };
      for (const [extension, text] of this.availableFileTypes()) {
        const label = element(choices, "label", "mn-file-type");
        const input = element(label, "input"); input.type = "checkbox"; input.value = extension;
        element(label, "span", "", text);
        controls.set(extension, { input, label });
        input.addEventListener("change", () => {
          const selected = new Set(this.settings.visibleExtensions);
          if (input.checked) selected.add(extension); else selected.delete(extension);
          const save = this.setVisibleExtensions([...selected]); sync();
          save.catch(error => new Notice(`保存文件类型失败：${error.message}`));
        });
      }
      const actions = element(setting.settingEl, "div", "mn-file-type-actions");
      button(actions, "全选", null, () => { const save = this.setVisibleExtensions([...controls.keys()]); sync(); return save; }, "mn-file-type-action");
      button(actions, "全不选", null, () => { const save = this.setVisibleExtensions([]); sync(); return save; }, "mn-file-type-action");
      sync();
    }
    async setVisibleExtensions(extensions) {
      this.settings.visibleExtensions = [...new Set(extensions)];
      await this.saveSettings(); this.scheduleNavigationSettingsRefresh();
    }
    scheduleNavigationSettingsRefresh() {
      this.scheduleViewRefresh();
      if (this.navigationSettingsTimer !== null) window.clearTimeout(this.navigationSettingsTimer);
      this.navigationSettingsTimer = window.setTimeout(() => {
        this.navigationSettingsTimer = null;
        if (!this.cardsUnloaded && this.settings.initialized) this.rebuildAll().catch(error => console.error("[mobile-navigator]", error));
      }, 250);
    }
    async onload() {
      const coldStartup = !this.app.workspace.layoutReady;
      // Migrate saved tabs from version 1.0's custom view into actual MD tabs.
      const plugin = this;
      this.registerView(VIEW_TYPE, leaf => new class extends ItemView {
        getViewType() { return VIEW_TYPE; }
        getDisplayText() { return "Mobile Navigator"; }
        async setState(state) {
          window.setTimeout(() => {
            if (!plugin.cardsUnloaded) plugin.mobile.openLegacyPage(state || {},leaf).catch(error => new Notice(error.message));
          }, 0);
        }
      }(leaf));
      await super.onload();
      this.hiddenStyleEl = document.createElement("style");
      this.hiddenStyleEl.dataset.mobileNavigator = "hidden-files";
      document.head.appendChild(this.hiddenStyleEl);
      this.register(() => this.hiddenStyleEl?.remove());
      this.colorStyleEl = document.createElement("style");
      this.colorStyleEl.dataset.mobileNavigator = "color-labels";
      document.head.appendChild(this.colorStyleEl);
      this.register(() => this.colorStyleEl?.remove());
      this.updateColorStyles();
      this.addCommand({ id: "open-cards", name: "打开Mobile Navigator", callback: () => this.openCards() });
      this.addCommand({ id: "open-directory", name: "打开目录", callback: () => this.openCards() });
      this.addCommand({ id: "open-recent", name: "打开最近笔记", callback: () => this.mobile.openView("recent") });
      this.addCommand({ id: "open-favorites", name: "打开收藏", callback: () => this.mobile.openView("favorites") });
      this.addCommand({ id: "check-updates", name: "检查更新", callback: () => this.showPluginUpdate() });
      this.addCommand({ id: "restore-file-explorer", name: "恢复文件目录侧栏", callback: () => this.restoreFileExplorer() });
      this.addCommand({ id: "delete-all-pages", name: "删除全部导航页（移至回收站）", callback: () => this.deleteAllNavigatorPages() });
      this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
        const folder = file instanceof TFolder;
        if ((folder && file.isRoot()) || (!folder && (!(file instanceof TFile) || core.isManagedNavigatorFile(file, this.app.metadataCache, this.managedPaths)))) return;
        const pinned = this.settings[folder ? "workbenchFolders" : "workbenchPinned"].includes(file.path);
        menu.addItem(item => item.setTitle(pinned ? folder ? "取消收藏目录" : "取消收藏笔记" : folder ? "收藏目录" : "收藏笔记").setIcon(pinned ? "pin-off" : "pin").onClick(() => this.mobile.togglePin(file).catch(error => new Notice(error.message))));
      }));
      this.registerEvent(this.app.vault.on("create", file => { if (!this.writer.isWriting(file.path)) this.scheduleViewRefresh(); }));
      this.registerEvent(this.app.vault.on("modify", file => {
        this.notePreviews.delete(file.path); if (!this.writer.isWriting(file.path)) this.scheduleViewRefresh(); }));
      this.registerEvent(this.app.vault.on("delete", file => {
        this.folderCreatedTimes.clear();
        this.notePreviews.delete(file.path);
        this.migrateItemColors(file.path, null);
        this.managedPaths.delete(file.path);
        this.updateHiddenFileStyles();
        this.scheduleViewRefresh();
      }));
      this.registerEvent(this.app.vault.on("rename", (file, oldPath) => {
        this.folderCreatedTimes.clear();
        this.notePreviews.clear();
      this.filePreviewService?.clear();
        if (file instanceof TFolder && (this.settings.homePath === oldPath || this.settings.homePath.startsWith(oldPath + "/"))) {
          this.settings.homePath = file.path + this.settings.homePath.slice(oldPath.length);
          this.saveSettings().catch(error => new Notice(`主页路径保存失败：${error.message}`));
        }
        for (const block of this.cardBlocks) {
          if (block.sourcePath === oldPath || block.sourcePath.startsWith(oldPath + "/")) block.sourcePath = file.path + block.sourcePath.slice(oldPath.length);
          if (block.folderPath === oldPath || block.folderPath.startsWith(oldPath + "/")) block.folderPath = file.path + block.folderPath.slice(oldPath.length);
        }
        this.migrateItemColors(oldPath, file.path);
        for (const path of [...this.managedPaths]) {
          if (path === oldPath || path.startsWith(oldPath + "/")) {
            this.managedPaths.delete(path);
            this.managedPaths.add(file.path + path.slice(oldPath.length));
          }
        }
        this.updateHiddenFileStyles();
        this.scheduleViewRefresh();
      }));
      this.registerEvent(this.app.metadataCache.on("changed", (file, data) => {
        if (file.extension === "md" && typeof data === "string") {
          if (core.isManagedNavigatorPageContent(data)) this.managedPaths.add(file.path);
          else this.managedPaths.delete(file.path);
          this.updateHiddenFileStyles();
        }
        this.scheduleViewRefresh();
        this.scheduleMarkdownRecovery();
      }));
      this.registerEvent(this.app.metadataCache.on("resolved", () => this.scheduleMarkdownRecovery()));
      this.registerMarkdownCodeBlockProcessor("mobile-navigator", async (source, el, ctx) => {
        if (this.cardsUnloaded) return;
        if (!this.managedPaths.has(ctx.sourcePath)) {
          const info = ctx.getSectionInfo(el);
          if (info && core.isManagedNavigatorPageContent(info.text)) {
            this.managedPaths.add(ctx.sourcePath);
            this.updateHiddenFileStyles();
          }
        }
        const managed = this.managedPaths.has(ctx.sourcePath) || await this.ensureManagedNavigator(ctx.sourcePath);
        if (!managed || this.cardsUnloaded) return;
        if (!this.settings.cardNavigation) { el.style.display = "none"; return; }
        const navigationView = source.match(/^view: (root|recent|favorites|collection|filtered)\s*$/m)?.[1] || "";
        for (const existing of [...this.cardBlocks]) if (existing.contentEl === el) existing.unload();
        const block = new CardsBlock(el, this, ctx.sourcePath, navigationView);
        block.mobilePage = this.mobile.parsePage(source, navigationView, ctx.sourcePath);
        ctx.addChild(block);
        // Let native Markdown measure the completed cards, not the empty shell.
        await block.ready;
      });
      this.registerMarkdownPostProcessor((el, ctx) => {
        if (this.cardsUnloaded) return;
        const info = ctx.getSectionInfo(el);
        if (!info) return;
        if (!this.managedPaths.has(ctx.sourcePath)) {
          if (!core.isManagedNavigatorPageContent(info.text)) return;
          this.managedPaths.add(ctx.sourcePath);
        }
        const lines = info.text.split("\n");
        const start = lines.findIndex(line => /^## (自动导航|Auto Navigator)\s*$/.test(line));
        if (start < 0) return;
        // Postprocessing can run before the async code processor adds its DOM
        // marker. Identify that section from the source too, so it is never
        // collapsed together with the generated fallback links.
        const cardStart = lines.findIndex((line, index) => index > start && /^```mobile-navigator\s*$/.test(line));
        const cardEnd = cardStart < 0 ? -1 : lines.findIndex((line, index) => index > cardStart && /^```\s*$/.test(line));
        if (el.classList.contains("mn-md-cards") || el.querySelector(".mn-md-cards")
            || cardStart >= 0 && info.lineStart <= (cardEnd < 0 ? lines.length : cardEnd)
              && (info.lineEnd ?? info.lineStart) >= cardStart) {
          el.classList.remove("mn-fallback-navigation");
          return;
        }
        if (this.settings.cardNavigation) {
          const intro = lines.slice(0, start).join("\n");
          const defaultIntro = /## 说明\s*\n\s*可以在这里写目录说明、项目背景、常用链接。插件不会修改本节内容。\s*\n---\s*$/.test(intro);
          const descriptionStart = lines.findIndex(line => line === "## 说明");
          if (defaultIntro && info.lineStart >= descriptionStart && info.lineStart < start) {
            el.classList.add("mn-fallback-navigation");
          } else if (info.lineStart === start - 2 && lines[info.lineStart] === "---") {
            el.classList.add("mn-fallback-navigation");
          }
        }
        let end = lines.findIndex((line, index) => index > start && /^---\s*$/.test(line));
        if (end < 0) end = lines.length;
        if (info.lineStart < start || info.lineStart > end) return;
        // Real wikilinks remain in the file for disabled-plugin fallback,
        // backlinks and the graph. Hide only this generated region in card mode.
        if (this.settings.cardNavigation && lines.some(line => line === "```mobile-navigator")
            && !el.classList.contains("mn-md-cards") && !el.querySelector(".mn-md-cards")) {
          el.classList.add("mn-fallback-navigation");
        }
        el.addEventListener("click", event => {
          const link = event.target.closest("a.internal-link");
          if (!link || !el.contains(link)) return;
          const target = link.getAttribute("data-href") || link.getAttribute("href");
          const file = this.app.metadataCache.getFirstLinkpathDest(target, ctx.sourcePath);
          if (!(file instanceof TFile)) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          const action = this.managedPaths.has(file.path)
            ? this.openNavigatorNote(file.path, this.leafForElement(el))
            : this.openOrdinaryFile(file, null, false, this.leafForElement(el));
          action.catch(error => new Notice(`打开失败：${error.message}`));
        }, true);
      });


      this.registerEvent(this.app.workspace.on("file-open", file => {

        if (file instanceof TFile && !core.isManagedNavigatorFile(file, this.app.metadataCache, this.managedPaths) && this.settings.lastOpenedNote !== file.path) {
          this.settings.lastOpenedNote = file.path;
          this.saveSettings().catch(error => console.error("[mobile-navigator] 保存阅读位置失败", error));
        }
        this.updateDocumentStyles();
        this.scheduleMarkdownRecovery();
        for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
          this.watchNavigationHistory(leaf);
          const selection = this.selectionStates.get(leaf);
          if (selection && selection.file !== leaf.view.file) { selection.mode = false; selection.items.clear(); this.selectionStates.delete(leaf); }
        }
      }));
      this.registerEvent(this.app.workspace.on("active-leaf-change", () => { this.updateDocumentStyles(); this.scheduleEmptyHomepage(); this.scheduleMarkdownRecovery(); }));
      this.registerEvent(this.app.workspace.on("layout-change", () => { this.updateDocumentStyles(); this.scheduleEmptyHomepage(); this.scheduleMarkdownRecovery(); }));
      this.app.workspace.onLayoutReady(() => {
        if (this.cardsUnloaded) return;
        // Repair an empty mobile drawer without replacing the native layout.
        if (this.app.isMobile) this.restoreFileExplorer(false).catch(error => console.error("[mobile-navigator]", error));
        for (const leaf of this.app.workspace.getLeavesOfType("markdown")) this.watchNavigationHistory(leaf);
        for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
          this.openCards(leaf.view.folderPath || "", false, leaf);
        }
        if (!this.homepageReady) {
          this.homepageReady = true;
          this.startupHomepagePending = coldStartup;
        }
        // Restored previews may predate registration of the code processor.
        // Discover pages after restoration, then invalidate those previews.
        this.refreshManagedPaths().then(async () => {
          if (this.cardsUnloaded) return;
          await this.recoverMarkdownViews();
          this.scheduleEmptyHomepage();
        }).catch(error => console.error("[mobile-navigator]", error));
      });
    }
    async restoreFileExplorer(show = true) {
      const workspace = this.app.workspace;
      let leaf = workspace.getLeavesOfType("file-explorer")[0];
      if (!leaf) {
        if (!this.app.internalPlugins?.plugins?.["file-explorer"]?.enabled) {
          if (show) new Notice("请先在设置 → 核心插件中启用“文件列表”。");
          return;
        }
        const previousLeaf = workspace.activeLeaf;
        const wasCollapsed = workspace.leftSplit?.collapsed ?? true;
        await this.app.commands.executeCommandById("file-explorer:open");
        leaf = workspace.getLeavesOfType("file-explorer")[0];
        if (!show) {
          if (previousLeaf) workspace.setActiveLeaf(previousLeaf, { focus: false });
          if (wasCollapsed) workspace.leftSplit?.collapse?.();
          return leaf;
        }
      }
      if (show && leaf) await workspace.revealLeaf(leaf);
      return leaf;
    }
    async openHome() { return this.openCards(); }
    homepageFile() {
      if (!this.settings.navigatorAsHomepage || this.cardsUnloaded) return null;
      const path = core.computeHomePath(this.settings);
      const file = this.app.vault.getAbstractFileByPath(path);
      // Missing/deleted Home is left for explicit initialization, never recreated
      // by a new-tab event or a startup callback.
      return file instanceof TFile && this.managedPaths.has(path) ? file : null;
    }
    scheduleEmptyHomepage() {
      if (this.homepageTimer !== null) window.clearTimeout(this.homepageTimer);
      this.homepageTimer = null;
      if (!this.homepageReady || !this.homepageFile()) return;
      const workspace = this.app.workspace;
      const leaf = workspace.activeLeaf;
      if (leaf?.view?.getViewType?.() !== "empty" || workspace.isInSidebar?.(leaf)) return;
      // File opening can briefly activate an empty leaf. Let that operation
      // finish before checking again so a requested file keeps its own tab.
      this.homepageTimer = window.setTimeout(() => {
        this.homepageTimer = null;
        const file = this.homepageFile();
        if (!file || workspace.activeLeaf !== leaf || leaf.working || leaf.view?.getViewType?.() !== "empty"
            || !workspace.getLeavesOfType("empty").includes(leaf)) return;
        this.openNavigatorNote(file.path, leaf).catch(error => console.error("[mobile-navigator]", error));
      }, 0);
    }
    async openStartupHomepage() {
      if (this.startupHomepagePromise) return this.startupHomepagePromise;
      const file = this.homepageFile();
      if (!file) return false;
      const workspace = this.app.workspace;
      const leaf = workspace.getLeavesOfType("markdown").find(leaf => !workspace.isInSidebar?.(leaf)
          && (leaf.view.file?.path || leaf.getViewState?.().state?.file) === file.path)
        || workspace.getLeavesOfType("empty").find(leaf => !workspace.isInSidebar?.(leaf))
        || workspace.getLeaf("tab");
      this.startupHomepagePromise = this.mobile.openStart(leaf).then(() => true);
      try { return await this.startupHomepagePromise; }
      finally { this.startupHomepagePromise = null; }
    }
    watchNavigationHistory(leaf) {
      if (!this.historyLeaves.has(leaf) && typeof leaf.on === "function") {
        this.historyLeaves.add(leaf);
        this.registerEvent(leaf.on("history-change", () => this.resetHomeHistory(leaf)));
      }
      this.resetHomeHistory(leaf);
    }
    resetHomeHistory(leaf) {
      if (leaf.view?.file?.path !== core.computeHomePath(this.settings)) return;
      // Native history records the previous view after file-open, and also
      // changes when returning to Home. Listen to history-change for both.
      if (this.managedPaths.has(leaf.view?.file?.path)) this.clearNavigationHistory(leaf);
    }
    clearNavigationHistory(leaf) {
      const history = leaf?.history;
      if (!Array.isArray(history?.backHistory) || !Array.isArray(history?.forwardHistory)) return;
      if (!history.backHistory.length && !history.forwardHistory.length) return;
      history.backHistory.length = 0;
      history.forwardHistory.length = 0;
      leaf.trigger?.("history-change");
      this.app.workspace.requestSaveLayout?.();
    }
    leafForElement(el) {
      // Resolve the originating pane even if another split pane is active.
      return this.app.workspace.getLeavesOfType("markdown").find(leaf => leaf.view.containerEl?.contains(el))
        || this.app.workspace.getLeaf(false);
    }
    async openCards(folderPath = "", newTab = false, originLeaf = null) {
      const scan = await this.scanVaultWithManagedFallback();
      const node = core.findFolderByPath(scan.root, folderPath);
      if (!node) { new Notice("文件夹已不存在。"); return; }
      const path = folderPath ? core.mocPathForNode(node) : core.computeHomePath(this.settings);
      if (!(this.app.vault.getAbstractFileByPath(path) instanceof TFile)) {
        if (!this.settings.initialized) { await this.initializeVault({confirm:false}); return this.openCards(folderPath,newTab,originLeaf); }
        await this.rebuildAll();
      }
      const leaf = newTab ? this.app.workspace.getLeaf("tab") : originLeaf || this.app.workspace.getLeaf(false);
      if (!folderPath) {
        this.captureLeafNavigation(leaf);
        this.navigationStates.get(leaf)?.delete(this.app.vault.getAbstractFileByPath(path));
        this.homeStates.delete(leaf);
      }
      return this.openNavigatorNote(path, leaf);
    }
    async openNavigatorNote(path, leaf = null, mode = "preview") {
      const file = this.app.vault.getAbstractFileByPath(path);
      if (!(file instanceof TFile)) return;
      leaf = leaf || this.app.workspace.getLeaf(false);
      this.watchNavigationHistory(leaf);
      this.captureLeafNavigation(leaf);
      // openFile records native history. Do not follow it with setViewState,
      // which would replace the navigation state outside the history operation.
      await leaf.openFile(file, { active: true, state: { mode } });
      this.resetHomeHistory(leaf);
      await this.app.workspace.revealLeaf(leaf);
      return leaf;
    }
    async openOrdinaryFile(file, mode = null, background = false, leaf = null, readingState = null) {
      if (!(file instanceof TFile)) throw new Error("这个文件已不存在，请刷新首页。");
      if (background) return this.openFileInBackground(file, mode);
      leaf = leaf || this.app.workspace.getLeaf(false);
      this.watchNavigationHistory(leaf);
      this.captureLeafNavigation(leaf);
      await leaf.openFile(file, { active: true, ...(readingState || mode ? { state: { ...readingState, ...(mode ? { mode } : {}) } } : {}) });
      await this.app.workspace.revealLeaf(leaf);
      // Some native views update their mode/DOM after file-open. Apply the
      // ordinary-note width once the requested file has finished opening.
      this.updateDocumentStyles();
      if (!core.isManagedNavigatorFile(file, this.app.metadataCache, this.managedPaths) && this.settings.lastOpenedNote !== file.path) {
        this.settings.lastOpenedNote = file.path;
        this.saveSettings().catch(error => console.error("[mobile-navigator] 保存阅读位置失败", error));
      }
      return leaf;
    }
    async openFileInBackground(file, mode = null) {
      if (!(file instanceof TFile) || this.app.vault.getAbstractFileByPath(file.path) !== file) throw new Error("文件已不存在，请刷新导航。");
      const workspace = this.app.workspace;
      const previousLeaf = workspace.activeLeaf;
      const leaf = workspace.getLeaf("tab");
      try {
        await leaf.openFile(file, { active: false, ...(mode ? { state: { mode } } : {}) });
      } catch (error) { leaf.detach(); throw error; }
      finally {
        // Older versions can activate a newly created tab before openFile.
        if (previousLeaf && workspace.activeLeaf === leaf) workspace.setActiveLeaf(previousLeaf, { focus: false });
      }
      return leaf;
    }
    captureLeafNavigation(leaf) {

      for (const block of this.cardBlocks) if (block.navigationLeaf === leaf && block.navigationFile === leaf.view.file) {
        block.captureNavigationPosition(); block.leavingNavigation = true;
      }
    }
    showFileMenu(file, event, anchor = null, navigator = false, tagPath = file?.path, block = null) {
      if (!(file instanceof TFile) && !(navigator && this.app.vault.getAbstractFileByPath(tagPath) instanceof TFolder)) { new Notice("文件或文件夹已不存在。"); return; }
      const menu = new CardsPopover(this, anchor, "文件操作", event);
      const pinItem = navigator ? this.app.vault.getAbstractFileByPath(tagPath) : file;
      if ((pinItem instanceof TFolder && !pinItem.isRoot()) || (!navigator && pinItem instanceof TFile)) {
        const folder = pinItem instanceof TFolder, pinned = this.settings[folder ? "workbenchFolders" : "workbenchPinned"].includes(pinItem.path);
        menu.addItem(pinned ? folder ? "取消收藏目录" : "取消收藏笔记" : folder ? "收藏目录" : "收藏笔记", pinned ? "pin-off" : "pin", null, () => this.mobile.togglePin(pinItem));
        menu.separator();
      }
      if (block) {
        menu.addItem("多选", "list-checks", null, () => block.startSelection(navigator ? this.app.vault.getAbstractFileByPath(tagPath) : file));
        menu.separator();
      }
      if (this.settings.folderLayout === "vertical" && file instanceof TFile) {
        menu.addItem("在新标签页后台打开", "copy-plus", null, () => this.openFileInBackground(file, navigator ? "preview" : null));
        menu.separator();
      }
      if (navigator) {
        const folder = this.app.vault.getAbstractFileByPath(tagPath);
        if (folder instanceof TFolder && !folder.isRoot()) {
          menu.separator();
          menu.addItem("重命名文件夹…", "pencil", null, () => new RenameFolderModal(this, folder).open());
          menu.addItem("移动到…", "folder-input", null, () => new MoveItemModal(this, folder).open());
        }
      }
      if (!navigator) {
        menu.separator();
        menu.addItem("移动到…", "folder-input", null, () => new MoveItemModal(this, file).open());
        menu.addItem("删除…", "trash-2", null, () => new DeleteFileModal(this, file).open());
      }
      menu.show();
    }
    itemColor(path) {
      const direct = this.settings.itemColors?.[path];
      if (Object.hasOwn(COLORS, direct)) return direct;
      if (this.managedPaths.has(path) && path !== core.computeHomePath(this.settings)) {
        return this.settings.itemColors?.[path.slice(0, path.lastIndexOf("/"))] || "";
      }
      return "";
    }
    async setItemColor(path, color) {
      if (!this.app.vault.getAbstractFileByPath(path)) throw new Error("文件或文件夹已不存在。");
      if (color && !Object.hasOwn(COLORS, color)) return;
      if (color) this.settings.itemColors = { ...this.settings.itemColors, [path]: color };
      else delete this.settings.itemColors[path];
      await this.saveSettings(); this.scheduleViewRefresh();
    }
    migrateItemColors(oldPath, newPath) {
      this.mobile.migrate(oldPath, newPath);
      const matches = Object.entries(this.settings.itemColors).filter(([path]) => path === oldPath || path.startsWith(oldPath + "/"));
      if (!matches.length) return;
      for (const [path] of matches) delete this.settings.itemColors[path];
      if (newPath !== null) for (const [path, color] of matches) this.settings.itemColors = { ...this.settings.itemColors, [newPath + path.slice(oldPath.length)]: color };
      this.updateColorStyles();
      this.saveSettings().catch(error => new Notice(`颜色标记保存失败：${error.message}`));
    }
    updateColorStyles() {
      if (!this.colorStyleEl) return;
      const paths = new Set([...Object.keys(this.settings.itemColors || {}), ...this.managedPaths]);
      this.colorStyleEl.textContent = [...paths].flatMap(path => {
        const color = COLORS[this.itemColor(path)];
        if (!color) return [];
        const quoted = cssString(path);
        return [`.workspace-leaf-content[data-type="file-explorer"] .nav-file-title[data-path=${quoted}] > .nav-file-title-content::before,
.workspace-leaf-content[data-type="file-explorer"] .nav-folder-title[data-path=${quoted}] > .nav-folder-title-content::before {
 content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 6px; background: ${color.value}; vertical-align: middle; flex-shrink: 0;
}`];
      }).join("\n");
    }
    async setColorFilter(color) {
      if (!["", "all", ...Object.keys(COLORS)].includes(color)) return;
      this.settings.colorFilter = color;
      for (const block of this.cardBlocks) block.query = "";
      await this.saveSettings(); this.scheduleViewRefresh();
    }
    async prepareNotePreviews(files) {
      const notes = files.filter(file => file.extension === "md");
      let index = 0;
      const worker = async () => {
        while (index < notes.length) {
          const file = notes[index++], signature = `${file.stat?.mtime}:${file.stat?.size}`;
          const cached = this.notePreviews.get(file.path);
          if (cached?.signature === signature) { await cached.pending; continue; }
          const path = file.path, entry = { signature, text: "", cardText: "", images: [] };
          this.notePreviews.set(path, entry);
          entry.pending = (async () => {
            try {
              const content = await this.app.vault.cachedRead(file);
              if (this.notePreviews.get(path) === entry) { entry.text = plainPreview(content); entry.cardText = plainPreview(content, 1400, true); entry.images = previewImages(content); }
            } catch { if (this.notePreviews.get(path) === entry) entry.text = "无法读取预览"; }
          })();
          await entry.pending;
        }
      };
      await Promise.all(Array.from({ length: Math.min(8, notes.length) }, worker));
    }
    allVaultFolders() {
      const root = this.app.vault.getRoot(), folders = [];
      const visit = folder => { for (const child of folder.children) if (child instanceof TFolder) { folders.push(child); visit(child); } };
      visit(root);
      return [root, ...folders.sort((a, b) => this.nameCollator.compare(a.path, b.path))];
    }
    visibleTransferFolders() {
      const root = this.app.vault.getRoot(), folders = [];
      const visit = folder => {
        for (const child of folder.children) if (child instanceof TFolder && !core.isFolderExcluded(child, this.settings)) {
          folders.push(child); visit(child);
        }
      };
      visit(root);
      return [root, ...folders.sort((a, b) => this.nameCollator.compare(a.path, b.path))];
    }
    async withFileOperation(file, operation) {
      if (!(file instanceof TFile) || this.app.vault.getAbstractFileByPath(file.path) !== file) throw new Error("文件已不存在，请刷新导航。");
      if (core.isManagedNavigatorFile(file, this.app.metadataCache, this.managedPaths)) throw new Error("请在导航页维护设置中管理自动生成的导航页。");
      if (this.fileOperations.has(file)) throw new Error("该文件正在处理，请稍后再试。");
      this.fileOperations.add(file);
      try { return await operation(); }
      finally { this.fileOperations.delete(file); }
    }
    async refreshAfterFileChange(paths) {
      if (this.settings.initialized) {
        try { await this.rebuildByPaths(paths); }
        catch (error) { new Notice(`文件操作已完成，但导航更新失败：${error.message}`); }
      }
      this.scheduleViewRefresh();
    }
    async moveFile(file, targetPath) {
      return this.withFileOperation(file, async () => {
        const target = targetPath ? this.app.vault.getAbstractFileByPath(targetPath) : this.app.vault.getRoot();
        if (!(target instanceof TFolder)) throw new Error("目标文件夹已不存在。");
        if (file.parent === target) throw new Error("文件已经在这个文件夹中。");
        const oldPath = file.path;
        const destination = (target.isRoot() ? "" : target.path + "/") + file.name;
        if (this.app.vault.getAbstractFileByPath(destination) || await this.app.vault.adapter?.exists?.(destination)) throw new Error("目标目录已有同名文件，无法移动。请先重命名或选择其他目录。");
        if (file.extension === "md" && file.basename === target.name) throw new Error("这个名称用于目标文件夹的导航页，请先重命名文件或选择其他目录。");
        await this.app.fileManager.renameFile(file, destination);
        await this.refreshAfterFileChange([oldPath, destination]);
      });
    }
    async deleteFile(file) {
      return this.withFileOperation(file, async () => {
        const oldPath = file.path;
        await this.app.vault.trash(file, false);
        await this.refreshAfterFileChange([oldPath]);
      });
    }
    async copyItemTree(item, destination) {
      if (item instanceof TFolder) {
        const children = [...item.children];
        await this.app.vault.createFolder(destination);
        for (const child of children) await this.copyItemTree(child, `${destination}/${child.name}`);
      } else {
        const data = await this.app.vault.readBinary(item);
        this.navigatorCreatedPaths.add(destination);
        try {
          await this.app.vault.createBinary(destination, data);
          if (core.isManagedNavigatorFile(item, this.app.metadataCache, this.managedPaths)) this.managedPaths.add(destination);
        } finally { this.navigatorCreatedPaths.delete(destination); }
      }
    }
    async transferItems(items, targetPath, operation) {
      if (!["copy", "move"].includes(operation)) throw new Error("不支持的批量操作。");
      const affected = new Set(), completed = [];
      try {
        await this.runNavigationTask(async () => {
          const target = targetPath ? this.app.vault.getAbstractFileByPath(targetPath) : this.app.vault.getRoot();
          if (!(target instanceof TFolder)) throw new Error("目标文件夹已不存在。");
          const unique = [...new Set(items)];
          if (!unique.length) throw new Error("请先选择文件或文件夹。");
          for (const item of unique) {
            if (!(item instanceof TFile) && !(item instanceof TFolder) || item instanceof TFolder && item.isRoot() || this.app.vault.getAbstractFileByPath(item.path) !== item) throw new Error("选择的项目已不存在，请重新选择。");
            if (item instanceof TFile && core.isManagedNavigatorFile(item, this.app.metadataCache, this.managedPaths)) throw new Error("不能单独复制或移动自动生成的导航页。");
          }
          // A selected folder already includes its selected descendants.
          const roots = unique.filter(item => !unique.some(parent => parent instanceof TFolder && parent !== item && item.path.startsWith(parent.path + "/")));
          const destinations = new Set();
          const plan = [];
          for (const item of roots) {
            if (this.fileOperations.has(item)) throw new Error(`“${item.name}”正在处理，请稍后再试。`);
            if (item instanceof TFolder && (target === item || target.path.startsWith(item.path + "/"))) throw new Error("不能将文件夹复制或移入自身或它的子文件夹。");
            if (item.parent === target) throw new Error(`“${item.name}”已经在目标目录中，请选择其他目录。`);
            const destination = (target.isRoot() ? "" : target.path + "/") + item.name;
            if (destinations.has(destination)) throw new Error(`选择的项目中有同名的“${item.name}”，请分批操作。`);
            destinations.add(destination);
            if (this.app.vault.getAbstractFileByPath(destination) || await this.app.vault.adapter?.exists?.(destination)) throw new Error(`目标目录已有“${item.name}”，请选择其他目录。`);
            if (item instanceof TFile && item.extension === "md" && item.basename === target.name) throw new Error(`“${item.name}”与目标文件夹的导航页同名，请选择其他目录。`);
            plan.push({ item, oldPath: item.path, destination });
          }
          for (const { item } of plan) this.fileOperations.add(item);
          try {
            for (const { item, oldPath, destination } of plan) {
              affected.add(oldPath.includes("/") ? oldPath.slice(0, oldPath.lastIndexOf("/")) : "");
              affected.add(destination);
              if (operation === "copy") {
                await this.copyItemTree(item, destination);
                for (const [path, color] of Object.entries(this.settings.itemColors)) {
                  if (path === oldPath || path.startsWith(oldPath + "/")) this.settings.itemColors[destination + path.slice(oldPath.length)] = color;
                }
              } else await this.app.fileManager.renameFile(item, destination);
              completed.push(item);
            }
          } catch (error) {
            const failure = new Error(`已完成 ${completed.length}/${plan.length} 项：${error.message}。请检查目标目录后再处理剩余项目。`);
            failure.completedItems = completed; throw failure;
          } finally { for (const { item } of plan) this.fileOperations.delete(item); }
        });
      } finally {
        if (operation === "copy" && completed.length) {
          this.updateColorStyles();
          await this.saveSettings().catch(error => new Notice(`复制已完成，但颜色标记保存失败：${error.message}`));
        }
        if (affected.size) {
          for (const folder of this.allVaultFolders()) if ([...affected].some(path => path && folder.path.startsWith(path + "/"))) affected.add(folder.path);
          await this.refreshAfterFileChange([...affected]);
        }
      }
      return completed;
    }
    async moveFolder(folder, targetPath) {
      if (!(folder instanceof TFolder) || folder.isRoot() || this.app.vault.getAbstractFileByPath(folder.path) !== folder) throw new Error("当前文件夹已不存在，或不能移动根目录。");
      if (this.fileOperations.has(folder)) throw new Error("该文件夹正在处理，请稍后再试。");
      const target = targetPath ? this.app.vault.getAbstractFileByPath(targetPath) : this.app.vault.getRoot();
      if (!(target instanceof TFolder)) throw new Error("目标文件夹已不存在。");
      if (target === folder || target.path.startsWith(folder.path + "/")) throw new Error("不能将文件夹移入自身或它的子文件夹。");
      if (folder.parent === target) throw new Error("文件夹已经在这个位置。");
      const oldPath = folder.path, oldParent = folder.parent.isRoot() ? "" : folder.parent.path;
      const destination = (target.isRoot() ? "" : target.path + "/") + folder.name;
      if (this.app.vault.getAbstractFileByPath(destination) || await this.app.vault.adapter?.exists?.(destination)) throw new Error("目标目录已有同名文件或文件夹，请选择其他目录。");
      this.fileOperations.add(folder);
      try {
        await this.app.fileManager.renameFile(folder, destination);
        const descendants = this.allVaultFolders().filter(child => child.path.startsWith(destination + "/")).map(child => child.path);
        await this.refreshAfterFileChange([oldParent, destination, ...descendants]);
      } finally { this.fileOperations.delete(folder); }
    }
    async renameFolderNavigator(folder, oldName) {
      const oldPage = null; // Stable managed filename does not change when its folder is renamed.
      const newPagePath = `${folder.path}/${folder.name}.md`;
      if (oldPage instanceof TFile && !this.app.vault.getAbstractFileByPath(newPagePath) && core.isManagedNavigatorPageContent(await this.app.vault.cachedRead(oldPage))) {
        await this.app.fileManager.renameFile(oldPage, newPagePath);
      }
    }
    async renameFolder(folder, input) {
      if (!(folder instanceof TFolder) || folder.isRoot() || this.app.vault.getAbstractFileByPath(folder.path) !== folder) throw new Error("当前文件夹已不存在，或不能重命名根目录。");
      const name = input.trim();
      if (!name) throw new Error("请输入文件夹名称。");
      if (name === "." || name === ".." || /[/\\:*?"<>|\u0000-\u001f]/.test(name) || name.endsWith(".")) throw new Error("名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。");
      if (name === folder.name) return;
      if (this.fileOperations.has(folder)) throw new Error("该文件夹正在处理，请稍后再试。");
      const oldPath = folder.path, oldName = folder.name;
      const parentPath = folder.parent.isRoot() ? "" : folder.parent.path;
      const destination = (parentPath ? parentPath + "/" : "") + name;
      if (this.app.vault.getAbstractFileByPath(destination) || await this.app.vault.adapter?.exists?.(destination)) throw new Error("当前目录已存在同名文件或文件夹，请换一个名称。");
      if (this.app.vault.getAbstractFileByPath(`${oldPath}/${name}.md`)) throw new Error("文件夹内已有与新名称同名的笔记，请换一个名称，避免与导航页冲突。");
      this.fileOperations.add(folder);
      try {
        await this.app.fileManager.renameFile(folder, destination);
        // Explicit actions also maintain the navigator when automatic updates are off.
        await this.runNavigationTask(() => this.renameFolderNavigator(folder, oldName));
        const descendants = this.allVaultFolders().filter(child => child.path.startsWith(destination + "/")).map(child => child.path);
        await this.refreshAfterFileChange([parentPath, destination, ...descendants]);
      } finally { this.fileOperations.delete(folder); }
    }
    showSettingsMenu(anchor, block) {
      const menu = new CardsPopover(this, anchor, "导航设置");
      menu.addItem("刷新", "refresh-cw", null, () => {
        this.folderCreatedTimes.clear(); this.notePreviews.clear();
        return block.render();
      });
      menu.addItem(this.settings.initialized ? "更新导航页" : "生成导航页", "list-restart", null,
        () => this.settings.initialized ? this.rebuildAll() : this.initializeVault());
      const profile = deviceProfile(this.app, menu.el.ownerDocument);
      if (profile.mobile && !profile.tablet) {
        menu.separator();
        const label = element(menu.el, "div", "mn-popover-section-label", "手机工具栏");
        label.id = "mn-mobile-chrome-label";
        const options = element(menu.el, "div", "mn-mobile-chrome-options");
        options.setAttribute("role", "group"); options.setAttribute("aria-labelledby", label.id);
        for (const [mode, title] of MOBILE_CHROME_MODES) {
          const option = button(options, title, null, () => menu.pick(() => this.setMobileChrome(mode)), "mn-popover-item");
          option.setAttribute("aria-pressed", String(this.settings.mobileChrome === mode));
          if (this.settings.mobileChrome === mode) setIcon(element(option, "span", "mn-popover-check"), "check");
        }
      }
      menu.separator();
      menu.addItem("打开插件设置", "settings", null, () => this.openPluginSettings());
      menu.show();
    }
    async openPluginSettings() {
      const settings = this.app.setting;
      if (typeof settings?.open !== "function" || typeof settings?.openTabById !== "function") {
        new Notice("请在 Obsidian 设置 → 第三方插件中打开“Mobile Navigator”设置。"); return;
      }
      await settings.open();
      settings.openTabById(this.manifest.id);
    }
    showPluginUpdate() { new PluginUpdateModal(this).open(); }
    showDisplayMenu(anchor) {
      const menu = new CardsPopover(this, anchor, "显示选项");
      for (const [layout, title, icon] of VIEW_LAYOUTS) {
        menu.addItem(title, icon, this.settings.folderLayout === layout, () => this.setFolderLayout(layout));
      }
      menu.separator();
      if (["horizontal", "cards"].includes(this.settings.folderLayout)) {
        const cardView = this.settings.folderLayout === "cards";
        const sizes = element(menu.el, "div", "mn-size-options");
        sizes.setAttribute("role", "group"); sizes.setAttribute("aria-label", cardView ? "卡片大小" : "图标大小");
        for (const [size, title] of ICON_SIZES) {
          const option = button(sizes, title, null, () => menu.pick(() => cardView ? this.setCardSize(size) : this.setIconSize(size)), "mn-size-option");
          option.setAttribute("aria-pressed", String((cardView ? this.settings.cardSize : this.settings.iconSize) === size));
        }
        menu.separator();
      }
      for (const [sortBy, icon] of [["modified", "clock"], ["created", "calendar"], ["name", "a-arrow-down"]]) {
        menu.addItem(SORT_LABELS[sortBy], icon, this.settings.sortBy === sortBy, () => this.setSort(sortBy));
      }
      menu.separator();
      const defaultDirection = this.settings.sortBy === "name" ? "asc" : "desc";
      menu.addItem("反向排序", "arrow-up-down", this.settings.sortDirection !== defaultDirection,
        () => this.setSort(this.settings.sortBy, this.settings.sortDirection === "asc" ? "desc" : "asc"));
      menu.separator();
      menu.show();
    }
    async setFolderLayout(layout) {
      if (!VIEW_LAYOUTS.some(([id]) => id === layout)) return;
      this.settings.folderLayout = layout;
      await this.saveSettings();
      this.scheduleViewRefresh();
    }
    async setIconSize(size) {
      if (!ICON_SIZES.some(([value]) => value === size)) return;
      this.settings.iconSize = size;
      await this.saveSettings(); this.scheduleViewRefresh();
    }
    async setCardSize(size) {
      if (!ICON_SIZES.some(([value]) => value === size)) return;
      this.settings.cardSize = size;
      await this.saveSettings(); this.scheduleViewRefresh();
    }
    applyAppearance(container) { applyAppearance(container, this.settings); }
    async setColorStyle(color) {
      if (!COLOR_STYLES.some(([value]) => value === color)) return;
      this.settings.colorStyle = color;
      this.popover?.close(false);
      await this.saveSettings(); this.updateDocumentStyles(); this.scheduleViewRefresh();
    }
    async setSkin(skin) {
      if (!SKINS.some(([value]) => value === skin)) return;
      this.settings.skin = skin;
      this.popover?.close(false);
      await this.saveSettings(); this.updateDocumentStyles(); this.scheduleViewRefresh();
    }
    async setNavigationWidth(value) {
      if (!Number.isInteger(value) || value < 60 || value > 100 || value % 5) return;
      this.settings.navigationWidth = value;
      await this.saveSettings(); this.scheduleViewRefresh();
    }
    async setItemMenuButton(value) {
      this.settings.showItemMenuButton = !!value;
      this.popover?.close(false);
      await this.saveSettings(); this.scheduleViewRefresh();
    }
    async setFolderAppearance({ style, mode, color }) {
      if (style !== undefined && !FOLDER_ICON_STYLES.some(([value]) => value === style)
          || mode !== undefined && !["theme", "custom"].includes(mode)
          || color !== undefined && !validFolderColor(color)) return;
      if (style !== undefined) this.settings.folderIconStyle = style;
      if (mode !== undefined) this.settings.folderIconColorMode = mode;
      if (color !== undefined) this.settings.folderIconColor = color.toLowerCase();
      await this.saveSettings(); this.scheduleViewRefresh();
    }
    async setTextSize(size) {
      if (!Number.isInteger(size) || size < 80 || size > 150 || size % 10) return;
      this.settings.textSize = size;
      await this.saveSettings(); this.scheduleViewRefresh();
    }
    async setMobileChrome(mode) {
      if (!MOBILE_CHROME_MODES.some(([value]) => value === mode)) return;
      this.settings.mobileChrome = mode;
      this.settings.navigationBottomChrome=mode === "visible" ? "fixed" : mode;
      this.updateMobileChrome();
      await this.saveSettings();
      for (const block of this.cardBlocks) block.notifySizeChange();
      this.app.workspace.requestResize?.();
    }
    openQuickSettings(anchor) {
      const menu=new CardsPopover(this,anchor,"快速设置");menu.el.classList.add("mn-quick-settings");
      element(menu.el,"div","mn-popover-section-label","快速设置");
      const field=(name,key,choices)=>{const row=element(menu.el,"label","mn-quick-setting-row");element(row,"span","",name);const select=element(row,"select");select.setAttribute("aria-label",name);for(const [id,label] of choices)element(select,"option","",label).value=id;select.value=this.settings[key];select.addEventListener("change",async()=>{this.settings[key]=select.value;await this.saveSettings();this.updateDocumentStyles();this.scheduleViewRefresh();});};
      field("文件夹 UI","skin",SKINS);field("文件夹图标","folderIconStyle",FOLDER_ICON_STYLES);
      field("导航样式","navigationStyle",[["framed","分段框架"],["tiles","独立模块"],["underline","标签栏"]]);
      const scope=this.managedPaths.has(this.app.workspace.activeLeaf?.view?.file?.path)?"navigation":"note";
      field("上方按钮",scope+"TopChrome",[["fixed","固定"],["hidden","隐藏"],["floating","浮动"]]);
      field("下方按钮",scope+"BottomChrome",[["fixed","固定"],["hidden","隐藏"],["floating","浮动"]]);
      menu.separator();menu.addItem("打开设置","settings",null,()=>this.openPluginSettings());menu.show();
    }
    updateMobileChrome() {
      const workspace = this.app.workspace;
      const profile = deviceProfile(this.app, document);
      const enabled = !this.cardsUnloaded && profile.mobile && this.settings.cardNavigation;
      const isNavigation = view => enabled && this.managedPaths.has(view?.file?.path)
        && (view.getMode?.() ?? (view.previewMode?.containerEl?.style.display === "none" ? "source" : "preview")) === "preview";
      for (const leaf of workspace.getLeavesOfType("markdown")) {
        leaf.view.containerEl?.classList.toggle("mn-mobile-navigation", !!isNavigation(leaf.view));
        leaf.view.containerEl?.classList.toggle("mn-mobile-content", !!enabled && !profile.tablet);
      }
      const view = workspace.activeLeaf?.view;
      const active = isNavigation(view);
      const body = document.body;
      applyDeviceProfile(body, this.app);
      // Tablet headers also contain tabs and sidebar controls. Never apply
      // phone-wide hide/floating overrides to that native tablet navigation.
      body.classList.toggle("mn-mobile-chrome-hidden", false);
      const supported=enabled && !profile.tablet && view?.file?.extension === "md";
      const scope=active ? "navigation" : "note";
      const top=this.settings[scope+"TopChrome"],bottom=this.settings[scope+"BottomChrome"];
      for(const [cls,on] of [["mn-mobile-top-hidden",top === "hidden"],["mn-mobile-top-fixed",top === "fixed"],["mn-mobile-top-floating",top === "floating"],["mn-mobile-bottom-hidden",bottom === "hidden"],["mn-mobile-bottom-fixed",bottom === "fixed"]])body.classList.toggle(cls,!!supported && on);
      body.classList.toggle("mn-mobile-chrome-visible",false);
      this.updateMobileSafeArea(supported ? view.containerEl : null);
      // Mode changes do not always produce a file-open event. Watch only the
      // native mode wrappers, never the cards or the whole document subtree.
      const observedView = enabled ? view : null;
      if (this.mobileChromeView !== observedView) {
        this.mobileChromeObserver?.disconnect();
        this.mobileChromeObserver = null; this.mobileChromeView = observedView;
        if (observedView) {
          this.mobileChromeObserver = new MutationObserver(() => this.updateMobileChrome());
          for (const el of [view.previewMode?.containerEl, view.sourceMode?.containerEl]) {
            if (el) this.mobileChromeObserver.observe(el, { attributes: true, attributeFilter: ["style", "class"] });
          }
          this.mobileChromeObserver.observe(body, { attributes: true, attributeFilter: ["style", "class"] });
        }
      }
    }
    updateMobileSafeArea(container) {
      if (this.mobileSafeAreaEl !== container) {
        this.mobileSafeAreaCleanup?.();
        this.mobileSafeAreaCleanup = null;
        this.mobileSafeAreaEl = container;
        if (container) {
          const win = container.ownerDocument.defaultView;
          const probe = container.ownerDocument.createElement("div");
          probe.setAttribute("aria-hidden", "true");
          probe.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;width:0;height:0;top:0;left:0;padding:var(--safe-area-inset-top, 0px) 0 0;";
          container.appendChild(probe);
          let frame = null;
          const measure = () => {
            // Measure the leaf border, not the scrolled Markdown contents or
            // keyboard viewport offset. CSS subtracts this already-reserved
            // space from the system safe inset, so padding cannot accumulate.
            const top = `${Math.max(0, container.getBoundingClientRect().top)}px`;
            if (container.style.getPropertyValue("--mn-mobile-viewport-top") !== top) container.style.setProperty("--mn-mobile-viewport-top", top);
            // Resolve env(), calc(), rem and unitless zero to an actual length
            // before combining the host inset with the system inset in max().
            const inset = win.getComputedStyle(probe).paddingTop;
            if (container.style.getPropertyValue("--mn-mobile-native-safe-top") !== inset) container.style.setProperty("--mn-mobile-native-safe-top", inset);
          };
          const schedule = () => {
            if (frame !== null) return;
            frame = win.requestAnimationFrame(() => { frame = null; measure(); });
          };
          const observer = new win.ResizeObserver(schedule);
          observer.observe(container);
          win.addEventListener("resize", schedule);
          win.addEventListener("orientationchange", schedule);
          win.visualViewport?.addEventListener("resize", schedule);
          this.mobileSafeAreaCleanup = () => {
            observer.disconnect();
            win.removeEventListener("resize", schedule);
            win.removeEventListener("orientationchange", schedule);
            win.visualViewport?.removeEventListener("resize", schedule);
            if (frame !== null) win.cancelAnimationFrame(frame);
            container.style.removeProperty("--mn-mobile-viewport-top");
            container.style.removeProperty("--mn-mobile-native-safe-top");
            probe.remove();
          };
          this.mobileSafeAreaMeasure = measure;
        } else this.mobileSafeAreaMeasure = null;
      }
      this.mobileSafeAreaMeasure?.();
    }
    async setSort(sortBy, sortDirection = sortBy === "name" ? "asc" : "desc") {
      if (!Object.prototype.hasOwnProperty.call(SORT_LABELS, sortBy) || !["asc", "desc"].includes(sortDirection)) return;
      this.settings.sortBy = sortBy;
      this.settings.sortDirection = sortDirection;
      await this.saveSettings();
      this.scheduleViewRefresh();
    }
    folderCreationTime(path) {
      if (!this.folderCreatedTimes.has(path)) {
        const pending = Promise.resolve().then(() => this.app.vault.adapter?.stat(path))
          .then(stat => Number.isFinite(stat?.ctime) && stat.ctime > 0 ? stat.ctime : 0).catch(() => 0);
        this.folderCreatedTimes.set(path, pending);
      }
      return this.folderCreatedTimes.get(path);
    }
    chooseCreationFolder(path, callback) {
      const modal = new MoveItemModal(this, [], "choose");
      modal.targetPath = path || ""; modal.onChoose = callback; modal.open();
    }
    creationDate(now) { return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-"); }
    showCreation(kind, folder = null, leaf = null, now = new Date()) {
      const location = folder ?? (kind === "diary" ? this.settings.diaryFolder : kind === "quick" ? this.settings.quickNoteFolder : "");
      new CreateItemModal(this, kind, location || "", leaf || this.app.workspace.getLeaf(false), now).open();
    }
    withCreationProperties(body, properties = {}) {
      if (!Object.keys(properties).length) return body;
      const header = body.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
      const existing = header ? parseYaml(header[1]) || {} : {};
      if (typeof existing !== "object" || Array.isArray(existing)) throw new Error("模板的 YAML 属性格式无效，请修正模板后创建。");
      const merged = Object.assign(Object.create(null), existing, properties);
      if (properties.tags) {
        const oldTags = Array.isArray(existing.tags) ? existing.tags : typeof existing.tags === "string" ? existing.tags.split(/[\s,，]+/).filter(Boolean) : [];
        merged.tags = [...new Set([...oldTags, ...properties.tags])];
      }
      return `---\n${stringifyYaml(merged).trimEnd()}\n---\n${header ? body.slice(header[0].length) : body}`;
    }
    async createItem(kind, folderPath, input, properties = {}, leaf = null) {
      if (!["folder", "note"].includes(kind)) throw new Error("无法创建这种类型。");
      const parent = folderPath ? this.app.vault.getAbstractFileByPath(folderPath) : this.app.vault.getRoot();
      if (!(parent instanceof TFolder)) throw new Error("当前文件夹已不存在，请先刷新导航。");
      let name = input.trim();
      if (kind === "note") name = name.replace(/\.md$/i, "").trim();
      if (!name) throw new Error("请输入名称。");
      if (name === "." || name === ".." || /[/\\:*?"<>|\u0000-\u001f]/.test(name) || name.endsWith(".")) throw new Error("名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。");
      const path = (folderPath ? `${folderPath}/` : "") + name + (kind === "note" ? ".md" : "");
      if (this.app.vault.getAbstractFileByPath(path)) throw new Error("当前目录已存在同名文件或文件夹，请换一个名称。");
      let created;
      if (kind === "folder") {
        created = await this.app.vault.createFolder(path);
      } else {
        // Explicit creation stays in this folder even when _node routing is on.
        this.navigatorCreatedPaths.add(path);
        try { created = await this.app.vault.create(path, this.withCreationProperties("", properties)); }
        finally { this.navigatorCreatedPaths.delete(path); }
      }
      if (this.settings.initialized) {
        try { await this.rebuildByPaths([path, folderPath]); }
        catch (error) { new Notice(`已创建，但导航更新失败：${error.message}`); }
      }
      this.scheduleViewRefresh();
      if (kind === "note") await this.openOrdinaryFile(created, "source", false, leaf);
      return created;
    }
    updateDocumentStyles() {
      const leaves = new Set(this.app.workspace.getLeavesOfType("markdown"));
      const containers = new Set([...leaves].map(leaf => leaf.view.containerEl).filter(Boolean));
      for (const container of this.noteReadingContainers) {
        if (this.cardsUnloaded || !containers.has(container)) {
          container.classList.remove("mn-readable-note");
          container.style.removeProperty("--mn-note-readable-width");
          this.noteReadingContainers.delete(container);
        }
      }
      for (const controller of this.cardLayoutControllers) {
        if (this.cardsUnloaded || !leaves.has(controller.leaf) || controller.leaf.view.file?.path !== controller.path || controller.leaf.view.previewMode?.containerEl !== controller.preview) controller.dispose();
      }
      const documents = new Set([document, ...this.appPaletteDocuments.keys(), ...this.app.workspace.getLeavesOfType("markdown").map(leaf => leaf.view.containerEl?.ownerDocument).filter(Boolean)]);
      this.app.workspace.iterateAllLeaves?.(leaf => { const doc=leaf.view?.containerEl?.ownerDocument; if(doc)documents.add(doc); });
      for (const doc of documents) {
        if (!doc.body) continue;
        if (this.cardsUnloaded || this.settings.colorStyle === "theme") {
          if(this.appPaletteDocuments.has(doc)){
            const original=this.appPaletteDocuments.get(doc);
            if(original===null)doc.body.removeAttribute("data-mn-app-color");else doc.body.setAttribute("data-mn-app-color",original);
            this.appPaletteDocuments.delete(doc);
          }
        } else {
          if(!this.appPaletteDocuments.has(doc))this.appPaletteDocuments.set(doc,doc.body.getAttribute("data-mn-app-color"));
          doc.body.dataset.mnAppColor=this.settings.colorStyle;
        }
        if (this.cardsUnloaded) {
          delete doc.body.dataset.mnDevice; delete doc.body.dataset.mnOs; delete doc.body.dataset.mnForm;
        } else applyDeviceProfile(doc.body, this.app);
      }
      for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
        const container = leaf.view.containerEl;
        if (container) {
          const ordinary = !this.cardsUnloaded && this.settings.cardNavigation
            && leaf.view.file?.extension === "md" && !this.managedPaths.has(leaf.view.file.path)
            && !deviceProfile(this.app, container.ownerDocument).mobile;
          container.classList.toggle("mn-readable-note", ordinary);
          if (ordinary) {
            // Readable-line-length may be disabled in Obsidian. Only use a
            // finite theme length; none/percentages must still get a limit.
            const nativeWidth = container.ownerDocument.defaultView.getComputedStyle(container).getPropertyValue("--file-line-width").trim();
            const finite = /^(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|ch)$/.test(nativeWidth) && parseFloat(nativeWidth) > 0;
            container.style.setProperty("--mn-note-readable-width", finite ? nativeWidth : "700px");
            this.noteReadingContainers.add(container);
          } else {
            container.style.removeProperty("--mn-note-readable-width");
            this.noteReadingContainers.delete(container);
          }
        }
        const reading = leaf.view.previewMode?.containerEl;
        const ordinaryReading = !this.cardsUnloaded && leaf.view.file?.extension === "md" && !this.managedPaths.has(leaf.view.file.path);
        reading?.classList.remove("mn-preview-sized");
        if(reading) {
          reading.style.removeProperty("--mn-preview-scale");reading.style.removeProperty("--font-text-size");reading.style.removeProperty("--mn-reading-base-font");
          if(ordinaryReading) {
            for(const node of [reading,...reading.querySelectorAll(".mn-card-document,.mn-appearance")]) {
              node.classList.remove("mn-card-document","mn-workbench-document","mn-appearance");delete node.dataset.mnSkin;delete node.dataset.mnColor;
            }
            if(this.settings.previewTextSize !== 100) {
              const base=reading.ownerDocument.defaultView.getComputedStyle(reading).getPropertyValue("--font-text-size").trim() || "16px";
              reading.style.setProperty("--mn-reading-base-font",base);reading.style.setProperty("--mn-preview-scale",String(this.settings.previewTextSize/100));reading.classList.add("mn-preview-sized");
            }
          }
        }
        const preview = leaf.view.previewMode?.containerEl;
        if (preview) {
          if (!this.cardsUnloaded && this.settings.cardNavigation && this.managedPaths.has(leaf.view.file?.path)) applyAppearance(preview, this.settings);
          else { delete preview.dataset.mnSkin; delete preview.dataset.mnColor; preview.classList.remove("mn-appearance"); }
        }
        leaf.view.previewMode?.containerEl?.classList.toggle("mn-card-document",
          !this.cardsUnloaded && this.settings.cardNavigation && this.managedPaths.has(leaf.view.file?.path));
        leaf.view.previewMode?.containerEl?.classList.toggle("mn-workbench-document", !this.cardsUnloaded && this.settings.cardNavigation && this.settings.workbenchEnabled && leaf.view.file?.path === core.computeHomePath(this.settings) && this.managedPaths.has(leaf.view.file?.path));
      }
      this.updateMobileChrome();
    }
    async refreshMarkdownViews() {
      this.updateDocumentStyles();
      const renders = [];
      for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
        if (this.managedPaths.has(leaf.view.file?.path)) renders.push(leaf.view.previewMode?.rerender(true));
      }
      await Promise.all(renders);
    }
    async ensureManagedNavigator(path) {
      if (this.cardsUnloaded || !path) return false;
      if (this.managedPaths.has(path)) return true;
      if (this.navigatorChecks.has(path)) return this.navigatorChecks.get(path);
      const check = (async () => {
        const file = this.app.vault.getAbstractFileByPath(path);
        if (!(file instanceof TFile) || file.extension !== "md") return false;
        let managed = core.isManagedNavigatorFile(file, this.app.metadataCache);
        if (!managed) {
          try { managed = core.isManagedNavigatorPageContent(await this.app.vault.cachedRead(file)); }
          catch { return false; }
        }
        if (!managed || this.cardsUnloaded || this.app.vault.getAbstractFileByPath(path) !== file) return false;
        this.managedPaths.add(path);
        this.updateHiddenFileStyles();
        return true;
      })();
      this.navigatorChecks.set(path, check);
      try { return await check; }
      finally { this.navigatorChecks.delete(path); }
    }
    scheduleMarkdownRecovery() {
      if (this.cardsUnloaded || !this.homepageReady || (!this.settings.cardNavigation && !this.startupHomepagePending)) return;
      if (this.markdownRecoveryTimer !== null) window.clearTimeout(this.markdownRecoveryTimer);
      this.markdownRecoveryTimer = window.setTimeout(() => {
        this.markdownRecoveryTimer = null;
        this.recoverMarkdownViews().catch(error => console.error("[mobile-navigator]", error));
      }, 100);
    }
    async recoverMarkdownViews() {
      if (this.cardsUnloaded || !this.homepageReady) return;
      if (this.markdownRecoveryPromise) { this.markdownRecoveryAgain = true; return this.markdownRecoveryPromise; }
      const recovery = (async () => {
        if (this.startupHomepagePending) {
          await this.ensureManagedNavigator(core.computeHomePath(this.settings));
          if (this.cardsUnloaded) return;
          const shouldOpen = deviceProfile(this.app,document).mobile ? this.settings.openOnMobile : this.settings.openOnDesktop;
          if (!shouldOpen || !this.settings.navigatorAsHomepage || await this.openStartupHomepage()) this.startupHomepagePending = false;
        }
        if (!this.settings.cardNavigation) return;
        for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
          const view = leaf.view, file = view.file, preview = view.previewMode;
          const isPreview = () => (view.getMode?.() ?? (preview?.containerEl?.style.display === "none" ? "source" : "preview")) === "preview";
          if (!file || !preview?.containerEl || !isPreview()) continue;
          // Only a live child owns usable handlers. Unloaded cached sections
          // and DOM restored from an older plugin instance need fresh bindings.
          if ([...preview.containerEl.querySelectorAll(".mn-md-cards")].some(el => this.cardElements.has(el))) continue;
          // Ordinary cached notes need no disk read. Uncached restored pages
          // can be identified from their own contents before indexing finishes.
          if (!this.managedPaths.has(file.path) && this.app.metadataCache.getFileCache(file)
              && !core.isManagedNavigatorFile(file, this.app.metadataCache)) continue;
          if (!await this.ensureManagedNavigator(file.path) || this.cardsUnloaded || leaf.view !== view || view.file !== file || !isPreview()) continue;
          const positions = [preview.containerEl, preview.containerEl.ownerDocument.scrollingElement].filter(Boolean).map(host => ({host,top:host.scrollTop,left:host.scrollLeft}));
          await preview.rerender(true);
          if (!this.cardsUnloaded && leaf.view.file === file) for (const {host,top,left} of positions) { const current=host===preview.containerEl?leaf.view.previewMode?.containerEl:host;if(current){current.scrollTop=top;current.scrollLeft=left;} }
        }
        if (!this.cardsUnloaded) this.updateDocumentStyles();
      })();
      this.markdownRecoveryPromise = recovery;
      try { return await recovery; }
      finally {
        this.markdownRecoveryPromise = null;
        if (this.markdownRecoveryAgain && !this.cardsUnloaded) {
          this.markdownRecoveryAgain = false;
          this.scheduleMarkdownRecovery();
        }
      }
    }
    async initializeVault(options = {}) {
      if (this.initializing || this.bulkDeleting) return;
      this.initializing = true;
      try {
        const forceTemplate = options.forceTemplate ?? !!this.settings.initialized;
        if (options.confirm ?? forceTemplate) {
          if (!await new Promise(resolve => new ReinitializeModal(this.app, resolve).open())) return;
        }
        const original = this.settings.homeFileName;
        for (let index = 1; index <= 1000; index++) {
          const path = core.computeHomePath(this.settings), file = this.app.vault.getAbstractFileByPath(path);
          if (!file || file instanceof TFile && core.isManagedNavigatorPageContent(await this.app.vault.cachedRead(file))) break;
          this.settings.homeFileName = original + "-" + (index + 1);
          if (index === 1000) throw new Error("目录首页重名过多，请修改首页名称。");
        }
        return await super.initializeVault({ ...options, forceTemplate, confirm: false });
      } finally { this.initializing = false; }
    }
    async refreshManagedPaths() {
      const paths = await core.collectManagedNavigatorPathSet(this.app.vault, this.app.metadataCache);
      if (this.cardsUnloaded) return;
      for (const path of this.managedPaths) {
        const file = this.app.vault.getAbstractFileByPath(path);
        if (file instanceof TFile && core.isManagedNavigatorFile(file, this.app.metadataCache)) paths.add(path);
      }
      this.managedPaths = paths;
      this.updateHiddenFileStyles();
      this.updateMobileChrome();
    }
    async scanVaultWithManagedFallback() {
      // Discover legacy pages once on load; after that events and writes maintain
      // the set, avoiding a read of every Markdown file on every live update.
      const scan = core.scanVault(this.app.vault, this.settings, this.app.metadataCache, this.managedPaths);
      updateFolderStats(scan.root);
      if (this.settings.showEmptyFolders === false) {
        const prune = node => { node.childFolders = node.childFolders.filter(folder => folder.fileStats.fileCount > 0); node.childFolders.forEach(prune); };
        prune(scan.root);
      }
      return scan;
    }
    async writeManagedNavigatorPage(path, factory, options = {}) {
      if (this.cardsUnloaded || this.bulkDeleting) return { changed: false };
      const existing = this.app.vault.getAbstractFileByPath(path);
      if (existing && (!(existing instanceof TFile) || !core.isManagedNavigatorPageContent(await this.app.vault.cachedRead(existing)))) return { changed:false, skippedUnmanaged:true };
      const result = await super.writeManagedNavigatorPage(path, factory, options);
      if (!result.skippedUnmanaged && this.app.vault.getAbstractFileByPath(path) instanceof TFile) {
        this.managedPaths.add(path);
        this.updateHiddenFileStyles();
      }
      return result;
    }
    updateHiddenFileStyles() {
      if (!this.hiddenStyleEl) return;
      // Quote attribute values as CSS strings, including unusual user filenames.
      // Home is an entry point and stays visible even when folder pages are hidden.
      const homePath = core.computeHomePath(this.settings);
      const pathsToHide = this.settings.hideNavigatorFiles
        ? [...this.managedPaths].filter(path => path !== homePath) : [];
      this.hiddenStyleEl.textContent = pathsToHide.length
        ? pathsToHide.flatMap(path => [
          `.workspace-leaf-content[data-type="file-explorer"] .nav-file[data-path=${cssString(path)}]`,
          `.workspace-leaf-content[data-type="file-explorer"] .nav-file:has(> .nav-file-title[data-path=${cssString(path)}])`,
          `.workspace-leaf-content[data-type="notebook-navigator"] [data-drag-type="file"][data-path=${cssString(path)}]`
        ]).join(",\n") + " { display: none !important; }"
        : "";
      this.updateColorStyles();
    }
    scheduleViewRefresh() {
      if (this.cardsUnloaded) return;
      if (this.viewRefreshTimer) window.clearTimeout(this.viewRefreshTimer);
      this.viewRefreshTimer = window.setTimeout(() => {
        this.viewRefreshTimer = null;
        this.updateMobileChrome();
        for (const block of this.cardBlocks) block.render().catch(error => console.error("[mobile-navigator]", error));
      }, 100);
    }
    runNavigationTask(task) {
      const run = this.workQueue.then(async () => {
        if (this.cardsUnloaded || this.bulkDeleting) return;
        try { return await task(); }
        finally {
          for (const path of this.managedPaths) if (!this.app.vault.getAbstractFileByPath(path)) this.managedPaths.delete(path);
          this.updateHiddenFileStyles();
          this.scheduleViewRefresh();
        }
      });
      this.workQueue = run.catch(error => {
        console.error("[mobile-navigator]", error);
        new Notice(`导航更新失败：${error.message}`);
      });
      return run;
    }
    rebuildAll(options = {}) { return this.runNavigationTask(() => super.rebuildAll(options)); }
    rebuildOne(path) { return this.runNavigationTask(() => super.rebuildOne(path)); }
    rebuildByPaths(paths) { return this.runNavigationTask(() => super.rebuildByPaths(paths)); }
    refreshEventBindings() {
      this.detachEvents();
      if (this.eventDebounceTimer !== null) window.clearTimeout(this.eventDebounceTimer);
      this.eventDebounceTimer = null;
      this.pendingPaths.clear();
      if (!this.settings.initialized || !this.settings.autoRebuild || this.bulkDeleting) return;
      const add = (event, callback) => {
        const ref = this.app.vault.on(event, callback);
        this.vaultEventRefs.push(ref);
        this.registerEvent(ref);
      };
      add("create", file => {
        if (!this.writer.isWriting(file.path)) this.queueRebuildForPath(file.path);
      });
      add("delete", file => this.queueRebuildForPath(file.path.includes("/") ? file.path.substring(0, file.path.lastIndexOf("/")) : ""));
      add("rename", (file, oldPath) => {
        if (this.writer.isWriting(file.path) || this.writer.isWriting(oldPath)) return;
        if (file instanceof TFolder) {
          this.runNavigationTask(() => this.renameFolderNavigator(file, oldPath.split("/").pop())).catch(() => {});
        }
        this.queueRebuildForPath(oldPath.includes("/") ? oldPath.substring(0, oldPath.lastIndexOf("/")) : "");
        this.queueRebuildForPath(file.path);
      });
      add("modify", file => {
        if (!this.writer.isWriting(file.path)) this.queueRebuildForPath(file.path);
      });
    }
    queueRebuildForPath(path) {
      if (this.cardsUnloaded || this.bulkDeleting || !this.settings.initialized || !this.settings.autoRebuild) return;
      this.pendingPaths.add(path);
      if (this.eventDebounceTimer !== null) window.clearTimeout(this.eventDebounceTimer);
      this.eventDebounceTimer = window.setTimeout(() => {
        this.eventDebounceTimer = null;
        const paths = [...this.pendingPaths];
        this.pendingPaths.clear();
        this.rebuildByPaths(paths).catch(() => {});
      }, this.settings.updateDelay);
    }
    async deleteAllNavigatorPages() {
      if (this.bulkDeleting) return;
      // Read the actual contents rather than trusting a filename or stale cache.
      const files = [];
      for (const file of this.app.vault.getMarkdownFiles()) {
        if (core.isManagedNavigatorPageContent(await this.app.vault.cachedRead(file))) files.push(file);
      }
      if (!files.length) { new Notice("没有插件托管的导航页可删除。"); return; }
      const confirmed = await new Promise(resolve => new DeletePagesModal(this, files, resolve).open());
      if (!confirmed || this.bulkDeleting) return;
      this.bulkDeleting = true;
      const wasInitialized = this.settings.initialized;
      let deleted = 0;
      try {
        this.settings.initialized = false;
        this.refreshEventBindings();
        await this.saveSettings();
        await this.workQueue;
        // Rescan after any in-flight rebuild so newly written pages are covered.
        for (const file of this.app.vault.getMarkdownFiles()) {
          if (!core.isManagedNavigatorPageContent(await this.app.vault.cachedRead(file))) continue;
          await this.pinMgr.unpinFile(file);
          await this.app.vault.trash(file, false);
          deleted++;
        }
        new Notice(`已将 ${deleted} 篇导航页移至 .trash，自动生成已暂停。`);
      } catch (error) {
        // A failed delete remains paused so successfully removed pages stay gone.
        new Notice(`已删除 ${deleted} 篇；其余导航页保留。删除失败：${error.message}`);
        console.error("[mobile-navigator] delete failed", error, { wasInitialized });
      } finally {
        this.bulkDeleting = false;
        await this.refreshManagedPaths();
        this.scheduleViewRefresh();
      }
    }
    onunload() {


      this.cardsUnloaded = true;
      this.mobile.dispose();
      if (this.markdownRecoveryTimer !== null) window.clearTimeout(this.markdownRecoveryTimer);
      this.markdownRecoveryTimer = null;
      this.markdownRecoveryAgain = false;
      this.navigatorChecks.clear();
      this.cardsSettings?.updateAccess?.dispose();
      if (this.homepageTimer !== null) window.clearTimeout(this.homepageTimer);
      this.homepageTimer = null;
      if (this.navigationSettingsTimer !== null) window.clearTimeout(this.navigationSettingsTimer);
      this.navigationSettingsTimer = null;
      this.popover?.close(false);
      if (this.eventDebounceTimer !== null) window.clearTimeout(this.eventDebounceTimer);
      if (this.viewRefreshTimer) window.clearTimeout(this.viewRefreshTimer);
      this.pendingPaths.clear();
      this.hiddenStyleEl?.remove();
      this.colorStyleEl?.remove();
      this.notePreviews.clear();
      this.filePreviewService?.clear();
      this.updateDocumentStyles();
      for (const block of [...this.cardBlocks]) block.unload();
      for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
        for (const el of leaf.view.containerEl.querySelectorAll(".mn-md-cards")) el.empty();
      }
      this.app.workspace.detachLeavesOfType(VIEW_TYPE);
      super.onunload();
    }
  };
}

module.exports = { enhance, VIEW_TYPE, deviceProfile, normalizeAppearance };

return module.exports; })();

AutoMocNavigatorPlugin = navigatorCardsExtension.enhance(AutoMocNavigatorPlugin, { MOCNavigatorSettingTab, collectManagedNavigatorPathSet, isManagedNavigatorPageContent, isManagedNavigatorFile, findFolderByPath, isFolderExcluded, computeHomePath, mocPathForNode, scanVault, GithubUpdater: navigatorCardsUpdater.GithubUpdater, repositoryName: navigatorCardsUpdater.repositoryName, MobileService: mobileService.MobileService, Filter: mobileFilter, Migration: mobileMigration, FilePreviewService: navigatorFilePreviews.FilePreviewService });
