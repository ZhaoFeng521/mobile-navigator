const assert = require("node:assert/strict");
const catalogs = require("../locales/index.js");
const { initializeLanguage, language, languages, languageNames, applyLanguagePreference, resolveLanguage, tr, navigatorHeadings } = require("../localization.js");

for (const [appLocale, expected] of Object.entries({
  "zh-CN": "zh", "zh-Hans": "zh", "zh-Hant": "zh-TW", "zh-HK": "zh-TW",
  "zh_MO": "zh-TW", "pt-BR": "pt", "es-419": "es", "ko-KR": "ko",
  "uk": "uk", "uk-UA": "uk", "uk_UA": "uk", "en-GB": "en", ru: "en", "": "en"
})) {
  assert.equal(resolveLanguage(appLocale), expected);
}
assert.equal(resolveLanguage(undefined), "en");
initializeLanguage({ getLanguage: () => "fr-CA", moment: { locale: () => "ja" } });
assert.equal(language(), "fr");
assert.equal(tr("首页"), "Accueil");
assert.equal(applyLanguagePreference("ja"), "ja");
assert.equal(tr("首页"), "ホーム");
assert.equal(applyLanguagePreference("auto"), "auto");
assert.equal(language(), "fr");
assert.equal(applyLanguagePreference("invalid"), "auto");
assert.equal(language(), "fr");
assert.deepEqual(Object.keys(languageNames).sort(), [...languages].sort());
initializeLanguage({ getLanguage: () => "", moment: { locale: () => "ja" } });
assert.equal(language(), "en");
assert.equal(tr("收藏"), "Favorites");

const originalStorage = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
try {
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true, value: { getItem: key => key === "language" ? "zh-TW" : null }
  });
  initializeLanguage({ moment: { locale: () => "en" } });
  assert.equal(language(), "zh-TW");
  initializeLanguage({ getLanguage: () => "ru" });
  assert.equal(language(), "en");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: undefined });
  initializeLanguage({ moment: { locale: () => "ja" } });
  assert.equal(language(), "ja");
  initializeLanguage({});
  assert.equal(language(), "en");
} finally {
  if (originalStorage) Object.defineProperty(globalThis, "localStorage", originalStorage);
  else delete globalThis.localStorage;
}

const placeholders = value => (value.match(/\{\{\w+\}\}|\{\w+\}/g) ?? []).sort();
const keys = Object.keys(catalogs.en).sort();
for (const locale of languages.filter(lang => lang !== "zh")) {
  assert.deepEqual(Object.keys(catalogs[locale]).sort(), keys, locale);
  for (const key of keys) {
    const text = catalogs[locale][key];
    assert.ok(text.trim(), `${locale}: ${key}`);
    assert.deepEqual(placeholders(text), placeholders(key), `${locale}: ${key}`);
  }
}
assert.equal(tr("找到 {0} 篇笔记", [12], "en"), "Found 12 notes");
assert.equal(tr("找到 {0} 篇笔记", [12], "zh"), "找到 12 篇笔记");
assert.match(tr("目录页模板必须包含 {{navigator}}。", { navigator: "unexpected" }, "ja"), /\{\{navigator\}\}/);
assert.ok(navigatorHeadings.has("## Auto Navigator"));
assert.ok(navigatorHeadings.has("## 自动导航"));
assert.ok(navigatorHeadings.has("## 自動ナビゲーション"));
console.log(`PASS: ${languages.length} interface languages, English fallback, legacy locale detection, and catalog placeholders.`);
