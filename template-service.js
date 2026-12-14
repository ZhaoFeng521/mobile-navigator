"use strict";

const { tr, language } = require("./localization.js");
const { TFile, TFolder, moment, parseYaml, stringifyYaml } = require("obsidian");

const templateKey = kind => kind === "quick" ? "quickTemplatePath" : "noteTemplatePath";

function renderTemplate(text, path, now, info) {
  const parts = path.split("/");
  const title = parts.pop().replace(/\.md$/i, "");
  const values = { ...info, title, folder: parts.pop() || "" };
  return text.replace(/\{\{(title|folder|weekday|date|time)(?::([^{}\r\n]+))?\}\}/g, (token, key, format) => {
    if (!format) return values[key];
    if (key !== "date" && key !== "time") return token;
    if (typeof moment === "function") return moment(now).format(format);
    const [YYYY, MM, DD] = info.date.split("-");
    const [HH, mm] = info.time.split(":");
    const fields = { YYYY, MM, DD, HH, mm, ss: info.filenameTime.slice(-2) };
    return format.replace(/YYYY|MM|DD|HH|mm|ss/g, part => fields[part]);
  });
}

function splitTemplate(text) {
  if (!/^\uFEFF?---[ \t]*\r?\n/.test(text)) return { rest: text };
  const header = text.match(/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m);
  if (!header) return { rest: text };
  return { yaml: header[1], rest: text.slice(header[0].length) };
}

function parseProperties(yaml) {
  if (!yaml) return {};
  try {
    const data = parseYaml(yaml) ?? {};
    if (typeof data !== "object" || Array.isArray(data) ||
        Object.keys(data).some(k => ["__proto__", "constructor", "prototype"].includes(k))) throw new Error();
    return data;
  } catch {
    throw new Error(tr("模板的 YAML 属性格式无效，请修正模板后创建。"));
  }
}

class TemplateService {
  constructor(plugin, core) {
    this.plugin = plugin;
    this.core = core;
    this.recent = [];
  }

  normalize() {
    const s = this.plugin.settings;
    for (const key of ["templateFolder", "noteTemplatePath", "quickTemplatePath"]) {
      if (typeof s[key] !== "string") s[key] = "";
    }
    if (!s.templateFolder || s.templateFolder === "/") {
      const defaults = ["zh","zh-TW"].includes(language()) ? ["模板","Templates"] : ["Templates","模板"];
      s.templateFolder = defaults.find(path => this.plugin.app.vault.getAbstractFileByPath(path) instanceof TFolder) || defaults[0];
    }
    s.showTemplatePicker = s.showTemplatePicker !== false;
    s.rememberTemplate = s.rememberTemplate === true;
    s.instantQuickNote = s.instantQuickNote === true;
  }

  contains(path, folder = this.plugin.settings.templateFolder) {
    return !!folder && path.startsWith(folder + "/");
  }

  defaultPath(kind) {
    const path = this.plugin.settings[templateKey(kind)];
    return this.contains(path) ? path : "";
  }

  async choices() {
    const { vault, metadataCache } = this.plugin.app;
    const root = vault.getAbstractFileByPath(this.plugin.settings.templateFolder);
    const items = [];
    const visit = folder => {
      for (const file of folder.children) {
        if (file instanceof TFolder) visit(file);
        else if (file instanceof TFile && file.extension === "md" &&
          !this.core.isManagedNavigatorFile(file, metadataCache, this.plugin.managedPaths)) {
          items.push({ id: file.path, name: file.basename });
        }
      }
    };
    if (root instanceof TFolder) visit(root);
    const rank = id => this.recent.includes(id) ? this.recent.indexOf(id) : this.recent.length;
    items.sort((a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id));
    return [{ id: "", name: tr("空白笔记") }, ...items];
  }

  async read(path, { importing = false } = {}) {
    if (!path) return "";
    if (!importing && !this.contains(path)) throw new Error(tr("模板不可用，请重新选择：{0}", [path]));
    const { vault, metadataCache } = this.plugin.app;
    const file = vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile) || file.extension !== "md" ||
        this.core.isManagedNavigatorFile(file, metadataCache, this.plugin.managedPaths)) {
      throw new Error(tr("模板不可用，请重新选择：{0}", [path]));
    }
    const text = await vault.read(file);
    if (this.core.isManagedNavigatorPageContent(text)) throw new Error(tr("模板不可用，请重新选择：{0}", [path]));
    return text;
  }

  fields(text, destination, now) {
    const { yaml } = splitTemplate(text);
    return yaml ? parseProperties(renderTemplate(yaml, destination, now, this.core.stamp(now))) : {};
  }

  body(text, destination, now, info, properties, form) {
    const rendered = renderTemplate(text, destination, now, info);
    const { yaml, rest } = splitTemplate(rendered);
    const data = parseProperties(yaml);
    if (!form) return this.plugin.withCreationProperties(rendered, properties);
    if (form.source !== text) throw new Error(tr("模板已更改，请重新选择。"));
    // Use the final filename for untouched variables (including collision suffixes).
    // A removed field is intentionally absent, even when it came from the template.
    const updated = Object.create(null);
    for (const [key, value] of Object.entries(properties)) {
      const untouched = Object.hasOwn(form.initial, key) && JSON.stringify(value) === JSON.stringify(form.initial[key]);
      updated[key] = untouched && Object.hasOwn(data, key) ? data[key] : value;
    }
    const keys = Object.keys(data);
    if (keys.length === Object.keys(updated).length && keys.every(key =>
      Object.hasOwn(updated, key) && JSON.stringify(updated[key]) === JSON.stringify(data[key]))) return rendered;
    if (!Object.keys(updated).length) return rest;
    return "---\n" + stringifyYaml(updated).trimEnd() + "\n---\n" + rest;
  }

  async used(kind, path) {
    if (path) this.recent = [path, ...this.recent.filter(p => p !== path)].slice(0, 5);
    const s = this.plugin.settings;
    if (s.rememberTemplate && path !== this.defaultPath(kind)) {
      await this.plugin.workbench.update({ [templateKey(kind)]: path });
    }
  }
}
module.exports = { TemplateService, renderTemplate };
