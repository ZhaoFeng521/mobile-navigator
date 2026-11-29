"use strict";
const { tr } = require("./localization.js");
const OPS = ["equals", "contains", "not-equals", "set", "unset"];
const tagName = value => String(value).trim().replace(/^#+/, "").toLocaleLowerCase();
const inFolder = (path, folder, recursive = true) => !folder || (recursive ? path.startsWith(folder + "/") : path.slice(0, path.lastIndexOf("/")) === folder);
const validFolder = value => typeof value === "string" && !value.startsWith("/") && !/[\\\u0000-\u001f]/.test(value) && (!value || value.split("/").every(part => part && part !== "." && part !== ".."));
function normalizeFilter(raw = {}) {
  raw = raw && typeof raw === "object" ? raw : {};
  const statuses=[...new Set((Array.isArray(raw.statuses)?raw.statuses:[raw.status]).filter(value=>["string","number","boolean"].includes(typeof value)&&value!==""))];
  return {
    statuses,
    statusMatch: raw.statusMatch === "all" ? "all" : "any",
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
  const constrained = filter.tags.length || filter.statuses.length || filter.properties.length;
  if (!constrained) return true;
  if (file.extension !== "md") return false;
  const fm = cache?.frontmatter || {}, tags = tagsFor(cache);
  if (filter.tags.length) {
    const hit = tag => tags.some(candidate => candidate === tag || candidate.startsWith(tag + "/"));
    if (!(filter.match === "any" ? filter.tags.some(hit) : filter.tags.every(hit))) return false;
  }
  if (filter.statuses.length) {
    const hit=value=>propertyMatches(fm.status,"equals",value);
    if (!(filter.statusMatch === "all" ? filter.statuses.every(hit) : filter.statuses.some(hit))) return false;
  }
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
  if (f.tags.length > 1) labels.push(f.match === "any" ? tr("任一标签") : tr("全部标签"));
  if (f.statuses.length) labels.push("status: " + f.statuses.join("、") + (f.statuses.length>1 ? (f.statusMatch === "all" ? tr("（全部符合）") : tr("（任一符合）")) : ""));
  const ops = {equals: "=", contains: tr("包含"), "not-equals": "≠", set: tr("已设置"), unset: tr("未设置")};
  f.properties.forEach(row => labels.push(`${row.key} ${ops[row.op]}${["set", "unset"].includes(row.op) ? "" : " " + row.value}`));
  if (f.folder) labels.push(f.folder + (f.includeSubfolders ? tr("（含子目录）") : tr("（本层）")));
  return labels.join(" · ") || tr("全部可见文件");
}
module.exports = {OPS, normalizeFilter, matches, candidates, typedValue, summary, tagsFor, propertyMatches, inFolder, validFolder};
