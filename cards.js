"use strict";
const { tr, language, languages, languageNames, dateLabel, navigatorHeadings } = require("./localization.js");

// Local extension of Auto Navigator Pages 0.1.3. The managed-page marker stays
// compatible so existing navigator pages can be displayed, updated and removed.
const { ItemView, MarkdownRenderChild, Modal, Notice, Setting, TFile, TFolder, setIcon, Platform, parseYaml, stringifyYaml } = require("obsidian");
const VIEW_TYPE = "navigator-cards-view";
const DEFAULTS = { showEmptyFolders: false, hideNavigatorFiles: true, hideAttachmentFolders: true, hideWebviewsFolders: true, visibleExtensions: ["md", "canvas", "pdf"], cardNavigation: true, navigatorAsHomepage: true, openFilesInBackground: false, folderLayout: "horizontal", iconSize: "medium", cardSize: "medium", skin: "soft", navigationWidth: 100, folderIconStyle: "flat", folderIconColorMode: "theme", folderIconColor: "#7e9caf", textSize: 100, mobileChrome: "floating", showItemMenuButton: true, itemColors: {}, colorFilter: "", sortBy: "name", sortDirection: "asc", updateDelay: 250 };
const MOBILE_CHROME_MODES = [["hidden", "始终隐藏"], ["visible", "始终显示"], ["floating", "浮动（跟随 Obsidian）"]];
const SKINS = [["paper", "纸页书架"], ["round", "轻盈圆角"], ["gallery", "无框画廊"], ["cabinet", "方格资料柜"], ["soft", "柔和圆润"], ["theme", "经典布局"]];
const COLOR_STYLES = [["theme", "跟随 Obsidian"], ["sage", "雾绿"], ["lavender", "柔紫"], ["sand", "暖纸"], ["blue", "雾蓝"]];
function normalizeAppearance(settings) {
  if (!SKINS.some(([value]) => value === settings.skin)) settings.skin = DEFAULTS.skin;
  // Legacy skins carried both shape and palette. Migrate only when no separate
  // palette was saved; subsequent shape changes never change the chosen color.
  if (!COLOR_STYLES.some(([value]) => value === settings.colorStyle))
    settings.colorStyle = settings.skin === "soft" ? "lavender" : settings.skin === "theme" ? "theme" : "sage";
}
function applyAppearance(container, settings) {
  container.classList.add("nc-appearance");
  container.dataset.ncSkin = settings.skin;
  container.dataset.ncColor = settings.colorStyle;
}
function deviceProfile(app, doc, platform = Platform || {}, nav = doc.defaultView.navigator) {
  const classes = doc.body.classList;
  const ua = nav.userAgent || "";
  const desktop = platform.isDesktopApp === true;
  const mobile = !desktop && !!(app.isMobile || platform.isMobileApp || platform.isMobile || classes.contains("is-mobile"));
  const ios = mobile && !!(platform.isIosApp || classes.contains("is-ios") || /iPad|iPhone|iPod/i.test(ua) || nav.platform === "MacIntel" && nav.maxTouchPoints > 1);
  const android = mobile && !!(platform.isAndroidApp || classes.contains("is-android") || /Android/i.test(ua));
  // iPadOS may present a Mac UA and use phone layout in Split View. Device
  // identity stays separate from the host's current available-screen layout.
  const ipad = ios && (/iPad/i.test(ua) || nav.platform === "MacIntel" && nav.maxTouchPoints > 1 || platform.isTablet || classes.contains("is-tablet"));
  const tablet = mobile && !!(ipad || platform.isTablet || classes.contains("is-tablet") || android && /Android/i.test(ua) && !/Mobile/i.test(ua));
  const os = ios ? "ios" : android ? "android" : mobile ? "mobile" : platform.isWin ? "windows" : platform.isLinux ? "linux" : platform.isMacOS ? "macos" : "desktop";
  const device = mobile ? ios ? ipad ? "ipad" : "iphone" : android ? tablet ? "android-tablet" : "android-phone" : tablet ? "tablet" : "phone" : "desktop";
  return { device, os, mobile, tablet };
}
function applyDeviceProfile(el, app) {
  const profile = deviceProfile(app, el.ownerDocument);
  el.dataset.ncDevice = profile.device;
  el.dataset.ncOs = profile.os;
  el.dataset.ncForm = profile.tablet ? "tablet" : profile.mobile ? "phone" : "desktop";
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
function applyFolderColor(container, settings) {
  container.style.setProperty("--nc-folder-color", settings.folderIconColorMode === "custom" ? settings.folderIconColor : "var(--interactive-accent)");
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
  const svg = add("svg", { viewBox: "0 0 64 64", class: "nc-folder-glyph", "data-style": style, "aria-hidden": "true", focusable: "false", fill: "none" }, parent);
  const draw = (d, attrs = {}) => add("path", { d, ...attrs }, svg);
  const body = "M5 20a7 7 0 0 1 7-7h12a6 6 0 0 1 4.5 2l4 4H52a7 7 0 0 1 7 7v21a7 7 0 0 1-7 7H12a7 7 0 0 1-7-7Z";
  const front = "M5 27a6 6 0 0 1 6-6h42a6 6 0 0 1 6 6v20a7 7 0 0 1-7 7H12a7 7 0 0 1-7-7Z";
  const gradient = stops => {
    const id = `nc-folder-shade-${++folderGlyphSequence}`;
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
const COLORS = { red: { label: "红色", value: "#b98683" }, yellow: { label: "黄色", value: "#baa36b" }, blue: { label: "蓝色", value: "#7e9caf" } };
function quickFilterChoices() {
  return [["all", tr("所有")], ["recent", tr("最近")], ["md", tr("MD 文件")], ["pdf", tr("PDF 文件")], ["canvas", tr("Canvas 文件")],
    ...Object.entries(COLORS).map(([color, info]) => [color, tr("{0}标记", [tr(info.label)])])];
}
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
  const lines = markdown.slice(0, 12000).replace(/^\uFEFF/, "")
    .replace(/^---\s*\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "")
    .split(/\r?\n/);
  const start = lines.findIndex(line => navigatorHeadings.has(line.trimEnd()));
  const text = (start < 0 ? lines : lines.slice(0, start)).join("\n")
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
  const dot = element(parent, "span", `nc-tag-dot nc-tag-${color}`);
  dot.style.backgroundColor = COLORS[color].value;
  dot.setAttribute("aria-label", tr("{0}标记", [tr(COLORS[color].label)]));
}
function cardColor(card, color) {
  if (!COLORS[color]) return;
  card.dataset.tag = color;
  card.style.setProperty("--nc-item-color", COLORS[color].value);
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
  return dateLabel(new Date(timestamp), { month: "short", day: "numeric" });
}

function element(parent, tag, className, text) {
  const el = parent.ownerDocument.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  parent.appendChild(el);
  return el;
}
function button(parent, label, icon, callback, className = "") {
  const el = element(parent, "button", `nc-button ${className}`.trim());
  el.type = "button";
  // Match native icon-button semantics: tablet text-button padding must not
  // squeeze the empty swatch or SVG inside a compact fixed-width control.
  if (/\bnc-(?:(?:icon|swatch)-button|quick-color)\b/.test(className)) el.classList.add("clickable-icon");
  el.setAttribute("aria-label", label);
  el.title = label;
  if (icon) setIcon(element(el, "span", "nc-button-icon"), icon);
  element(el, "span", "nc-button-label", label);
  el.addEventListener("click", event => {
    try { Promise.resolve(callback(event)).catch(error => new Notice(tr("操作失败：{0}", [error.message]))); }
    catch (error) { new Notice(tr("操作失败：{0}", [error.message])); }
  });
  return el;
}

function selectionRoots(items) {
  return items.filter(item => !items.some(parent => parent instanceof TFolder && parent !== item && item.path.startsWith(parent.path + "/")));
}

// HTML popovers allow a single row of actual color swatches on desktop and mobile.
function sheet(modal) {
  modal.modalEl.classList.add("nc-sheet");
  element(modal.modalEl,"div","nc-sheet-handle");
  const close=modal.modalEl.querySelector(".modal-close-button")||button(modal.modalEl,tr("关闭"),"x",()=>modal.close(),"nc-sheet-close");close.setAttribute("aria-label",tr("关闭"));
  close.querySelector(".nc-button-label")?.remove();
}
class CardsPopover {
  constructor(plugin, anchor, label, event = null) {
    plugin.popover?.close(false);
    this.plugin = plugin; this.anchor = anchor;
    this.doc = anchor?.ownerDocument || event?.target?.ownerDocument || document;
    this.backdrop=element(this.doc.body,"div","nc-sheet-backdrop");
    this.el = element(this.doc.body, "div", "nc-popover nc-sheet-popover");
    element(this.el,"div","nc-sheet-handle");const heading=element(this.el,"div","nc-sheet-heading");element(heading,"strong","",label);button(heading,tr("关闭"),"x",()=>this.close(true),"nc-sheet-close").querySelector(".nc-button-label")?.remove();
    applyAppearance(this.el, plugin.settings);
    applyDeviceProfile(this.el, plugin.app);
    this.el.setAttribute("role", "dialog"); this.el.setAttribute("aria-label", label);
    this.el.style.visibility = "hidden";
    this.event = event; plugin.popover = this;
  }
  pick(callback) { this.close(true); return callback(); }
  addItem(label, icon, selected, callback) {
    const item = button(this.el, label, icon, () => this.pick(callback), "nc-popover-item");
    if (selected !== null) item.setAttribute("aria-pressed", String(selected));
    if (selected) setIcon(element(item, "span", "nc-popover-check"), "check");
    return item;
  }
  separator() { element(this.el, "div", "nc-popover-separator"); }
  colors(selected, filter, callback) {
    const row = element(this.el, "div", "nc-swatch-row");
    row.setAttribute("role", "group"); row.setAttribute("aria-label", filter ? tr("颜色筛选") : tr("颜色标记"));
    for (const [color, info] of Object.entries(COLORS)) {
      const label = filter ? tr("{0}筛选", [tr(info.label)]) : tr("{0}标记", [tr(info.label)]);
      const swatch = button(row, label, null, () => this.pick(() => callback(selected === color ? "" : color)), "nc-swatch-button");
      swatch.removeAttribute("title"); swatch.querySelector(".nc-button-label").remove();
      swatch.setAttribute("aria-pressed", String(selected === color));
      const dot = element(swatch, "span", "nc-swatch");
      dot.style.backgroundColor = info.value;
      dot.setAttribute("aria-hidden", "true");
    }
    if (filter) {
      const all = button(row, tr("所有颜色标记"), null, () => this.pick(() => callback(selected === "all" ? "" : "all")), "nc-swatch-button");
      all.removeAttribute("title"); all.querySelector(".nc-button-label").remove();
      all.setAttribute("aria-pressed", String(selected === "all"));
      const dots = element(all, "span", "nc-swatch-all");
      for (const color of Object.keys(COLORS)) colorDot(dots, color);
    }
    const clear = button(row, filter ? tr("取消颜色筛选") : tr("清除颜色标记"), "x", () => this.pick(() => callback("")), "nc-swatch-button nc-swatch-clear");
    clear.removeAttribute("title"); clear.querySelector(".nc-button-label").remove();
  }
  show() {
    const win = this.doc.defaultView, rect = null;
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
      if(this.el.classList.contains("nc-sheet-popover"))return;
      if (this.el.contains(event.target)) return;
      const previous = scrollPositions.get(event.target), current = event.target === this.doc ? [win.scrollX, win.scrollY] : [event.target.scrollLeft || 0, event.target.scrollTop || 0];
      if (previous && previous[0] === current[0] && previous[1] === current[1]) return;
      this.close(false);
    };
    this.resize = () => {};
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
    this.backdrop?.remove();this.el.remove(); this.anchor?.setAttribute("aria-expanded", "false");
    if (this.plugin.popover === this) this.plugin.popover = null;
    if (restoreFocus && this.anchor?.isConnected) this.anchor.focus({ preventScroll: true });
  }
}

class DeletePagesModal extends Modal {
  constructor(plugin, files, resolve) {
    super(plugin.app); sheet(this);
    this.plugin = plugin;
    this.files = files;
    this.resolve = resolve;
    this.confirmed = false;
  }
  onOpen() {
    this.titleEl.textContent = tr("删除全部导航页");
    element(this.contentEl, "p", "", tr("将 {0} 篇由插件生成的导航页（含 Home）移到 Obsidian 的 .trash 回收站。", [this.files.length]));
    element(this.contentEl, "p", "", tr("导航页中的自写说明也会一并移入回收站。普通笔记和备份文件不会删除，自动生成会暂停。再次点击“生成导航页”可以重新建立导航。"));
    const list = element(this.contentEl, "div", "nc-delete-preview");
    for (const file of this.files) element(list, "div", "", file.path);
    const actions = element(this.contentEl, "div", "nc-modal-actions");
    button(actions, tr("取消"), null, () => this.close());
    button(actions, tr("移至回收站"), "trash-2", () => {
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
  constructor(app, resolve) { super(app); sheet(this); this.resolve = resolve; this.confirmed = false; }
  onOpen() {
    this.titleEl.textContent = tr("重新生成全部导航页");
    element(this.contentEl, "p", "", tr("重新生成会用当前模板替换所有托管导航页，包括你在目录说明中写的内容。仅更新目录链接时，请使用“更新导航页”。"));
    const actions = element(this.contentEl, "div", "nc-modal-actions");
    button(actions, tr("取消"), null, () => this.close());
    button(actions, tr("用模板重新生成"), "refresh-cw", () => { this.confirmed = true; this.close(); }, "mod-warning");
  }
  onClose() { this.contentEl.empty(); this.resolve(this.confirmed); }
}

function propertyText(value) {
  if (value === undefined || value === null) return "";
  return typeof value === "object" ? JSON.stringify(value) : String(value);
}

function editedValue(input, original) {
  if (input === propertyText(original)) return original;
  if (typeof original === "number" && input.trim() && Number.isFinite(Number(input))) return Number(input);
  if (typeof original === "boolean" && /^(true|false)$/.test(input)) return input === "true";
  if (Array.isArray(original) && !input.startsWith("[")) return input.split(/[,，]/).map(x => x.trim()).filter(Boolean);
  if (original && typeof original === "object") {
    try { return JSON.parse(input); }
    catch { throw new Error(tr("属性值格式无效，请检查：{0}", [input])); }
  }
  return input;
}

class CreationProperties {
  constructor(plugin, container, compact = false) {
    this.plugin = plugin;
    this.container = element(container, "div", "nc-creation-properties");
    this.compact=compact;
    if(!compact)element(this.container, "h3", "", tr("笔记属性"));
    this.fields = {};
    this.suggestions = {};
    this.rows = [];
    this.initial = {};
    this.keys = { tags:"tags", status:"status" };
    for (const [key, label] of [["tags", tr("标签")], ["status", tr("状态")]]) {
      const group=compact?element(this.container,"section","nc-creation-choice-group"):this.container;
      const field = element(group, "label", "nc-creation-field", label);
      const input = this.fields[key] = element(field, "input", "nc-create-input");
      input.placeholder = key === "tags" ? tr("输入标签，空格或逗号分隔") : tr("输入或选择状态");
      input.setAttribute("aria-label", label);
      this.suggestions[key] = element(group, "div", "nc-creation-suggestions");
      input.addEventListener("input", () => { this.suggest(key); this.preview(); });
    }
    this.templateFields = element(this.container, "div", "nc-template-fields");
    this.templateFields.hidden = true;
    let extraParent=this.container;
    if(compact){this.advanced=element(this.container,"details","nc-creation-advanced");const summary=element(this.advanced,"summary", "", tr("更多选项"));element(summary,"span","nc-creation-advanced-hint",tr("笔记属性"));extraParent=element(this.advanced,"div","nc-creation-advanced-body");this.extraParent=extraParent;}
    this.custom = element(extraParent, "div", "nc-creation-custom");
    button(extraParent, tr("添加属性"), "plus", () => this.addRow());
    let previewParent=this.container;
    if(compact){const preview=element(extraParent,"details","nc-creation-preview-details");element(preview,"summary","",tr("查看属性预览"));previewParent=preview;}
    this.previewEl = element(previewParent, "pre", "nc-creation-preview");
    this.preview();
    this.load().catch(() => {});
  }
  addRow() {
    const row = element(this.custom, "div", "nc-creation-property-row");
    const key = element(row, "input", "nc-create-input"), value = element(row, "input", "nc-create-input");
    key.placeholder = tr("属性名"); key.setAttribute("aria-label", tr("属性名"));
    value.placeholder = tr("属性值"); value.setAttribute("aria-label", tr("属性值"));
    const entry = { row, key, value }; this.rows.push(entry);
    for (const input of [key, value]) input.addEventListener("input", () => this.preview());
    button(row, tr("删除属性"), "x", () => { this.rows = this.rows.filter(x => x !== entry); row.remove(); this.preview(); });
    key.focus();
  }
  displayValue(key, value) {
    if (key === this.keys.tags && Array.isArray(value)) return value.join(" ");
    return propertyText(value);
  }
  fill(data) {
    this.initial = data;
    this.keys = {
      tags: Object.hasOwn(data,"tag") && !Object.hasOwn(data,"tags") ? "tag" : "tags",
      status: "status"
    };
    for (const [key,input] of Object.entries(this.fields)) {
      const name = this.keys[key];
      input.value = this.displayValue(name, data[name]);
      this.suggest(key);
    }
    this.templateInputs = new Map();
    this.templateFields.replaceChildren();
    const keys = Object.keys(data).filter(k => !Object.values(this.keys).includes(k));
    this.templateFields.hidden = !keys.length;
    for (const key of keys) {
      const field = element(this.templateFields, "div", "nc-creation-field");
      element(field, "span", "", key);
      const text = propertyText(data[key]);
      const input = element(field, text.includes("\n") ? "textarea" : "input", "nc-create-input");
      input.setAttribute("aria-label", key);
      input.value = text;
      input.addEventListener("input", () => this.preview());
      this.templateInputs.set(key, input);
      const remove = button(field, tr("删除属性"), "x", e => {
        e.preventDefault();
        field.remove(); this.templateInputs.delete(key); this.preview();
      }, "nc-template-remove");
      remove.querySelector(".nc-button-label").remove();
      remove.setAttribute("aria-label", tr("删除属性") + " " + key);
    }
    this.preview();
  }
  refreshVariables(data) {
    const inputs = new Map(this.templateInputs);
    for (const [key,input] of Object.entries(this.fields)) inputs.set(this.keys[key], input);
    for (const [key,input] of inputs) {
      if (input.value === this.displayValue(key, this.initial[key])) input.value = this.displayValue(key, data[key]);
    }
    this.initial = data;
    this.preview();
  }
  get() {
    const properties = Object.create(null);
    const tagKey = this.keys.tags;
    const current = this.fields.tags.value;
    if (Object.hasOwn(this.initial, tagKey) && current === this.displayValue(tagKey, this.initial[tagKey])) {
      properties[tagKey] = this.initial[tagKey];
    } else {
      const tags = [...new Set(current.split(/[\s,，]+/).map(x => x.replace(/^#+/, "")).filter(Boolean))];
      if (tags.some(tag => !/^[\p{L}\p{N}_/-]+$/u.test(tag) || /^\d+$/.test(tag))) throw new Error(tr("标签请使用文字、数字、下划线、短横线或 /，不能只有数字。"));
      if (tags.length) properties[tagKey] = tagKey === "tag" && tags.length === 1 && !Array.isArray(this.initial[tagKey]) ? tags[0] : tags;
    }
    const read = (name, input) => {
      const value = input.value;
      if (value === propertyText(this.initial[name]) && Object.hasOwn(this.initial, name)) properties[name] = this.initial[name];
      else if (value.trim()) properties[name] = editedValue(value.trim(), this.initial[name]);
    };
    read("status", this.fields.status);
    for (const [name,input] of this.templateInputs || []) read(name,input);
    for (const { key, value } of this.rows) {
      const name = key.value.trim();
      if (!name && !value.value.trim()) continue;
      if (!name || /[\r\n]/.test(name) || ["__proto__", "constructor", "prototype", "autoNavigatorPages"].includes(name)) throw new Error(tr("请输入有效的属性名。"));
      if (name in properties || ["tags", tagKey, "status"].includes(name)) throw new Error(tr("属性名重复，请合并后再创建。"));
      properties[name] = value.value.trim();
    }
    return properties;
  }
  preview() {
    try { const values = this.get(); this.previewEl.textContent = Object.keys(values).length ? `---\n${stringifyYaml(values).trimEnd()}\n---` : tr("未填写属性，直接创建笔记。"); }
    catch (error) { this.previewEl.textContent = error.message; }
  }
  async load() {
    this.values = { tags: new Map(), status: new Map() };
    const visible = this.plugin.workbench.visible(await this.plugin.scanVaultWithManagedFallback());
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
    const input = this.fields[key];
    const preset = key === "tags" && input.value === this.displayValue(this.keys.tags, this.initial[this.keys.tags]);
    const query = preset ? "" : (key === "tags" ? input.value.split(/[\s,，]+/).pop().replace(/^#/, "") : input.value).toLocaleLowerCase();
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
    super(plugin.app); sheet(this);
    this.plugin = plugin;
    this.kind = kind;
    this.folderPath = folderPath;
    this.leaf = leaf; this.now = now;
    this.creating = false;
  }
  destination() {
    const info = this.plugin.templates.core.stamp(this.now);
    const title = this.titleInput?.value.trim().replace(/\.md$/i,"").trim() || this.input?.value.trim().replace(/\.md$/i,"");
    const name = title || (this.kind === "quick" ? tr("速记") : tr("笔记")) + " " + info.date + " " + info.filenameTime;
    return (this.folderPath ? this.folderPath + "/" : "") + name + ".md";
  }
  refreshVariables() {
    if (this.titleInput && this.kind === "folder-note") {
      this.filenameHint.textContent = tr("文件名：{0}.md", [this.destination().split("/").pop().slice(0, -3)]);
    }
    if (this.loading || !this.source) return;
    try {
      this.properties.refreshVariables(this.plugin.templates.fields(this.source, this.destination(), this.now));
      this.errorEl.textContent = "";
    } catch (error) { this.errorEl.textContent = error.message; }
  }
  async selectTemplate(path) {
    const request = ++this.request;
    this.loading = true;
    this.createButton.disabled = true;
    this.errorEl.textContent = "";
    this.properties.container.inert = true;
    try {
      const source = path ? await this.plugin.templates.read(path) : "";
      if (request !== this.request) return;
      if (path === this.templatePath && source === this.source) return;
      const values = this.plugin.templates.fields(source, this.destination(), this.now);
      this.templatePath = path;
      this.source = source;
      this.properties.fill(values);
      if (this.picker) {
        this.pickerValue.textContent = path ? path.split("/").pop().replace(/\.md$/i,"") : tr("空白笔记");
        this.picker.title = path || this.pickerValue.textContent;
        this.picker.setAttribute("aria-label", tr("选择模板") + " · " + this.picker.title);
      }
    } catch (error) {
      if (request !== this.request) return;
      this.errorEl.textContent = error.message;
      if (this.picker) this.picker.hidden = false;
    } finally {
      if (request === this.request) {
        this.loading = false;
        this.properties.container.inert = false;
        this.createButton.disabled = this.templatePath === undefined;
      }
    }
  }
  onOpen() {
    const label = this.kind === "folder" ? tr("文件夹") : this.kind === "diary" ? tr("日记") : this.kind === "quick" ? tr("速记") : tr("笔记");
    this.titleEl.textContent = ["folder-note","note"].includes(this.kind) ? tr("新建笔记") : tr("新建{0}", [label]);
    this.modalEl.classList.add("nc-creation-modal");
    this.contentEl.classList.add("nc-creation-content");
    const compact = this.kind !== "folder";
    const canPick = ["note","folder-note","quick"].includes(this.kind);
    if (compact) this.modalEl.classList.add("nc-creation-light");
    applyAppearance(this.modalEl, this.plugin.settings);
    if (this.kind === "note" || this.kind === "folder" || this.kind === "folder-note") {
      const input = element(this.contentEl, "input", "nc-create-input nc-note-name");
      input.type = "text";
      input.placeholder = this.kind === "folder-note" ? tr("标题（选填）") : tr("输入{0}名称", [label]);
      input.setAttribute("aria-label", tr("{0}名称", [label]));
      input.addEventListener("keydown", event => {
        if (event.key === "Enter" && !event.isComposing) { event.preventDefault(); this.submit(); }
      });
      input.addEventListener("input", () => this.refreshVariables());
      if (this.kind === "folder-note") this.titleInput = input;
      else this.input = input;
    }
    const location = element(this.contentEl, "div", "nc-creation-location");
    this.location = element(location, "span", "setting-item-description", tr("位置：{0}", [this.folderPath || tr("根目录")]));
    button(location, tr("选择文件夹"), "folder-open", () => this.plugin.chooseCreationFolder(this.folderPath, path => {
      this.folderPath = path;
      this.location.textContent = tr("位置：{0}", [path || tr("根目录")]);
      this.refreshVariables();
    }));
    if (canPick) {
      this.picker = button(this.contentEl, tr("选择模板"), "file-text",
        () => this.plugin.workbench.pickTemplate(path => this.selectTemplate(path)), "nc-template-select");
      this.picker.hidden = !this.plugin.settings.showTemplatePicker;
      this.pickerValue = element(this.picker, "span", "nc-template-value");
      setIcon(element(this.picker, "span", "nc-button-icon"), "chevron-down");
    }
    if (compact) {
      this.properties = new CreationProperties(this.plugin, this.contentEl, true);
      this.filenameHint = element(this.contentEl, "p", "setting-item-description nc-creation-filename");
      if (this.kind === "diary") {
        this.filenameHint.textContent = tr("文件名：{0}.md", [this.plugin.creationDate(this.now)]);
        element(this.properties.extraParent, "p", "setting-item-description", tr("属性用于新日记；当天已有日记时直接打开，保留原有内容和属性。"));
      } else if (this.kind === "quick") {
        this.properties.advanced.querySelector(".nc-creation-advanced-hint").textContent = tr("标题 · 属性");
        const field = element(this.properties.extraParent, "label", "nc-creation-field", tr("标题（选填）"));
        this.titleInput = element(field, "input", "nc-create-input");
        this.titleInput.type = "text";
        this.filenameHint.textContent = tr("速记按日期和时间自动命名。");
        this.titleInput.addEventListener("input", () => {
          this.filenameHint.textContent = this.titleInput.value.trim() ? tr("文件名：{0}.md", [this.destination().split("/").pop().slice(0,-3)]) : tr("速记按日期和时间自动命名。");
          this.refreshVariables();
        });
        this.properties.extraParent.prepend(field);
      } else if (this.kind === "folder-note") {
        this.refreshVariables();
      }
    }
    this.errorEl = element(this.contentEl, "p", "nc-create-error");
    this.errorEl.setAttribute("role", "alert");
    const actions = element(compact ? this.modalEl : this.contentEl, "div", "nc-modal-actions");
    if (compact) actions.classList.add("nc-creation-light-footer");
    if (this.kind === "folder" || this.kind === "note") button(actions, tr("取消"), null, () => this.close());
    else actions.append(this.filenameHint);
    this.createButton = button(actions, tr("创建"), null, () => this.submit(), "mod-cta");
    this.request = 0;
    if (canPick) this.selectTemplate(this.plugin.templates.defaultPath(this.kind));
    this.modalEl.tabIndex = -1;
    this.modalEl.focus({ preventScroll: true });
  }
  async submit() {
    if (this.creating || this.loading || this.createButton.disabled) return;
    this.creating = true;
    this.createButton.disabled = true;
    this.errorEl.textContent = "";
    try {
      const properties = this.properties?.get() || {};
      const form = this.templatePath ? { source: this.source, initial: this.properties.initial } : null;
      if (this.kind === "diary") await this.plugin.workbench.diary(this.now, this.leaf, { folder: this.folderPath, properties });
      else if (this.kind === "quick" || this.kind === "folder-note") {
        await this.plugin.workbench.quickNote(this.leaf, this.now, {
          folder: this.folderPath, properties, title: this.titleInput.value, templatePath: this.templatePath, form, regular: this.kind === "folder-note"
        });
      } else {
        await this.plugin.createItem(this.kind, this.folderPath, this.input.value, properties, this.leaf, this.templatePath, this.now, form);
      }
      if (this.templatePath !== undefined) {
        // A settings failure must never invite a second creation of the same note.
        try { await this.plugin.templates.used(this.kind, this.templatePath); }
        catch (error) { new Notice(tr("设置未保存：{0}", [error.message])); }
      }
      this.close();
    } catch (error) {
      this.errorEl.textContent = error.message;
      if (this.picker && this.templatePath) this.picker.hidden = false;
    } finally {
      this.creating = false;
      this.createButton.disabled = false;
    }
  }
  onClose() { this.request++; this.contentEl.empty(); }
}

class DisplayOptionsModal extends Modal {
  constructor(plugin,sorting=false){super(plugin.app);this.plugin=plugin;this.sorting=sorting;this.draft=sorting?{sortBy:plugin.settings.sortBy,sortDirection:plugin.settings.sortDirection}:{folderLayout:plugin.settings.folderLayout,iconSize:plugin.settings.iconSize,cardSize:plugin.settings.cardSize};sheet(this);}
  onOpen(){
    this.modalEl.classList.add("nc-display-sheet");this.modalEl.setAttribute("role","dialog");this.modalEl.setAttribute("aria-label",this.sorting?tr("排序"):tr("显示方式"));this.titleEl.textContent=this.sorting?tr("排序"):tr("显示方式");this.contentEl.classList.add("nc-display-content");
    const group=(label,choices,key,icons=false)=>{const wrap=element(this.contentEl,"div","nc-display-group");if(!icons)element(wrap,"span","nc-display-caption",label);const options=element(wrap,"div",icons?"nc-display-tiles":"nc-display-segments");options.setAttribute("role","group");options.setAttribute("aria-label",label);const field=()=>typeof key==="function"?key():key;const update=()=>{for(const b of options.children)b.setAttribute("aria-pressed",String(this.draft[field()]===b.dataset.value));options.style.setProperty("--nc-selected-index",Math.max(0,choices.findIndex(([id])=>id===this.draft[field()])));};for(const [id,text,icon]of choices){const b=button(options,text,icons?icon:null,()=>{this.draft[field()]=id;update();if(field()==="folderLayout")this.updateSize();this.apply();});b.dataset.value=id;if(icons){const check=element(b,"span","nc-display-check");check.setAttribute("aria-hidden","true");setIcon(check,"check");}}update();return options;};
    if(!this.sorting){group(tr("布局"),[["horizontal",tr("图标"),"layout-grid"],["vertical",tr("列表"),"list"],["cards",tr("卡片"),"panels-top-left"]],"folderLayout",true);
    this.sizeOptions=group(tr("项目大小"),[["small",tr("小")],["medium",tr("中")],["large",tr("大")]],()=>this.draft.folderLayout==="cards"?"cardSize":"iconSize");}
    if(this.sorting){group(tr("排序"),[["modified",tr("修改时间")],["name",tr("名称")],["created",tr("创建时间")]],"sortBy");
    const row=element(this.contentEl,"label","nc-display-order");element(row,"span","",tr("新到旧"));this.descending=element(row,"input");this.descending.type="checkbox";this.descending.setAttribute("role","switch");this.descending.setAttribute("aria-label",tr("倒序 / 新到旧"));this.descending.checked=this.draft.sortDirection==="desc";this.descending.addEventListener("change",()=>{this.draft.sortDirection=this.descending.checked?"desc":"asc";this.apply();});}
    this.errorEl=element(this.contentEl,"p","nc-create-error");this.errorEl.setAttribute("role","alert");
    if(!this.sorting)this.updateSize();
  }
  apply(){
    Object.assign(this.plugin.settings,this.draft);
    this.plugin.scheduleViewRefresh();
    this.errorEl.textContent="";
    // Keep fast repeated choices in order; closing the sheet does not cancel saving.
    this.saveQueue=(this.saveQueue||Promise.resolve()).then(()=>this.plugin.saveSettings()).catch(error=>{this.errorEl.textContent=tr("保存失败：{0}", [error.message]);new Notice(tr("显示设置保存失败：{0}", [error.message]));});
  }
  updateSize(){const key=this.draft.folderLayout==="cards"?"cardSize":"iconSize";for(const b of this.sizeOptions.children)b.setAttribute("aria-pressed",String(b.dataset.value===this.draft[key]));this.sizeOptions.style.setProperty("--nc-selected-index",Math.max(0,["small","medium","large"].indexOf(this.draft[key])));}
  onClose(){this.contentEl.empty();}
}

function enhance(BasePlugin, core) {
  class RenameFolderModal extends Modal {
    constructor(plugin, folder) { super(plugin.app); sheet(this); this.plugin = plugin; this.folder = folder; this.renaming = false; }
    onOpen() {
      this.titleEl.textContent = tr("重命名文件夹");
      element(this.contentEl, "p", "setting-item-description", this.folder.path);
      this.input = element(this.contentEl, "input", "nc-create-input");
      this.input.type = "text"; this.input.value = this.folder.name;
      this.input.setAttribute("aria-label", tr("文件夹名称"));
      this.errorEl = element(this.contentEl, "p", "nc-create-error"); this.errorEl.setAttribute("role", "alert");
      const actions = element(this.contentEl, "div", "nc-modal-actions");
      button(actions, tr("取消"), null, () => this.close());
      this.renameButton = button(actions, tr("重命名"), "pencil", () => this.submit(), "mod-cta");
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
      super(plugin.app); sheet(this);
      this.plugin = plugin; this.items = Array.isArray(file) ? file : [file]; this.batch = Array.isArray(file);
      this.file = this.items[0]; this.operation = operation; this.block = block; this.targetPath = ""; this.moving = false;
    }
    onOpen() {
      const action = this.operation === "copy" ? tr("复制") : tr("移动");
      this.titleEl.textContent = this.operation === "choose" ? tr("选择创建位置") : this.batch ? tr("批量{0}", [action]) : this.file instanceof TFolder ? tr("移动文件夹") : tr("移动文件");
      this.modalEl.addClass("nc-file-action-modal");
      if (this.operation === "choose") this.modalEl.classList.add("nc-creation-destination");
      applyAppearance(this.modalEl, this.plugin.settings);
      applyFolderColor(this.modalEl, this.plugin.settings);
      if (this.operation !== "choose") element(this.contentEl, "p", "", this.batch ? tr("已选择 {0} 个项目", [this.items.length]) : this.file.path);
      this.search = element(this.contentEl, "input", "nc-create-input");
      this.search.type = "search"; this.search.placeholder = tr("搜索所有可见文件夹");
      this.search.setAttribute("aria-label", tr("搜索目标文件夹"));
      this.navigation = element(this.contentEl, "nav", "nc-picker-navigation");
      this.navigation.setAttribute("aria-label", tr("目标文件夹路径"));
      this.homeButton = button(this.navigation, tr("首页"), "home", () => this.openFolder(""));
      this.upButton = button(this.navigation, tr("上一级"), "arrow-up", () => this.openFolder(this.targetPath.split("/").slice(0, -1).join("/")));
      this.pathEl = element(this.navigation, "span", "nc-picker-path");
      this.list = element(this.contentEl, "div", "nc-folder-picker");
      this.targetEl = element(this.contentEl, "p", "setting-item-description");
      this.targetEl.setAttribute("aria-live", "polite");
      this.errorEl = element(this.contentEl, "p", "nc-create-error"); this.errorEl.setAttribute("role", "alert");
      const actions = element(this.contentEl, "div", "nc-modal-actions");
      this.cancelButton = button(actions, tr("取消"), null, () => this.close());
      this.moveButton = button(actions, tr("确认"), this.operation === "copy" ? "copy" : "folder-input", () => this.submit(), "mod-cta");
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
      this.pathEl.textContent = this.targetPath || tr("首页"); this.pathEl.title = this.targetPath || tr("库根目录");
      this.homeButton.disabled = this.moving;
      this.upButton.disabled = this.moving || !this.targetPath;
      this.search.disabled = this.cancelButton.disabled = this.moving;
      this.moveButton.disabled = this.moving || !valid || sameParent;
      this.targetEl.textContent = !valid ? tr("当前目标文件夹已不存在或已隐藏，请重新选择。")
        : `${this.operation === "choose" ? tr("创建位置") : this.operation === "copy" ? tr("复制到") : tr("移动到")}：${this.targetPath || tr("首页（库根目录）")}${sameParent ? tr("（所选项目已在此目录，请选择其他目录）") : ""}`;
      for (const folder of folders) {
        const path = folder.isRoot() ? "" : folder.path;
        if (!this.validFolder(folder)) continue;
        if (query ? !(path || tr("首页 根目录")).toLocaleLowerCase().includes(query) : folder.isRoot() || folder.parent !== current) continue;
        const label = query ? path || tr("首页（库根目录）") : folder.name;
        const row = button(this.list, label, "folder", () => this.openFolder(path), "nc-picker-folder");
        const icon = row.querySelector(".nc-button-icon"); icon.replaceChildren();
        folderGlyph(icon, this.plugin.settings.folderIconStyle);
        row.setAttribute("aria-label", tr("打开目标文件夹：{0}", [path || tr("根目录")]));
        row.title = path || tr("库根目录");
        setIcon(element(row, "span", "nc-picker-arrow"), "chevron-right");
        row.disabled = this.moving;
      }
      if (!this.list.children.length) element(this.list, "p", "setting-item-description", query ? tr("没有匹配的文件夹") : tr("此目录没有可选的子文件夹"));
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
    constructor(plugin, file, block) {
      super(plugin.app); sheet(this);
      this.plugin = plugin;
      this.file = file;
      this.block = block;
      this.items = block ? selectionRoots([...block.selectedItems]) : [];
      this.deleting = false;
    }
    onOpen() {
      this.titleEl.textContent = this.block ? tr("批量{0}", [tr("删除")]) : tr("删除文件");
      this.descriptionEl = element(this.contentEl, "p");
      this.updateDescription();
      this.errorEl = element(this.contentEl, "p", "nc-create-error"); this.errorEl.setAttribute("role", "alert");
      const actions = element(this.contentEl, "div", "nc-modal-actions");
      button(actions, tr("取消"), null, () => this.close());
      this.deleteButton = button(actions, tr("移至回收站"), "trash-2", () => this.submit(), "mod-warning");
    }
    updateDescription() {
      this.descriptionEl.textContent = this.block
        ? tr("将 {0} 项移入笔记库的 .trash 回收站。所选文件夹及其内容会一起移入。", [this.items.length])
        : tr("将 {0} 移入笔记库的 .trash 回收站。", [this.file.path]);
    }
    async submit() {
      if (this.deleting || this.deleteButton.disabled) return;
      this.deleting = true; this.deleteButton.disabled = true;
      this.errorEl.textContent = "";
      try {
        if (this.block) {
          await this.plugin.deleteSelection(this.items);
          this.block.endSelection();
        } else await this.plugin.deleteFile(this.file);
        this.close();
      } catch (error) {
        this.errorEl.textContent = error.message;
        if (this.block) {
          this.items = this.items.filter(item => this.app.vault.getAbstractFileByPath(item.path) === item);
          this.block.updateSelectionUI();
          this.updateDescription();
        }
      } finally {
        this.deleting = false;
        this.deleteButton.disabled = !!this.block && this.items.length === 0;
      }
    }
    onClose() { this.contentEl.empty(); }
  }

  class CardsSettings extends core.MOCNavigatorSettingTab {
    display() {
      super.display();
      const root = this.containerEl;
      const inherited = new Map([...root.querySelectorAll("[data-nc-setting]")].map(el => [el.dataset.ncSetting, el]));
      const templateEditor = root.querySelector(".auto-navigator-pages-template-editor");
      root.empty(); root.classList.add("nc-settings");
      applyDeviceProfile(root, this.app);
      element(root, "h2", "nc-settings-title", "Mobile Home");
      const tabs = element(root, "div", "nc-settings-tabs");
      tabs.setAttribute("role", "tablist"); tabs.setAttribute("aria-label", tr("设置分类"));
      const categories = [["home", tr("主页"), "home"], ["display", tr("显示"), "layout-grid"], ["filter", tr("筛选"), "filter"], ["automation", tr("自动化"), "refresh-cw"]];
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
        const tab = button(tabs, label, icon, () => select(id), "nc-settings-tab");
        tab.id = `nc-settings-tab-${instance}-${id}`; tab.setAttribute("role", "tab");
        const panel = element(root, "div", "nc-settings-panel");
        panel.id = `nc-settings-panel-${instance}-${id}`; panel.dataset.category = id;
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
        const section = element(panels.get(category), "section", "nc-settings-group");
        element(section, "h3", "nc-settings-group-title", title); return section;
      };
      const take = (key, parent) => {
        const item = inherited.get(key);
        if (!item) throw new Error(tr("缺少设置项：{0}", [key]));
        parent.appendChild(item); inherited.delete(key); return item;
      };
      const version = group("home", tr("插件版本"));
      new Setting(version).setName(tr("当前版本 {0}", [this.plugin.manifest.version]));
      const languageHelp = tr("更改后重新启用插件或重启 Obsidian 即可生效。");
      new Setting(version)
        .setName(tr("界面语言"))
        .setDesc(languageHelp)
        .addDropdown(dropdown => {
          dropdown.addOption("auto", tr("跟随 Obsidian"));
          for (const locale of languages) dropdown.addOption(locale, languageNames[locale]);
          dropdown.setValue(this.plugin.settings.interfaceLanguage).onChange(async value => {
            const previous = this.plugin.settings.interfaceLanguage;
            if (value === previous) return;
            dropdown.setDisabled(true);
            this.plugin.settings.interfaceLanguage = value;
            try {
              await this.plugin.saveSettings();
              new Notice(languageHelp);
            } catch (error) {
              this.plugin.settings.interfaceLanguage = previous;
              dropdown.setValue(previous);
              new Notice(tr("保存失败：{0}", [error.message]));
            } finally {
              dropdown.setDisabled(false);
            }
          });
        });
      const fundingUrl = this.plugin.manifest.fundingUrl;
      if (typeof fundingUrl === "string" && fundingUrl) {
        const support = new Setting(version).setName(tr("支持开发"));
        const link = element(support.controlEl, "a", "external-link nc-support-badge");
        link.href = fundingUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        const icon = element(link, "span", "nc-support-badge-icon");
        icon.setAttribute("aria-hidden", "true");
        setIcon(icon, "coffee");
        element(link, "span", "", "Buy Me a Coffee");
      }
      const home = group("home", tr("首页设置"));
      const initialize = take("initialize", home);
      initialize.querySelector(".setting-item-name").textContent = tr("初始化当前库");
      element(home, "p", "nc-settings-description", tr("笔记和文件夹在当前标签页打开；进入首页后清空该标签页的浏览历史。"));
      new Setting(home).setName(tr("打开Mobile Home")).setDesc(tr("从这里或左侧首页图标进入文件夹卡片。")).addButton(b => b.setButtonText(tr("打开导航")).setCta().onClick(() => this.plugin.openCards()));
      new Setting(home).setName(tr("使用导航页作为默认主页")).setDesc(tr("启动 Obsidian 和点击加号新建标签页时，打开导航首页。默认开启。")).addToggle(t => t.setValue(this.plugin.settings.navigatorAsHomepage).onChange(async value => {
        this.plugin.settings.navigatorAsHomepage = value;
        await this.plugin.saveSettings(); if (value) this.plugin.scheduleEmptyHomepage();
      }));
      take("homePath", home); take("homeFileName", home);
      take("ribbonIcon", home).querySelector(".setting-item-description").textContent = tr("在左侧工具栏显示首页入口，点击在当前标签页打开导航首页。");
      this.plugin.workbench.renderSettings(group("home", tr("工作台")), group("home", tr("笔记与模板")), this.closeSettings);
      const pages = group("home", tr("导航页管理"));
      take("navigatorPageTemplate", pages).querySelector(".setting-item-description").textContent = tr("用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。");
      pages.appendChild(templateEditor);
      const textarea = templateEditor.querySelector("textarea"); textarea.rows = 10; textarea.style.minHeight = "200px";
      take("rebuildAll", pages);
      new Setting(pages).setName(tr("删除全部导航页")).setDesc(tr("包含 Home 和孤立导航页。移至 .trash 后暂停自动生成，不删除普通笔记。")).addButton(b => b.setButtonText(tr("删除全部导航页…")).setWarning().onClick(() => this.plugin.deleteAllNavigatorPages()));
      const display = group("display", tr("卡片与文件列表"));
      new Setting(display).setName(tr("颜色风格")).setDesc(tr("独立选择雾绿、柔紫、暖纸、雾蓝或跟随 Obsidian；自动适配浅色与深色，不改变布局和卡片形状。")).addDropdown(d => {
        for (const [value, label] of COLOR_STYLES) d.addOption(value, tr(label));
        d.setValue(this.plugin.settings.colorStyle).onChange(value => this.plugin.setColorStyle(value));
      });
      new Setting(display).setName(tr("UI 风格")).setDesc(tr("选择圆角、方格、纸页或无框画廊等排版，与上方颜色风格自由组合。只影响插件的导航页面。")).addDropdown(d => {
        for (const [value, label] of SKINS) d.addOption(value, tr(label));
        d.setValue(this.plugin.settings.skin).onChange(value => this.plugin.setSkin(value));
      });
      new Setting(display).setName(tr("浏览视图")).setDesc(tr("选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。")).addDropdown(d => {
        for (const [layout, label] of VIEW_LAYOUTS) d.addOption(layout, tr(label));
        d.setValue(this.plugin.settings.folderLayout).onChange(value => this.plugin.setFolderLayout(value));
      });
      new Setting(display).setName(tr("显示文件和文件夹操作按钮")).setDesc(tr("在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。")).addToggle(t => t.setValue(this.plugin.settings.showItemMenuButton).onChange(value => this.plugin.setItemMenuButton(value)));
      new Setting(display).setName(tr("图标视图大小")).setDesc(tr("手机小／中／大分别每行显示 4／3／2 个项目，也可在导航页的“显示”菜单调整；列表视图不受影响。")).addDropdown(d => {
        for (const [size, label] of ICON_SIZES) d.addOption(size, tr(label));
        d.setValue(this.plugin.settings.iconSize).onChange(value => this.plugin.setIconSize(value));
      });
      new Setting(display).setName(tr("卡片视图大小")).setDesc(tr("通常小、中、大显示约 6、10、14 行正文；方格资料柜采用单列条目，分别约 2、3、5 行。其余皮肤手机小／中为双列、大为单列；无框画廊的文字封面按比例裁切。")).addDropdown(d => {
        for (const [size, label] of ICON_SIZES) d.addOption(size, tr(label));
        d.setValue(this.plugin.settings.cardSize).onChange(value => this.plugin.setCardSize(value));
      });
      const widthSetting = new Setting(display).setName(tr("浏览区域宽度")).setDesc(tr("三种视图共用，默认铺满导航页。拖动滑条或点击按钮调整两侧留白。"));
      const widthControl = element(widthSetting.controlEl, "div", "nc-width-control");
      const widthSlider = element(widthControl, "input"); widthSlider.type = "range"; widthSlider.min = "60"; widthSlider.max = "100"; widthSlider.step = "5"; widthSlider.setAttribute("aria-label", tr("浏览区域宽度"));
      const widthValue = element(widthControl, "output"); widthValue.setAttribute("aria-live", "polite");
      const widthButtons = element(widthControl, "div", "nc-width-buttons");
      const updateWidth = value => { widthSlider.value = String(value); widthValue.textContent = `${value}%`; widthSlider.setAttribute("aria-valuetext", `${value}%`); };
      const saveWidth = async value => { updateWidth(value); await this.plugin.setNavigationWidth(value); };
      button(widthButtons, tr("窄一点"), null, () => saveWidth(Math.max(60, Number(widthSlider.value) - 5)));
      button(widthButtons, tr("宽一点"), null, () => saveWidth(Math.min(100, Number(widthSlider.value) + 5)));
      button(widthButtons, tr("铺满"), null, () => saveWidth(100)); updateWidth(this.plugin.settings.navigationWidth);
      widthSlider.addEventListener("input", () => saveWidth(Number(widthSlider.value)).catch(error => new Notice(tr("宽度未保存：{0}", [error.message]))));
      const textSetting = new Setting(display).setName(tr("文字大小")).setDesc(tr("拖动滑条或点击刻度，调整名称、日期、预览和工具栏文字。三种视图均生效，默认 100%。"));
      const textControl = element(textSetting.controlEl, "div", "nc-text-size-control");
      const textValue = element(textControl, "output", "nc-text-size-value");
      textValue.setAttribute("aria-live", "polite");
      const slider = element(textControl, "input", "nc-text-size-slider");
      slider.type = "range"; slider.min = "80"; slider.max = "150"; slider.step = "10";
      slider.value = String(this.plugin.settings.textSize); slider.setAttribute("aria-label", tr("文字大小"));
      const ticks = element(textControl, "div", "nc-text-size-ticks");
      ticks.setAttribute("role", "group"); ticks.setAttribute("aria-label", tr("文字大小刻度"));
      const textPreview = element(textControl, "div", "nc-text-size-preview");
      textPreview.setAttribute("aria-label", tr("文字大小实时预览"));
      element(textPreview, "div", "nc-text-preview-title", tr("我的笔记 · Reading Notes"));
      element(textPreview, "div", "nc-text-preview-meta", tr("10月3日 · 12 项"));
      element(textPreview, "div", "nc-text-preview-body", tr("记录想法，整理知识，随时回顾。"));
      const updateTextSize = value => {
        slider.value = String(value); slider.setAttribute("aria-valuetext", `${value}%`);
        textValue.textContent = `${value}%`;
        textPreview.style.setProperty("--nc-text-scale", String(value / 100));
        for (const tick of ticks.children) tick.setAttribute("aria-pressed", String(Number(tick.dataset.size) === value));
      };
      for (let size = 80; size <= 150; size += 10) {
        const tick = button(ticks, String(size), null, () => {
          updateTextSize(size); return this.plugin.setTextSize(size);
        }, "nc-text-size-tick");
        tick.dataset.size = String(size); tick.setAttribute("aria-label", tr("文字大小：{0}%", [size]));
      }
      updateTextSize(this.plugin.settings.textSize);
      slider.addEventListener("input", () => {
        const value = Number(slider.value); updateTextSize(value);
        this.plugin.setTextSize(value).catch(error => new Notice(tr("文字大小保存失败：{0}", [error.message])));
      });
      new Setting(display).setName(tr("显示文件夹导航 Markdown")).setDesc(tr("在文件列表中显示各文件夹的导航页；关闭则隐藏，包括主页导航文件。")).addToggle(t => t.setValue(!this.plugin.settings.hideNavigatorFiles).onChange(async value => {
        this.plugin.settings.hideNavigatorFiles = !value; this.plugin.updateHiddenFileStyles(); await this.plugin.saveSettings();
      }));
      take("pinMocToTop", display);
      const folderIcons = group("display", tr("文件夹图标"));
      folderIcons.classList.add("nc-folder-icon-settings");
      element(folderIcons, "p", "nc-settings-description", tr("选择喜欢的风格，图标和列表视图均生效。所有样式使用相同尺寸，预览与导航页同步。红黄蓝标记颜色仍优先显示。"));
      const palette = new Setting(folderIcons).setName(tr("图标颜色"));
      const gallery = element(folderIcons, "div", "nc-folder-style-gallery");
      gallery.setAttribute("role", "group"); gallery.setAttribute("aria-label", tr("文件夹图标样式"));
      const custom = element(palette.controlEl, "div", "nc-folder-custom-color");
      const colorInput = element(custom, "input", "nc-folder-color-input");
      colorInput.type = "color"; colorInput.setAttribute("aria-label", tr("文件夹颜色"));
      const colorValue = element(custom, "output", "nc-folder-color-value");
      const refreshFolderChoices = () => {
        applyFolderColor(gallery, this.plugin.settings);
        custom.hidden = this.plugin.settings.folderIconColorMode !== "custom";
        colorInput.value = colorValue.textContent = this.plugin.settings.folderIconColor;
        for (const choice of gallery.children) choice.setAttribute("aria-pressed", String(choice.dataset.style === this.plugin.settings.folderIconStyle));
      };
      const changeFolderAppearance = changes => {
        const save = this.plugin.setFolderAppearance(changes);
        refreshFolderChoices(); return save;
      };
      palette.addDropdown(d => d.addOption("theme", tr("跟随主题色")).addOption("custom", tr("自定义颜色"))
        .setValue(this.plugin.settings.folderIconColorMode).onChange(mode => changeFolderAppearance({ mode })));
      // Keep the native color picker beside its mode selector in both layouts.
      palette.controlEl.appendChild(custom);
      colorInput.addEventListener("input", () => changeFolderAppearance({ color: colorInput.value }).catch(error => new Notice(tr("图标颜色保存失败：{0}", [error.message]))));
      for (const [style, labelKey] of FOLDER_ICON_STYLES) {
        const label = tr(labelKey);
        const choice = button(gallery, label, null, () => changeFolderAppearance({ style }), "nc-folder-style-choice");
        choice.dataset.style = style; choice.setAttribute("aria-label", tr("文件夹图标：{0}", [label]));
        const preview = element(choice, "span", "nc-folder-style-preview"); folderGlyph(preview, style);
        choice.prepend(preview);
        const check = element(choice, "span", "nc-folder-style-check"); check.setAttribute("aria-hidden", "true"); setIcon(check, "check");
      }
      refreshFolderChoices();
      const types = group("filter", tr("文件类型")); take("visibleExtensions", types);
      const hidden = group("filter", tr("隐藏文件夹"));
      new Setting(hidden).setName(tr("显示 0 项文件夹")).setDesc(tr("关闭后隐藏没有可浏览文件的目录；包含子目录中的文件，按当前文件类型和隐藏规则计数。")).addToggle(t => t.setValue(this.plugin.settings.showEmptyFolders !== false).onChange(async value => {
        this.plugin.settings.showEmptyFolders = value; await this.plugin.saveSettings(); this.plugin.scheduleViewRefresh();
      }));
      new Setting(hidden).setName(tr("隐藏附件文件夹")).setDesc(tr("自动隐藏任意层级的 attachments、Attachments、attachment 和 attenments 文件夹及其中的内容。默认开启。")).addToggle(t => t.setValue(this.plugin.settings.hideAttachmentFolders).onChange(async value => {
        this.plugin.settings.hideAttachmentFolders = value; await this.plugin.saveSettings(); this.plugin.scheduleNavigationSettingsRefresh();
      }));
      new Setting(hidden).setName(tr("隐藏 webviews 文件夹")).setDesc(tr("自动隐藏任意层级的 webviews 工具数据目录及其中的内容，名称不区分大小写。默认开启。")).addToggle(t => t.setValue(this.plugin.settings.hideWebviewsFolders).onChange(async value => {
        this.plugin.settings.hideWebviewsFolders = value; await this.plugin.saveSettings(); this.plugin.scheduleNavigationSettingsRefresh();
      }));
      const excludes = group("filter", tr("自定义排除"));
      for (const key of ["excludedFolders", "excludedFolderNames", "excludedFileNames"]) take(key, excludes);
      const update = group("automation", tr("导航自动更新")); take("autoRebuild", update);
      new Setting(update).setName(tr("实时更新等待时间")).setDesc(tr("文件变化后合并更新。默认 250 毫秒；连续操作会排队，避免同时写入。")).addDropdown(d => d.addOption("100", tr("100 毫秒")).addOption("250", tr("250 毫秒")).addOption("500", tr("500 毫秒")).addOption("1000", tr("1 秒")).setValue(String(this.plugin.settings.updateDelay)).onChange(async value => {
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
        el.classList.remove("nc-fallback-navigation");
      }
      containerEl.classList.add("nc-md-cards");
    }
    get selectionMode() { return this.selectionState.mode; }
    set selectionMode(value) { this.selectionState.mode = value; }
    onload() {
      this.cardLifecycleActive = true;
      this.plugin.cardElements.add(this.contentEl);
      this.plugin.cardBlocks.add(this);
      this.ready = this.render().catch(error => new Notice(tr("导航显示失败：{0}", [error.message])));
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
      this.workbenchMobileCleanup?.();
      // Native Markdown can reuse this section after temporarily unloading it.
      // Leave its greeting in the statistics section while dropping listeners.
      this.homeWidgetsCleanup?.(false);
      this.workbenchClockCleanup?.();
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
    bindWorkbenchMobileLayout(page, header) {
      const preview = this.previewEl, doc = page.ownerDocument, win = doc.defaultView;
      if (!preview) return;
      let host = null;
      const sync = () => {
        if (!page.isConnected) return;
        const profile = deviceProfile(this.app, doc);
        const phone = profile.mobile && !profile.tablet;
        preview.classList.toggle("nc-workbench-phone", phone);
        if (phone && !host) {
          // Keep native reading margins from squeezing the header. The host
          // stays in normal scroll flow and leaves the viewport with the page.
          host = element(preview, "div", "nc-mobile-workbench-header nc-workbench-header-surface");
          preview.insertBefore(host, preview.firstChild);
          host.style.setProperty("--nc-text-scale", String(this.plugin.settings.textSize / 100));
          applyDeviceProfile(host, this.app);
          host.appendChild(header);
        } else if (!phone && host) {
          page.insertBefore(header, page.firstChild); host.remove(); host = null;
        }
      };
      this.mobileWorkbenchHeader = header;
      sync();
      const observer = win.ResizeObserver ? new win.ResizeObserver(sync) : null;
      observer?.observe(preview);
      win.addEventListener("resize", sync);
      win.addEventListener("orientationchange", sync);
      this.workbenchMobileCleanup = () => {
        observer?.disconnect();
        win.removeEventListener("resize", sync);
        win.removeEventListener("orientationchange", sync);
        if (host) { page.insertBefore(header, page.firstChild); host.remove(); }
        preview.classList.remove("nc-workbench-phone");
        this.mobileWorkbenchHeader = null;
        this.workbenchMobileCleanup = null;
      };
    }
    pageTitle() {
      if(this.folderPath)return this.folderPath.split("/").filter(Boolean).at(-1);
      return ({ folders:tr("所有文件夹"),filtered:this.filterPage?.name||tr("筛选文件夹"), notes: tr("所有文件"), calendar: tr("日历"), reading: tr("继续阅读"), tasks: tr("待办清单"), tags: tr("标签漫游"), search: tr("搜索"), favorites: tr("收藏"), all: tr("文件"), recent: tr("最近"), md: tr("MD 笔记"), pdf: tr("PDF 文档"), canvas: "Canvas", tagged: tr("颜色标记"), red: tr("红色标记"), yellow: tr("黄色标记"), blue: tr("蓝色标记") })[this.navigationView] || tr("首页");
    }
    async renderDesktopShell(page,header,quickBar,content,scan,searchRow,actions) {
      page.classList.add('nc-desktop-page');page.style.width='100%';
      const main=element(page,'main','nc-desktop-main');main.append(header,quickBar,this.selectionBar,content);
      header.querySelector('.nc-directory-title')?.remove();header.querySelector('.nc-home-heading')?.remove();
      const title=element(header,'div','nc-desktop-title');element(title,'h1','',this.pageTitle());element(title,'p','',this.folderPath?this.folderPath:this.navigationView==='filtered'?tr("按已保存的条件查看笔记"):this.navigationView?tr("浏览与整理你的资料"):tr("浏览文件、收藏与已保存的筛选文件夹"));header.prepend(title);if(this.folderPath)title.querySelector('p').remove();
      const categories=element(header,'nav','nc-desktop-categories');categories.setAttribute('aria-label',tr("文件分类"));
      for(const [view,label]of [['home',tr("首页")],['notes',tr("所有文件")],['favorites',tr("收藏")],['md','MD'],['pdf','PDF'],['canvas','Canvas']]){const b=button(categories,label,null,()=>view==='home'?this.goTo(''):this.plugin.workbench.openView(view,this.navigationLeaf),'nc-desktop-category');b.setAttribute('aria-current',view==='home'?!this.folderPath&&!this.navigationView?'page':'false':this.navigationView===view?'page':'false');}
      button(categories,tr("导航设置"),'settings',()=>this.plugin.openPluginSettings(),'nc-desktop-preferences');
      const top=header.querySelector('.nc-topbar');header.insertBefore(categories,top);const crumbs=top.querySelector('.nc-breadcrumbs');if(crumbs)header.insertBefore(crumbs,title);
      top.classList.remove('nc-browser-pathbar');top.replaceChildren(searchRow,actions);
      this.searchOpen=true;searchRow.hidden=false;searchRow.querySelector('button')?.remove();
      const input=searchRow.querySelector('input');input.placeholder=this.folderPath?tr("搜索当前文件夹"):this.navigationView==='filtered'?tr("搜索筛选结果"):tr("搜索全部文件");input.setAttribute('aria-label',input.placeholder);setIcon(element(searchRow,'span','nc-desktop-search-icon'),'search');
      actions.querySelector('.nc-search-toggle')?.remove();actions.querySelector('.nc-display-button')?.remove();
      const layouts=element(actions,'div','nc-desktop-views');layouts.setAttribute('role','group');layouts.setAttribute('aria-label',tr("显示方式"));actions.prepend(layouts);
      for(const [id,labelKey,icon]of VIEW_LAYOUTS){const label=tr(labelKey);const b=button(layouts,label,icon,()=>this.plugin.setFolderLayout(id),'nc-desktop-view');b.querySelector('.nc-button-label').remove();b.setAttribute('aria-pressed',String(this.plugin.settings.folderLayout===id));b.title=label;}
      button(actions,tr("显示设置"),'sliders-horizontal',event=>this.plugin.showDisplayMenu(event.currentTarget),'nc-desktop-display-settings');
      const sort=actions.querySelector('.nc-sort-button');sort.hidden=false;element(sort,'span','nc-button-label',tr("排序"));
      const home=!this.folderPath&&!this.navigationView;
      if(!home)button(actions,tr("新建文件夹"),'folder-plus',()=>this.plugin.showCreation('folder',this.folderPath,this.navigationLeaf),'nc-desktop-new-folder');
      else button(actions,tr("新建日记"),'calendar-days',()=>this.plugin.showCreation('diary',null,this.navigationLeaf),'nc-desktop-new-folder');
      if (home) button(actions, tr("新建笔记"), "file-plus", () => this.plugin.showCreation("folder-note","",this.navigationLeaf), "nc-desktop-new-note");
      button(actions,home?tr("新建速记"):tr("新建笔记"),'plus',()=>this.plugin.showCreation(home?'quick':'folder-note',home?null:this.folderPath,this.navigationLeaf),'nc-desktop-create');
      if(this.navigationView==='filtered'&&this.filterPage)button(actions,tr("编辑筛选"),'ellipsis',()=>this.plugin.savedFilters.open(this,this.filterPage),'nc-desktop-edit-filter');
    }
    async renderDesktopHome(content,scan,node,query) {
      // Use the same entries, saved pages and actions as the phone homepage.
      // Only desktop CSS changes their arrangement.
      await this.plugin.savedFilters.renderHome(this,content,scan);
    }
    bindBottomNav(page) {
      const preview=this.previewEl, doc=page.ownerDocument, win=doc.defaultView;
      const profile=deviceProfile(this.app,doc);
      if (!preview || !profile.mobile || profile.tablet) return;
      const leaf=this.plugin.leafForElement(this.contentEl);
      if (!leaf) return;
      // Mount outside Markdown's transformed/scrolling ancestors. The native
      // navbar rectangle is the anchor, including its floating translation.
      const home=!this.folderPath&&!this.navigationView;
      const menu=element(doc.body,"div","nc-creation-menu");menu.hidden=true;
      menu.setAttribute("role","group");menu.setAttribute("aria-label",tr("新建快捷操作"));menu.id=`nc-create-${Math.random().toString(36).slice(2)}`;
      const backdrop=button(doc.body,tr("收起新建菜单"),null,()=>setOpen(false),"nc-creation-menu-backdrop");backdrop.hidden=true;
      const create=button(doc.body,tr("新建"),"plus",()=>setOpen(menu.hidden),"nc-note-fab");
      create.querySelector(".nc-button-label").remove();create.title=tr("新建");create.setAttribute("aria-expanded","false");create.setAttribute("aria-controls",menu.id);
      const setOpen=open=>{menu.hidden=!open;backdrop.hidden=!open;create.classList.toggle("nc-fab-expanded",open);create.setAttribute("aria-expanded",String(open));create.setAttribute("aria-label",open?tr("收起新建菜单"):tr("新建"));create.title=open?tr("收起新建菜单"):tr("新建");if(open)track();};
      const choices=home?[["diary",tr("新建日记"),"calendar-days"],["quick",tr("新建速记"),"notebook-pen"],["folder-note",tr("新建笔记"),"file-plus"]]:[["folder",tr("新建文件夹"),"folder-plus"],["folder-note",tr("新建笔记"),"file-plus"]];
      for(const [kind,label,icon] of choices)button(menu,label,icon,()=>{setOpen(false);this.plugin.showCreation(kind,home?null:this.folderPath,leaf);},"nc-creation-menu-item");
      const escape=event=>{if(event.key==="Escape"&&!menu.hidden){event.preventDefault();setOpen(false);create.focus({preventScroll:true});}};
      doc.addEventListener("keydown",escape);
      const homeTitle=element(doc.body,"h2","nc-native-home-title",this.pageTitle());if(homeTitle)homeTitle.hidden=true;
      let frame=null,until=0,disposed=false,trackedBar=null,gesture=null,swiping=false;
      const hideFloating=()=>{create.hidden=true;setOpen(false);homeTitle.hidden=true;};
      const drawerVisible=()=>[...doc.querySelectorAll('.workspace-drawer')].some(el=>{
        if(el.classList.contains('mod-left')&&this.app.workspace.leftSplit?.collapsed===false||el.classList.contains('mod-right')&&this.app.workspace.rightSplit?.collapsed===false)return true;
        const r=el.getBoundingClientRect(),style=win.getComputedStyle(el);
        return style.display!=="none"&&style.visibility!=="hidden"&&r.width>0&&r.height>0&&r.right>0&&r.left<win.innerWidth;
      });
      const set=(key,value)=>{if(create.style.getPropertyValue(key)!==value)create.style.setProperty(key,value);};
      const sync=()=>{
        const r=preview.getBoundingClientRect();
        create.hidden=!preview.isConnected||r.width===0||r.height===0||win.getComputedStyle(preview).display==="none"||this.app.workspace.activeLeaf!==leaf||swiping||drawerVisible();
        if(create.hidden){setOpen(false);if(homeTitle)homeTitle.hidden=true;return;}
        const height=win.innerHeight, width=win.innerWidth;
        // Reserve space within plugin content only; never style native chrome.
        const nativeHeader=leaf.view.containerEl?.querySelector('.view-header');
        const h=nativeHeader?.getBoundingClientRect();
        const nativeHome=!!homeTitle&&deviceProfile(this.app,doc).mobile&&h?.width>0&&h?.height>0&&win.getComputedStyle(nativeHeader).display!=="none";
        page.classList.toggle("nc-native-home",home&&!!nativeHome);page.classList.toggle("nc-native-folder",!home&&!!nativeHome);
        if(homeTitle){homeTitle.hidden=!nativeHome;homeTitle.style.left=`${h?.left+h?.width/2}px`;homeTitle.style.top=`${h?.top+h?.height/2}px`;}

        // Obsidian's floating header already reserves padding inside the
        // reading view. Only compensate for overlap left at the content start,
        // not at the outer preview edge; keep the calculation scroll-stable.
        const contentTop=page.getBoundingClientRect().top+preview.scrollTop;
        const gap=h&&h.width>0&&h.height>0&&win.getComputedStyle(nativeHeader).display!=='none'?Math.max(0,h.bottom-contentTop):0;
        const topGap=`${Math.min(gap,160)}px`;if(page.style.getPropertyValue("--nc-native-header-gap")!==topGap)page.style.setProperty("--nc-native-header-gap",topGap);
        const bar=[...doc.querySelectorAll(".mobile-navbar")].find(el=>{const b=el.getBoundingClientRect(),c=win.getComputedStyle(el);return b.width>0&&b.height>0&&b.top<height&&b.bottom>0&&c.display!=="none"&&c.visibility!=="hidden"&&Number(c.opacity)>0;});
        const observedBar=bar||doc.querySelector(".mobile-navbar");
        if(observedBar!==trackedBar) {
          if(trackedBar)resize?.unobserve(trackedBar);
          changes.disconnect();changes.observe(doc.body,{attributes:true,attributeFilter:["class","style"]});
          if(observedBar){resize?.observe(observedBar);changes.observe(observedBar,{attributes:true,childList:true,subtree:true,attributeFilter:["class","style"]});}
          if(nativeHeader)changes.observe(nativeHeader,{attributes:true,childList:true,subtree:true,attributeFilter:["class","style"]});
          trackedBar=observedBar;
        }
        const rect=bar?.getBoundingClientRect();
        set("bottom",rect?`${Math.max(12,height-rect.top+12)}px`:"max(16px, env(safe-area-inset-bottom, 0px))");
        set("right",rect?`${Math.max(16,width-rect.right+8)}px`:"max(16px, env(safe-area-inset-right, 0px))");
        const fabRect=create.getBoundingClientRect();menu.style.bottom=`${height-fabRect.top+14}px`;menu.style.right=`${width-fabRect.right}px`;
      };
      const tick=()=>{frame=null;if(disposed)return;sync();if(win.performance.now()<until)frame=win.requestAnimationFrame(tick);};
      const track=()=>{until=win.performance.now()+600;if(frame===null)frame=win.requestAnimationFrame(tick);};
      const resize=win.ResizeObserver?new win.ResizeObserver(track):null;resize?.observe(preview);
      const changes=new win.MutationObserver(track);changes.observe(doc.body,{attributes:true,attributeFilter:["class","style"]});
      // Drawer transforms change on each swipe frame, before layout-change fires.
      // Observe separately so navbar re-anchoring cannot disconnect this guard.
      const drawers=new win.MutationObserver(()=>{sync();track();});
      for(const drawer of doc.querySelectorAll('.workspace-drawer'))drawers.observe(drawer,{attributes:true,attributeFilter:["class","style"]});
      const touchStart=event=>{
        const t=event.touches[0];
        if(event.touches.length!==1||!t||!preview.contains(event.target))return;
        gesture={x:t.clientX,y:t.clientY};swiping=t.clientX<=24||t.clientX>=win.innerWidth-24;
        if(swiping)hideFloating();
      };
      const touchMove=event=>{
        const t=event.touches[0];if(!gesture||!t)return;
        const dx=Math.abs(t.clientX-gesture.x),dy=Math.abs(t.clientY-gesture.y);
        if(dx>8&&dx>dy){swiping=true;hideFloating();}
      };
      const touchEnd=()=>{gesture=null;swiping=false;sync();track();};
      doc.addEventListener("touchstart",touchStart,{capture:true,passive:true});
      doc.addEventListener("touchmove",touchMove,{capture:true,passive:true});
      doc.addEventListener("touchend",touchEnd,true);doc.addEventListener("touchcancel",touchEnd,true);
      const nativeTop=leaf.view.containerEl?.querySelector(".view-header");if(nativeTop){changes.observe(nativeTop,{attributes:true,childList:true,subtree:true,attributeFilter:["class","style"]});resize?.observe(nativeTop);}
      doc.addEventListener("scroll",track,true);win.addEventListener("resize",track);win.visualViewport?.addEventListener("resize",track);
      const layout=this.app.workspace.on("layout-change",track),active=this.app.workspace.on("active-leaf-change",track);
      sync();track();
      this.bottomNavCleanup=()=>{disposed=true;if(frame!==null)win.cancelAnimationFrame(frame);resize?.disconnect();changes.disconnect();drawers.disconnect();doc.removeEventListener("touchstart",touchStart,true);doc.removeEventListener("touchmove",touchMove,true);doc.removeEventListener("touchend",touchEnd,true);doc.removeEventListener("touchcancel",touchEnd,true);doc.removeEventListener("scroll",track,true);win.removeEventListener("resize",track);win.visualViewport?.removeEventListener("resize",track);this.app.workspace.offref(layout);this.app.workspace.offref(active);doc.removeEventListener("keydown",escape);create.remove();menu.remove();backdrop.remove();homeTitle?.remove();page.classList.remove("nc-native-home","nc-native-folder");this.bottomNavCleanup=null;};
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
      const rows = [...this.contentEl.querySelectorAll(".nc-note-row,.nc-folder-shell")];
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
        const anchor = [...this.contentEl.querySelectorAll(".nc-note-row,.nc-folder-shell")].find(row => row.dataset.path === saved.anchorPath);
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
      if (path && path === this.folderPath) return;
      if (!path) { this.homeBrowse = false; this.query = ""; this.quickFilter = "all"; this.plugin.homeStates.delete(this.plugin.leafForElement(this.contentEl)); }
      if (this.plugin.settings.colorFilter) await this.plugin.setColorFilter("");
      const ancestor = !!path && this.folderPath.startsWith(`${path}/`);
      return this.plugin.openCards(path, false, this.plugin.leafForElement(this.contentEl), ancestor);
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
        const group = element(content, "section", "nc-recent-group");
        element(group, "h2", "nc-recent-heading", tr(title));
        this.renderItems(group, { ...node, childFolders: [], directNotes: notes }, query);
        groups++;
      });
      if (!groups) this.renderItems(content, { ...node, childFolders: [], directNotes: [] }, query);
    }
    renderBreadcrumbs(page) {
      this.breadcrumbObserver?.disconnect();
      const parts = this.folderPath.split("/").filter(Boolean);
      if (this.navigationView && !parts.length) {
        const crumbs = element(page, "nav", "nc-breadcrumbs"); crumbs.setAttribute("aria-label", tr("分类导航"));
        button(crumbs, tr("首页"), "chevron-left", () => this.goTo(""), "nc-breadcrumb"); element(crumbs, "span", "nc-breadcrumb-divider", "/");
        element(crumbs, "span", "nc-view-title", this.pageTitle());
        return;
      }
      if (!parts.length) return;
      const breadcrumbs = element(page, "nav", "nc-breadcrumbs");
      breadcrumbs.setAttribute("aria-label", tr("文件夹路径"));
      const home = button(breadcrumbs, tr("返回首页"), null, () => this.goTo(""), "nc-breadcrumb");
      home.querySelector(".nc-button-label").textContent = tr("首页");
      const collapsedDivider = element(breadcrumbs, "span", "nc-breadcrumb-divider", "/");
      let hiddenCount = 0;
      const collapsed = button(breadcrumbs, tr("展开上级目录"), null, event => {
        const menu = new CardsPopover(this.plugin, event.currentTarget, tr("上级目录"));
        parts.slice(0, hiddenCount).forEach((part, index) => {
          const item = menu.addItem(part, "folder", null, () => this.goTo(parts.slice(0, index + 1).join("/")));
          item.title = parts.slice(0, index + 1).join("/");
        });
        menu.show();
      }, "nc-breadcrumb nc-breadcrumb-overflow");
      collapsed.querySelector(".nc-button-label").textContent = "…";
      collapsed.hidden = collapsedDivider.hidden = true;
      const entries = parts.map((part, index) => {
        const divider = element(breadcrumbs, "span", "nc-breadcrumb-divider", "/");
        const path = parts.slice(0, index + 1).join("/");
        const item = button(breadcrumbs, part, null, () => this.goTo(path), "nc-breadcrumb");
        item.dataset.path = path;
        const chars = Array.from(part);
        item.querySelector(".nc-button-label").textContent = chars.length > 12 ? chars.slice(0, 11).join("") + "…" : part;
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
      if (this.navigationPositionCleanup) {
        this.captureNavigationPosition();
        // Refreshing layout or sorting keeps the viewport, rather than following
        // an item that may move to the end of the newly ordered list.
        const host=this.scrollHost();
        if(host)this.navigationState={...this.navigationState,top:host.scrollTop,anchorPath:null,offset:0};
      }
      this.navigationPositionCleanup?.();
      const version = ++this.renderVersion;
      let scan;
      try { scan = await this.plugin.scanVaultWithManagedFallback(); }
      catch (error) {
        if (version !== this.renderVersion) return;
        this.contentEl.empty();
        element(this.contentEl, "p", "", tr("读取文件夹失败：{0}", [error.message]));
        return;
      }
      if (version !== this.renderVersion) return;
      let node = core.findFolderByPath(scan.root, this.folderPath);
      if (!node) { this.folderPath = ""; node = scan.root; }
      if (node.isRoot) node = { ...node, directNotes: scan.rootNotes };
      if (this.lastColorFilter !== this.plugin.settings.colorFilter) {
        this.quickFilter = this.plugin.settings.colorFilter === "all" ? "tagged" : this.plugin.settings.colorFilter || "all";
        this.lastColorFilter = this.plugin.settings.colorFilter;
      }
      const root = this.contentEl;
      const previousSearch = this.mobileWorkbenchHeader?.querySelector(".nc-search") || root.querySelector(".nc-search");
      const restoreFocus = previousSearch && root.ownerDocument.activeElement === previousSearch;
      const selection = restoreFocus ? [previousSearch.selectionStart, previousSearch.selectionEnd] : null;
      this.searchViewportCleanup?.();
      this.bottomNavCleanup?.();
      this.workbenchMobileCleanup?.();
      this.homeWidgetsCleanup?.();
      this.workbenchClockCleanup?.();
      this.previewEl = root.closest(".markdown-preview-view");
      this.previewEl?.classList.add("nc-card-document");
      if (this.previewEl) applyAppearance(this.previewEl, this.plugin.settings);
      this.plugin.updateMobileChrome();
      this.clearItemGestures();
      this.clearFilePreviews();
      root.empty();
      if(this.navigationView === "filtered") this.filterPage=await this.plugin.savedFilters.read(this.sourcePath);
      const isWorkbench = !this.navigationView && this.folderPath === "" && this.plugin.settings.workbenchEnabled;
      const utilityView = ["calendar","reading","tasks","tags"].includes(this.navigationView);
      root.classList.toggle("nc-workbench-shell", isWorkbench);
      this.previewEl?.classList.toggle("nc-workbench-document", isWorkbench);
      const page = element(root, "div", `nc-page nc-size-${this.plugin.settings.iconSize} nc-card-size-${this.plugin.settings.cardSize}${isWorkbench ? " nc-workbench-page" : ""}`);
      const profile = applyDeviceProfile(page, this.app);
      const desktop = !profile.mobile || profile.tablet;
      page.dataset.ncHomeLayout = profile.tablet || !profile.mobile ? "landscape" : "mobile";
      if (isWorkbench) page.classList.add("nc-fixed-home");
      if (utilityView) page.classList.add("nc-utility-page");
      applyAppearance(page, this.plugin.settings);
      applyFolderColor(page, this.plugin.settings);
      page.style.setProperty("--nc-text-scale", String(this.plugin.settings.textSize / 100));
      page.style.width = isWorkbench ? "100%" : `${this.plugin.settings.navigationWidth}%`;
      const header = element(page, "div", "nc-floating-header");
      if(this.folderPath||this.navigationView)element(header,"h2","nc-directory-title",this.pageTitle());
      const top = element(header, "div", "nc-topbar");
      top.setAttribute("role", "toolbar"); top.setAttribute("aria-label", tr("导航工具栏"));
      const heading = element(top, "div", "nc-home-heading");
      if (isWorkbench) element(heading,"h2","nc-compact-home-title",tr("首页"));
      else button(heading, tr("首页"), "chevron-left", () => this.goTo(""), "nc-breadcrumb nc-home-button");
      const actions = element(top, "div", "nc-top-actions");
      const searchToggle = button(actions, tr("搜索"), "search", () => toggleSearch(!this.searchOpen), "nc-icon-button nc-search-toggle");
      const currentView = VIEW_LAYOUTS.find(([id]) => id === this.plugin.settings.folderLayout);
      const display = button(actions, tr("显示方式"), "layout-grid",
        event => this.plugin.showDisplayMenu(event.currentTarget), "nc-icon-button nc-display-button");
      display.querySelector(".nc-button-label").remove();
      display.setAttribute("aria-haspopup", "dialog");
      const order = this.plugin.settings.sortBy === "name"
        ? (this.plugin.settings.sortDirection === "asc" ? "A → Z" : "Z → A")
        : (this.plugin.settings.sortDirection === "desc" ? tr("新 → 旧") : tr("旧 → 新"));
      display.title = tr(currentView[1]);
      const settings = button(actions, tr("排序"), "arrow-down-wide-narrow", event => this.plugin.showDisplayMenu(event.currentTarget,true), "nc-icon-button nc-sort-button");settings.querySelector(".nc-button-label").remove();settings.title=`${tr(SORT_LABELS[this.plugin.settings.sortBy])} · ${order}`;
      settings.setAttribute("aria-haspopup", "dialog");
      this.renderBreadcrumbs(page);
      const breadcrumbs = page.querySelector(":scope > .nc-breadcrumbs");
      if (!isWorkbench && breadcrumbs) {
        top.classList.add("nc-browser-pathbar");
        top.replaceChildren(breadcrumbs, actions);
      }
      if (this.navigationView === "filtered" && this.filterPage) {
        const context = element(header, "div", "nc-filter-context", tr("筛选：{0}", [this.plugin.savedFilters.filter.summary(this.filterPage.filter)]));
        context.setAttribute("aria-label", tr("当前筛选条件"));
      }
      const searchRow = element(header, "div", "nc-search-row");
      searchRow.setAttribute("role", "search"); searchRow.setAttribute("aria-label", tr("导航搜索"));
      searchRow.hidden = !this.searchOpen;
      searchToggle.setAttribute("aria-expanded", String(this.searchOpen));
      const search = element(searchRow, "input", "nc-search");
      search.type = "search";
      search.placeholder = tr("搜索");
      search.setAttribute("aria-label", search.placeholder);
      search.value = this.query;
      button(searchRow, tr("关闭搜索"), "x", () => toggleSearch(false), "nc-icon-button");
      const quickBar = element(page, "div", "nc-quick-filters");
      quickBar.setAttribute("role", "group"); quickBar.setAttribute("aria-label", tr("快捷筛选"));
      const quickButtons = quickFilterChoices().map(([value, label]) => {
        const choice = button(quickBar, label, null, () => chooseFilter(value), `nc-quick-filter${COLORS[value] ? " nc-quick-color" : ""}`);
        choice.dataset.filter = value;
        if (COLORS[value]) {
          choice.querySelector(".nc-button-label").remove();
          const dot = element(choice, "span", "nc-quick-dot");
          dot.style.backgroundColor = COLORS[value].value;
          dot.setAttribute("aria-hidden", "true");
        }
        choice.setAttribute("aria-pressed", String(this.quickFilter === value));
        return choice;
      });
      searchToggle.hidden=true;
      if (isWorkbench) { display.hidden=true;settings.hidden=true; }
      if (utilityView) { searchToggle.hidden=true; display.hidden=true; searchRow.hidden=true; for (const item of actions.querySelectorAll(".nc-create-folder-button,.nc-create-note-button")) item.hidden=true; }
      const countLine=element(header,"div","nc-directory-count");
      const content = element(page, "div", "nc-browser-content");
      this.renderSelectionBar(page, content);
      if(desktop)await this.renderDesktopShell(page,header,quickBar,content,scan,searchRow,actions);
      const refresh = async () => {
        const filterVersion = ++this.filterVersion, now = Date.now();
        if (this.homeState) for (const key of ["query", "quickFilter", "searchOpen", "homeBrowse"]) this.homeState[key] = this[key];
        const query = this.query.trim().toLocaleLowerCase();
        const dashboard = !this.navigationView && this.folderPath === "" && this.plugin.settings.workbenchEnabled && !this.homeBrowse && this.quickFilter === "all" && !query;
        let selected = this.filteredNode(scan, node, now);
        if(desktop&&!this.folderPath&&!this.navigationView)selected={...selected,directNotes:this.plugin.workbench.visible(scan).notes};
        this.plugin.lastFilterScan=scan;
        countLine.hidden=!desktop||dashboard;
        countLine.textContent=tr("{0} 篇 · {1} 个文件夹", [selected.directNotes.length, selected.childFolders.length]);
        if(this.navigationView === "folders")selected={...node,childFolders:node.childFolders.filter(f=>f.absPath!=="_Mobile Navigator"),directNotes:[]};
        if(this.navigationView === "filtered"){if(!this.filterPage)throw new Error(tr("筛选页面格式无效"));selected={...node,childFolders:[],directNotes:this.plugin.savedFilters.matching(scan,this.filterPage.filter)};quickBar.hidden=true;}
        if(this.navigationView === "filtered")countLine.textContent=tr("{0} 篇", [selected.directNotes.length]);
        if(desktop)countLine.textContent=tr("{0} 项 · {1} 文件夹", [selected.directNotes.filter(f=>!query||this.noteTitle(f).toLocaleLowerCase().includes(query)).length, selected.childFolders.filter(f=>!query||f.name.toLocaleLowerCase().includes(query)).length]);
        if (this.plugin.settings.sortBy === "created") {
          await Promise.all(selected.childFolders.map(async folder => { folder.createdTime = await this.plugin.folderCreationTime(folder.absPath); }));
        }
        const dashboardModel = ["reading","tasks","tags"].includes(this.navigationView) ? await this.plugin.workbench.prepare(scan) : null;
        if (!dashboard && !utilityView) await this.plugin.prepareNotePreviews(selected.directNotes.filter(file => !query || this.noteTitle(file).toLocaleLowerCase().includes(query)));
        if (version !== this.renderVersion || filterVersion !== this.filterVersion) return;
        this.clearItemGestures();
      this.clearFilePreviews();
        this.clearCardLayouts();
        this.selectableItems.clear();
        this.homeWidgetsCleanup?.();
        content.replaceChildren();
        if(desktop)content.classList.toggle("nc-folder-home",dashboard);
        quickBar.hidden = true;
        if (utilityView) {
          quickBar.hidden = true;
          if(this.navigationView === "calendar") this.plugin.workbench.calendar.render(this,content,this.plugin.workbench.visible(scan).notes);
          else this.plugin.workbench.widgets.renderCollection(this,content,dashboardModel.widgets,this.navigationView);
        } else if (this.navigationView === "favorites") {
          quickBar.hidden = true; await this.plugin.workbench.renderFavorites(this,content,scan,query,filterVersion);
        } else if (dashboard) {
          this.workbenchCreateNote = () => this.plugin.showCreation("note","",this.plugin.leafForElement(this.contentEl));
          if(desktop)await this.renderDesktopHome(content,scan,node,query);else await this.plugin.savedFilters.renderHome(this,content,scan);
        } else {
          let browser = content;
          if (!desktop && this.plugin.settings.skin === "cabinet") {
            const split = element(content, "div", "nc-cabinet-browser");
            const sidebar = element(split, "nav", "nc-cabinet-sidebar"); sidebar.setAttribute("aria-label", tr("目录快捷导航"));
            element(sidebar, "span", "nc-cabinet-caption", tr("目录"));
            button(sidebar, tr("首页"), "home", () => this.goTo(""), "nc-cabinet-directory");
            if (this.folderPath) {
              const parent = this.folderPath.includes("/") ? this.folderPath.slice(0, this.folderPath.lastIndexOf("/")) : "";
              button(sidebar, tr("上级目录"), "corner-left-up", () => this.goTo(parent), "nc-cabinet-directory");
            }
            for (const folder of node.childFolders.slice(0, 30)) {
              const item = button(sidebar, folder.name, "folder", () => this.goTo(folder.absPath), "nc-cabinet-directory"); item.title = folder.absPath;
            }
            browser = element(split, "div", "nc-cabinet-main");
          }
          this.renderFilteredItems(browser, selected, query, now);
        }
        if (version !== this.renderVersion || filterVersion !== this.filterVersion) return;
        this.updateSelectionUI();
        this.notifySizeChange();
      };
      const toggleSearch = open => {
        this.searchOpen = open; if (this.homeState) this.homeState.searchOpen = open; searchRow.hidden = !open;
        searchToggle.setAttribute("aria-expanded", String(open));
        this.notifySizeChange();
        if (open) search.focus({ preventScroll: true });
        else { search.blur(); this.query = search.value = ""; searchToggle.focus({ preventScroll: true }); return refresh(); }
      };
      const chooseFilter = async value => {
        if (this.navigationView && !["notes","search","favorites"].includes(this.navigationView) && value !== this.navigationView) return this.plugin.workbench.openView(value, this.plugin.leafForElement(this.contentEl));
        this.quickFilter = value;
        for (const choice of quickButtons) choice.setAttribute("aria-pressed", String(choice.dataset.filter === value));
        const color = COLORS[value] ? value : "";
        if (this.plugin.settings.colorFilter !== color) {
          this.plugin.settings.colorFilter = this.lastColorFilter = color;
          await this.plugin.saveSettings();
        }
        await refresh();
      };
      search.addEventListener("input", () => { this.query = search.value; refresh().catch(error => new Notice(tr("搜索失败：{0}", [error.message]))); });
      search.addEventListener("keydown", event => {
        if (event.key === "Escape") { event.preventDefault(); if(desktop){this.query=search.value="";refresh().catch(error=>new Notice(tr("搜索失败：{0}", [error.message])));}else toggleSearch(false).catch(error => new Notice(tr("搜索失败：{0}", [error.message]))); }
      });
      // The fixed home owns its greeting and library summary as one section.
      // Keep its header inside that section on phones as well as wide panes.
      this.bindSearchViewport(search);
      await refresh();
      if (version !== this.renderVersion) return;
      if (restoreFocus && this.searchOpen) {
        search.focus({ preventScroll: true });
        if (selection?.[0] !== null) search.setSelectionRange(...selection);
      }
      if (this.navigationView === "search" && this.searchOpen && !restoreFocus) search.focus({preventScroll:true});
      this.bindBottomNav(page);
      this.notifySizeChange();
      this.bindNavigationPosition();
    }
    renderSelectionBar(page, before) {
      this.selectionBar = element(page, "div", "nc-selection-bar");
      page.insertBefore(this.selectionBar, before);
      this.selectionBar.setAttribute("role", "toolbar"); this.selectionBar.setAttribute("aria-label", tr("批量操作"));
      this.selectionCount = element(this.selectionBar, "span", "nc-selection-count");
      this.selectionCount.setAttribute("aria-live", "polite");
      button(this.selectionBar, tr("全选"), null, () => {
        for (const item of this.selectableItems.values()) this.selectedItems.add(item);
        this.updateSelectionUI();
      });
      this.moveSelection = button(this.selectionBar, tr("移动"), null, () => this.openSelectionTransfer("move"));
      this.copySelection = button(this.selectionBar, tr("复制"), null, () => this.openSelectionTransfer("copy"));
      this.trashSelection = button(this.selectionBar, tr("删除"), null, () => {
        if (this.selectedItems.size) new DeleteFileModal(this.plugin, null, this).open();
      });
      button(this.selectionBar, tr("取消"), null, () => this.endSelection());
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
      card.classList.add("nc-selectable"); card.dataset.path = item.path; card.dataset.selectionLabel = label;
      this.selectableItems.set(item.path, item);
      const mark = element(card, "span", "nc-select-mark"); mark.setAttribute("aria-hidden", "true"); setIcon(mark, "check");
      card.addEventListener("keydown", event => {
        if (this.selectionMode && event.key === " ") { event.preventDefault(); event.stopPropagation(); this.toggleSelection(item); }
      });
    }
    updateSelectionUI() {
      for (const item of this.selectedItems) if (this.app.vault.getAbstractFileByPath(item.path) !== item) this.selectedItems.delete(item);
      if (this.selectionBar) {
        this.selectionBar.hidden = !this.selectionMode;
        this.selectionCount.textContent = tr("已选 {0} 项", [this.selectedItems.size]);
        this.trashSelection.disabled = this.copySelection.disabled = this.moveSelection.disabled = this.selectedItems.size === 0;
      }
      for (const card of this.contentEl.querySelectorAll(".nc-selectable")) {
        const selected = this.selectedItems.has(this.selectableItems.get(card.dataset.path));
        card.classList.toggle("nc-selection-active", this.selectionMode); card.classList.toggle("nc-selected", this.selectionMode && selected);
        if (this.selectionMode) {
          card.setAttribute("role", "checkbox"); card.setAttribute("aria-checked", String(selected));
          card.setAttribute("aria-label", tr("选择{0}", [card.dataset.selectionLabel]));
        } else {
          card.removeAttribute("role"); card.removeAttribute("aria-checked");
          card.setAttribute("aria-label", tr("打开{0}", [card.dataset.selectionLabel]));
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
      parent.classList.add("nc-has-item-menu");
      if (parent.querySelector(".nc-note-preview")) parent.classList.add("nc-item-menu-preview");
      // Keep the control beside the card link so tapping never opens the item
      // or starts the card's long-press gesture.
      const more = button(parent, tr("{0}操作", [label]), "ellipsis-vertical", event => {
        event.preventDefault(); event.stopPropagation();
        openMenu(event, event.currentTarget);
      }, "nc-icon-button nc-item-more");
      more.setAttribute("aria-haspopup", "dialog");
      more.setAttribute("aria-expanded", "false");
      more.addEventListener("pointerdown", event => event.stopPropagation());
      more.addEventListener("contextmenu", event => {
        event.preventDefault(); event.stopPropagation();
      });
    }
    clearFilePreviews() { for (const cleanup of this.filePreviewCleanups || []) cleanup(); this.filePreviewCleanups=[]; }
    bindFilePreview(card,file,iconView,cardView) {
      const cover=element(card,"span",iconView?"nc-note-preview nc-file-preview":cardView?"nc-card-cover nc-file-preview":"nc-list-images nc-file-preview");
      cover.classList.add(`nc-file-${file.extension}`);cover.setAttribute("aria-hidden","true");cover.dataset.count="1";
      if(iconView||cardView)card.insertBefore(cover,card.firstChild);
      const placeholder=element(cover,"span","nc-file-placeholder",file.extension.toUpperCase());
      const image=element(cover,"img",cardView?"nc-card-image":iconView?"nc-file-image":"nc-list-image");image.alt="";image.hidden=true;image.decoding="async";image.draggable=false;
      const summary=card.querySelector('.nc-card-summary,.nc-list-summary') || (iconView && file.extension==='pdf' ? element(card.querySelector('.nc-note-text'),'span','nc-note-meta') : null),initial=this.plugin.filePreviewService.entry(file);
      if(iconView&&summary)card.querySelector('.nc-note-title')?.after(summary);
      if(summary){if(summary.classList.contains('nc-gallery-text-cover')){summary.classList.remove('nc-gallery-text-cover');card.querySelector('.nc-note-title')?.after(summary);}summary.textContent=initial.text;}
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
          const card = row.querySelector(".nc-note-card,.nc-folder-card"), height = card?.getBoundingClientRect().height;
          if (!height) continue;
          const span = `span ${Math.ceil((height + gap) / (unit + gap))}`;
          if (row.style.gridRowEnd !== span) { row.style.gridRowEnd = span; changed = true; }
        }
        if (changed) this.notifySizeChange();
      };
      const schedule = () => { if (!disposed && frame === null) frame = win.requestAnimationFrame(sync); };
      const observer = win.ResizeObserver ? new win.ResizeObserver(schedule) : null;
      observer?.observe(items);
      for (const card of items.querySelectorAll(".nc-note-card,.nc-folder-card")) observer?.observe(card);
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
        ? element(parent, "div", `nc-items nc-folder-grid nc-note-list${iconView ? " nc-note-grid" : ""} nc-layout-${layout}`) : null;
      if (folders.length) {
        folders.forEach(folder => {
          const shell = element(items, "div", "nc-folder-shell");
          shell.dataset.path = folder.absPath;
          const card = element(shell, "a", "nc-folder-card");
          card.title = folder.absPath;
          cardColor(card, this.plugin.itemColor(folder.absPath));
          const path = core.mocPathForNode(folder);
          card.setAttribute("href", path);
          card.dataset.href = path;
          card.setAttribute("aria-label", tr("打开文件夹：{0}", [folder.name]));
          const icon = element(card, "span", "nc-folder-icon");
          folderGlyph(icon, this.plugin.settings.folderIconStyle);
          const info = element(card, "span", "nc-folder-info");
          const title = element(info, "span", "nc-folder-title");
          colorDot(title, this.plugin.itemColor(folder.absPath));
          element(title, "span", "", folder.name);
          if (this.plugin.settings.colorFilter) element(info, "span", "nc-item-path", folder.absPath);
          element(info, "span", "nc-folder-meta", tr("{0} 项{1}", [folder.fileStats.fileCount, folder.fileStats.latestModified ? " · " + monthDay(folder.fileStats.latestModified) : ""]));
          const folderItem = this.app.vault.getAbstractFileByPath(folder.absPath);
          this.bindSelectable(card, folderItem, tr("文件夹：{0}", [folder.name]));
          const openMenu = (event, anchor) => this.plugin.showFileMenu(this.app.vault.getAbstractFileByPath(path), event, anchor, true, folder.absPath, this);
          this.bindItemMenu(card, openMenu);
          this.addItemMenuButton(shell, tr("文件夹：{0}", [folder.name]), openMenu);
          card.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();
            if (this.selectionMode) { this.toggleSelection(folderItem); return; }
            this.goTo(folder.absPath).catch(error => new Notice(tr("打开导航失败：{0}", [error.message])));
          });
        });
      }
      if (notes.length) {
        notes.forEach(file => {
          const row = element(items, "div", "nc-note-row"); row.dataset.path = file.path;if(file.extension === "pdf")row.classList.add("nc-note-pdf");
          const card = element(row, "a", "nc-note-card");
          card.title = file.path;
          cardColor(card, this.plugin.itemColor(file.path));
          card.setAttribute("href", file.path);
          card.dataset.href = file.path;
          if (cardView) card.setAttribute("aria-label", tr("打开笔记：{0}", [this.noteTitle(file)]));
          if (presentation) setIcon(element(card, "span", "nc-wb-note-icon"), presentation === "workbench-pinned" ? "pin" : "file-text");
          if (iconView && file.extension === "md") {
            const preview = element(card, "span", "nc-note-preview");
            preview.setAttribute("aria-hidden", "true");
            element(preview, "span", "nc-preview-text", this.plugin.notePreviews.get(file.path)?.text || tr("暂无正文"));
          } else if (iconView) setIcon(element(card, "span", "nc-note-icon"), "file");
          if (cardView) {
            const target = this.plugin.notePreviews.get(file.path)?.images?.[0];
            const src = target ? imageSource(this.app, file, target) : ["png", "jpg", "jpeg", "webp", "gif", "svg", "avif", "bmp"].includes(file.extension.toLowerCase()) ? this.app.vault.getResourcePath(file) : null;
            if (src) {
              const cover = element(card, "span", "nc-card-cover"); cover.setAttribute("aria-hidden", "true");
              const image = element(cover, "img", "nc-card-image"); image.alt = ""; image.loading = "lazy"; image.decoding = "async"; image.draggable = false;
              image.addEventListener("error", () => {
                cover.remove(); row.classList.add("nc-card-no-image");
                if (this.plugin.settings.skin === "gallery") {
                  const summary = card.querySelector(".nc-card-summary"), title = card.querySelector(".nc-note-title");
                  if (summary && title) { summary.classList.add("nc-gallery-text-cover"); title.parentElement.insertBefore(summary, title); }
                }
                this.notifySizeChange();
              }, { once: true });
              image.src = src;
            } else row.classList.add("nc-card-no-image");
          }
          const text = element(card, "span", "nc-note-text");
          const title = element(text, "span", "nc-note-title");
          colorDot(title, this.plugin.itemColor(file.path));
          element(title, "span", "", this.noteTitle(file));
          if (!iconView && presentation !== "workbench-pinned") {
            const summary = element(text, "span", cardView ? "nc-card-summary" : "nc-list-summary", file.extension === "md" ? (cardView ? cardBodyPreview(this.plugin.notePreviews.get(file.path)?.cardText, this.noteTitle(file)) : this.plugin.notePreviews.get(file.path)?.text) || tr("暂无正文") : tr("{0} 文件", [file.extension.toUpperCase()]));
            if (cardView && this.plugin.settings.skin === "gallery" && !card.querySelector(".nc-card-cover")) {
              summary.classList.add("nc-gallery-text-cover"); text.insertBefore(summary, title);
            }
          }
          if (this.plugin.settings.colorFilter || cardView || file.extension === "pdf") element(text, "span", "nc-item-path", file.path);
          if (presentation === "workbench-recent" && file.stat?.mtime) {
            const meta = element(text, "span", "nc-note-meta"), date = new Date(file.stat.mtime), pad = n => String(n).padStart(2, "0");
            element(meta, "span", "nc-wb-desktop-date", tr("{0}年{1}月{2}日 {3}:{4}", [date.getFullYear(), date.getMonth() + 1, date.getDate(), pad(date.getHours()), pad(date.getMinutes())]));
            element(meta, "span", "nc-wb-mobile-date", monthDay(file.stat.mtime));
          } else if (presentation !== "workbench-pinned" && file.extension !== "pdf") element(text, "span", "nc-note-meta", `${iconView ? file.extension.toUpperCase() : ""}${file.stat?.mtime ? (iconView ? " · " : "") + monthDay(file.stat.mtime) : ""}`);
          if (!iconView && !cardView && presentation !== "workbench-pinned" && file.extension === "md") {
            const sources = [];
            for (const target of this.plugin.notePreviews.get(file.path)?.images || []) {
              const src = imageSource(this.app, file, target);
              if (src) sources.push(src);
              if (sources.length === 3) break;
            }
            if (sources.length) {
              const gallery = element(card, "span", "nc-list-images");
              gallery.dataset.count = String(sources.length); gallery.setAttribute("aria-hidden", "true");
              for (const src of sources) {
                const image = element(gallery, "img", "nc-list-image");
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
            card.querySelector(".nc-note-icon")?.remove();row.classList.remove("nc-card-no-image");this.bindFilePreview(card,file,iconView,cardView);
          }
          if (iconView) setIcon(element(card, "span", "nc-note-arrow"), "chevron-right");
          this.bindSelectable(card, file, tr("文件：{0}", [file.name]));
          const openMenu = (event, anchor) => this.plugin.showFileMenu(file, event, anchor, false, file.path, this);
          this.bindItemMenu(card, openMenu);
          this.addItemMenuButton(row, tr("文件：{0}", [file.name]), openMenu);
          card.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();
            if (this.selectionMode) { this.toggleSelection(file); return; }
            this.captureNavigationPosition(file.path);
            this.plugin.openOrdinaryFile(file, null, false, this.plugin.leafForElement(this.contentEl)).catch(error => new Notice(tr("打开文件失败：{0}", [error.message])));
          });
        });
      }
      if (cardView && items) this.bindCardLayout(items);
      if (!folders.length && !notes.length) {
        const empty = element(parent, "div", "nc-empty");
        setIcon(element(empty, "span", "nc-empty-icon"), query ? "search" : "folder-open");
        element(empty, "p", "", query ? tr("没有匹配的文件夹或笔记") : this.quickFilter === "recent" ? tr("最近一个月没有修改的文件") : this.quickFilter !== "all" ? tr("没有符合筛选条件的内容") : tr("这个目录还没有笔记"));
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
      this.cardElements = new WeakSet();
      this.selectionStates = new WeakMap();
      this.homeStates = new WeakMap();
      this.navigationStates = new WeakMap();
      this.folderCreatedTimes = new Map();
      this.notePreviews = new Map();
      this.settingsSaveQueue = Promise.resolve();
      this.templates = new core.TemplateService(this, core);
      this.workbench = new core.WorkbenchService(this, core);
      this.savedFilters = new core.SavedFilters(this,core.FilterService);
      this.filePreviewService = new core.FilePreviewService(this);
      this.colorStyleEl = null;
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
    }
    t(key, vars = {}) {
      if (key === "ribbonOpenHome" && this.settings.cardNavigation) return tr("打开Mobile Home");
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
      await super.loadSettings();
      this.nameCollator = new Intl.Collator(language() === "zh" ? "zh-CN-u-co-pinyin" : language(), { numeric: true, sensitivity: "base" });
      this.settings.cardNavigation = true;
      this.settings.nodeFolder = { ...this.settings.nodeFolder, enabled: false };
      this.settings = { ...this.settings, ...Object.fromEntries(Object.entries(DEFAULTS).map(([key, fallback]) => [key, this.settings[key] ?? fallback])) };
      this.workbench.normalize();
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
      const setting = new Setting(parent).setName(tr("显示的文件类型")).setDesc(tr("勾选并点亮的类型会显示，未选中的类型隐藏。默认仅显示 Markdown、Canvas 和 PDF。"));
      setting.settingEl.classList.add("nc-file-type-setting");
      setting.settingEl.dataset.ncSetting = "visibleExtensions";
      setting.controlEl.hidden = true;
      const choices = element(setting.settingEl, "div", "nc-file-types");
      choices.setAttribute("role", "group"); choices.setAttribute("aria-label", tr("显示的文件类型"));
      const controls = new Map();
      const sync = () => {
        for (const [extension, { input, label }] of controls) {
          input.checked = this.settings.visibleExtensions.includes(extension);
          label.classList.toggle("is-selected", input.checked);
        }
      };
      for (const [extension, text] of this.availableFileTypes()) {
        const label = element(choices, "label", "nc-file-type");
        const input = element(label, "input"); input.type = "checkbox"; input.value = extension;
        element(label, "span", "", text);
        controls.set(extension, { input, label });
        input.addEventListener("change", () => {
          const selected = new Set(this.settings.visibleExtensions);
          if (input.checked) selected.add(extension); else selected.delete(extension);
          const save = this.setVisibleExtensions([...selected]); sync();
          save.catch(error => new Notice(tr("保存文件类型失败：{0}", [error.message])));
        });
      }
      const actions = element(setting.settingEl, "div", "nc-file-type-actions");
      button(actions, tr("全选"), null, () => { const save = this.setVisibleExtensions([...controls.keys()]); sync(); return save; }, "nc-file-type-action");
      button(actions, tr("全不选"), null, () => { const save = this.setVisibleExtensions([]); sync(); return save; }, "nc-file-type-action");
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
        if (!this.cardsUnloaded && this.settings.initialized) this.rebuildAll().catch(error => console.error("[navigator-cards]", error));
      }, 250);
    }
    async onload() {
      const coldStartup = !this.app.workspace.layoutReady;
      // Migrate saved tabs from version 1.0's custom view into actual MD tabs.
      const plugin = this;
      this.registerView(VIEW_TYPE, leaf => new class extends ItemView {
        getViewType() { return VIEW_TYPE; }
        getDisplayText() { return "Mobile Home"; }
        async setState(state) {
          window.setTimeout(() => {
            if (!plugin.cardsUnloaded) plugin.openCards(state?.folderPath || "", false, leaf);
          }, 0);
        }
      }(leaf));
      await super.onload();
      this.hiddenStyleEl = document.createElement("style");
      this.hiddenStyleEl.dataset.navigatorCards = "hidden-files";
      document.head.appendChild(this.hiddenStyleEl);
      this.register(() => this.hiddenStyleEl?.remove());
      this.colorStyleEl = document.createElement("style");
      this.colorStyleEl.dataset.navigatorCards = "color-labels";
      document.head.appendChild(this.colorStyleEl);
      this.register(() => this.colorStyleEl?.remove());
      this.updateColorStyles();
      this.addCommand({ id: "open-cards", name: tr("打开Mobile Home"), callback: () => this.openCards() });
      this.addCommand({ id: "open-today-diary", name: tr("打开今日日记"), callback: () => this.showCreation("diary") });
      this.addCommand({ id: "quick-note", name: tr("速记"), callback: () => this.showCreation("quick") });
      this.addCommand({ id: "restore-file-explorer", name: tr("恢复文件目录侧栏"), callback: () => this.restoreFileExplorer() });
      this.addCommand({ id: "delete-all-pages", name: tr("删除全部导航页（移至回收站）"), callback: () => this.deleteAllNavigatorPages() });
      this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
        const folder = file instanceof TFolder;
        if ((folder && file.isRoot()) || (!folder && (!(file instanceof TFile) || core.isManagedNavigatorFile(file, this.app.metadataCache, this.managedPaths)))) return;
        const pinned = this.settings[folder ? "workbenchFolders" : "workbenchPinned"].includes(file.path);
        menu.addItem(item => item.setTitle(pinned ? folder ? tr("取消置顶该目录") : tr("取消置顶笔记") : folder ? tr("置顶该目录") : tr("置顶笔记")).setIcon(pinned ? "pin-off" : "pin").onClick(() => this.workbench.togglePin(file).catch(error => new Notice(error.message))));
      }));
      this.registerEvent(this.app.vault.on("create", file => { this.workbench.calendar.record(file); if (!this.writer.isWriting(file.path)) this.scheduleViewRefresh(); }));
      this.registerEvent(this.app.vault.on("modify", file => {
        this.workbench.widgets.recordActivity(file); this.workbench.calendar.record(file); this.notePreviews.delete(file.path); if (!this.writer.isWriting(file.path)) this.scheduleViewRefresh(); }));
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
          this.saveSettings().catch(error => new Notice(tr("主页路径保存失败：{0}", [error.message])));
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
      this.registerMarkdownCodeBlockProcessor("navigator-cards", async (source, el, ctx) => {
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
        const navigationView = source.match(/^view: (all|recent|md|pdf|canvas|tagged|red|yellow|blue|notes|search|favorites|calendar|reading|tasks|tags|filtered|folders)\s*$/m)?.[1] || "";
        const block = new CardsBlock(el, this, ctx.sourcePath, navigationView);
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
        const start = lines.findIndex(line => navigatorHeadings.has(line.trimEnd()));
        if (start < 0) return;
        // Postprocessing can run before the async code processor adds its DOM
        // marker. Identify that section from the source too, so it is never
        // collapsed together with the generated fallback links.
        const cardStart = lines.findIndex((line, index) => index > start && /^```navigator-cards\s*$/.test(line));
        const cardEnd = cardStart < 0 ? -1 : lines.findIndex((line, index) => index > cardStart && /^```\s*$/.test(line));
        if (el.classList.contains("nc-md-cards") || el.querySelector(".nc-md-cards")
            || cardStart >= 0 && info.lineStart <= (cardEnd < 0 ? lines.length : cardEnd)
              && (info.lineEnd ?? info.lineStart) >= cardStart) {
          el.classList.remove("nc-fallback-navigation");
          return;
        }
        if (this.settings.cardNavigation) {
          const intro = lines.slice(0, start).map(line => line.trim()).filter(Boolean);
          const defaultIntro = core.defaultNavigatorIntros.find(({ heading, description }) =>
            intro.at(-3) === heading && intro.at(-2) === description && intro.at(-1) === "---"
          );
          const descriptionStart = defaultIntro ? lines.findIndex(line => line.trim() === defaultIntro.heading) : -1;
          if (descriptionStart >= 0 && info.lineStart >= descriptionStart && info.lineStart < start) {
            el.classList.add("nc-fallback-navigation");
          } else if (info.lineStart === start - 2 && lines[info.lineStart] === "---") {
            el.classList.add("nc-fallback-navigation");
          }
        }
        let end = lines.findIndex((line, index) => index > start && /^---\s*$/.test(line));
        if (end < 0) end = lines.length;
        if (info.lineStart < start || info.lineStart > end) return;
        // Real wikilinks remain in the file for disabled-plugin fallback,
        // backlinks and the graph. Hide only this generated region in card mode.
        if (this.settings.cardNavigation && lines.some(line => line === "```navigator-cards")
            && !el.classList.contains("nc-md-cards") && !el.querySelector(".nc-md-cards")) {
          el.classList.add("nc-fallback-navigation");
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
          action.catch(error => new Notice(tr("打开失败：{0}", [error.message])));
        }, true);
      });
      this.workbench.calendar.seed(this.app.vault.getFiles());
      this.workbench.widgets.start();
      this.registerEvent(this.app.workspace.on("file-open", file => {
        this.workbench.widgets.watchReading(this.app.workspace.activeLeaf);
        if (file instanceof TFile && !core.isManagedNavigatorFile(file, this.app.metadataCache, this.managedPaths) && this.settings.lastOpenedNote !== file.path) {
          this.settings.lastOpenedNote = file.path;
          this.saveSettings().catch(error => console.error(tr("[navigator-cards] 保存阅读位置失败"), error));
        }
        this.updateDocumentStyles();
        this.scheduleMarkdownRecovery();
        for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
          this.watchNavigationHistory(leaf);
          const selection = this.selectionStates.get(leaf);
          if (selection && selection.file !== leaf.view.file) { selection.mode = false; selection.items.clear(); this.selectionStates.delete(leaf); }
        }
      }));
      this.registerEvent(this.app.workspace.on("active-leaf-change", () => { this.updateMobileChrome(); this.scheduleEmptyHomepage(); this.scheduleMarkdownRecovery(); }));
      this.registerEvent(this.app.workspace.on("layout-change", () => { this.updateMobileChrome(); this.scheduleEmptyHomepage(); this.scheduleMarkdownRecovery(); }));
      this.app.workspace.onLayoutReady(() => {
        if (this.cardsUnloaded) return;
        // Repair an empty mobile drawer without replacing the native layout.
        if (this.app.isMobile) this.restoreFileExplorer(false).catch(error => console.error("[navigator-cards]", error));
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
        this.workbench.cleanLegacyWritingFolders().catch(error => console.error("[navigator-cards]", error)).then(() => this.refreshManagedPaths()).then(async () => {
          if (this.cardsUnloaded) return;
          await this.recoverMarkdownViews();
          this.scheduleEmptyHomepage();
        }).catch(error => console.error("[navigator-cards]", error));
      });
    }
    async restoreFileExplorer(show = true) {
      const workspace = this.app.workspace;
      let leaf = workspace.getLeavesOfType("file-explorer")[0];
      if (!leaf) {
        if (!this.app.internalPlugins?.plugins?.["file-explorer"]?.enabled) {
          if (show) new Notice(tr("请先在设置 → 核心插件中启用“文件列表”。"));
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
        this.openNavigatorNote(file.path, leaf).catch(error => console.error("[navigator-cards]", error));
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
      this.startupHomepagePromise = this.openNavigatorNote(file.path, leaf).then(() => true);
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
      const history = leaf.history;
      if (!Array.isArray(history?.backHistory) || !Array.isArray(history?.forwardHistory)) return;
      if (!history.backHistory.length && !history.forwardHistory.length) return;
      history.backHistory.length = 0;
      history.forwardHistory.length = 0;
      leaf.trigger?.("history-change");
      this.app.workspace.requestSaveLayout?.();
    }
    leafForElement(el) {
      // Resolve the originating pane even if another split pane is active.
      // A virtualized Markdown block can render before its DOM is attached.
      // Looking up its pane must not create one during mobile layout restore.
      const leaves = this.app.workspace.getLeavesOfType("markdown");
      return leaves.find(leaf => leaf.view.containerEl?.contains(el))
        || this.app.workspace.activeLeaf || leaves[0] || null;
    }
    async openCards(folderPath = "", newTab = false, originLeaf = null, ancestor = false) {
      const scan = await this.scanVaultWithManagedFallback();
      const node = core.findFolderByPath(scan.root, folderPath);
      if (!node) { new Notice(tr("文件夹已不存在。")); return; }
      const path = folderPath ? core.mocPathForNode(node) : core.computeHomePath(this.settings);
      if (!(this.app.vault.getAbstractFileByPath(path) instanceof TFile)) {
        if (!this.settings.initialized) { new Notice(tr("请先在Mobile Home设置中点击“初始化导航页”。")); return; }
        await this.rebuildAll();
      }
      const leaf = newTab ? this.app.workspace.getLeaf("tab") : originLeaf || this.app.workspace.getLeaf(false);
      if (!folderPath) {
        this.captureLeafNavigation(leaf);
        this.navigationStates.get(leaf)?.delete(this.app.vault.getAbstractFileByPath(path));
        this.homeStates.delete(leaf);
      }
      return this.openNavigatorNote(path, leaf, "preview", ancestor && !newTab);
    }
    async openNavigatorNote(path, leaf = null, mode = "preview", ancestor = false) {
      const file = this.app.vault.getAbstractFileByPath(path);
      if (!(file instanceof TFile)) return;
      leaf = leaf || this.app.workspace.getLeaf(false);
      this.watchNavigationHistory(leaf);
      this.captureLeafNavigation(leaf);
      const history = leaf.history;
      let ancestorHistory = null;
      if (ancestor && Array.isArray(history?.backHistory) && Array.isArray(history?.forwardHistory)) {
        const entryPath = entry => typeof entry === "string" ? entry : entry?.state?.state?.file || entry?.state?.file;
        const index = history.backHistory.findLastIndex(entry => entryPath(entry) === path);
        // Returning up the directory tree removes the departed descendants.
        // When this ancestor was not visited, retain only earlier ancestors.
        ancestorHistory = index >= 0 ? history.backHistory.slice(0, index)
          : history.backHistory.filter(entry => {
            const previous = entryPath(entry);
            const folder = path.slice(0, path.lastIndexOf("/") + 1);
            return previous && !previous.startsWith(folder);
          });
      }
      // openFile records native history. Do not follow it with setViewState,
      // which would replace the navigation state outside the history operation.
      await leaf.openFile(file, { active: true, state: { mode } });
      if (ancestorHistory && leaf.view.file?.path === path) {
        history.backHistory.splice(0, history.backHistory.length, ...ancestorHistory);
        history.forwardHistory.length = 0;
        leaf.trigger?.("history-change");
        this.app.workspace.requestSaveLayout?.();
      }
      this.resetHomeHistory(leaf);
      await this.app.workspace.revealLeaf(leaf);
      return leaf;
    }
    async openOrdinaryFile(file, mode = null, background = false, leaf = null, readingState = null) {
      if (!(file instanceof TFile)) throw new Error(tr("这个文件已不存在，请刷新首页。"));
      if (background) return this.openFileInBackground(file, mode);
      leaf = leaf || this.app.workspace.getLeaf(false);
      this.watchNavigationHistory(leaf);
      this.captureLeafNavigation(leaf);
      await leaf.openFile(file, { active: true, ...(readingState || mode ? { state: { ...readingState, ...(mode ? { mode } : {}) } } : {}) });
      await this.app.workspace.revealLeaf(leaf);
      if (!core.isManagedNavigatorFile(file, this.app.metadataCache, this.managedPaths) && this.settings.lastOpenedNote !== file.path) {
        this.settings.lastOpenedNote = file.path;
        this.saveSettings().catch(error => console.error(tr("[navigator-cards] 保存阅读位置失败"), error));
      }
      return leaf;
    }
    async openFileInBackground(file, mode = null) {
      if (!(file instanceof TFile) || this.app.vault.getAbstractFileByPath(file.path) !== file) throw new Error(tr("文件已不存在，请刷新导航。"));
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
      this.workbench.widgets.captureReading(leaf);
      for (const block of this.cardBlocks) if (block.navigationLeaf === leaf && block.navigationFile === leaf.view.file) {
        block.captureNavigationPosition(); block.leavingNavigation = true;
      }
    }
    showFileMenu(file, event, anchor = null, navigator = false, tagPath = file?.path, block = null) {
      if (!(file instanceof TFile) && !(navigator && this.app.vault.getAbstractFileByPath(tagPath) instanceof TFolder)) { new Notice(tr("文件或文件夹已不存在。")); return; }
      const menu = new CardsPopover(this, anchor, tr("文件操作"), event);
      const pinItem = navigator ? this.app.vault.getAbstractFileByPath(tagPath) : file;
      if ((pinItem instanceof TFolder && !pinItem.isRoot()) || (!navigator && pinItem instanceof TFile)) {
        const folder = pinItem instanceof TFolder, pinned = this.settings[folder ? "workbenchFolders" : "workbenchPinned"].includes(pinItem.path);
        menu.addItem(pinned ? folder ? tr("取消置顶该目录") : tr("取消置顶笔记") : folder ? tr("置顶该目录") : tr("置顶笔记"), pinned ? "pin-off" : "pin", null, () => this.workbench.togglePin(pinItem));
        menu.separator();
      }
      if (block) {
        menu.addItem(tr("多选"), "list-checks", null, () => block.startSelection(navigator ? this.app.vault.getAbstractFileByPath(tagPath) : file));
        menu.separator();
      }
      if (this.settings.folderLayout === "vertical" && file instanceof TFile) {
        menu.addItem(tr("在新标签页后台打开"), "copy-plus", null, () => this.openFileInBackground(file, navigator ? "preview" : null));
        menu.separator();
      }
      menu.colors(this.itemColor(tagPath), false, color => this.setItemColor(tagPath, color));
      if (navigator) {
        const folder = this.app.vault.getAbstractFileByPath(tagPath);
        if (folder instanceof TFolder && !folder.isRoot()) {
          menu.separator();
          menu.addItem(tr("重命名文件夹…"), "pencil", null, () => new RenameFolderModal(this, folder).open());
          menu.addItem(tr("移动到…"), "folder-input", null, () => new MoveItemModal(this, folder).open());
        }
      }
      if (!navigator) {
        menu.separator();
        menu.addItem(tr("移动到…"), "folder-input", null, () => new MoveItemModal(this, file).open());
        menu.addItem(tr("删除…"), "trash-2", null, () => new DeleteFileModal(this, file).open());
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
      if (!this.app.vault.getAbstractFileByPath(path)) throw new Error(tr("文件或文件夹已不存在。"));
      if (color && !Object.hasOwn(COLORS, color)) return;
      if (color) this.settings.itemColors = { ...this.settings.itemColors, [path]: color };
      else delete this.settings.itemColors[path];
      await this.saveSettings(); this.scheduleViewRefresh();
    }
    migrateItemColors(oldPath, newPath) {
      this.workbench.migrate(oldPath, newPath);
      this.savedFilters.migrate(oldPath,newPath).catch(error=>new Notice(tr("筛选范围更新失败：{0}", [error.message])));
      const matches = Object.entries(this.settings.itemColors).filter(([path]) => path === oldPath || path.startsWith(oldPath + "/"));
      if (!matches.length) return;
      for (const [path] of matches) delete this.settings.itemColors[path];
      if (newPath !== null) for (const [path, color] of matches) this.settings.itemColors = { ...this.settings.itemColors, [newPath + path.slice(oldPath.length)]: color };
      this.updateColorStyles();
      this.saveSettings().catch(error => new Notice(tr("颜色标记保存失败：{0}", [error.message])));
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
            } catch { if (this.notePreviews.get(path) === entry) entry.text = tr("无法读取预览"); }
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
      if (!(file instanceof TFile) || this.app.vault.getAbstractFileByPath(file.path) !== file) throw new Error(tr("文件已不存在，请刷新导航。"));
      if (core.isManagedNavigatorFile(file, this.app.metadataCache, this.managedPaths)) throw new Error(tr("请在导航页维护设置中管理自动生成的导航页。"));
      if (this.fileOperations.has(file)) throw new Error(tr("该文件正在处理，请稍后再试。"));
      this.fileOperations.add(file);
      try { return await operation(); }
      finally { this.fileOperations.delete(file); }
    }
    async refreshAfterFileChange(paths) {
      if (this.settings.initialized) {
        try { await this.rebuildByPaths(paths); }
        catch (error) { new Notice(tr("文件操作已完成，但导航更新失败：{0}", [error.message])); }
      }
      this.scheduleViewRefresh();
    }
    async fileTransferDestination(file, target, reserved = new Set()) {
      const prefix=target.isRoot()?"":target.path+"/",path=prefix+file.name;
      const existing=this.app.vault.getAbstractFileByPath(path);
      if(file instanceof TFile && existing instanceof TFile && existing!==file && core.isManagedNavigatorPageContent(await this.app.vault.cachedRead(existing))){
        for(let index=0;index<10000;index++){
          const candidate=prefix+target.name+"-mobile navigator"+(index?"-"+index:"")+".md";
          if(candidate!==path&&!reserved.has(candidate)&&!this.app.vault.getAbstractFileByPath(candidate)&&!await this.app.vault.adapter?.exists?.(candidate)){
            await this.app.fileManager.renameFile(existing,candidate);this.managedPaths.delete(path);this.managedPaths.add(candidate);return path;
          }
        }
        throw new Error(tr("导航页名称冲突过多，请先整理目标目录。"));
      }
      return path;
    }
    async moveFile(file, targetPath) {
      return this.withFileOperation(file, async () => {
        const target = targetPath ? this.app.vault.getAbstractFileByPath(targetPath) : this.app.vault.getRoot();
        if (!(target instanceof TFolder)) throw new Error(tr("目标文件夹已不存在。"));
        if (file.parent === target) throw new Error(tr("文件已经在这个文件夹中。"));
        const oldPath = file.path;
        const destination = await this.fileTransferDestination(file,target);
        if (this.app.vault.getAbstractFileByPath(destination) || await this.app.vault.adapter?.exists?.(destination)) throw new Error(tr("目标目录已有同名文件，无法移动。请先重命名或选择其他目录。"));
        await this.app.fileManager.renameFile(file, destination);
        await this.refreshAfterFileChange([oldPath, destination]);
        if(destination.split("/").pop()!==oldPath.split("/").pop())new Notice(tr("已移动，保留文件夹导航页，笔记命名为 {0}", [file.name]));
      });
    }
    async deleteFile(file) {
      return this.withFileOperation(file, async () => {
        const oldPath = file.path;
        await this.app.vault.trash(file, false);
        await this.refreshAfterFileChange([oldPath]);
      });
    }
    async deleteSelection(items) {
      const vault = this.app.vault;
      for (const item of items) {
        if (vault.getAbstractFileByPath(item.path) !== item || item instanceof TFolder && item.isRoot()) {
          throw new Error(tr("选择的项目已不存在，请重新选择。"));
        }
        if (item instanceof TFile && core.isManagedNavigatorFile(item, this.app.metadataCache, this.managedPaths)) {
          throw new Error(tr("请在导航页维护设置中管理自动生成的导航页。"));
        }
        const busy = [...this.fileOperations].some(active => active === item
          || item instanceof TFolder && active.path.startsWith(item.path + "/")
          || active instanceof TFolder && item.path.startsWith(active.path + "/"));
        if (busy) throw new Error(tr("“{0}”正在处理，请稍后再试。", [item.name]));
      }
      const affected = new Set();
      let deleted = 0;
      const plan = items.map(item => ({ item, path: item.path }));
      for (const { item } of plan) this.fileOperations.add(item);
      try {
        for (const { item, path } of plan) {
          if (vault.getAbstractFileByPath(path) !== item) throw new Error(tr("选择的项目已不存在，请重新选择。"));
          await vault.trash(item, false);
          deleted++;
          affected.add(item instanceof TFolder ? path.split("/").slice(0, -1).join("/") : path);
        }
      } catch (error) {
        throw new Error(tr("已移至回收站 {0}/{1} 项：{2}", [deleted, plan.length, error.message]));
      } finally {
        try {
          if (affected.size) await this.refreshAfterFileChange([...affected]);
        } finally {
          for (const { item } of plan) this.fileOperations.delete(item);
        }
      }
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
      if (!["copy", "move"].includes(operation)) throw new Error(tr("不支持的批量操作。"));
      const affected = new Set(), completed = [];
      try {
        await this.runNavigationTask(async () => {
          const target = targetPath ? this.app.vault.getAbstractFileByPath(targetPath) : this.app.vault.getRoot();
          if (!(target instanceof TFolder)) throw new Error(tr("目标文件夹已不存在。"));
          const unique = [...new Set(items)];
          if (!unique.length) throw new Error(tr("请先选择文件或文件夹。"));
          for (const item of unique) {
            if (!(item instanceof TFile) && !(item instanceof TFolder) || item instanceof TFolder && item.isRoot() || this.app.vault.getAbstractFileByPath(item.path) !== item) throw new Error(tr("选择的项目已不存在，请重新选择。"));
            if (item instanceof TFile && core.isManagedNavigatorFile(item, this.app.metadataCache, this.managedPaths)) throw new Error(tr("不能单独复制或移动自动生成的导航页。"));
          }
          // A selected folder already includes its selected descendants.
          const roots = selectionRoots(unique);
          const destinations = new Set();
          const plan = [];
          for (const item of roots) {
            if (this.fileOperations.has(item)) throw new Error(tr("“{0}”正在处理，请稍后再试。", [item.name]));
            if (item instanceof TFolder && (target === item || target.path.startsWith(item.path + "/"))) throw new Error(tr("不能将文件夹复制或移入自身或它的子文件夹。"));
            if (item.parent === target) throw new Error(tr("“{0}”已经在目标目录中，请选择其他目录。", [item.name]));
            const destination = await this.fileTransferDestination(item,target,destinations);
            if (destinations.has(destination)) throw new Error(tr("选择的项目中有同名的“{0}”，请分批操作。", [item.name]));
            destinations.add(destination);
            if (this.app.vault.getAbstractFileByPath(destination) || await this.app.vault.adapter?.exists?.(destination)) throw new Error(tr("目标目录已有“{0}”，请选择其他目录。", [item.name]));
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
              if(destination.split("/").pop()!==oldPath.split("/").pop())new Notice(tr("已{0}为 {1}，保留文件夹导航页。", [operation==="copy"?tr("复制"):tr("移动"), destination.split("/").pop()]));
              completed.push(item);
            }
          } catch (error) {
            const failure = new Error(tr("已完成 {0}/{1} 项：{2}。请检查目标目录后再处理剩余项目。", [completed.length, plan.length, error.message]));
            failure.completedItems = completed; throw failure;
          } finally { for (const { item } of plan) this.fileOperations.delete(item); }
        });
      } finally {
        if (operation === "copy" && completed.length) {
          this.updateColorStyles();
          await this.saveSettings().catch(error => new Notice(tr("复制已完成，但颜色标记保存失败：{0}", [error.message])));
        }
        if (affected.size) {
          for (const folder of this.allVaultFolders()) if ([...affected].some(path => path && folder.path.startsWith(path + "/"))) affected.add(folder.path);
          await this.refreshAfterFileChange([...affected]);
        }
      }
      return completed;
    }
    async moveFolder(folder, targetPath) {
      if (!(folder instanceof TFolder) || folder.isRoot() || this.app.vault.getAbstractFileByPath(folder.path) !== folder) throw new Error(tr("当前文件夹已不存在，或不能移动根目录。"));
      if (this.fileOperations.has(folder)) throw new Error(tr("该文件夹正在处理，请稍后再试。"));
      const target = targetPath ? this.app.vault.getAbstractFileByPath(targetPath) : this.app.vault.getRoot();
      if (!(target instanceof TFolder)) throw new Error(tr("目标文件夹已不存在。"));
      if (target === folder || target.path.startsWith(folder.path + "/")) throw new Error(tr("不能将文件夹移入自身或它的子文件夹。"));
      if (folder.parent === target) throw new Error(tr("文件夹已经在这个位置。"));
      const oldPath = folder.path, oldParent = folder.parent.isRoot() ? "" : folder.parent.path;
      const destination = (target.isRoot() ? "" : target.path + "/") + folder.name;
      if (this.app.vault.getAbstractFileByPath(destination) || await this.app.vault.adapter?.exists?.(destination)) throw new Error(tr("目标目录已有同名文件或文件夹，请选择其他目录。"));
      this.fileOperations.add(folder);
      try {
        await this.app.fileManager.renameFile(folder, destination);
        const descendants = this.allVaultFolders().filter(child => child.path.startsWith(destination + "/")).map(child => child.path);
        await this.refreshAfterFileChange([oldParent, destination, ...descendants]);
      } finally { this.fileOperations.delete(folder); }
    }
    async renameFolderNavigator(folder, oldName) {
      const candidates=[this.app.vault.getAbstractFileByPath(`${folder.path}/${oldName}.md`),...folder.children.filter(file=>file instanceof TFile&&/-mobile navigator(?:-\d+)?\.md$/i.test(file.name))];
      for(const oldPage of candidates){
        if(!(oldPage instanceof TFile)||!core.isManagedNavigatorPageContent(await this.app.vault.cachedRead(oldPage)))continue;
        for(let index=0;index<10000;index++){
          const newPath=`${folder.path}/${folder.name}-mobile navigator${index?"-"+index:""}.md`;
          if(oldPage.path===newPath)return;
          if(!this.app.vault.getAbstractFileByPath(newPath)&&!await this.app.vault.adapter?.exists?.(newPath)){const oldPath=oldPage.path;await this.app.fileManager.renameFile(oldPage,newPath);this.managedPaths.delete(oldPath);this.managedPaths.add(newPath);return;}
        }
        throw new Error(tr("导航页名称冲突过多。"));
      }
    }
    async renameFolder(folder, input) {
      if (!(folder instanceof TFolder) || folder.isRoot() || this.app.vault.getAbstractFileByPath(folder.path) !== folder) throw new Error(tr("当前文件夹已不存在，或不能重命名根目录。"));
      const name = input.trim();
      if (!name) throw new Error(tr("请输入文件夹名称。"));
      if (name === "." || name === ".." || /[/\\:*?"<>|\u0000-\u001f]/.test(name) || name.endsWith(".")) throw new Error(tr("名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。"));
      if (name === folder.name) return;
      if (this.fileOperations.has(folder)) throw new Error(tr("该文件夹正在处理，请稍后再试。"));
      const oldPath = folder.path, oldName = folder.name;
      const parentPath = folder.parent.isRoot() ? "" : folder.parent.path;
      const destination = (parentPath ? parentPath + "/" : "") + name;
      if (this.app.vault.getAbstractFileByPath(destination) || await this.app.vault.adapter?.exists?.(destination)) throw new Error(tr("当前目录已存在同名文件或文件夹，请换一个名称。"));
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
      const menu = new CardsPopover(this, anchor, tr("导航设置"));
      menu.addItem(tr("刷新"), "refresh-cw", null, () => {
        this.folderCreatedTimes.clear(); this.notePreviews.clear();
        return block.render();
      });
      if(block.navigationView === "filtered")menu.addItem(tr("编辑筛选"),"filter",null,()=>this.savedFilters.open(block,block.filterPage));
      menu.addItem(tr("新建文件夹"),"folder-plus",null,()=>this.showCreation("folder",block.folderPath,block.navigationLeaf));
      menu.addItem(this.settings.initialized ? tr("更新导航页") : tr("生成导航页"), "list-restart", null,
        () => this.settings.initialized ? this.rebuildAll() : this.initializeVault());
      menu.separator();
      menu.addItem(tr("打开插件设置"), "settings", null, () => this.openPluginSettings());
      menu.show();
    }
    async openPluginSettings() {
      const modal=new Modal(this.app);sheet(modal);modal.titleEl.textContent=tr("Mobile Home 设置");modal.modalEl.classList.add("nc-plugin-settings-sheet");modal.modalEl.setAttribute("role","dialog");modal.modalEl.setAttribute("aria-label",tr("Mobile Home 设置"));
      const tab=new CardsSettings(this.app,this);tab.containerEl=modal.contentEl;tab.closeSettings=()=>modal.close();modal.onOpen=()=>tab.display();modal.open();
    }
    showDisplayMenu(anchor,sorting=false) { new DisplayOptionsModal(this,sorting).open(); }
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
      this.updateMobileChrome();
      await this.saveSettings();
      for (const block of this.cardBlocks) block.notifySizeChange();
      this.app.workspace.requestResize?.();
    }
    updateMobileChrome() {
      // Native fixed/floating preferences belong to Obsidian.
      document.body.classList.remove("nc-mobile-chrome-hidden","nc-mobile-chrome-visible");
      for(const leaf of this.app.workspace.getLeavesOfType("markdown"))leaf.view.containerEl?.classList.remove("nc-mobile-navigation");
      this.mobileChromeObserver?.disconnect();this.mobileChromeObserver=null;this.mobileChromeView=null;
      this.updateMobileSafeArea(null);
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
            if (container.style.getPropertyValue("--nc-mobile-viewport-top") !== top) container.style.setProperty("--nc-mobile-viewport-top", top);
            // Resolve env(), calc(), rem and unitless zero to an actual length
            // before combining the host inset with the system inset in max().
            const inset = win.getComputedStyle(probe).paddingTop;
            if (container.style.getPropertyValue("--nc-mobile-native-safe-top") !== inset) container.style.setProperty("--nc-mobile-native-safe-top", inset);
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
            container.style.removeProperty("--nc-mobile-viewport-top");
            container.style.removeProperty("--nc-mobile-native-safe-top");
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
      if (kind === "quick" && this.settings.instantQuickNote) {
        return this.workbench.quickNote(leaf || this.app.workspace.getLeaf(false), now, {folder: folder ?? this.settings.quickNoteFolder})
          .catch(error => new Notice(error.message));
      }
      const location = folder ?? (kind === "diary" ? this.settings.diaryFolder : kind === "quick" ? this.settings.quickNoteFolder : "");
      new CreateItemModal(this, kind, location || "", leaf || this.app.workspace.getLeaf(false), now).open();
    }
    withCreationProperties(body, properties = {}) {
      if (!Object.keys(properties).length) return body;
      const header = body.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
      const existing = header ? parseYaml(header[1]) || {} : {};
      if (typeof existing !== "object" || Array.isArray(existing)) throw new Error(tr("模板的 YAML 属性格式无效，请修正模板后创建。"));
      const merged = Object.assign(Object.create(null), existing, properties);
      if (properties.tags) {
        const oldTags = Array.isArray(existing.tags) ? existing.tags : typeof existing.tags === "string" ? existing.tags.split(/[\s,，]+/).filter(Boolean) : [];
        merged.tags = [...new Set([...oldTags, ...properties.tags])];
      }
      return `---\n${stringifyYaml(merged).trimEnd()}\n---\n${header ? body.slice(header[0].length) : body}`;
    }
    async createItem(kind, folderPath, input, properties = {}, leaf = null, templatePath = this.templates.defaultPath("note"), now = new Date(), form = null) {
      if (!["folder", "note"].includes(kind)) throw new Error(tr("无法创建这种类型。"));
      const parent = folderPath ? this.app.vault.getAbstractFileByPath(folderPath) : this.app.vault.getRoot();
      if (!(parent instanceof TFolder)) throw new Error(tr("当前文件夹已不存在，请先刷新导航。"));
      let name = input.trim();
      if (kind === "note") name = name.replace(/\.md$/i, "").trim();
      if (!name) throw new Error(tr("请输入名称。"));
      if (name === "." || name === ".." || /[/\\:*?"<>|\u0000-\u001f]/.test(name) || name.endsWith(".")) throw new Error(tr("名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。"));
      const path = (folderPath ? `${folderPath}/` : "") + name + (kind === "note" ? ".md" : "");
      if (this.app.vault.getAbstractFileByPath(path)) throw new Error(tr("当前目录已存在同名文件或文件夹，请换一个名称。"));
      let created;
      if (kind === "folder") {
        created = await this.app.vault.createFolder(path);
      } else {
        // Explicit creation stays in this folder even when _node routing is on.
        const template = await this.templates.read(templatePath);
        const body = this.templates.body(template, path, now, core.stamp(now), properties, form);
        created = await this.workbench.create(path, body);
      }
      if (this.settings.initialized) {
        try { await this.rebuildByPaths([path, folderPath]); }
        catch (error) { new Notice(tr("已创建，但导航更新失败：{0}", [error.message])); }
      }
      this.scheduleViewRefresh();
      if (kind === "note") await this.openOrdinaryFile(created, "source", false, leaf);
      return created;
    }
    updateDocumentStyles() {
      const leaves = new Set(this.app.workspace.getLeavesOfType("markdown"));
      for (const controller of this.cardLayoutControllers) {
        if (this.cardsUnloaded || !leaves.has(controller.leaf) || controller.leaf.view.file?.path !== controller.path || controller.leaf.view.previewMode?.containerEl !== controller.preview) controller.dispose();
      }
      for (const doc of new Set([document, ...this.app.workspace.getLeavesOfType("markdown").map(leaf => leaf.view.containerEl?.ownerDocument).filter(Boolean)])) {
        if (this.cardsUnloaded) {
          delete doc.body.dataset.ncDevice; delete doc.body.dataset.ncOs; delete doc.body.dataset.ncForm;
        } else applyDeviceProfile(doc.body, this.app);
      }
      for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
        const preview = leaf.view.previewMode?.containerEl;
        if (preview) {
          if (!this.cardsUnloaded && this.settings.cardNavigation && this.managedPaths.has(leaf.view.file?.path)) applyAppearance(preview, this.settings);
          else { delete preview.dataset.ncSkin; delete preview.dataset.ncColor; preview.classList.remove("nc-appearance"); }
        }
        leaf.view.previewMode?.containerEl?.classList.toggle("nc-card-document",
          !this.cardsUnloaded && this.settings.cardNavigation && this.managedPaths.has(leaf.view.file?.path));
        leaf.view.previewMode?.containerEl?.classList.toggle("nc-workbench-document", !this.cardsUnloaded && this.settings.cardNavigation && this.settings.workbenchEnabled && leaf.view.file?.path === core.computeHomePath(this.settings) && this.managedPaths.has(leaf.view.file?.path));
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
        this.recoverMarkdownViews().catch(error => console.error("[navigator-cards]", error));
      }, 100);
    }
    async recoverMarkdownViews() {
      if (this.cardsUnloaded || !this.homepageReady) return;
      if (this.markdownRecoveryPromise) { this.markdownRecoveryAgain = true; return this.markdownRecoveryPromise; }
      const recovery = (async () => {
        if (this.startupHomepagePending) {
          await this.ensureManagedNavigator(core.computeHomePath(this.settings));
          if (this.cardsUnloaded) return;
          if (!this.settings.navigatorAsHomepage || await this.openStartupHomepage()) this.startupHomepagePending = false;
        }
        if (!this.settings.cardNavigation) return;
        for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
          const view = leaf.view, file = view.file, preview = view.previewMode;
          const isPreview = () => (view.getMode?.() ?? (preview?.containerEl?.style.display === "none" ? "source" : "preview")) === "preview";
          if (!file || !preview?.containerEl || !isPreview()) continue;
          // Only a live child owns usable handlers. Unloaded cached sections
          // and DOM restored from an older plugin instance need fresh bindings.
          if ([...preview.containerEl.querySelectorAll(".nc-md-cards")].some(el => this.cardElements.has(el))) continue;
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
      const existingFilter=await this.savedFilters.read(path);if(existingFilter)return {changed:false,skippedFilter:true};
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
      const pathsToHide = this.settings.hideNavigatorFiles
        ? [...this.managedPaths] : [];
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
        for (const block of this.cardBlocks) block.render().catch(error => console.error("[navigator-cards]", error));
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
        console.error("[navigator-cards]", error);
        new Notice(tr("导航更新失败：{0}", [error.message]));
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
      if (!files.length) { new Notice(tr("没有插件托管的导航页可删除。")); return; }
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
        new Notice(tr("已将 {0} 篇导航页移至 .trash，自动生成已暂停。", [deleted]));
      } catch (error) {
        // A failed delete remains paused so successfully removed pages stay gone.
        new Notice(tr("已删除 {0} 篇；其余导航页保留。删除失败：{1}", [deleted, error.message]));
        console.error("[navigator-cards] delete failed", error, { wasInitialized });
      } finally {
        this.bulkDeleting = false;
        await this.refreshManagedPaths();
        this.scheduleViewRefresh();
      }
    }
    onunload() {
      this.workbench.widgets.dispose();
      this.workbench.calendar.dispose();
      this.cardsUnloaded = true;
      if (this.markdownRecoveryTimer !== null) window.clearTimeout(this.markdownRecoveryTimer);
      this.markdownRecoveryTimer = null;
      this.markdownRecoveryAgain = false;
      this.navigatorChecks.clear();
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
        for (const el of leaf.view.containerEl.querySelectorAll(".nc-md-cards")) el.empty();
      }
      this.app.workspace.detachLeavesOfType(VIEW_TYPE);
      super.onunload();
    }
  };
}

module.exports = { enhance, VIEW_TYPE, deviceProfile, normalizeAppearance };
