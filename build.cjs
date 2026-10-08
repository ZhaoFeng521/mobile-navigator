const fs = require("node:fs");
const path = require("node:path");
const read = name => fs.readFileSync(path.join(__dirname, name), "utf8");
const wrap = (name, file) => `\nconst ${name} = (() => { const module = { exports: {} }; const exports = module.exports;\n${read(file)}\nreturn module.exports; })();\n`;
let bundle = read("core.js");
bundle += wrap("mobileMigration", "migration-service.js") + wrap("mobileFilter", "filter-service.js") + wrap("mobileService", "mobile-service.js") + wrap("navigatorCardsUpdater", "updater.js") + wrap("navigatorFilePreviews", "file-previews.js") + wrap("navigatorCardsExtension", "cards.js");
bundle += `\nAutoMocNavigatorPlugin = navigatorCardsExtension.enhance(AutoMocNavigatorPlugin, { MOCNavigatorSettingTab, collectManagedNavigatorPathSet, isManagedNavigatorPageContent, isManagedNavigatorFile, findFolderByPath, isFolderExcluded, computeHomePath, mocPathForNode, scanVault, GithubUpdater: navigatorCardsUpdater.GithubUpdater, repositoryName: navigatorCardsUpdater.repositoryName, MobileService: mobileService.MobileService, Filter: mobileFilter, Migration: mobileMigration, FilePreviewService: navigatorFilePreviews.FilePreviewService });\n`;
fs.writeFileSync(path.join(__dirname, "main.js"), bundle);
console.log("Built Mobile Navigator " + JSON.parse(read("manifest.json")).version);
