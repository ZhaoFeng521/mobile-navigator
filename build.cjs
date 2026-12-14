const fs = require("node:fs");
const path = require("node:path");
const catalogs = require("./locales/index.js");

function read(name) {
  return fs.readFileSync(path.join(__dirname, name), "utf8")
    .replace('require("./localization.js")', "navigatorLocalization");
}

function bundleModule(name, source) {
  return `const ${name} = (() => {
const module = { exports: {} };
const exports = module.exports;
${source}
return module.exports;
})();`;
}

const localization = read("localization.js")
  .replace('require("./locales/index.js")', JSON.stringify(catalogs));
const modules = [
  ["navigatorHomeWidgets", "home-widgets.js"],
  ["navigatorActivityCalendar", "activity-calendar.js"],
  ["navigatorTemplates", "template-service.js"],
  ["navigatorWorkbench", "workbench.js"],
  ["navigatorFilePreviews", "file-previews.js"],
  ["navigatorFilterService", "filter-service.js"],
  ["navigatorSavedFilters", "saved-filters.js"],
  ["navigatorCardsExtension", "cards.js"]
];

const sections = [
  '"use strict";',
  bundleModule("navigatorLocalization", localization),
  'navigatorLocalization.initializeLanguage(require("obsidian"));',
  read("core.js"),
  ...modules.map(([name, file]) => bundleModule(name, read(file))),
  `AutoMocNavigatorPlugin = navigatorCardsExtension.enhance(AutoMocNavigatorPlugin, {
  MOCNavigatorSettingTab, collectManagedNavigatorPathSet, isManagedNavigatorPageContent,
  isManagedNavigatorFile, findFolderByPath, isFolderExcluded, computeHomePath, mocPathForNode, scanVault,
  defaultNavigatorIntros: DEFAULT_NAVIGATOR_INTROS,
  stamp: navigatorWorkbench.stamp,
  TemplateService: navigatorTemplates.TemplateService,
  WorkbenchService: navigatorWorkbench.WorkbenchService,
  FilePreviewService: navigatorFilePreviews.FilePreviewService,
  HomeWidgetsService: navigatorHomeWidgets.HomeWidgetsService,
  ActivityCalendarService: navigatorActivityCalendar.ActivityCalendarService,
  SavedFilters: navigatorSavedFilters.SavedFilters,
  FilterService: navigatorFilterService
});`
];

fs.writeFileSync(path.join(__dirname, "main.js"), sections.join("\n\n") + "\n");
console.log("Built navigator-cards/main.js");
