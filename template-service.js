"use strict";

const { tr } = require("./localization.js");
const { TFile, moment, parseYaml } = require("obsidian");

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
    s.showTemplatePicker = s.showTemplatePicker !== false;
    s.rememberTemplate = s.rememberTemplate === true;
  }

  defaultPath(kind) {
    return this.plugin.settings[templateKey(kind)];
  }

  async choices() {
    const folder = this.plugin.settings.templateFolder;
    const items = (await this.plugin.workbench.candidates("templates"))
      .filter(item => !folder || item.id.startsWith(folder + "/"));
    const rank = id => this.recent.includes(id) ? this.recent.indexOf(id) : this.recent.length;
    items.sort((a, b) => rank(a.id) - rank(b.id));
    return [{ id: "", name: tr("空白笔记") }, ...items];
  }

  async read(path) {
    if (!path) return "";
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

  body(text, destination, now, info, properties) {
    const rendered = renderTemplate(text, destination, now, info);
    const header = rendered.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (header) {
      try {
        const data = parseYaml(header[1]) ?? {};
        if (typeof data !== "object" || Array.isArray(data)) throw new Error();
      } catch {
        throw new Error(tr("模板的 YAML 属性格式无效，请修正模板后创建。"));
      }
    }
    return this.plugin.withCreationProperties(rendered, properties);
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
