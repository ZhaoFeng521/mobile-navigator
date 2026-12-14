"use strict";

const catalogs = require("./locales/index.js");
let obsidianLanguage = "en";
let currentLanguage = "en";
const has = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
const dateFormats = new Map();

function resolveLanguage(value) {
  const locale = String(value ?? "").trim().replace(/_/g, "-").toLowerCase();
  const primary = locale.split("-")[0];
  if (primary === "zh") {
    return /(?:^|-)(?:hant|tw|hk|mo)(?:-|$)/.test(locale) ? "zh-TW" : "zh";
  }
  return has(catalogs, primary) ? primary : "en";
}

function initializeLanguage(obsidian) {
  if (typeof obsidian.getLanguage === "function") {
    currentLanguage = obsidianLanguage = resolveLanguage(obsidian.getLanguage());
    return;
  }
  // Obsidian before 1.8.7 stored the configured app language locally.
  let configuredLanguage;
  try {
    configuredLanguage = globalThis.localStorage?.getItem("language");
  } catch {
    // Storage can be unavailable in restricted contexts.
  }
  currentLanguage = obsidianLanguage = resolveLanguage(configuredLanguage || obsidian.moment?.locale?.());
}

function language() {
  return currentLanguage;
}

function formatText(text, values = {}) {
  return text.replace(/\{\{[^{}]+\}\}|\{(\w+)\}/g, (token, key) =>
    key !== undefined && has(values, key) ? String(values[key] ?? "") : token
  );
}

function tr(source, values, locale = currentLanguage) {
  const catalog = catalogs[locale];
  const message = locale === "zh" ? source
    : catalog && has(catalog, source) ? catalog[source]
    : has(catalogs.en, source) ? catalogs.en[source] : source;
  return formatText(message, values);
}

function dateLabel(date, options) {
  const key = currentLanguage + ":" + JSON.stringify(options);
  if (!dateFormats.has(key)) dateFormats.set(key, new Intl.DateTimeFormat(currentLanguage, options));
  return dateFormats.get(key).format(date);
}

const languages = ["zh", ...Object.keys(catalogs)];
const languageNames = Object.freeze({
  zh: "简体中文", "zh-TW": "繁體中文", en: "English", ja: "日本語", ko: "한국어",
  de: "Deutsch", fr: "Français", es: "Español", pt: "Português", uk: "Українська"
});
function applyLanguagePreference(value) {
  const preference = languages.includes(value) ? value : "auto";
  currentLanguage = preference === "auto" ? obsidianLanguage : preference;
  return preference;
}
const navigatorHeadings = new Set(languages.map(locale => tr("## 自动导航", {}, locale)));

module.exports = {
  languages,
  languageNames,
  applyLanguagePreference,
  navigatorHeadings,
  dateLabel,
  formatText,
  initializeLanguage,
  language,
  resolveLanguage,
  tr
};
