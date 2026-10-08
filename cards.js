"use strict";

// Local extension of Auto Navigator Pages 0.1.3. The managed-page marker stays
// compatible so existing navigator pages can be displayed, updated and removed.
const { ItemView, MarkdownRenderChild, Modal, Notice, Setting, TFile, TFolder, setIcon, Platform, parseYaml, stringifyYaml } = require("obsidian");
const VIEW_TYPE = "mobile-navigator-view";
const DEFAULTS = { showEmptyFolders: true, hideNavigatorFiles: true, hideAttachmentFolders: true, hideWebviewsFolders: true, visibleExtensions: ["md", "canvas", "pdf"], cardNavigation: true, navigatorAsHomepage: true, openFilesInBackground: false, folderLayout: "vertical", iconSize: "medium", cardSize: "medium", skin: "soft", navigationWidth: 100, folderIconStyle: "flat", folderIconColorMode: "theme", folderIconColor: "#7e9caf", textSize: 100, mobileChrome: "floating", showItemMenuButton: true, itemColors: {}, colorFilter: "", sortBy: "modified", sortDirection: "desc", updateDelay: 250, updateRepository: "ZhaoFeng521/mobile-navigator" };
const MOBILE_CHROME_MODES = [["hidden", "始终隐藏"], ["visible", "始终显示"], ["floating", "浮动（跟随 Obsidian）"]];
const SKINS = [["paper", "纸页书架"], ["round", "轻盈圆角"], ["gallery", "无框画廊"], ["soft", "柔和圆润"], ["theme", "经典布局"]];
const COLOR_STYLES = [["theme", "跟随 Obsidian"], ["sage", "雾绿书房 · 单色"], ["sand", "暖纸书笺 · 单色"], ["blue", "雾蓝极简 · 单色"], ["rose", "玫瑰灰 · 单色"], ["lavender", "暮光花园 · 多彩"], ["nord", "北欧极光 · 多彩"], ["latte", "奶油彩绘 · 多彩"]];
const MULTICOLOR_STYLES = new Set(["lavender", "nord", "latte"]);
function normalizeAppearance(settings) {
  // Preserve the old palette when migrating the removed cabinet layout.
  if (settings.skin === "cabinet") {
    settings.skin = "paper";
    if (!COLOR_STYLES.some(([value]) => value === settings.colorStyle)) settings.colorStyle = "sage";
  }
  if (!SKINS.some(([value]) => value === settings.skin)) settings.skin = DEFAULTS.skin;
  // Legacy skins carried both shape and palette. Migrate only when no separate
  // palette was saved; subsequent shape changes never change the chosen color.
  if (!COLOR_STYLES.some(([value]) => value === settings.colorStyle))
    settings.colorStyle = settings.skin === "soft" ? "lavender" : settings.skin === "theme" ? "theme" : "sage";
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
function applyFolderColor(container, settings) {
  container.style.setProperty("--mn-folder-color", settings.folderIconColorMode === "custom" ? settings.folderIconColor : "var(--interactive-accent)");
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
const COLORS = { red: { label: "红色", value: "#b98683" }, yellow: { label: "黄色", value: "#baa36b" }, blue: { label: "蓝色", value: "#7e9caf" } };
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
      new Setting(display).setName("颜色风格").setDesc("四种单色与三种多彩主题，应用到整个 Obsidian；自动适配浅深色。跟随 Obsidian 时恢复宿主配色，UI 排版单独选择。").addDropdown(d => {
        for (const [value, label] of COLOR_STYLES) d.addOption(value, label);
        d.setValue(this.plugin.settings.colorStyle).onChange(value => this.plugin.setColorStyle(value));
      });
      new Setting(display).setName("UI 风格").setDesc("选择纸页、圆角、无框画廊等五种排版，与上方颜色风格自由组合。只影响插件的导航页面。").addDropdown(d => {
        for (const [value, label] of SKINS) d.addOption(value, label);
        d.setValue(this.plugin.settings.skin).onChange(value => this.plugin.setSkin(value));
      });
      new Setting(display).setName("浏览视图").setDesc("选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。").addDropdown(d => {
        for (const [layout, label] of VIEW_LAYOUTS) d.addOption(layout, label);
        d.setValue(this.plugin.settings.folderLayout).onChange(value => this.plugin.setFolderLayout(value));
      });
      new Setting(display).setName("显示文件和文件夹操作按钮").setDesc("在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。").addToggle(t => t.setValue(this.plugin.settings.showItemMenuButton).onChange(value => this.plugin.setItemMenuButton(value)));
      new Setting(display).setName("隐藏手机顶部按钮").setDesc("只在手机导航阅读页隐藏原生顶部按钮，与底栏设置独立。")
        .addToggle(control => control.setValue(this.plugin.settings.hideMobileTopButtons).onChange(async value => {
          this.plugin.settings.hideMobileTopButtons = value; await this.plugin.saveSettings(); this.plugin.updateMobileChrome();
        }));
      new Setting(display).setName("手机底部操作栏").setDesc("保留 Obsidian 原生搜索、新建和标签页功能；跟随模式由宿主控制。")
        .addDropdown(control => { for (const [id, label] of [["visible","固定"],["hidden","隐藏"],["floating","跟随 Obsidian"]]) control.addOption(id,label);
          control.setValue(this.plugin.settings.mobileChrome).onChange(value => this.plugin.setMobileChrome(value)); });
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
      const folderIcons = group("display", "文件夹图标");
      folderIcons.classList.add("mn-folder-icon-settings");
      element(folderIcons, "p", "mn-settings-description", "图标和列表视图均生效。多彩主题自动搭配不同文件夹色，单色主题使用统一主色；自定义颜色与红黄蓝标记仍优先显示。");
      const palette = new Setting(folderIcons).setName("图标颜色");
      const gallery = element(folderIcons, "div", "mn-folder-style-gallery");
      gallery.setAttribute("role", "group"); gallery.setAttribute("aria-label", "文件夹图标样式");
      const custom = element(palette.controlEl, "div", "mn-folder-custom-color");
      const colorInput = element(custom, "input", "mn-folder-color-input");
      colorInput.type = "color"; colorInput.setAttribute("aria-label", "文件夹颜色");
      const colorValue = element(custom, "output", "mn-folder-color-value");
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
      palette.addDropdown(d => d.addOption("theme", "跟随颜色风格").addOption("custom", "自定义颜色")
        .setValue(this.plugin.settings.folderIconColorMode).onChange(mode => changeFolderAppearance({ mode })));
      // Keep the native color picker beside its mode selector in both layouts.
      palette.controlEl.appendChild(custom);
      colorInput.addEventListener("input", () => changeFolderAppearance({ color: colorInput.value }).catch(error => new Notice(`图标颜色保存失败：${error.message}`)));
      for (const [style, label] of FOLDER_ICON_STYLES) {
        const choice = button(gallery, label, null, () => changeFolderAppearance({ style }), "mn-folder-style-choice");
        choice.dataset.style = style; choice.setAttribute("aria-label", `文件夹图标：${label}`);
        const preview = element(choice, "span", "mn-folder-style-preview"); folderGlyph(preview, style);
        choice.prepend(preview);
        const check = element(choice, "span", "mn-folder-style-check"); check.setAttribute("aria-hidden", "true"); setIcon(check, "check");
      }
      refreshFolderChoices();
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
      menu.colors(this.itemColor(tagPath), false, color => this.setItemColor(tagPath, color));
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
      for (const [title, choices, current, change] of [
        ["颜色风格", COLOR_STYLES, this.settings.colorStyle, value => this.setColorStyle(value)],
        ["UI 风格", SKINS, this.settings.skin, value => this.setSkin(value)]
      ]) {
        const picker = element(menu.el, "label", "mn-skin-picker", title);
        const select = element(picker, "select"); select.setAttribute("aria-label", title);
        for (const [value, label] of choices) { const option = element(select, "option", "", label); option.value = value; }
        select.value = current;
        select.addEventListener("change", () => menu.pick(() => change(select.value)));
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
      menu.colors(this.settings.colorFilter, true, color => this.setColorFilter(color));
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
      this.updateMobileChrome();
      await this.saveSettings();
      for (const block of this.cardBlocks) block.notifySizeChange();
      this.app.workspace.requestResize?.();
    }
    updateMobileChrome() {
      const workspace = this.app.workspace;
      const profile = deviceProfile(this.app, document);
      const enabled = !this.cardsUnloaded && profile.mobile && this.settings.cardNavigation;
      const isNavigation = view => enabled && this.managedPaths.has(view?.file?.path)
        && (view.getMode?.() ?? (view.previewMode?.containerEl?.style.display === "none" ? "source" : "preview")) === "preview";
      for (const leaf of workspace.getLeavesOfType("markdown")) leaf.view.containerEl?.classList.toggle("mn-mobile-navigation", !!isNavigation(leaf.view));
      const view = workspace.activeLeaf?.view;
      const active = isNavigation(view);
      const body = document.body;
      applyDeviceProfile(body, this.app);
      // Tablet headers also contain tabs and sidebar controls. Never apply
      // phone-wide hide/floating overrides to that native tablet navigation.
      body.classList.toggle("mn-mobile-chrome-hidden", false);
      body.classList.toggle("mn-mobile-top-hidden", !!active && !profile.tablet && this.settings.hideMobileTopButtons);
      body.classList.toggle("mn-mobile-bottom-hidden", !!active && !profile.tablet && this.settings.mobileChrome === "hidden");
      body.classList.toggle("mn-mobile-chrome-visible", false);
      body.classList.toggle("mn-mobile-bottom-fixed", !!active && !profile.tablet && this.settings.mobileChrome === "visible");
      this.updateMobileSafeArea(active && !profile.tablet && this.settings.hideMobileTopButtons ? view.containerEl : null);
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
        reading?.classList.toggle("mn-preview-sized", ordinaryReading);
        if (reading) { if (ordinaryReading) reading.style.setProperty("--mn-preview-scale", String(this.settings.previewTextSize / 100)); else reading.style.removeProperty("--mn-preview-scale"); }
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
