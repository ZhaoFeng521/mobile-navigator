"use strict";
// The public 1.0.0 release stored settings directly in data.json.
function legacyPage(page = {}) {
  if (["recent","favorites"].includes(page.tab)) return {kind:page.tab};
  if (page.kind === "all") return {kind:"root"};
  if (page.kind === "folder") return {kind:"folder",folder:page.folder || ""};
  if (page.kind === "collection") return {kind:"collection",collectionId:page.collectionId};
  if (page.kind === "filtered") return {kind:"filtered",filter:legacyFilter(page.filter)};
  return {kind:"directory"};
}
function legacyFilter(raw = {}) {
  return {...raw,includeSubfolders:true,properties:(raw.properties || []).map(row => ({...row,op:({isset:"set",missing:"unset"})[row.op] || row.op}))};
}
function migrateSettings(raw, isFolder) {
  if (!raw || raw.settings || !Array.isArray(raw.favorites) || !Array.isArray(raw.collections) || typeof raw.startupPage !== "string") return null;
  const keys = ["folderLayout","iconSize","cardSize","skin","colorStyle","textSize","folderIconStyle","folderIconColorMode","folderIconColor","showItemMenuButton","showEmptyFolders","hideNavigatorFiles","hideAttachmentFolders","hideWebviewsFolders","visibleExtensions","excludedFolders","excludedFolderNames","excludedFileNames","sortBy","sortDirection","updateDelay","itemColors","openOnMobile","openOnDesktop"];
  const settings = Object.fromEntries(keys.filter(key => raw[key] !== undefined).map(key => [key,raw[key]]));
  const favorites = raw.favorites.filter(path => typeof path === "string");
  settings.workbenchFolders = favorites.filter(isFolder);
  settings.workbenchPinned = favorites.filter(path => !isFolder(path));
  settings.collections = raw.collections.map(c => ({...c,filter:legacyFilter(c.filter)}));
  settings.startPage = raw.startupPage;
  settings.lastMobileEntry = legacyPage(raw.lastPage);
  settings.mobileLegacyMigration = {from:"1.0.0",revision:1};
  return settings;
}
module.exports = {migrateSettings,legacyPage};
