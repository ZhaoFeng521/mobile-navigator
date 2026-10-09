const fs = require("node:fs");
const path = require("node:path");
const core = fs.readFileSync(path.join(__dirname, "core.js"), "utf8");
const cards = fs.readFileSync(path.join(__dirname, "cards.js"), "utf8");
const updater = fs.readFileSync(path.join(__dirname, "updater.js"), "utf8");
const filePreviews = fs.readFileSync(path.join(__dirname, "file-previews.js"), "utf8");
const homeWidgets = fs.readFileSync(path.join(__dirname, "home-widgets.js"), "utf8");
const workbench = fs.readFileSync(path.join(__dirname, "workbench.js"), "utf8");
const calendar = fs.readFileSync(path.join(__dirname, "activity-calendar.js"), "utf8");
// Obsidian plugins are loaded from a single bundle. Keep the readable extension
// separately for maintenance, but do not require relative modules at runtime.
const output = core + '\nconst navigatorCardsUpdater = (() => {\nconst module = { exports: {} };\n' + updater + '\nreturn module.exports;\n})();\nconst navigatorCardsExtension = (() => {\nconst module = { exports: {} };\nconst exports = module.exports;\n' + cards + '\nreturn module.exports;\n})();\nAutoMocNavigatorPlugin = navigatorCardsExtension.enhance(AutoMocNavigatorPlugin, { MOCNavigatorSettingTab, collectManagedNavigatorPathSet, isManagedNavigatorPageContent, isManagedNavigatorFile, findFolderByPath, isFolderExcluded, computeHomePath, mocPathForNode, scanVault, GithubUpdater: navigatorCardsUpdater.GithubUpdater, repositoryName: navigatorCardsUpdater.repositoryName });\n';
const bundled = output.replace("const navigatorCardsExtension =", 'const navigatorWorkbench = (() => {\nconst module = { exports: {} };\n' + workbench + '\nreturn module.exports;\n})();\nconst navigatorCardsExtension =')
  .replace("repositoryName: navigatorCardsUpdater.repositoryName", "repositoryName: navigatorCardsUpdater.repositoryName, WorkbenchService: navigatorWorkbench.WorkbenchService");
const complete = bundled.replace("const navigatorCardsExtension =", "const navigatorFilePreviews = (() => {\nconst module = { exports: {} };\n" + filePreviews + "\nreturn module.exports;\n})();\nconst navigatorCardsExtension =").replace("WorkbenchService: navigatorWorkbench.WorkbenchService", "WorkbenchService: navigatorWorkbench.WorkbenchService, FilePreviewService: navigatorFilePreviews.FilePreviewService");
const final = complete.replace("const navigatorWorkbench =", "const navigatorHomeWidgets = (() => {\nconst module = { exports: {} };\n" + homeWidgets + "\nreturn module.exports;\n})();\nconst navigatorWorkbench =").replace("FilePreviewService: navigatorFilePreviews.FilePreviewService", "FilePreviewService: navigatorFilePreviews.FilePreviewService, HomeWidgetsService: navigatorHomeWidgets.HomeWidgetsService");
const withCalendar = final.replace("const navigatorWorkbench =", "const navigatorActivityCalendar = (() => {\nconst module = { exports: {} };\n" + calendar + "\nreturn module.exports;\n})();\nconst navigatorWorkbench =").replace("HomeWidgetsService: navigatorHomeWidgets.HomeWidgetsService", "HomeWidgetsService: navigatorHomeWidgets.HomeWidgetsService, ActivityCalendarService: navigatorActivityCalendar.ActivityCalendarService");
const filterSource=fs.readFileSync(path.join(__dirname,"filter-service.js"),"utf8"), savedSource=fs.readFileSync(path.join(__dirname,"saved-filters.js"),"utf8");
const withFilters=withCalendar.replace("const navigatorCardsExtension =", "const navigatorFilterService = (() => {\nconst module={exports:{}};\n"+filterSource+"\nreturn module.exports;\n})();\nconst navigatorSavedFilters = (() => {\nconst module={exports:{}};\n"+savedSource+"\nreturn module.exports;\n})();\nconst navigatorCardsExtension =").replace("ActivityCalendarService: navigatorActivityCalendar.ActivityCalendarService","ActivityCalendarService: navigatorActivityCalendar.ActivityCalendarService, SavedFilters: navigatorSavedFilters.SavedFilters, FilterService: navigatorFilterService");
fs.writeFileSync(path.join(__dirname, "main.js"), withFilters);
console.log("Built navigator-cards/main.js");
