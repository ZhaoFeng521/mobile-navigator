"use strict";

const navigatorLocalization = (() => {
const module = { exports: {} };
const exports = module.exports;
"use strict";

const catalogs = {"en":{"## 今日回顾":"## Today’s review","## 今日计划":"## Today’s plan","## 今日记录":"## Today’s record","## 自动导航":"## Auto Navigator","## 说明":"## Description","### 上级":"### Parent","### 子目录":"### Child folders","### 笔记":"### Notes","(库根目录)":"(vault root)","1 秒":"1 second","100 毫秒":"100 milliseconds","10月3日 · 12 项":"October 3 · 12 items","250 毫秒":"250 milliseconds","500 毫秒":"500 milliseconds","> 此区域由Mobile Home自动维护，请不要手动修改本节内容。":"> This section is maintained automatically by Mobile Home. Please do not edit this section manually.","Canvas · 无法读取画布，点击打开查看":"Canvas · Unable to read canvas, click to open to view","Canvas · 画布较大，点击打开查看":"Canvas · The canvas is larger, click to open to view","Canvas · 画布预览加载中":"Canvas · Canvas preview loading","Canvas 文件":"Canvas file","Home":"Home","Home 所在目录":"Home folder","Home 文件名":"Home file name","MD 文件":"MD file","MD 笔记":"MD notes","Mobile Home":"Mobile Home","Mobile Home 设置":"Mobile Home settings","Mobile Home尚未初始化，请先运行“初始化当前库”。":"Mobile Home has not been initialized. Run \"Initialize current vault\" first.","PDF · {0} 页":"PDF · {0} pages","PDF · 文件较大，点击打开阅读":"PDF · The file is large, click to open and read","PDF · 暂时无法生成预览，点击打开阅读":"PDF · Temporarily unable to generate preview, click to open and read","PDF · 需要密码，点击打开阅读":"PDF · Password required, click to open and read","PDF 文件":"PDF file","PDF 文档":"PDF document","UI 风格":"UI style","[navigator-cards] 保存日历活动失败":"[navigator-cards] Failed to save calendar event","[navigator-cards] 保存阅读位置失败":"[navigator-cards] Failed to save reading position","[navigator-cards] 保存阅读记录失败":"[navigator-cards] Failed to save reading history","[navigator-cards] 工作台路径更新失败":"[navigator-cards] Workbench path update failed","_node 子目录名":"_node subfolder name","_node 子目录（新建笔记自动归集）":"_node subfolder (new note collection)","{0} 个文件":"{0} files","{0} 个较大或不可读取文件未计入":"{0} large or unreadable files excluded","{0} 文件":"{0} files","{0} 篇":"{0} articles","{0} 篇 · {1} 个文件夹":"{0} notes · {1} folders","{0} 篇笔记":"{0} notes","{0} 篇笔记中的待办":"Tasks in {0} notes","{0} 项":"{0} items","{0} 项 · {1} 文件夹":"{0} items · {1} folders","{0} 项{1}":"{0} items{1}","{0}{1}":"{0} {1}","{0}名称":"{0} name","{0}年{1}月{2}日 {3}:{4}":"{0} {1} month {2} day {3}:{4}","{0}操作":"{0} operation","{0}标记":"{0} marker","{0}筛选":"Filter by {0}","{0}，修改 {1} 个文件":"{0}, modified {1} files","“{0}”已经在目标目录中，请选择其他目录。":"\"{0}\" is already in the target directory, please select another directory.","“{0}”是文件，不能作为保存文件夹。":"\"{0}\" is a file and cannot be used as a save folder.","“{0}”正在处理，请稍后再试。":"\"{0}\" is being processed, please try again later.","三种视图共用，默认铺满导航页。拖动滑条或点击按钮调整两侧留白。":"The three views are shared and the navigation page is covered by default. Drag the slider or click the button to adjust the white space on both sides.","上一级":"Previous level","上个月":"Previous month","上次位置":"Last position","上移":"Move up","上级目录":"Parent folder","下个月":"Next month","下移":"Move down","不含扩展名，默认 Home。":"Without extension. Default: Home.","不含点，小写。例：excalidraw 会排除 .excalidraw.md / .excalidraw。":"Without dot, lowercase. Example: excalidraw excludes .excalidraw.md and .excalidraw.","不支持的批量操作。":"Unsupported batch operations.","不等于":"Does not equal","不能单独复制或移动自动生成的导航页。":"Automatically generated navigation pages cannot be copied or moved individually.","不能将文件夹复制或移入自身或它的子文件夹。":"A folder cannot be copied or moved into itself or its subfolders.","不能将文件夹移入自身或它的子文件夹。":"A folder cannot be moved into itself or its subfolders.","个 Canvas":"Canvas","个 PDF":"PDF","中":"Medium","主页":"Home","主页路径保存失败：{0}":"Failed to save home page path: {0}","仅当从普通笔记中通过 [[xxx]] 创建新笔记时，才会将新笔记移动到当前目录的 _node。从导航页或文件浏览器创建的笔记保持在原目录，便于作为一级笔记使用。":"Only when a new note is created from an ordinary note through [[wiki links]], move that new note into the current folder's _node subfolder. Notes created from navigator pages or the file explorer stay in their original folder so they can be used as first-level notes.","仅配置{0}。":"Configure {0} only.","今天":"today","从这里或左侧首页图标进入文件夹卡片。":"Enter the folder card from here or from the home page icon on the left.","任一标签":"Any tag","任一符合":"Match any","任务":"Task","任务已在其他地方修改，请刷新后再试。":"The task has been modified elsewhere, please refresh and try again.","任务来源已不存在。":"The source note for this task no longer exists.","任务来源已不存在或被隐藏。":"The source note for this task is missing or hidden.","任意层级的目录名匹配，大小写不敏感。":"Match folder names at any level. Case-insensitive.","位置 · 属性":"Location·Property","位置：{0}":"Location: {0}","使用导航页作为默认主页":"Use navigation page as default home page","例如：进行中的项目":"For example: ongoing projects","侧边栏 Home 图标":"Home ribbon icon","保存":"Save","保存位置与导航页冲突，请更换文件夹。":"The save location conflicts with the navigation page, please change the folder.","保存位置已有同名文件夹。":"A folder with this name already exists at the destination.","保存修改":"Save changes","保存失败：{0}":"Save failed: {0}","保存工作区快照":"Save workspace snapshot","保存并查看":"Save and view","保存文件类型失败：{0}":"Failed to save file type: {0}","保存标签、状态等筛选条件，像文件夹一样打开":"Save filters such as tags and status and open them like a folder","修改文件数":"Number of modified files","修改时间":"Date modified","倒序 / 新到旧":"Descending / newest first","入口名称（选填）":"Shortcut name (optional)","入口图标":"Shortcut icon","全不选":"Select none","全选":"Select all","全部可见文件":"All visible files","全部文件":"All files","全部标签":"All tags","全部符合":"Match all","全量重建导航页":"Rebuild all navigator pages","共 {0} 项，显示前 80 项；继续输入可缩小范围。":"{0} items in total, showing the first 80 items; continue typing to narrow the range.","关闭":"Close","关闭后隐藏没有可浏览文件的目录；包含子目录中的文件，按当前文件类型和隐藏规则计数。":"Hides directories with no browsable files when closed; includes files in subdirectories, counted by the current file type and hiding rules.","关闭搜索":"Close search","写日记":"keep a diary","分类导航":"Category navigation","列表":"List","列表视图":"List view","创建":"Create","创建位置":"Create location","创建时间":"Date created","初始化":"Initialize","初始化后，当目录里没有同名导航页时，自动创建插件托管的导航页。":"After initialization, automatically create plugin-managed navigator pages when a folder has no same-name navigator page.","初始化当前库":"Initialize current vault","删除":"Delete","删除…":"delete…","删除全部导航页":"Delete all navigation pages","删除全部导航页…":"Delete all navigation pages…","删除全部导航页（移至回收站）":"Delete all navigation pages (move to trash)","删除属性":"Delete attributes","删除文件":"Delete files","删除筛选文件夹":"Delete filter folder","刷新":"Refresh","勾选并点亮的类型会显示，未选中的类型隐藏。默认仅显示 Markdown、Canvas 和 PDF。":"Checked and lit types will be displayed, and unchecked types will be hidden. Only Markdown, Canvas and PDF are displayed by default.","包含":"Include","包含 Home 和孤立导航页。移至 .trash 后暂停自动生成，不删除普通笔记。":"Contains Home and orphan navigation pages. Pauses automatic generation after moving to .trash and does not delete normal notes.","包含子目录":"Include subfolders","匹配文件名（不含扩展），大小写不敏感。":"Match file names without extension. Case-insensitive.","匹配方式":"Matching method","卡片":"Cards","卡片与文件列表":"Card and file lists","卡片视图":"Card view","卡片视图大小":"card view size","历史记录来自已有编辑记录及文件最后修改日期；此后每天的修改会持续记录。同一天同一文件只计一次。":"History records come from existing editing records and the last modified date of the file; subsequent daily modifications will continue to be recorded. The same file on the same day is only counted once.","双色":"Two colors","取消":"Cancel","取消置顶笔记":"Unpin note","取消置顶该目录":"Unpin this folder","取消颜色筛选":"Cancel color filter","叠层":"Stacked","可以在这里写目录说明、项目背景、常用链接。插件不会修改本节内容。":"Write folder notes, project background, or useful links here. The plugin will not edit this section.","名称":"Name","名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。":"The name cannot contain / \\ : * ? \" < > |, or be . or .. or end with a period.","名称不能包含路径或特殊字符。":"The name cannot contain paths or special characters.","启动 Obsidian 和点击加号新建标签页时，打开导航首页。默认开启。":"When you launch Obsidian and click the plus sign to create a new tab, the navigation homepage opens. Enabled by default.","启用 _node 自动归集":"Enable _node auto collection","固定展示继续阅读、待办、标签和笔记库统计，自动适配窄屏和宽屏。关闭后恢复文件夹首页。":"Fixed display of continue reading, to-do, tags and note library statistics, automatically adapted to narrow and wide screens. Restore the folder homepage after closing.","固定工作台":"Pinned dashboard","图标":"Icons","图标视图":"Icon view","图标视图大小":"Icon view size","图标颜色":"icon color","图标颜色保存失败：{0}":"Failed to save icon color: {0}","圆润":"mellow","在 console 打印 [moc-nav] 日志。":"Print [moc-nav] logs to the console.","在 ribbon 显示 Home 按钮，点击新标签页打开 Home.md。":"Show a Home button in the ribbon. Click it to open Home.md in a new tab.","在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。":"Place a three-dot vertical button in the upper right corner of the icon or preview thumbnail, and click it to open the action menu. It is recommended to turn this on for iOS and iPad to avoid the inconvenience of long press operations.","在左侧工具栏显示首页入口，点击在当前标签页打开导航首页。":"The homepage entrance is displayed on the left toolbar, and click to open the navigation homepage in the current tab.","在文件列表中显示各文件夹的导航页；关闭则隐藏，包括主页导航文件。":"Display the navigation page of each folder in the file list; turn it off to hide it, including the homepage navigation file.","在新标签页后台打开":"Open in the background in a new tab","在每个目录下用于归集新笔记的子目录名。留空则使用 _node。改名前会保留旧目录。":"Subfolder name used under each folder for collected new notes. Empty values fall back to _node. Renaming this keeps old folders untouched.","在笔记中添加 #标签，让想法有迹可循。":"Add #tags to your notes to keep your ideas on track.","复制":"Copy","复制到":"Copy to","复制已完成，但颜色标记保存失败：{0}":"Copying completed, but color mark save failed: {0}","多选":"Multi-select","大":"Large","始终显示":"always show","始终隐藏":"always hidden","完成：{0}":"Complete: {0}","实时更新等待时间":"Real-time update waiting time","宽一点":"Wider","宽度未保存：{0}":"Width not saved: {0}","对应插件未启用或命令已不存在，请重新配置入口。":"The corresponding plug-in is not enabled or the command no longer exists. Please reconfigure the entry.","导航工具栏":"Navigation toolbar","导航搜索":"Navigation search","导航显示失败：{0}":"Navigation display failed: {0}","导航更新失败：{0}":"Navigation update failed: {0}","导航自动更新":"Navigation automatically updated","导航设置":"Navigation settings","导航页中的自写说明也会一并移入回收站。普通笔记和备份文件不会删除，自动生成会暂停。再次点击“生成导航页”可以重新建立导航。":"Self-written descriptions in the navigation page will also be moved to the trash. Ordinary notes and backup files will not be deleted, and automatic generation will be paused. Click \"Generate Navigation Page\" again to re-establish navigation.","导航页名称冲突过多。":"There are too many navigation page name conflicts.","导航页名称冲突过多，请先整理目标目录。":"There are too many conflicts in the navigation page names. Please sort out the target directory first.","导航页管理":"Navigation page management","导航页自动维护":"Navigator Page Maintenance","导航页重名过多，请调整已有文件名。":"The navigation page has too many duplicate names. Please adjust the existing file name.","将 {0} 项移入笔记库的 .trash 回收站。所选文件夹及其内容会一起移入。":"Move {0} items to the vault’s .trash folder. Selected folders and their contents will be moved together.","将 {0} 移入笔记库的 .trash 回收站。":"Move {0} to the .trash recycle bin of the note library.","将 {0} 篇由插件生成的导航页（含 Home）移到 Obsidian 的 .trash 回收站。":"Move {0} navigation pages (including Home) generated by plug-ins to Obsidian's .trash recycle bin.","将“{0}”移入回收站，只删除筛选页面，匹配到的笔记会保留。":"Move \"{0}\" to the recycle bin, only the filtered page will be deleted, and the matching notes will be retained.","将移动到回收站 {count} 个孤立导航页：\n{preview}\n\n是否继续？":"Move {count} orphan navigator pages to the system trash:\n{preview}\n\nContinue?","小":"Small","尚未添加，可通过搜索选择。":"Not added yet, can be selected via search.","展开上级目录":"Expand parent directory","属性值":"Property value","属性名":"Property name","属性名重复，请合并后再创建。":"The attribute names are duplicated, please merge them and create them again.","属性用于新日记；当天已有日记时直接打开，保留原有内容和属性。":"Properties are used for new diaries; if there is a diary for the day, open it directly and retain the original content and properties.","工作区快照保存失败，请查看控制台日志。":"Failed to save workspace snapshot. Check the console logs.","工作区快照已保存。":"Workspace snapshot saved.","工作台":"Dashboard","已{0}为 {1}，保留文件夹导航页。":"{0} has been converted to {1}, retaining the folder navigation page.","已创建，但导航更新失败：{0}":"Created, but navigation update failed: {0}","已删除 {0} 篇；其余导航页保留。删除失败：{1}":"{0} articles have been deleted; the remaining navigation pages remain. Delete failed: {1}","已取消置顶":"Unpinned","已取消置顶 {count} 个目录页。":"Unpinned {count} navigator pages.","已处理 {mocCount} 个导航页和 Home（新建 {createdCount}，备份 {backupCount}）":"Processed {mocCount} navigator pages and Home (created {createdCount}, backed up {backupCount}).","已完成 {0}/{1} 项：{2}。请检查目标目录后再处理剩余项目。":"Completed {0}/{1} items: {2}. Please check the target directory before processing the remaining items.","已将 {0} 篇导航页移至 .trash，自动生成已暂停。":"{0} navigation pages have been moved to .trash and automatic generation has been suspended.","已有同名筛选文件夹，请换一个名称。":"A filter folder with the same name already exists, please change its name.","已有标签":"Available tags","已有状态":"Available statuses","已移动到回收站 {count} 个孤立导航页。":"Moved {count} orphan navigator pages to the system trash.","已移动，保留文件夹导航页，笔记命名为 {0}":"Moved, keeping folder navigation page, note named {0}","已置顶 {count} 个目录页。":"Pinned {count} navigator pages.","已置顶到工作台":"Pinned to workbench","已置顶到常用目录":"Pinned to frequently used directory","已设置":"Already set","已移至回收站 {0}/{1} 项：{2}":"Moved {0} of {1} items to trash: {2}","已选 {0} 项":"{0} items selected","已选择 {0} 个项目":"{0} items selected","布局":"Layout","常用目录":"Frequently used folders","平面":"flat","库内相对路径；可选择已有文件夹，也可输入新路径，首次保存时自动创建。留空表示库根目录。":"Relative path within the library; you can select an existing folder or enter a new path, which will be automatically created when saving for the first time. Leave blank to indicate the library root directory.","库根目录":"Vault root","底栏最后一个按钮":"The last button in the bottom bar","开启后扫描器会跳过名为 _node 的子目录，里面的笔记不会出现在父目录导航页的直接笔记中；关闭则会列出。":"When enabled, the scanner skips subfolders named _node, so notes inside them do not appear in the parent navigator page's direct notes. Disable to include them.","当前文件夹已不存在，或不能移动根目录。":"The current folder no longer exists, or the root directory cannot be moved.","当前文件夹已不存在，或不能重命名根目录。":"The current folder no longer exists, or the root directory cannot be renamed.","当前文件夹已不存在，请先刷新导航。":"The current folder no longer exists, please refresh the navigation first.","当前版本 {0}":"Current version {0}","当前目录已存在同名文件或文件夹，请换一个名称。":"A file or folder with the same name already exists in the current directory. Please change the name.","当前目标文件夹已不存在或已隐藏，请重新选择。":"The current destination folder no longer exists or is hidden, please select again.","当前筛选条件":"Current filters","待办清单":"Tasks","待读队列":"Reading queue","快捷入口":"Shortcuts","快捷入口自定义":"Customize shortcuts","快捷筛选":"Quick filter","恢复上次工作区":"Restore previous workspace","恢复文件目录侧栏":"Restore the file explorer sidebar","恢复默认":"Reset to default","我的笔记 · Reading Notes":"My Notes · Reading Notes","所有":"All","所有文件":"All files","所有文件夹":"All folders","所有颜色标记":"All color markers","所选日期修改的文件":"Files modified on selected date","所选日期的文件列表":"List of files for selected date","手机小／中／大分别每行显示 4／3／2 个项目，也可在导航页的“显示”菜单调整；列表视图不受影响。":"Small/medium/large mobile phones display 4/3/2 items per line respectively, which can also be adjusted in the \"Display\" menu on the navigation page; the list view is not affected.","打开 Home":"Open Home","打开 Home 失败。":"Failed to open Home.","打开Mobile Home":"Open Mobile Home","打开{0}":"Open {0}","打开今日日记":"Open today’s journal entry","打开失败：{0}":"Open failed: {0}","打开导航":"Open navigator","打开导航失败：{0}":"Failed to open navigation: {0}","打开插件设置":"Open plugin settings","打开文件失败：{0}":"Failed to open file: {0}","打开文件夹：{0}":"Open folder: {0}","打开来源":"Open source note","打开模板页面":"Open template note","打开目标文件夹：{0}":"Open destination folder: {0}","打开笔记或资料后，从这里接着读。":"After opening the note or information, continue reading from here.","打开笔记：{0}":"Open note: {0}","扫描全库重建所有导航页与 Home。会覆盖现有托管内容。":"Scan the vault and rebuild all navigator pages and Home. Existing managed content will be overwritten.","批量{0}":"Batch {0}","批量操作":"Batch operations","找到 {0} 篇笔记":"Found {0} notes","把 _node 排除出导航页扫描":"Exclude _node from navigator scans","把目录页固定在目录最上方":"Pin navigator pages to the top of their folders","拖动滑条或点击刻度，调整名称、日期、预览和工具栏文字。三种视图均生效，默认 100%。":"Drag the slider or click the scale to adjust the name, date, preview and toolbar text. All three views are valid, the default is 100%.","按已保存的条件查看笔记":"View notes by saved criteria","按当前可浏览的笔记、PDF 和 Canvas 统计":"Statistics by currently viewable notes, PDFs and Canvas","排序":"Sort","排除扩展名":"Excluded extensions","排除文件名（basename）":"Excluded file names (basename)","排除目录名（任意层级）":"Excluded folder names (any level)","排除目录（路径前缀）":"Excluded folders (path prefixes)","排除规则":"Exclude Rules","插件快捷入口":"Plugin shortcuts","插件版本":"Plugin version","搜索":"Search","搜索全部文件":"Search all files","搜索命令":"search command","搜索失败：{0}":"Search failed: {0}","搜索已启用插件的命令名称或 ID。禁用或卸载后入口显示为不可用。":"Search for the command name or ID of an enabled plugin. The portal appears unavailable after being disabled or uninstalled.","搜索已有标签":"Search existing tags","搜索已有状态":"Search existing statuses","搜索并添加命令":"Search and add commands","搜索并添加目录":"Search and add directories","搜索并添加笔记":"Search and add notes","搜索当前文件夹":"Search current folder","搜索所有可见文件夹":"Search all visible folders","搜索日记模板":"Search journal templates","搜索标签笔记":"Search tagged notes","搜索目录":"Search folders","搜索目标文件夹":"Search target folder","搜索笔记":"Search notes","搜索笔记名称或路径":"Search note name or path","搜索筛选结果":"Search filter results","操作":"Actions","操作失败：{0}":"Operation failed: {0}","支持开发":"Support development","收藏":"Favorites","收藏的文件夹":"Favorite folders","收起新建菜单":"Close the new menu","整个笔记库":"Entire vault","文件":"Files","文件修改日历":"File activity calendar","文件分类":"File categories","文件变化后合并更新。默认 250 毫秒；连续操作会排队，避免同时写入。":"Merge updates after file changes. Default 250 milliseconds; consecutive operations are queued to avoid simultaneous writes.","文件变更时自动重建":"Auto rebuild on file changes","文件名与目录导航页同名，请更换保存文件夹。":"The file name has the same name as the directory navigation page. Please change the save folder.","文件名为 YYYY-MM-DD.md；当天已有日记直接继续写，否则按模板新建。":"The file name is YYYY-MM-DD.md; if there is already a diary for the day, continue writing directly, otherwise create a new one according to the template.","文件名：{0}.md":"File name: {0}.md","文件夹":"Folder","文件夹名称":"folder name","文件夹图标":"folder icon","文件夹图标样式":"Folder icon style","文件夹图标：{0}":"Folder icon: {0}","文件夹已不存在。":"The folder no longer exists.","文件夹已经在这个位置。":"The folder is already at this location.","文件夹路径":"folder path","文件夹颜色":"Folder color","文件夹：{0}":"Folder: {0}","文件已不存在，请刷新导航。":"The file no longer exists, please refresh the navigation.","文件已不存在，请刷新日历。":"The file no longer exists, please refresh the calendar.","文件已经在这个文件夹中。":"The file is already in this folder.","文件或文件夹已不存在。":"The file or folder no longer exists.","文件操作":"File operations","文件操作已完成，但导航更新失败：{0}":"File operation completed, but navigation update failed: {0}","文件类型":"File type","文件：{0}":"File: {0}","文字大小":"Text size","文字大小保存失败：{0}":"Text size saving failed: {0}","文字大小刻度":"text size scale","文字大小实时预览":"Text size real-time preview","文字大小：{0}%":"Text size: {0}%","新 → 旧":"new → old","新到旧":"new to old","新建":"New","新建{0}":"New {0}","新建快捷操作":"New shortcut","新建文件夹":"New folder","新建日记":"New journal entry","新建日记时使用；支持 {{date}}、{{time}}、{{weekday}}。当天文件已存在时只打开，不改写内容。":"Used when creating a new diary; supports {{date}}, {{time}}, {{weekday}}. If the current day's file already exists, it will only be opened and the content will not be rewritten.","新建笔记":"New note","新建筛选文件夹":"New filter folder","新建速记":"New quick note","方格资料柜":"Checkered information cabinet","无框画廊":"frameless gallery","无法创建这种类型。":"This type cannot be created.","无法备份同名笔记，已保留原文件：{0}":"Unable to back up the note with the same name, the original file has been retained: {0}","无法显示确认框，已取消清理。":"Cannot show the confirmation dialog. Cleanup canceled.","无法显示确认框，已取消重新初始化。":"Cannot show the confirmation dialog. Re-initialization canceled.","无法读取预览":"Unable to read preview","日历":"Calendar","日记":"Journal","日记与模板不能使用同一路径，请更换日记目录。":"The diary and template cannot use the same path. Please change the diary directory.","日记与速记":"Journal and quick notes","日记保存文件夹":"Journal folder","日记模板":"Journal template","日记模板已不存在，请在设置中重新选择或打开模板。":"The diary template no longer exists, please reselect or open the template in settings.","旧 → 新":"old → new","显示":"Display","显示 0 项文件夹":"0 folders","显示文件和文件夹操作按钮":"Show file and folder action buttons","显示文件夹导航 Markdown":"Show folder navigation Markdown","显示方式":"View mode","显示的文件类型":"Displayed file types","显示设置":"Display settings","显示设置保存失败：{0}":"Display settings failed to save: {0}","暂无已有标签":"No tags yet","暂无已有状态":"No statuses yet","暂无正文":"No note content","暂时没有未完成的待办，留点时间给自己。":"No unfinished tasks.","暖纸":"Warm paper","更多条件":"More conditions","更多选项":"More options","更改后重新启用插件或重启 Obsidian 即可生效。":"Reload the plugin or restart Obsidian to apply the change.","更新导航页":"Update navigation page","最近":"Recent","最近一个月":"Past month","最近一个月没有修改的文件":"Files that have not been modified in the past month","最近一周":"Past week","最近三天":"Past three days","最近编辑":"Recently edited","未发现孤立导航页。":"No orphan navigator pages found.","未填写属性，直接创建笔记。":"If the attributes are not filled in, the note will be created directly.","未知导航分类。":"Unknown navigation category.","未设置":"not set","本周新增":"New this week","柔光":"soft light","柔和圆润":"Soft and round","柔紫":"Soft purple","查看全部":"View all","查看属性预览":"View property preview","标签":"Tags","标签匹配":"Tag matching","标签漫游":"Browse tags","标签笔记列表":"Tagged notes","标签请使用文字、数字、下划线、短横线或 /，不能只有数字。":"Please use text, numbers, underscores, dashes or / for labels, not numbers only.","标签：#{0}":"Tag: #{0}","标题不能包含路径或特殊字符。":"Title cannot contain paths or special characters.","标题最多 100 个字符。":"Title can be up to 100 characters.","根目录":"Root folder","模板的 YAML 属性格式无效，请修正模板后创建。":"The YAML attribute format of the template is invalid. Please correct the template and create it.","模板重名过多，请先选择已有模板。":"There are too many templates with the same name, please select an existing template first.","正在保存速记，请稍候。":"Saving quick note…","此目录没有可选的子文件夹":"This directory has no optional subfolders","每次写完导航页后调用文件浏览器的置顶接口，使其显示在所属目录列表的最上方。关闭则不强制置顶。使用 Obsidian 私有 API，少数版本可能失效。":"After writing navigator pages, call the file explorer pin API so they appear at the top of their folder lists. Disable this to avoid forced pinning. Uses an internal Obsidian API, so some versions may require compatibility updates.","每行一个相对库根目录的路径，包含子目录。例如 Daily/2024 会排除 Daily/2024 及以下。":"One vault-relative folder path per line. Subfolders are included. For example, Daily/2024 excludes Daily/2024 and everything below it.","没有匹配的已有标签":"No matching tags","没有匹配的已有状态":"No matching statuses","没有匹配的文件夹":"No matching folder","没有匹配的文件夹或笔记":"No matching folder or note","没有匹配的笔记。":"There are no matching notes.","没有匹配的结果":"No matching results","没有插件托管的导航页可删除。":"Navigation pages hosted without plugins can be deleted.","没有符合筛选条件的内容":"No content matched the filter criteria","浏览与整理你的资料":"Browse and organize your information","浏览区域宽度":"Browse area width","浏览文件、收藏与已保存的筛选文件夹":"Browse files, collections and saved filter folders","浏览视图":"Browse view","浮动（跟随 Obsidian）":"Float (follows Obsidian)","添加属性":"Add properties","清理孤立导航页":"Clean orphan navigator pages","清除颜色标记":"Clear color markers","状态":"Status","状态 status":"Status","状态匹配":"Status matching","独立选择雾绿、柔紫、暖纸、雾蓝或跟随 Obsidian；自动适配浅色与深色，不改变布局和卡片形状。":"Independently choose fog green, soft purple, warm paper, fog blue or follow Obsidian; automatically adapt to light and dark colors without changing the layout and card shape.","玻璃":"Glass","生成导航页":"Generate navigation page","用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。":"Used to create plugin-managed navigator pages. Must contain {{navigator}}. The plugin only updates the generated navigator section.","用模板重新生成":"Regenerate with template","界面语言":"Interface language","监听库内文件事件，自动重建受影响的导航页。":"Listen to vault file events and rebuild affected navigator pages automatically.","目录":"Folder","目录快捷导航":"Folder shortcuts","目录页模板":"Navigator page template","目录页模板必须包含 {{navigator}}。":"Navigator page template must contain {{navigator}}.","目标文件夹已不存在。":"The destination folder no longer exists.","目标文件夹路径":"Destination folder path","目标目录已有“{0}”，请选择其他目录。":"The target directory already has \"{0}\", please choose another directory.","目标目录已有同名文件或文件夹，请选择其他目录。":"The target directory already has a file or folder with the same name. Please select another directory.","目标目录已有同名文件，无法移动。请先重命名或选择其他目录。":"The target directory already has a file with the same name and cannot be moved. Please rename or select a different directory first.","相对库根目录，留空表示根目录。":"Relative to the vault root. Leave empty to use the vault root.","看板":"Kanban","确认":"Confirm","移入回收站":"Move to trash","移动":"move","移动到":"move to","移动到…":"Move to…","移动文件":"Move files","移动文件夹":"Move folder","移至回收站":"Move to trash","移除":"Remove","窄一点":"Narrower","立体":"three-dimensional","立即保存":"Save now","立即全量重建":"Rebuild all now","笔记":"Notes","笔记和文件夹在当前标签页打开；进入首页后清空该标签页的浏览历史。":"Notes and folders are opened in the current tab; clear the browsing history of that tab after entering the homepage.","笔记属性":"Note properties","笔记库统计":"Vault statistics","笔记或目录已不存在。":"The note or folder no longer exists.","第 {0} 页":"Page {0}","等于":"Equals","筛选":"Filters","筛选 MD 的 filter JSON 无效，请修正后重试":"The filter JSON for filtering MD is invalid, please correct it and try again.","筛选 MD 缺少 filter 条件":"Filter MD missing filter condition","筛选文件夹":"Filter folders","筛选条件格式有误":"Invalid filter criteria","筛选范围更新失败：{0}":"Filter range update failed: {0}","筛选页面名称冲突过多":"Too many filter page name conflicts","筛选页面已不存在。":"The filter page no longer exists.","筛选页面已不存在或格式已变化，未覆盖":"The filter page no longer exists or the format has changed and is not covered.","筛选页面格式无效":"Filter page format is invalid","筛选：{0}":"Filter: {0}","管理":"manage","篇笔记":"notes","红色":"red","红色标记":"red mark","纸页书架":"paper bookshelf","线框":"Wireframe","经典布局":"Classic layout","继续阅读":"Continue reading","继续阅读：{0}":"Continue reading: {0}","编辑筛选":"Edit filters","编辑筛选 ":"Edit filters","编辑筛选文件夹":"Edit filter folder","缺少设置项：{0}":"Missing setting: {0}","置顶笔记":"Pinned notes","置顶该目录":"Pin this folder","自动保存工作区快照，并在重新打开 Obsidian 时恢复上次关闭前打开的标签页和窗口布局。":"Automatically save workspace snapshots and restore the tabs and window layout that were open when Obsidian was last closed.","自动创建缺失的导航页":"Create missing navigator pages automatically","自动化":"Automation","自动隐藏任意层级的 attachments、Attachments、attachment 和 attenments 文件夹及其中的内容。默认开启。":"Automatically hide attachments, Attachments, attachments, and attendance folders and their contents at any level. Enabled by default.","自动隐藏任意层级的 webviews 工具数据目录及其中的内容，名称不区分大小写。默认开启。":"Automatically hide the webviews tool data directory and its contents at any level. The name is not case-sensitive. Enabled by default.","自定义工作台":"Custom workbench","自定义排除":"custom exclusions","自定义颜色":"Custom color","范围":"scope","范围 · 属性 · 链接":"scope · attribute · link","蓝色":"blue","蓝色标记":"blue mark","行为":"Behavior","记录想法，整理知识，随时回顾。":"Record ideas, organize knowledge, and review at any time.","设置分类":"Settings categories","设置未保存：{0}":"Settings not saved: {0}","该文件夹正在处理，请稍后再试。":"The folder is being processed, please try again later.","该文件正在处理，请稍后再试。":"The file is being processed, please try again later.","请使用库内相对路径，例如 日记/2026；不能包含 .. 或特殊字符。":"Please use a relative path within the library, such as diary/2026; it cannot contain .. or special characters.","请先在Mobile Home设置中点击“初始化导航页”。":"Please click \"Initialize Navigation Page\" in Mobile Home settings first.","请先在设置 → 核心插件中启用“文件列表”。":"Please enable \"File List\" in Settings → Core Plugins first.","请先输入速记内容。":"Enter some content for the quick note first.","请先选择文件或文件夹。":"Please select a file or folder first.","请在导航页维护设置中管理自动生成的导航页。":"Please manage the automatically generated navigation page in the navigation page maintenance settings.","请填写有效的筛选文件夹名称":"Please fill in a valid filter folder name","请输入名称。":"Please enter a name.","请输入库内文件夹路径。":"Please enter the path to the folder in the library.","请输入文件夹名称。":"Please enter a folder name.","请输入有效的属性名。":"Please enter a valid attribute name.","请选择包含 view: filtered 和 filter 条件的筛选 MD":"Please select a filtered MD containing view: filtered and filter conditions","读取文件夹失败：{0}":"Failed to read folder: {0}","调试":"Debug","调试日志":"Debug logs","跟随 Obsidian":"Follow Obsidian","跟随主题色":"Follow the theme color","轻盈圆角":"Lightly rounded corners","输入{0}名称":"Enter {0} name","输入名称或路径搜索…":"Enter name or path to search…","输入或选择状态":"Enter or select a status","输入标签，空格或逗号分隔":"Enter tags separated by spaces or commas","返回上级：[[{0}]]":"Back to parent: [[{0}]]","返回首页":"Return to home page","还没有收藏的文件夹":"There are no favorite folders yet","这一天没有记录到文件修改。":"No file modifications were recorded on this day.","这个命令当前不可用。":"This command is currently unavailable.","这个文件已不存在，请刷新首页。":"This file no longer exists, please refresh the homepage.","这个目录还没有笔记":"There are no notes in this directory yet","选择{0}":"Select {0}","选择创建位置":"Select creation location","选择喜欢的风格，图标和列表视图均生效。所有样式使用相同尺寸，预览与导航页同步。红黄蓝标记颜色仍优先显示。":"Choose your favorite style, both icon and list view will take effect. All styles use the same dimensions, and previews are synchronized with the navigation page. Red, yellow, and blue marker colors are still displayed first.","选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。":"Select an icon, list, or card with first image and text, or switch it in the \"Display\" menu on the navigation page.","选择圆角、方格、纸页或无框画廊等排版，与上方颜色风格自由组合。只影响插件的导航页面。":"Choose layouts such as rounded corners, squares, paper pages or frameless galleries, and freely combine them with the color styles above. Only affects the plugin's navigation page.","选择已有模板":"Select an existing template","选择已有筛选页面的路径":"Select the path to an existing filter note","选择收藏、日记或最近；收藏集中展示置顶笔记与常用目录。":"Select Collection, Diary or Recent; Collection displays pinned notes and frequently used directories in one place.","选择文件夹":"Select folder","选择日期":"Select date","选择的项目中有同名的“{0}”，请分批操作。":"The selected project contains \"{0}\" with the same name, please operate in batches.","选择的项目已不存在，请重新选择。":"The selected item no longer exists, please select again.","选择首页显示的模块并调整顺序；各模块内容在自己的入口配置。":"Select the modules displayed on the homepage and adjust the order; the content of each module is configured at its own entrance.","通常小、中、大显示约 6、10、14 行正文；方格资料柜采用单列条目，分别约 2、3、5 行。其余皮肤手机小／中为双列、大为单列；无框画廊的文字封面按比例裁切。":"Usually small, medium and large display about 6, 10 and 14 lines of text; grid data cabinets use single column entries, about 2, 3 and 5 lines respectively. The rest of the skins are double-column for small/medium phones and single-column for large phones; the text cover of the frameless gallery is cropped proportionally.","速记":"Quick note","速记 {0} {1}":"Quick note {0} {1}","速记保存文件夹":"Quick notes folder","速记按日期和时间自动命名。":"Quick notes are named by date and time.","配置":"Configuration","重名文件过多，请换一个标题。":"There are too many files with the same name, please change the title.","重名文件过多，请稍后重试。":"There are too many files with the same name, please try again later.","重命名":"Rename","重命名文件夹":"Rename folder","重命名文件夹…":"Rename folder…","重建当前导航页":"Rebuild current navigator page","重新初始化":"Re-initialize","重新初始化会用当前目录页模板覆盖所有插件托管的导航页，包括用户可编辑区域。未由插件托管的同名笔记仍不会被直接覆盖。是否继续？":"Re-initialization will overwrite all plugin-managed navigator pages with the current navigator page template, including user-editable areas. Same-name notes not managed by the plugin will still not be overwritten directly. Continue?","重新生成会用当前模板替换所有托管导航页，包括你在目录说明中写的内容。仅更新目录链接时，请使用“更新导航页”。":"Regeneration will replace all hosted navigation pages with the current template, including what you wrote in the catalog description. When updating only directory links, use Update Navigation Page.","重新生成全部导航页":"Regenerate all navigation pages","重置":"reset","铺满":"Full width","链接已有筛选 MD（可选）":"Link already has filtered MD (optional)","闪电":"lightning","随机回顾":"random review","隐藏 webviews 文件夹":"Hide webviews folder","隐藏文件夹":"Hidden folder","隐藏附件文件夹":"Hide attachments folder","雾绿":"Mist green","雾蓝":"Mist blue","项目大小":"Item size","颜色标记":"Color marking","颜色标记保存失败：{0}":"Color mark save failed: {0}","颜色筛选":"color filter","颜色风格":"color style","首字母":"Name","首次初始化会备份已有同名目录页，然后创建由插件托管的导航页。重新初始化会先确认，然后用当前模板覆盖插件托管页的全部内容。":"First initialization backs up existing same-name navigator pages, then creates plugin-managed navigator pages. Re-initialization asks for confirmation, then overwrites all plugin-managed pages with the current template.","首次打开会将现有模板保存为 Markdown 页面。":"Opening it for the first time will save the existing template as a Markdown page.","首页":"Home","首页 根目录":"Home, vault root","首页使用工作台":"Home page using workbench","首页设置":"Home page settings","首页（库根目录）":"Home (vault root)","高级 / 工作区恢复":"Advanced / Workspace Restore","黄色":"yellow","黄色标记":"yellow mark","（任一符合）":" (match any)","（全部符合）":" (match all)","（含子目录）":" (includes subfolders)","（已不存在）":" (no longer available)","（所选项目已在此目录，请选择其他目录）":"(The selected project is already in this directory, please choose another directory)","（本层）":" (this folder only)","＋ 新建":"+ New","＋ 添加":"+ Add","＋ 添加属性条件":"+ Add attribute conditions","笔记与模板":"Notes and templates","空白笔记":"Blank note","模板不可用，请重新选择：{0}":"Template unavailable. Choose another template: {0}","选择模板":"Choose template","新建模板":"New template","模板文件夹":"Template folder","新建笔记默认模板":"Default note template","速记默认模板":"Default quick note template","新建时显示模板选择":"Show template picker on creation","记住上次使用的模板":"Remember last template","创建成功后，分别更新普通笔记和速记的默认模板。":"After creation, update the default separately for regular and quick notes.","标题（选填）":"Title (optional)","可选择库内的 Markdown 文件，支持 {{title}}、{{date}}、{{time}}、{{weekday}}、{{folder}} 和 {{date:YYYY-MM}}。":"Choose a Markdown file in your vault. Supported variables include {{title}}, {{date}}, {{time}}, {{weekday}}, {{folder}}, {{date:YYYY-MM}}.","标题 · 位置 · 属性":"Title · Location · Properties","标题 · 属性":"Title · Properties","模板已更改，请重新选择。":"The template changed. Select it again.","属性值格式无效，请检查：{0}":"Invalid property value: {0}","认领模板":"Import template","已复制到模板文件夹：{0}":"Copied to the template folder: {0}","目录及子目录中的 Markdown 文件自动可用。认领模板会复制所选笔记，保留原文件。":"Markdown files in this folder and its subfolders are available as templates. Importing copies a note and keeps the original.","一键速记":"One-tap quick note","跳过表单，按默认模板在速记文件夹中创建并打开笔记。":"Skip the form and open a new note in the quick notes folder using the default template."},"zh-TW":{"## 今日回顾":"## 今日回顧","## 今日计划":"## 今日計劃","## 今日记录":"## 今日記錄","## 自动导航":"## 自動導航","## 说明":"## 說明","### 上级":"### 上級","### 子目录":"### 子目錄","### 笔记":"### 筆記","(库根目录)":"(庫根目錄)","1 秒":"1 秒","100 毫秒":"100 毫秒","10月3日 · 12 项":"10月3日 · 12 項","250 毫秒":"250 毫秒","500 毫秒":"500 毫秒","> 此区域由Mobile Home自动维护，请不要手动修改本节内容。":"> 此區域由Mobile Home自動維護，請不要手動修改本節內容。","Canvas · 无法读取画布，点击打开查看":"Canvas · 無法讀取畫布，點擊開啟查看","Canvas · 画布较大，点击打开查看":"Canvas · 畫布較大，點選開啟查看","Canvas · 画布预览加载中":"Canvas · 畫布預覽載入中","Canvas 文件":"Canvas 文件","Home":"首頁","Home 所在目录":"Home 所在目錄","Home 文件名":"Home 檔案名稱","MD 文件":"MD 文件","MD 笔记":"MD 筆記","Mobile Home":"Mobile Home","Mobile Home 设置":"Mobile Home 設定","Mobile Home尚未初始化，请先运行“初始化当前库”。":"Mobile Home尚未初始化，請先執行「初始化目前庫」。","PDF · {0} 页":"PDF · {0} 頁","PDF · 文件较大，点击打开阅读":"PDF · 檔案較大，點選開啟閱讀","PDF · 暂时无法生成预览，点击打开阅读":"PDF · 暫時無法產生預覽，點選開啟閱讀","PDF · 需要密码，点击打开阅读":"PDF · 需要密碼，點選開啟閱讀","PDF 文件":"PDF 文件","PDF 文档":"PDF 文件","UI 风格":"UI 風格","[navigator-cards] 保存日历活动失败":"[navigator-cards] 儲存行事曆活動失敗","[navigator-cards] 保存阅读位置失败":"[navigator-cards] 儲存閱讀位置失敗","[navigator-cards] 保存阅读记录失败":"[navigator-cards] 儲存閱讀記錄失敗","[navigator-cards] 工作台路径更新失败":"[navigator-cards] 工作台路徑更新失敗","_node 子目录名":"_node 子目錄名","_node 子目录（新建笔记自动归集）":"_node 子目錄（新筆記自動歸集）","{0} 个文件":"{0} 個文件","{0} 个较大或不可读取文件未计入":"{0} 個較大或不可讀取檔案未計入","{0} 文件":"{0} 文件","{0} 篇":"{0} 篇","{0} 篇 · {1} 个文件夹":"{0} 篇 · {1} 個資料夾","{0} 篇笔记":"{0} 篇筆記","{0} 篇笔记中的待办":"{0} 篇筆記中的待辦","{0} 项":"{0} 項","{0} 项 · {1} 文件夹":"{0} 項 · {1} 資料夾","{0} 项{1}":"{0} 項{1}","{0}{1}":"{0}{1}","{0}名称":"{0}名稱","{0}年{1}月{2}日 {3}:{4}":"{0}年{1}月{2}日 {3}:{4}","{0}操作":"{0}操作","{0}标记":"{0}標記","{0}筛选":"{0}篩選","{0}，修改 {1} 个文件":"{0}，修改 {1} 個文件","“{0}”已经在目标目录中，请选择其他目录。":"「{0}」已經在目標目錄中，請選擇其他目錄。","“{0}”是文件，不能作为保存文件夹。":"「{0}」是文件，不能當作保存資料夾。","“{0}”正在处理，请稍后再试。":"「{0}」正在處理，請稍後再試。","三种视图共用，默认铺满导航页。拖动滑条或点击按钮调整两侧留白。":"三種視圖共用，預設鋪滿導覽頁。拖曳滑條或點選按鈕調整兩側留白。","上一级":"上一級","上个月":"上個月","上次位置":"上次位置","上移":"上移","上级目录":"上級目錄","下个月":"下個月","下移":"下移","不含扩展名，默认 Home。":"不含副檔名，預設 Home。","不含点，小写。例：excalidraw 会排除 .excalidraw.md / .excalidraw。":"不含點，小寫。例：excalidraw 會排除 .excalidraw.md / .excalidraw。","不支持的批量操作。":"不支援的批次操作。","不等于":"不等於","不能单独复制或移动自动生成的导航页。":"不能單獨複製或移動自動產生的導覽頁。","不能将文件夹复制或移入自身或它的子文件夹。":"不能將資料夾複製或移入自身或它的子資料夾。","不能将文件夹移入自身或它的子文件夹。":"不能將資料夾移入自身或它的子資料夾。","个 Canvas":"個 Canvas","个 PDF":"個 PDF","中":"中","主页":"首頁","主页路径保存失败：{0}":"主頁路徑儲存失敗：{0}","仅当从普通笔记中通过 [[xxx]] 创建新笔记时，才会将新笔记移动到当前目录的 _node。从导航页或文件浏览器创建的笔记保持在原目录，便于作为一级笔记使用。":"只有在從普通筆記中透過 [[xxx]] 建立新筆記時，才會將新筆記移至目前目錄的 _node。從導航頁或文件瀏覽器建立的筆記保持在原始目錄，以便於作為一級筆記使用。","仅配置{0}。":"僅配置{0}。","今天":"今天","从这里或左侧首页图标进入文件夹卡片。":"從這裡或左側首頁圖示進入資料夾卡。","任一标签":"任一標籤","任一符合":"任一符合","任务":"任務","任务已在其他地方修改，请刷新后再试。":"任務已在其他地方修改，請刷新後再試。","任务来源已不存在。":"任務來源已不存在。","任务来源已不存在或被隐藏。":"任務來源已不存在或被隱藏。","任意层级的目录名匹配，大小写不敏感。":"任意層級的目錄名匹配，大小寫不敏感。","位置 · 属性":"位置 · 屬性","位置：{0}":"位置：{0}","使用导航页作为默认主页":"使用導航頁作為預設主頁","例如：进行中的项目":"例如：進行中的項目","侧边栏 Home 图标":"側邊欄 Home 圖標","保存":"儲存","保存位置与导航页冲突，请更换文件夹。":"儲存位置與導覽頁衝突，請更換資料夾。","保存位置已有同名文件夹。":"保存位置已有同名資料夾。","保存修改":"儲存修改","保存失败：{0}":"儲存失敗：{0}","保存工作区快照":"保存工作區快照","保存并查看":"儲存並查看","保存文件类型失败：{0}":"儲存檔案類型失敗：{0}","保存标签、状态等筛选条件，像文件夹一样打开":"儲存標籤、狀態等篩選條件，像資料夾一樣打開","修改文件数":"修改文件數","修改时间":"修改時間","倒序 / 新到旧":"倒序 / 新到舊","入口名称（选填）":"入口名稱（選填）","入口图标":"入口圖示","全不选":"全不選","全选":"全選","全部可见文件":"全部可見文件","全部文件":"所有檔案","全部标签":"所有標籤","全部符合":"全部符合","全量重建导航页":"全量重建導航頁","共 {0} 项，显示前 80 项；继续输入可缩小范围。":"共 {0} 項，顯示前 80 項；繼續輸入可縮小範圍。","关闭":"關閉","关闭后隐藏没有可浏览文件的目录；包含子目录中的文件，按当前文件类型和隐藏规则计数。":"關閉後隱藏沒有可瀏覽文件的目錄；包含子目錄中的文件，按當前文件類型和隱藏規則計數。","关闭搜索":"關閉搜尋","写日记":"寫日記","分类导航":"分類導航","列表":"清單","列表视图":"清單檢視","创建":"創建","创建位置":"建立位置","创建时间":"建立時間","初始化":"初始化","初始化后，当目录里没有同名导航页时，自动创建插件托管的导航页。":"初始化後，當目錄裡沒有同名導覽頁時，自動建立外掛程式託管的導覽頁。","初始化当前库":"初始化當前庫","删除":"刪除","删除…":"刪除…","删除全部导航页":"刪除全部導航頁","删除全部导航页…":"刪除全部導航頁…","删除全部导航页（移至回收站）":"刪除全部導覽頁（移至回收站）","删除属性":"刪除屬性","删除文件":"刪除文件","删除筛选文件夹":"刪除篩選資料夾","刷新":"重新整理","勾选并点亮的类型会显示，未选中的类型隐藏。默认仅显示 Markdown、Canvas 和 PDF。":"勾選並點亮的類型會顯示，未選取的類型隱藏。預設僅顯示 Markdown、Canvas 和 PDF。","包含":"包含","包含 Home 和孤立导航页。移至 .trash 后暂停自动生成，不删除普通笔记。":"包含 Home 和孤立導航頁。移至 .trash 後暫停自動生成，不刪除普通筆記。","包含子目录":"包含子目錄","匹配文件名（不含扩展），大小写不敏感。":"符合檔案名稱（不含擴充），大小寫不敏感。","匹配方式":"匹配方式","卡片":"卡片","卡片与文件列表":"卡片與文件列表","卡片视图":"卡片檢視","卡片视图大小":"卡片視圖大小","历史记录来自已有编辑记录及文件最后修改日期；此后每天的修改会持续记录。同一天同一文件只计一次。":"歷史記錄來自已有編輯記錄及文件最後修改日期；此後每天的修改會持續記錄。同一天同一文件只計一次。","双色":"雙色","取消":"取消","取消置顶笔记":"取消置頂筆記","取消置顶该目录":"取消置頂該目錄","取消颜色筛选":"取消顏色篩選","叠层":"疊層","可以在这里写目录说明、项目背景、常用链接。插件不会修改本节内容。":"可以在這裡寫目錄說明、專案背景、常用連結。插件不會修改本節內容。","名称":"名稱","名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。":"名稱不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句點結尾。","名称不能包含路径或特殊字符。":"名稱不能包含路徑或特殊字元。","启动 Obsidian 和点击加号新建标签页时，打开导航首页。默认开启。":"啟動 Obsidian 和點擊加號新分頁時，開啟導覽首頁。預設開啟。","启用 _node 自动归集":"啟用 _node 自動歸集","固定展示继续阅读、待办、标签和笔记库统计，自动适配窄屏和宽屏。关闭后恢复文件夹首页。":"固定展示繼續閱讀、待辦、標籤和筆記庫統計，自動適配窄螢幕和寬螢幕。關閉後恢復資料夾首頁。","固定工作台":"固定工作台","图标":"圖示","图标视图":"圖示檢視","图标视图大小":"圖示視圖大小","图标颜色":"圖示顏色","图标颜色保存失败：{0}":"圖示顏色儲存失敗：{0}","圆润":"圓潤","在 console 打印 [moc-nav] 日志。":"在 console 列印 [moc-nav] 日誌。","在 ribbon 显示 Home 按钮，点击新标签页打开 Home.md。":"在 ribbon 顯示 Home 按鈕，點選新分頁開啟 Home.md。","在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。":"在圖示或預覽縮圖右上角疊放垂直三點按鈕，點選開啟操作選單。建議 iOS 和 iPad 開啟此項，避免長按操作不便。","在左侧工具栏显示首页入口，点击在当前标签页打开导航首页。":"在左側工具列顯示首頁入口，點選在目前標籤頁開啟導覽首頁。","在文件列表中显示各文件夹的导航页；关闭则隐藏，包括主页导航文件。":"在文件清單中顯示各資料夾的導覽頁；關閉則隱藏，包括主頁導覽文件。","在新标签页后台打开":"在新分頁後台打開","在每个目录下用于归集新笔记的子目录名。留空则使用 _node。改名前会保留旧目录。":"在每個目錄下用於歸集新筆記的子目錄名。留空則使用 _node。改名前會保留舊目錄。","在笔记中添加 #标签，让想法有迹可循。":"在筆記中加入 #標籤，讓想法有跡可循。","复制":"複製","复制到":"複製到","复制已完成，但颜色标记保存失败：{0}":"複製已完成，但顏色標記儲存失敗：{0}","多选":"多選","大":"大","始终显示":"始終顯示","始终隐藏":"始終隱藏","完成：{0}":"完成：{0}","实时更新等待时间":"即時更新等待時間","宽一点":"寬一點","宽度未保存：{0}":"寬度未儲存：{0}","对应插件未启用或命令已不存在，请重新配置入口。":"對應插件未啟用或命令已不存在，請重新配置入口。","导航工具栏":"導覽工具列","导航搜索":"導航搜尋","导航显示失败：{0}":"導航顯示失敗：{0}","导航更新失败：{0}":"導航更新失敗：{0}","导航自动更新":"導航自動更新","导航设置":"導航設定","导航页中的自写说明也会一并移入回收站。普通笔记和备份文件不会删除，自动生成会暂停。再次点击“生成导航页”可以重新建立导航。":"導航頁中的自寫說明也會一併移入回收站。普通筆記和備份檔案不會刪除，自動產生會暫停。再次點選「產生導覽頁」可以重新建立導覽。","导航页名称冲突过多。":"導覽頁名稱衝突過多。","导航页名称冲突过多，请先整理目标目录。":"導覽頁名稱衝突過多，請先整理目標目錄。","导航页管理":"導航頁管理","导航页自动维护":"導航頁自動維護","导航页重名过多，请调整已有文件名。":"導覽頁重名過多，請調整已有檔案名稱。","将 {0} 项移入笔记库的 .trash 回收站。所选文件夹及其内容会一起移入。":"將 {0} 個項目移入筆記庫的 .trash 回收筒。所選資料夾及其內容會一併移入。","将 {0} 移入笔记库的 .trash 回收站。":"將 {0} 移至筆記庫的 .trash 資源回收筒。","将 {0} 篇由插件生成的导航页（含 Home）移到 Obsidian 的 .trash 回收站。":"將 {0} 篇由外掛程式產生的導覽頁（含 Home）移到 Obsidian 的 .trash 回收站。","将“{0}”移入回收站，只删除筛选页面，匹配到的笔记会保留。":"將「{0}」移入回收站，只刪除篩選頁面，配對到的筆記會保留。","将移动到回收站 {count} 个孤立导航页：\n{preview}\n\n是否继续？":"將移至回收站 {count} 個孤立導覽頁：\n{preview}\n\n是否繼續？","小":"小","尚未添加，可通过搜索选择。":"尚未新增，可透過搜尋選取。","展开上级目录":"展開上級目錄","属性值":"屬性值","属性名":"屬性名","属性名重复，请合并后再创建。":"屬性名稱重複，請合併後再建立。","属性用于新日记；当天已有日记时直接打开，保留原有内容和属性。":"屬性用於新日記；當天已有日記時直接打開，保留原有內容和屬性。","工作区快照保存失败，请查看控制台日志。":"工作區快照儲存失敗，請查看控制台日誌。","工作区快照已保存。":"已儲存工作區快照。","工作台":"工作台","已{0}为 {1}，保留文件夹导航页。":"已{0}為 {1}，並保留資料夾導航頁。","已创建，但导航更新失败：{0}":"已建立，但無法更新導航：{0}","已删除 {0} 篇；其余导航页保留。删除失败：{1}":"已删除 {0} 篇；其余导航页保留。刪除失敗：{1}","已取消置顶":"已取消置頂","已取消置顶 {count} 个目录页。":"已取消釘選 {count} 個目錄頁。","已处理 {mocCount} 个导航页和 Home（新建 {createdCount}，备份 {backupCount}）":"已處理 {mocCount} 個導覽頁和 Home（新建 {createdCount}，備份 {backupCount}）","已完成 {0}/{1} 项：{2}。请检查目标目录后再处理剩余项目。":"已完成 {0}/{1} 項：{2}。請檢查目的資料夾，再處理剩餘項目。","已将 {0} 篇导航页移至 .trash，自动生成已暂停。":"已將 {0} 篇導覽頁移至 .trash，自動產生已暫停。","已有同名筛选文件夹，请换一个名称。":"已有同名篩選資料夾，請換一個名稱。","已有标签":"已有標籤","已有状态":"已有狀態","已移动到回收站 {count} 个孤立导航页。":"已移至回收站 {count} 個孤立導覽頁。","已移动，保留文件夹导航页，笔记命名为 {0}":"已移動，保留資料夾導航頁，筆記命名為 {0}","已置顶 {count} 个目录页。":"已釘選 {count} 個目錄頁。","已置顶到工作台":"已置頂到工作台","已置顶到常用目录":"已置頂至常用目錄","已设置":"已設定","已移至回收站 {0}/{1} 项：{2}":"已將 {0}/{1} 個項目移至回收筒：{2}","已选 {0} 项":"已選 {0} 項","已选择 {0} 个项目":"已選擇 {0} 個項目","布局":"佈局","常用目录":"常用目錄","平面":"平面","库内相对路径；可选择已有文件夹，也可输入新路径，首次保存时自动创建。留空表示库根目录。":"庫內相對路徑；可選擇已有資料夾，也可輸入新路徑，首次儲存時自動建立。留空表示库根目录。","库根目录":"庫根目錄","底栏最后一个按钮":"底欄最後一個按鈕","开启后扫描器会跳过名为 _node 的子目录，里面的笔记不会出现在父目录导航页的直接笔记中；关闭则会列出。":"開啟後會略過名稱為 _node 的子資料夾，其筆記不會列於上層導航頁。關閉後則會列出。","当前文件夹已不存在，或不能移动根目录。":"目前資料夾已不存在，或無法移動根目錄。","当前文件夹已不存在，或不能重命名根目录。":"目前資料夾已不存在，或無法重新命名根目錄。","当前文件夹已不存在，请先刷新导航。":"目前資料夾已不存在，請先刷新導航。","当前版本 {0}":"目前版本 {0}","当前目录已存在同名文件或文件夹，请换一个名称。":"目前目錄已存在同名檔案或資料夾，請換一個名稱。","当前目标文件夹已不存在或已隐藏，请重新选择。":"目前目標資料夾已不存在或已隱藏，請重新選擇。","当前筛选条件":"目前篩選條件","待办清单":"待辦清單","待读队列":"待讀佇列","快捷入口":"快速入口","快捷入口自定义":"快捷入口自訂","快捷筛选":"快速篩選","恢复上次工作区":"恢復上次工作區","恢复文件目录侧栏":"恢復檔案目錄側欄","恢复默认":"恢復預設","我的笔记 · Reading Notes":"我的筆記 · Reading Notes","所有":"所有","所有文件":"所有檔案","所有文件夹":"所有資料夾","所有颜色标记":"所有顏色標記","所选日期修改的文件":"所選日期修改的文件","所选日期的文件列表":"所選日期的檔案清單","手机小／中／大分别每行显示 4／3／2 个项目，也可在导航页的“显示”菜单调整；列表视图不受影响。":"手機小/中/大分別每行顯示 4/3/2 個項目，也可在導航頁的「顯示」選單調整；清單視圖不受影響。","打开 Home":"打開 Home","打开 Home 失败。":"打開 Home 失敗。","打开Mobile Home":"打開Mobile Home","打开{0}":"打開{0}","打开今日日记":"打開今日日記","打开失败：{0}":"開啟失敗：{0}","打开导航":"打開導航","打开导航失败：{0}":"開啟導航失敗：{0}","打开插件设置":"開啟插件設定","打开文件失败：{0}":"開啟檔案失敗：{0}","打开文件夹：{0}":"開啟資料夾：{0}","打开来源":"打開來源","打开模板页面":"開啟模板頁面","打开目标文件夹：{0}":"開啟目標資料夾：{0}","打开笔记或资料后，从这里接着读。":"開啟筆記或資料後，可從此處繼續閱讀。","打开笔记：{0}":"打開筆記：{0}","扫描全库重建所有导航页与 Home。会覆盖现有托管内容。":"掃描全庫重建所有導覽頁與 Home。會覆蓋現有託管內容。","批量{0}":"批量{0}","批量操作":"批量操作","找到 {0} 篇笔记":"找到 {0} 篇筆記","把 _node 排除出导航页扫描":"把 _node 排除出導覽頁掃描","把目录页固定在目录最上方":"把目錄頁固定在目錄最上方","拖动滑条或点击刻度，调整名称、日期、预览和工具栏文字。三种视图均生效，默认 100%。":"拖曳滑條或點選刻度，調整名稱、日期、預覽和工具列文字。三種視圖均生效，預設為 100%。","按已保存的条件查看笔记":"按已儲存的條件查看筆記","按当前可浏览的笔记、PDF 和 Canvas 统计":"按目前可瀏覽的筆記、PDF 和 Canvas 統計","排序":"排序","排除扩展名":"排除擴充名","排除文件名（basename）":"排除檔案名稱（basename）","排除目录名（任意层级）":"排除目錄名（任意層級）","排除目录（路径前缀）":"排除目錄（路徑前綴）","排除规则":"排除規則","插件快捷入口":"插件快速入口","插件版本":"外掛版本","搜索":"搜尋","搜索全部文件":"搜尋全部文件","搜索命令":"搜尋命令","搜索失败：{0}":"搜尋失敗：{0}","搜索已启用插件的命令名称或 ID。禁用或卸载后入口显示为不可用。":"搜尋已啟用插件的命令名稱或 ID。停用或卸載後入口顯示為不可用。","搜索已有标签":"搜尋已有標籤","搜索已有状态":"搜尋已有狀態","搜索并添加命令":"搜尋並新增命令","搜索并添加目录":"搜尋並新增目錄","搜索并添加笔记":"搜尋並添加筆記","搜索当前文件夹":"搜尋目前資料夾","搜索所有可见文件夹":"搜尋所有可見資料夾","搜索日记模板":"搜尋日記模板","搜索标签笔记":"搜尋標籤筆記","搜索目录":"搜尋目錄","搜索目标文件夹":"搜尋目標資料夾","搜索笔记":"搜尋筆記","搜索笔记名称或路径":"搜尋筆記名稱或路徑","搜索筛选结果":"搜尋篩選結果","操作":"操作","操作失败：{0}":"操作失敗：{0}","支持开发":"支持開發","收藏":"收藏","收藏的文件夹":"收藏的資料夾","收起新建菜单":"收起新建選單","整个笔记库":"整個筆記庫","文件":"文件","文件修改日历":"文件修改日曆","文件分类":"文件分類","文件变化后合并更新。默认 250 毫秒；连续操作会排队，避免同时写入。":"文件變更後合併更新。預設 250 毫秒；連續操作會排隊，避免同時寫入。","文件变更时自动重建":"文件變更時自動重建","文件名与目录导航页同名，请更换保存文件夹。":"檔案名稱與目錄導航頁同名，請更換儲存資料夾。","文件名为 YYYY-MM-DD.md；当天已有日记直接继续写，否则按模板新建。":"文件名為 YYYY-MM-DD.md；當天已有日記直接繼續寫，否則按模板新建。","文件名：{0}.md":"檔名：{0}.md","文件夹":"資料夾","文件夹名称":"資料夾名稱","文件夹图标":"資料夾圖示","文件夹图标样式":"資料夾圖示樣式","文件夹图标：{0}":"資料夾圖示：{0}","文件夹已不存在。":"資料夾已不存在。","文件夹已经在这个位置。":"資料夾已經在這個位置。","文件夹路径":"資料夾路徑","文件夹颜色":"資料夾顏色","文件夹：{0}":"資料夾：{0}","文件已不存在，请刷新导航。":"文件已不存在，請刷新導航。","文件已不存在，请刷新日历。":"文件已不存在，請刷新日曆。","文件已经在这个文件夹中。":"文件已經在這個資料夾中。","文件或文件夹已不存在。":"文件或資料夾已不存在。","文件操作":"文件操作","文件操作已完成，但导航更新失败：{0}":"檔案操作已完成，但導航更新失敗：{0}","文件类型":"文件類型","文件：{0}":"文件：{0}","文字大小":"文字大小","文字大小保存失败：{0}":"文字大小儲存失敗：{0}","文字大小刻度":"文字大小刻度","文字大小实时预览":"文字大小即時預覽","文字大小：{0}%":"文字大小：{0}%","新 → 旧":"新 → 舊","新到旧":"新到舊","新建":"新建","新建{0}":"新建{0}","新建快捷操作":"新快速操作","新建文件夹":"新增資料夾","新建日记":"新增日記","新建日记时使用；支持 {{date}}、{{time}}、{{weekday}}。当天文件已存在时只打开，不改写内容。":"新建日記時使用；支援 {{date}}、{{time}}、{{weekday}}。當天文件已存在時只打開，不改寫內容。","新建笔记":"新增筆記","新建筛选文件夹":"新增篩選資料夾","新建速记":"新增速記","方格资料柜":"方格資料櫃","无框画廊":"無框畫廊","无法创建这种类型。":"無法創建這種類型。","无法备份同名笔记，已保留原文件：{0}":"無法備份同名筆記，已保留原始檔：{0}","无法显示确认框，已取消清理。":"無法顯示確認框，已取消清理。","无法显示确认框，已取消重新初始化。":"無法顯示確認框，已取消重新初始化。","无法读取预览":"無法讀取預覽","日历":"日曆","日记":"日記","日记与模板不能使用同一路径，请更换日记目录。":"日記與範本不能使用同一路徑，請更換日記目錄。","日记与速记":"日記與速記","日记保存文件夹":"日記保存資料夾","日记模板":"日記模板","日记模板已不存在，请在设置中重新选择或打开模板。":"日記範本已不存在，請在設定中重新選擇或開啟範本。","旧 → 新":"舊 → 新","显示":"顯示","显示 0 项文件夹":"顯示 0 項資料夾","显示文件和文件夹操作按钮":"顯示檔案和資料夾操作按鈕","显示文件夹导航 Markdown":"顯示資料夾導航 Markdown","显示方式":"顯示方式","显示的文件类型":"顯示的文件類型","显示设置":"顯示設定","显示设置保存失败：{0}":"顯示設定儲存失敗：{0}","暂无已有标签":"暫無已有標籤","暂无已有状态":"暫無已有狀態","暂无正文":"暫無正文","暂时没有未完成的待办，留点时间给自己。":"暫時沒有未完成的待辦，留點時間給自己。","暖纸":"暖紙","更多条件":"更多條件","更多选项":"更多選項","更改后重新启用插件或重启 Obsidian 即可生效。":"變更後重新啟用外掛或重啟 Obsidian 即可生效。","更新导航页":"更新導航頁","最近":"最近","最近一个月":"最近一個月","最近一个月没有修改的文件":"最近一個月沒有修改的文件","最近一周":"最近一週","最近三天":"最近三天","最近编辑":"最近編輯","未发现孤立导航页。":"未發現孤立導航頁。","未填写属性，直接创建笔记。":"未填寫屬性，直接建立筆記。","未知导航分类。":"未知導航分類。","未设置":"未設定","本周新增":"本週新增","柔光":"柔光","柔和圆润":"柔和圓潤","柔紫":"柔紫","查看全部":"看全部","查看属性预览":"查看屬性預覽","标签":"標籤","标签匹配":"標籤匹配","标签漫游":"標籤漫遊","标签笔记列表":"標籤筆記列表","标签请使用文字、数字、下划线、短横线或 /，不能只有数字。":"標籤請使用文字、數字、底線、短橫線或 /，不能只有數字。","标签：#{0}":"標籤：#{0}","标题不能包含路径或特殊字符。":"標題不能包含路徑或特殊字元。","标题最多 100 个字符。":"標題最多 100 個字元。","根目录":"根目錄","模板的 YAML 属性格式无效，请修正模板后创建。":"範本的 YAML 屬性格式無效，請修正範本後建立。","模板重名过多，请先选择已有模板。":"模板重名過多，請先選擇已有模板。","正在保存速记，请稍候。":"正在保存速記，請稍候。","此目录没有可选的子文件夹":"此目錄沒有可選的子資料夾","每次写完导航页后调用文件浏览器的置顶接口，使其显示在所属目录列表的最上方。关闭则不强制置顶。使用 Obsidian 私有 API，少数版本可能失效。":"每次寫完導航頁後調用文件瀏覽器的置頂接口，使其顯示在所屬目錄列表的最上方。關閉則不強制置頂。使用 Obsidian 私有 API，少數版本可能會失效。","每行一个相对库根目录的路径，包含子目录。例如 Daily/2024 会排除 Daily/2024 及以下。":"每行一個相對庫根目錄的路徑，包含子目錄。例如 Daily/2024 會排除 Daily/2024 及以下。","没有匹配的已有标签":"沒有符合的已有標籤","没有匹配的已有状态":"沒有符合的已有狀態","没有匹配的文件夹":"沒有匹配的資料夾","没有匹配的文件夹或笔记":"沒有匹配的資料夾或筆記","没有匹配的笔记。":"沒有匹配的筆記。","没有匹配的结果":"沒有匹配的結果","没有插件托管的导航页可删除。":"沒有插件託管的導覽頁可刪除。","没有符合筛选条件的内容":"沒有符合篩選條件的內容","浏览与整理你的资料":"瀏覽與整理你的資料","浏览区域宽度":"瀏覽區域寬度","浏览文件、收藏与已保存的筛选文件夹":"瀏覽文件、收藏與已儲存的篩選資料夾","浏览视图":"瀏覽視圖","浮动（跟随 Obsidian）":"浮動（跟隨 Obsidian）","添加属性":"新增屬性","清理孤立导航页":"清理孤立導航頁","清除颜色标记":"清除顏色標記","状态":"狀態","状态 status":"狀態","状态匹配":"狀態匹配","独立选择雾绿、柔紫、暖纸、雾蓝或跟随 Obsidian；自动适配浅色与深色，不改变布局和卡片形状。":"獨立選擇霧綠、柔紫、暖紙、霧藍或跟隨 Obsidian；自動適配淺色與深色，不改變佈局和卡片形狀。","玻璃":"玻璃","生成导航页":"產生導航頁","用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。":"用於建立插件託管的目錄頁。必須包含 {{navigator}}；外掛程式只會更新自動導覽區域。","用模板重新生成":"用模板重新生成","界面语言":"介面語言","监听库内文件事件，自动重建受影响的导航页。":"監聽庫內文件事件，自動重建受影響的導覽頁。","目录":"目錄","目录快捷导航":"目錄快速導航","目录页模板":"目錄頁模板","目录页模板必须包含 {{navigator}}。":"目錄頁模板必須包含 {{navigator}}。","目标文件夹已不存在。":"目標資料夾已不存在。","目标文件夹路径":"目標資料夾路徑","目标目录已有“{0}”，请选择其他目录。":"目標目錄已有“{0}”，請選擇其他目錄。","目标目录已有同名文件或文件夹，请选择其他目录。":"目標目錄已有同名檔案或資料夾，請選擇其他目錄。","目标目录已有同名文件，无法移动。请先重命名或选择其他目录。":"目標目錄已有同名文件，無法移動。請先重新命名或選擇其他目錄。","相对库根目录，留空表示根目录。":"相對庫根目錄，留空表示根目錄。","看板":"看板","确认":"確認","移入回收站":"移入回收站","移动":"移動","移动到":"移動到","移动到…":"移動到…","移动文件":"移動檔案","移动文件夹":"移動資料夾","移至回收站":"移至回收站","移除":"移除","窄一点":"窄一點","立体":"立體","立即保存":"立即儲存","立即全量重建":"立即全量重建","笔记":"筆記","笔记和文件夹在当前标签页打开；进入首页后清空该标签页的浏览历史。":"筆記和資料夾在目前標籤頁開啟；進入首頁後清空該標籤頁的瀏覽歷史。","笔记属性":"筆記屬性","笔记库统计":"筆記庫統計","笔记或目录已不存在。":"筆記或目錄已不存在。","第 {0} 页":"第 {0} 頁","等于":"等於","筛选":"篩選","筛选 MD 的 filter JSON 无效，请修正后重试":"篩選 MD 的 filter JSON 無效，請修正後重試","筛选 MD 缺少 filter 条件":"篩選 MD 缺少 filter 條件","筛选文件夹":"篩選資料夾","筛选条件格式有误":"篩選條件格式有誤","筛选范围更新失败：{0}":"篩選範圍更新失敗：{0}","筛选页面名称冲突过多":"篩選頁面名稱衝突過多","筛选页面已不存在。":"篩選頁面已不存在。","筛选页面已不存在或格式已变化，未覆盖":"篩選頁面已不存在或格式已變化，未覆蓋","筛选页面格式无效":"篩選頁面格式無效","筛选：{0}":"篩選：{0}","管理":"管理","篇笔记":"篇筆記","红色":"紅色","红色标记":"紅色標記","纸页书架":"紙頁書架","线框":"線框","经典布局":"經典佈局","继续阅读":"繼續閱讀","继续阅读：{0}":"繼續閱讀：{0}","编辑筛选":"編輯篩選","编辑筛选 ":"編輯篩選","编辑筛选文件夹":"編輯篩選資料夾","缺少设置项：{0}":"缺少設定項：{0}","置顶笔记":"置頂筆記","置顶该目录":"置頂該目錄","自动保存工作区快照，并在重新打开 Obsidian 时恢复上次关闭前打开的标签页和窗口布局。":"自動儲存工作區快照，並在重新開啟 Obsidian 時恢復上次關閉前開啟的標籤頁和視窗佈局。","自动创建缺失的导航页":"自動建立缺少的導航頁","自动化":"自動化","自动隐藏任意层级的 attachments、Attachments、attachment 和 attenments 文件夹及其中的内容。默认开启。":"自動隱藏任意層級的 attachments、Attachments、attachment 和 attenments 資料夾及其中的內容。預設開啟。","自动隐藏任意层级的 webviews 工具数据目录及其中的内容，名称不区分大小写。默认开启。":"自動隱藏任意層級的 webviews 工具資料目錄及其中的內容，名稱不區分大小寫。預設開啟。","自定义工作台":"自訂工作台","自定义排除":"自訂排除","自定义颜色":"自訂顏色","范围":"範圍","范围 · 属性 · 链接":"範圍 · 屬性 · 鏈接","蓝色":"藍色","蓝色标记":"藍色標記","行为":"行為","记录想法，整理知识，随时回顾。":"記錄想法，整理知識，隨時回顧。","设置分类":"設定分類","设置未保存：{0}":"設定未儲存：{0}","该文件夹正在处理，请稍后再试。":"該資料夾正在處理，請稍後再試。","该文件正在处理，请稍后再试。":"該文件正在處理，請稍後再試。","请使用库内相对路径，例如 日记/2026；不能包含 .. 或特殊字符。":"請使用庫內相對路徑，例如 日記/2026；不能包含 .. 或特殊字元。","请先在Mobile Home设置中点击“初始化导航页”。":"請先在Mobile Home設定中點選「初始化導覽頁」。","请先在设置 → 核心插件中启用“文件列表”。":"請先在設定 → 核心外掛中啟用「檔案清單」。","请先输入速记内容。":"請先輸入速記內容。","请先选择文件或文件夹。":"請先選擇檔案或資料夾。","请在导航页维护设置中管理自动生成的导航页。":"請在導覽頁維護設定中管理自動產生的導覽頁。","请填写有效的筛选文件夹名称":"請填寫有效的篩選資料夾名稱","请输入名称。":"請輸入名稱。","请输入库内文件夹路径。":"請輸入庫內資料夾路徑。","请输入文件夹名称。":"請輸入資料夾名稱。","请输入有效的属性名。":"請輸入有效的屬性名稱。","请选择包含 view: filtered 和 filter 条件的筛选 MD":"請選擇包含 view: filtered 和 filter 條件的篩選 MD","读取文件夹失败：{0}":"讀取資料夾失敗：{0}","调试":"偵錯","调试日志":"偵錯日誌","跟随 Obsidian":"跟隨 Obsidian","跟随主题色":"跟著主題色","轻盈圆角":"輕盈圓角","输入{0}名称":"輸入{0}名稱","输入名称或路径搜索…":"輸入名稱或路徑搜尋…","输入或选择状态":"輸入或選擇狀態","输入标签，空格或逗号分隔":"輸入標籤，空格或逗號分隔","返回上级：[[{0}]]":"返回上級：[[{0}]]","返回首页":"回首頁","还没有收藏的文件夹":"還沒有收藏的資料夾","这一天没有记录到文件修改。":"這一天沒有記錄到文件修改。","这个命令当前不可用。":"這個指令目前不可用。","这个文件已不存在，请刷新首页。":"這個檔案已不存在，請刷新首頁。","这个目录还没有笔记":"這目錄還沒筆記","选择{0}":"選擇{0}","选择创建位置":"選擇建立位置","选择喜欢的风格，图标和列表视图均生效。所有样式使用相同尺寸，预览与导航页同步。红黄蓝标记颜色仍优先显示。":"選擇喜歡的風格，圖示和清單檢視均生效。所有樣式使用相同尺寸，預覽與導航頁同步。紅黃藍標記顏色仍優先顯示。","选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。":"選擇圖示、清單或首圖加內文的卡片，也可在導覽頁的「顯示」選單切換。","选择圆角、方格、纸页或无框画廊等排版，与上方颜色风格自由组合。只影响插件的导航页面。":"選擇圓角、方格、紙頁或無框圖庫等排版，與上方顏色風格自由組合。只影響插件的導覽頁面。","选择已有模板":"選擇已有模板","选择已有筛选页面的路径":"選擇已有篩選頁面的路徑","选择收藏、日记或最近；收藏集中展示置顶笔记与常用目录。":"選擇收藏、日記或最近；收藏集中展示置頂筆記與常用目錄。","选择文件夹":"選擇資料夾","选择日期":"選擇日期","选择的项目中有同名的“{0}”，请分批操作。":"所選的項目中有同名的“{0}”，請分批操作。","选择的项目已不存在，请重新选择。":"所選的項目已不存在，請重新選擇。","选择首页显示的模块并调整顺序；各模块内容在自己的入口配置。":"選擇首頁顯示的模組並調整順序；各模組內容在自己的入口配置。","通常小、中、大显示约 6、10、14 行正文；方格资料柜采用单列条目，分别约 2、3、5 行。其余皮肤手机小／中为双列、大为单列；无框画廊的文字封面按比例裁切。":"通常小、中、大顯示約 6、10、14 行正文；方格資料櫃採用單列條目，分別約 2、3、5 行。其餘皮膚手機小/中為雙列、大為單列；無框畫廊的文字封面按比例裁切。","速记":"速記","速记 {0} {1}":"速記 {0} {1}","速记保存文件夹":"速記保存資料夾","速记按日期和时间自动命名。":"速記按日期和時間自動命名。","配置":"配置","重名文件过多，请换一个标题。":"重名檔案過多，請換一個標題。","重名文件过多，请稍后重试。":"重名檔案過多，請稍後重試。","重命名":"重新命名","重命名文件夹":"重新命名資料夾","重命名文件夹…":"重新命名資料夾…","重建当前导航页":"重建目前導航頁","重新初始化":"重新初始化","重新初始化会用当前目录页模板覆盖所有插件托管的导航页，包括用户可编辑区域。未由插件托管的同名笔记仍不会被直接覆盖。是否继续？":"重新初始化會以目前目錄頁範本覆蓋所有外掛程式託管的導覽頁，包括使用者可編輯區域。未由插件託管的同名筆記仍不會直接覆蓋。是否繼續？","重新生成会用当前模板替换所有托管导航页，包括你在目录说明中写的内容。仅更新目录链接时，请使用“更新导航页”。":"重新產生會用目前範本取代所有託管導覽頁，包括你在目錄說明中寫的內容。僅更新目錄連結時，請使用「更新導覽頁」。","重新生成全部导航页":"重新產生全部導覽頁","重置":"重置","铺满":"鋪滿","链接已有筛选 MD（可选）":"連結已有篩選 MD（可選）","闪电":"閃電","随机回顾":"隨機回顧","隐藏 webviews 文件夹":"隱藏 webviews 資料夾","隐藏文件夹":"隱藏資料夾","隐藏附件文件夹":"隱藏附件資料夾","雾绿":"霧綠","雾蓝":"霧藍","项目大小":"項目大小","颜色标记":"顏色標記","颜色标记保存失败：{0}":"顏色標記儲存失敗：{0}","颜色筛选":"顏色篩選","颜色风格":"色彩風格","首字母":"首字母","首次初始化会备份已有同名目录页，然后创建由插件托管的导航页。重新初始化会先确认，然后用当前模板覆盖插件托管页的全部内容。":"首次初始化會備份已有同名目錄頁，然後建立由外掛程式託管的導覽頁。重新初始化會先確認，再用目前範本覆蓋外掛程式託管頁的全部內容。","首次打开会将现有模板保存为 Markdown 页面。":"首次開啟會將現有範本儲存為 Markdown 頁面。","首页":"首頁","首页 根目录":"首頁 根目錄","首页使用工作台":"首頁使用工作台","首页设置":"首頁設定","首页（库根目录）":"首頁（庫根目錄）","高级 / 工作区恢复":"進階 / 工作區恢復","黄色":"黃色","黄色标记":"黃色標記","（任一符合）":"（任一符合）","（全部符合）":"（全部符合）","（含子目录）":"（含子目錄）","（已不存在）":"（已不存在）","（所选项目已在此目录，请选择其他目录）":"（所選項目已在此目錄，請選擇其他目錄）","（本层）":"（本層）","＋ 新建":"＋ 新建","＋ 添加":"＋ 添加","＋ 添加属性条件":"＋ 新增屬性條件","笔记与模板":"筆記與範本","空白笔记":"空白筆記","模板不可用，请重新选择：{0}":"範本無法使用，請重新選擇：{0}","选择模板":"選擇範本","新建模板":"新增範本","模板文件夹":"範本資料夾","新建笔记默认模板":"新筆記預設範本","速记默认模板":"速記預設範本","新建时显示模板选择":"新增時顯示範本選擇","记住上次使用的模板":"記住上次使用的範本","创建成功后，分别更新普通笔记和速记的默认模板。":"建立後分別更新一般筆記和速記的預設範本。","标题（选填）":"標題（選填）","可选择库内的 Markdown 文件，支持 {{title}}、{{date}}、{{time}}、{{weekday}}、{{folder}} 和 {{date:YYYY-MM}}。":"可選擇庫內的 Markdown 檔案，支援 {{title}}, {{date}}, {{time}}, {{weekday}}, {{folder}}, {{date:YYYY-MM}}.","标题 · 位置 · 属性":"標題 · 位置 · 屬性","标题 · 属性":"標題 · 屬性","模板已更改，请重新选择。":"範本已變更，請重新選擇。","属性值格式无效，请检查：{0}":"屬性值格式無效，請檢查：{0}","认领模板":"匯入範本","已复制到模板文件夹：{0}":"已複製到範本資料夾：{0}","目录及子目录中的 Markdown 文件自动可用。认领模板会复制所选笔记，保留原文件。":"此資料夾及子資料夾中的 Markdown 檔案會自動成為範本。匯入時會複製所選筆記並保留原始檔案。","一键速记":"一鍵速記","跳过表单，按默认模板在速记文件夹中创建并打开笔记。":"略過表單，使用預設範本在速記資料夾中建立並開啟筆記。"},"ja":{"## 今日回顾":"## 今日のレビュー","## 今日计划":"## 今日の予定","## 今日记录":"## 今日の記録","## 自动导航":"## 自動ナビゲーション","## 说明":"## 説明","### 上级":"### 親フォルダー","### 子目录":"### サブディレクトリ","### 笔记":"### 注記","(库根目录)":"(ライブラリのルートディレクトリ)","1 秒":"1秒","100 毫秒":"100ミリ秒","10月3日 · 12 项":"10月3日 · 12 件","250 毫秒":"250ミリ秒","500 毫秒":"500ミリ秒","> 此区域由Mobile Home自动维护，请不要手动修改本节内容。":"> このエリアはモバイル ナビゲーターによって自動的に維持されます。このセクションの内容を手動で変更しないでください。","Canvas · 无法读取画布，点击打开查看":"キャンバス · キャンバスを読み取れません。クリックして開いて表示します。","Canvas · 画布较大，点击打开查看":"キャンバス · キャンバスは大きくなります。クリックして開いて表示します。","Canvas · 画布预览加载中":"キャンバス・キャンバスプレビュー読み込み","Canvas 文件":"キャンバスファイル","Home":"ホーム","Home 所在目录":"ホームディレクトリ","Home 文件名":"ホームファイル名","MD 文件":"MDファイル","MD 笔记":"MDノート","Mobile Home":"Mobile Home","Mobile Home 设置":"モバイルナビゲーターの設定","Mobile Home尚未初始化，请先运行“初始化当前库”。":"モバイル ナビゲーターはまだ初期化されていません。最初に「現在のライブラリの初期化」を実行してください。","PDF · {0} 页":"PDF · {0} ページ","PDF · 文件较大，点击打开阅读":"PDF · ファイルが大きいため、クリックして開いて読んでください","PDF · 暂时无法生成预览，点击打开阅读":"PDF · 一時的にプレビューを生成できません。クリックして開いて読んでください","PDF · 需要密码，点击打开阅读":"PDF・パスワードが必要です、クリックして開いて読んでください","PDF 文件":"PDFファイル","PDF 文档":"PDFドキュメント","UI 风格":"UIスタイル","[navigator-cards] 保存日历活动失败":"[navigator-cards] カレンダーイベントを保存できませんでした","[navigator-cards] 保存阅读位置失败":"[navigator-cards] 読み取り位置の保存に失敗しました","[navigator-cards] 保存阅读记录失败":"[navigator-cards] 読書履歴の保存に失敗しました","[navigator-cards] 工作台路径更新失败":"[navigator-cards] ワークベンチのパス更新に失敗しました","_node 子目录名":"_node サブディレクトリ名","_node 子目录（新建笔记自动归集）":"_node サブディレクトリ (新しいメモは自動的に収集されます)","{0} 个文件":"{0} ファイル","{0} 个较大或不可读取文件未计入":"{0} 個の大きいファイルまたは読み取り不可能なファイルはカウントされません","{0} 文件":"{0} ファイル","{0} 篇":"{0} 件の記事","{0} 篇 · {1} 个文件夹":"{0} 個の記事 · {1} 個のフォルダ","{0} 篇笔记":"{0} 個のメモ","{0} 篇笔记中的待办":"{0} 個のノートの To-Do","{0} 项":"{0} 個のアイテム","{0} 项 · {1} 文件夹":"{0} 個のアイテム · {1} 個のフォルダー","{0} 项{1}":"{0} 個のアイテム{1}","{0}{1}":"{0}{1}","{0}名称":"{0} の名前","{0}年{1}月{2}日 {3}:{4}":"{0} {1} 月 {2} 日 {3}:{4}","{0}操作":"{0} オペレーション","{0}标记":"{0}マーカー","{0}筛选":"{0}で絞り込む","{0}，修改 {1} 个文件":"{0}、変更された {1} ファイル","“{0}”已经在目标目录中，请选择其他目录。":"「{0}」はすでにターゲット ディレクトリにあります。別のディレクトリを選択してください。","“{0}”是文件，不能作为保存文件夹。":"「{0}」はファイルであるため、保存フォルダーとして使用できません。","“{0}”正在处理，请稍后再试。":"「{0}」は処理中です。後でもう一度お試しください。","三种视图共用，默认铺满导航页。拖动滑条或点击按钮调整两侧留白。":"3 つのビューは共有されており、ナビゲーション ページはデフォルトでカバーされています。スライダーをドラッグするか、ボタンをクリックして、両側の余白を調整します。","上一级":"前のレベル","上个月":"先月","上次位置":"最後の場所","上移":"上に移動","上级目录":"親ディレクトリ","下个月":"来月","下移":"下に移動","不含扩展名，默认 Home。":"拡張子がない場合、デフォルトは Home です。","不含点，小写。例：excalidraw 会排除 .excalidraw.md / .excalidraw。":"ドットなし、小文字。例: excalidraw は .excalidraw.md / .excalidraw を除外します。","不支持的批量操作。":"サポートされていないバッチ操作。","不等于":"等しくない","不能单独复制或移动自动生成的导航页。":"自動生成されたナビゲーション ページを個別にコピーまたは移動することはできません。","不能将文件夹复制或移入自身或它的子文件夹。":"フォルダーをそれ自体またはそのサブフォルダーにコピーまたは移動することはできません。","不能将文件夹移入自身或它的子文件夹。":"フォルダーをそれ自体またはそのサブフォルダーに移動することはできません。","个 Canvas":"キャンバス","个 PDF":"PDF","中":"真ん中","主页":"ホーム","主页路径保存失败：{0}":"ホームページのパスを保存できませんでした: {0}","仅当从普通笔记中通过 [[xxx]] 创建新笔记时，才会将新笔记移动到当前目录的 _node。从导航页或文件浏览器创建的笔记保持在原目录，便于作为一级笔记使用。":"通常のノートから [[xxx]] 経由で新しいノートを作成する場合のみ、新しいノートは現在のディレクトリの _node に移動されます。ナビゲーション ページまたはファイル ブラウザから作成されたメモは元のディレクトリに残り、第 1 レベルのメモとして簡単に使用できます。","仅配置{0}。":"{0} のみを構成します。","今天":"今日","从这里或左侧首页图标进入文件夹卡片。":"ここから、または左側のホームページアイコンからフォルダーカードに入ります。","任一标签":"いずれかのタグ","任一符合":"いずれかに一致","任务":"タスク","任务已在其他地方修改，请刷新后再试。":"タスクは他の場所で変更されています。更新して再試行してください。","任务来源已不存在。":"クエストソースはもう存在しません。","任务来源已不存在或被隐藏。":"クエストのソースは存在しないか、隠されています。","任意层级的目录名匹配，大小写不敏感。":"ディレクトリ名はどのレベルでも一致し、大文字と小文字は区別されません。","位置 · 属性":"所在地・物件","位置：{0}":"場所: {0}","使用导航页作为默认主页":"ナビゲーション ページをデフォルトのホームページとして使用する","例如：进行中的项目":"例: 進行中のプロジェクト","侧边栏 Home 图标":"サイドバーのホームアイコン","保存":"保存","保存位置与导航页冲突，请更换文件夹。":"保存場所がナビゲーション ページと競合しているため、フォルダーを変更してください。","保存位置已有同名文件夹。":"保存場所に同じ名前のフォルダーが既に存在します。","保存修改":"変更を保存する","保存失败：{0}":"保存に失敗しました: {0}","保存工作区快照":"ワークスペースのスナップショットを保存する","保存并查看":"保存して表示","保存文件类型失败：{0}":"ファイルの種類を保存できませんでした: {0}","保存标签、状态等筛选条件，像文件夹一样打开":"タグやステータスなどのフィルターを保存し、フォルダーのように開くことができます","修改文件数":"変更されたファイルの数","修改时间":"更新日時","倒序 / 新到旧":"逆順 / 新しいものから古いものへ","入口名称（选填）":"エントリ名 (オプション)","入口图标":"入口アイコン","全不选":"何も選択しない","全选":"すべて選択","全部可见文件":"表示されているすべてのファイル","全部文件":"すべてのファイル","全部标签":"すべてのタグ","全部符合":"すべてに一致","全量重建导航页":"ナビゲーション ページを完全に再構築する","共 {0} 项，显示前 80 项；继续输入可缩小范围。":"合計 {0} 個のアイテム。最初の 80 個のアイテムが表示されます。範囲を狭めるには入力を続けます。","关闭":"閉じる","关闭后隐藏没有可浏览文件的目录；包含子目录中的文件，按当前文件类型和隐藏规则计数。":"閉じたときに参照可能なファイルのないディレクトリを非表示にします。現在のファイル タイプと非表示ルールによってカウントされる、サブディレクトリ内のファイルが含まれます。","关闭搜索":"検索を閉じる","写日记":"日記をつける","分类导航":"カテゴリナビゲーション","列表":"リスト","列表视图":"リスト表示","创建":"作成する","创建位置":"場所の作成","创建时间":"作成日時","初始化":"初期化","初始化后，当目录里没有同名导航页时，自动创建插件托管的导航页。":"初期化後、ディレクトリ内に同じ名前のナビゲーション ページがない場合は、プラグインによってホストされるナビゲーション ページが自動的に作成されます。","初始化当前库":"現在のライブラリを初期化する","删除":"削除","删除…":"消去…","删除全部导航页":"すべてのナビゲーション ページを削除する","删除全部导航页…":"すべてのナビゲーション ページを削除します…","删除全部导航页（移至回收站）":"すべてのナビゲーション ページを削除します (ゴミ箱に移動)","删除属性":"属性の削除","删除文件":"ファイルの削除","删除筛选文件夹":"フィルターフォルダーを削除","刷新":"リフレッシュする","勾选并点亮的类型会显示，未选中的类型隐藏。默认仅显示 Markdown、Canvas 和 PDF。":"チェックが入っているタイプは表示され、チェックが入っていないタイプは非表示になります。デフォルトでは、Markdown、Canvas、PDF のみが表示されます。","包含":"含む","包含 Home 和孤立导航页。移至 .trash 后暂停自动生成，不删除普通笔记。":"ホームおよび孤立したナビゲーション ページが含まれます。 .trash に移動した後に自動生成を一時停止し、通常のメモは削除しません。","包含子目录":"サブディレクトリを含む","匹配文件名（不含扩展），大小写不敏感。":"大文字と小文字を区別せずに、ファイル名 (拡張子なし) と一致します。","匹配方式":"マッチング方法","卡片":"カード","卡片与文件列表":"カードとファイルのリスト","卡片视图":"カード表示","卡片视图大小":"カードビューのサイズ","历史记录来自已有编辑记录及文件最后修改日期；此后每天的修改会持续记录。同一天同一文件只计一次。":"履歴レコードは、既存の編集レコードとファイルの最終変更日から取得されます。その後の毎日の変更は引き続き記録されます。同じ日の同じファイルは1回のみカウントされます。","双色":"2色","取消":"キャンセル","取消置顶笔记":"固定されたメモをキャンセルする","取消置顶该目录":"このディレクトリの固定を解除します","取消颜色筛选":"カラーフィルターをキャンセルする","叠层":"積み重ねられた","可以在这里写目录说明、项目背景、常用链接。插件不会修改本节内容。":"ここにディレクトリの説明、プロジェクトの背景、および共通のリンクを書くことができます。プラグインはこのセクションの内容を変更しません。","名称":"名前","名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。":"名前に / \\ : * ? を含めることはできません。 \" < > |、または . または .. であるか、ピリオドで終わります。","名称不能包含路径或特殊字符。":"名前にはパスや特殊文字を含めることはできません。","启动 Obsidian 和点击加号新建标签页时，打开导航首页。默认开启。":"Obsidian を起動し、プラス記号をクリックして新しいタブを作成すると、ナビゲーション ホームページが開きます。デフォルトで有効になっています。","启用 _node 自动归集":"_node 自動収集を有効にする","固定展示继续阅读、待办、标签和笔记库统计，自动适配窄屏和宽屏。关闭后恢复文件夹首页。":"続きを読む、ToDo、タグ、およびノー​​ト ライブラリの統計の表示が修正され、狭い画面と広い画面に自動的に適応されます。閉じた後、フォルダーのホームページを復元します。","固定工作台":"固定ダッシュボード","图标":"アイコン","图标视图":"アイコン表示","图标视图大小":"アイコンの表示サイズ","图标颜色":"アイコンの色","图标颜色保存失败：{0}":"アイコンの色を保存できませんでした: {0}","圆润":"まろやかな","在 console 打印 [moc-nav] 日志。":"[moc-nav] ログをコンソールに出力します。","在 ribbon 显示 Home 按钮，点击新标签页打开 Home.md。":"リボンに [ホーム] ボタンを表示し、新しいタブをクリックして Home.md を開きます。","在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。":"アイコンまたはプレビュー サムネイルの右上隅に 3 点の垂直ボタンを配置し、クリックしてアクション メニューを開きます。 iOS、iPadでは長押し操作の煩わしさを避けるため、オンにすることをおすすめします。","在左侧工具栏显示首页入口，点击在当前标签页打开导航首页。":"左側のツールバーにホームページの入り口が表示され、クリックすると現在のタブでナビゲーション ホームページが開きます。","在文件列表中显示各文件夹的导航页；关闭则隐藏，包括主页导航文件。":"ファイルリスト内の各フォルダーのナビゲーションページを表示します。オフにすると、ホームページ ナビゲーション ファイルも含めて非表示になります。","在新标签页后台打开":"新しいタブでバックグラウンドで開く","在每个目录下用于归集新笔记的子目录名。留空则使用 _node。改名前会保留旧目录。":"新しいメモを収集するために使用される各ディレクトリの下のサブディレクトリの名前。 _node を使用する場合は空白のままにします。古いディレクトリは名前を変更する前に保持されます。","在笔记中添加 #标签，让想法有迹可循。":"#tag をメモに追加して、アイデアを追跡しましょう。","复制":"コピー","复制到":"コピー先","复制已完成，但颜色标记保存失败：{0}":"コピーは完了しましたが、カラー マークの保存に失敗しました: {0}","多选":"多肢選択","大":"大きい","始终显示":"いつも見せる","始终隐藏":"いつも隠れている","完成：{0}":"完了しました: {0}","实时更新等待时间":"リアルタイム更新待ち時間","宽一点":"より広い","宽度未保存：{0}":"幅は保存されていません: {0}","对应插件未启用或命令已不存在，请重新配置入口。":"対応するプラグインが有効になっていないか、コマンドが存在しません。エントリを再構成してください。","导航工具栏":"ナビゲーションツールバー","导航搜索":"ナビゲーション検索","导航显示失败：{0}":"ナビゲーション表示に失敗しました: {0}","导航更新失败：{0}":"ナビゲーションの更新に失敗しました: {0}","导航自动更新":"ナビゲーションが自動的に更新される","导航设置":"ナビゲーション設定","导航页中的自写说明也会一并移入回收站。普通笔记和备份文件不会删除，自动生成会暂停。再次点击“生成导航页”可以重新建立导航。":"ナビゲーションページ内の自分で書いた説明もゴミ箱に移動されます。通常のメモとバックアップ ファイルは削除されず、自動生成は一時停止されます。ナビゲーションを再確立するには、[ナビゲーション ページの生成] を再度クリックします。","导航页名称冲突过多。":"ナビゲーション ページ名の競合が多すぎます。","导航页名称冲突过多，请先整理目标目录。":"ナビゲーション ページ名に矛盾が多すぎます。まず対象ディレクトリを整理してください。","导航页管理":"ナビゲーションページの管理","导航页自动维护":"ナビゲーションページの自動メンテナンス","导航页重名过多，请调整已有文件名。":"ナビゲーション ページに重複する名前が多すぎます。既存のファイル名を調整してください。","将 {0} 项移入笔记库的 .trash 回收站。所选文件夹及其内容会一起移入。":"{0} 件を保管庫の .trash に移動します。選択したフォルダーは中身ごと移動します。","将 {0} 移入笔记库的 .trash 回收站。":"{0} をメモ ライブラリの .trash ごみ箱に移動します。","将 {0} 篇由插件生成的导航页（含 Home）移到 Obsidian 的 .trash 回收站。":"プラグインによって生成された {0} ナビゲーション ページ (ホームを含む) を Obsidian の .trash ごみ箱に移動します。","将“{0}”移入回收站，只删除筛选页面，匹配到的笔记会保留。":"「{0}」をごみ箱に移動すると、フィルタリングされたページのみが削除され、一致するメモは保持されます。","将移动到回收站 {count} 个孤立导航页：\n{preview}\n\n是否继续？":"孤立したナビゲーションページ {count} 件をゴミ箱に移動します。\n{preview}\n\n続行しますか？","小":"小さい","尚未添加，可通过搜索选择。":"まだ追加されていません。検索から選択できます。","展开上级目录":"親ディレクトリを展開します","属性值":"属性値","属性名":"属性名","属性名重复，请合并后再创建。":"属性名が重複しています。結合して再度作成してください。","属性用于新日记；当天已有日记时直接打开，保留原有内容和属性。":"プロパティは新しい日記に使用されます。その日の日記がある場合は、それを直接開き、元のコンテンツとプロパティを保持します。","工作区快照保存失败，请查看控制台日志。":"ワークスペースのスナップショットを保存できませんでした。コンソール ログを確認してください。","工作区快照已保存。":"ワークスペースのスナップショットが保存されました。","工作台":"ダッシュボード","已{0}为 {1}，保留文件夹导航页。":"{0} は {1} に変換され、フォルダー ナビゲーション ページは保持されます。","已创建，但导航更新失败：{0}":"作成されましたが、ナビゲーションの更新に失敗しました: {0}","已删除 {0} 篇；其余导航页保留。删除失败：{1}":"{0} 件の記事が削除されました。残りのナビゲーション ページは残ります。削除に失敗しました: {1}","已取消置顶":"固定されていない","已取消置顶 {count} 个目录页。":"{count} 個のディレクトリ ページの固定が解除されました。","已处理 {mocCount} 个导航页和 Home（新建 {createdCount}，备份 {backupCount}）":"{mocCount} ナビゲーション ページとホームが処理されました (新しい {createdCount}、バックアップ {backupCount})","已完成 {0}/{1} 项：{2}。请检查目标目录后再处理剩余项目。":"完了した {0}/{1} 項目: {2}。残りの項目を処理する前に、ターゲット ディレクトリを確認してください。","已将 {0} 篇导航页移至 .trash，自动生成已暂停。":"{0} ナビゲーション ページは .trash に移動され、自動生成は停止されました。","已有同名筛选文件夹，请换一个名称。":"同じ名前のフィルターフォルダーがすでに存在します。名前を変更してください。","已有标签":"すでにタグ付けされています","已有状态":"すでにステータスにあります","已移动到回收站 {count} 个孤立导航页。":"{count} 個の孤立したナビゲーション ページがゴミ箱に移動されました。","已移动，保留文件夹导航页，笔记命名为 {0}":"移動されました。フォルダー ナビゲーション ページは保持されますが、メモ名は {0} です","已置顶 {count} 个目录页。":"{count} 個のディレクトリ ページが固定されました。","已置顶到工作台":"作業台に固定","已置顶到常用目录":"頻繁に使用するディレクトリに固定","已设置":"すでに設定されています","已移至回收站 {0}/{1} 项：{2}":"{1} 件中 {0} 件をごみ箱に移動しました：{2}","已选 {0} 项":"{0} 個のアイテムが選択されました","已选择 {0} 个项目":"{0} 個のアイテムが選択されました","布局":"レイアウト","常用目录":"よく使用されるディレクトリ","平面":"フラット","库内相对路径；可选择已有文件夹，也可输入新路径，首次保存时自动创建。留空表示库根目录。":"ライブラリ内の相対パス。既存のフォルダーを選択するか、初めて保存するときに自動的に作成される新しいパスを入力できます。ライブラリのルート ディレクトリを示すには空白のままにします。","库根目录":"ライブラリのルートディレクトリ","底栏最后一个按钮":"下部バーの最後のボタン","开启后扫描器会跳过名为 _node 的子目录，里面的笔记不会出现在父目录导航页的直接笔记中；关闭则会列出。":"オンにすると、スキャナーは _node という名前のサブディレクトリをスキップし、そこにあるメモは親ディレクトリのナビゲーション ページの直接のメモには表示されません。オフにするとリストに表示されます。","当前文件夹已不存在，或不能移动根目录。":"現在のフォルダーが存在しないか、ルート ディレクトリを移動できません。","当前文件夹已不存在，或不能重命名根目录。":"現在のフォルダーが存在しないか、ルート ディレクトリの名前を変更できません。","当前文件夹已不存在，请先刷新导航。":"現在のフォルダーは存在しません。まずナビゲーションを更新してください。","当前版本 {0}":"現在のバージョン {0}","当前目录已存在同名文件或文件夹，请换一个名称。":"同じ名前のファイルまたはフォルダーが現在のディレクトリにすでに存在します。名前を変更してください。","当前目标文件夹已不存在或已隐藏，请重新选择。":"現在の宛先フォルダーは存在しないか、非表示になっています。もう一度選択してください。","当前筛选条件":"現在のフィルター","待办清单":"やることリスト","待读队列":"読み取りキュー","快捷入口":"クイックエントリー","快捷入口自定义":"クイックエントリーのカスタマイズ","快捷筛选":"クイックフィルター","恢复上次工作区":"最後のワークスペースを復元する","恢复文件目录侧栏":"ファイルディレクトリの復元サイドバー","恢复默认":"デフォルトに戻す","我的笔记 · Reading Notes":"私のメモ · 読書メモ","所有":"全て","所有文件":"すべてのファイル","所有文件夹":"すべてのフォルダー","所有颜色标记":"全カラーマーカー","所选日期修改的文件":"選択した日付にファイルが変更されました","所选日期的文件列表":"選択した日付のファイルのリスト","手机小／中／大分别每行显示 4／3／2 个项目，也可在导航页的“显示”菜单调整；列表视图不受影响。":"小型、中型、大型の携帯電話では、それぞれ 1 行に 4 個、3 個、2 個の項目が表示されます。これらはナビゲーション ページの「表示」メニューでも調整できます。リストビューは影響を受けません。","打开 Home":"オープンホーム","打开 Home 失败。":"ホームを開けませんでした。","打开Mobile Home":"モバイルナビゲーターを開く","打开{0}":"{0} を開く","打开今日日记":"今日の日記を開く","打开失败：{0}":"開けませんでした: {0}","打开导航":"ナビゲーションを開く","打开导航失败：{0}":"ナビゲーションを開けませんでした: {0}","打开插件设置":"プラグイン設定を開く","打开文件失败：{0}":"ファイルを開けませんでした: {0}","打开文件夹：{0}":"フォルダーを開く: {0}","打开来源":"オープンソース","打开模板页面":"テンプレートページを開く","打开目标文件夹：{0}":"宛先フォルダーを開く: {0}","打开笔记或资料后，从这里接着读。":"メモや情報を開いたら、ここから読み続けてください。","打开笔记：{0}":"メモを開く: {0}","扫描全库重建所有导航页与 Home。会覆盖现有托管内容。":"データベース全体をスキャンし、すべてのナビゲーション ページとホームを再構築します。既存のホストされているコンテンツは上書きされます。","批量{0}":"バッチ {0}","批量操作":"バッチ操作","找到 {0} 篇笔记":"{0} 個のメモが見つかりました","把 _node 排除出导航页扫描":"ナビゲーション ページのスキャンから _node を除外します","把目录页固定在目录最上方":"目次ページを目次の上部に固定する","拖动滑条或点击刻度，调整名称、日期、预览和工具栏文字。三种视图均生效，默认 100%。":"スライダーをドラッグするかスケールをクリックして、名前、日付、プレビュー、ツールバーのテキストを調整します。 3 つのビューはすべて有効で、デフォルトは 100% です。","按已保存的条件查看笔记":"保存した基準に基づいてメモを表示する","按当前可浏览的笔记、PDF 和 Canvas 统计":"現在閲覧可能なノート、PDF、キャンバスごとの統計","排序":"並べ替え","排除扩展名":"拡張子を除外する","排除文件名（basename）":"ファイル名 (ベース名) を除外します","排除目录名（任意层级）":"ディレクトリ名を除外します (任意のレベル)","排除目录（路径前缀）":"ディレクトリを除外する (パスプレフィックス)","排除规则":"除外ルール","插件快捷入口":"プラグインのクイックエントリー","插件版本":"プラグインのバージョン","搜索":"検索","搜索全部文件":"すべてのファイルを検索","搜索命令":"検索コマンド","搜索失败：{0}":"検索に失敗しました: {0}","搜索已启用插件的命令名称或 ID。禁用或卸载后入口显示为不可用。":"有効なプラグインのコマンド名または ID を検索します。ポータルは、無効化またはアンインストールされた後、使用できなくなったように見えます。","搜索已有标签":"既存のタグを検索する","搜索已有状态":"既存のステータスを検索する","搜索并添加命令":"コマンドの検索と追加","搜索并添加目录":"ディレクトリを検索して追加する","搜索并添加笔记":"メモを検索して追加する","搜索当前文件夹":"現在のフォルダーを検索","搜索所有可见文件夹":"表示されているすべてのフォルダーを検索する","搜索日记模板":"日記テンプレートの検索","搜索标签笔记":"タグ付けされたメモを検索する","搜索目录":"カタログを検索する","搜索目标文件夹":"検索対象フォルダ","搜索笔记":"メモを検索する","搜索笔记名称或路径":"ノート名またはパスを検索する","搜索筛选结果":"検索フィルターの結果","操作":"操作する","操作失败：{0}":"操作が失敗しました: {0}","支持开发":"開発を支援","收藏":"お気に入り","收藏的文件夹":"お気に入りのフォルダー","收起新建菜单":"新しいメニューを閉じます","整个笔记库":"ノートライブラリ全体","文件":"書類","文件修改日历":"ファイル変更カレンダー","文件分类":"ファイルの分類","文件变化后合并更新。默认 250 毫秒；连续操作会排队，避免同时写入。":"ファイル変更後に更新をマージします。デフォルトは 250 ミリ秒。連続した操作は同時書き込みを避けるためにキューに入れられます。","文件变更时自动重建":"ファイルが変更されたときに自動的に再構築する","文件名与目录导航页同名，请更换保存文件夹。":"ファイル名は、ディレクトリ ナビゲーション ページと同じ名前になります。保存フォルダを変更してください。","文件名为 YYYY-MM-DD.md；当天已有日记直接继续写，否则按模板新建。":"ファイル名は YYYY-MM-DD.md です。その日の日記がすでにある場合は直接書き込みを続け、それ以外の場合はテンプレートに従って新しい日記を作成します。","文件名：{0}.md":"ファイル名: {0}.md","文件夹":"フォルダ","文件夹名称":"フォルダ名","文件夹图标":"フォルダアイコン","文件夹图标样式":"フォルダーアイコンのスタイル","文件夹图标：{0}":"フォルダアイコン: {0}","文件夹已不存在。":"フォルダーはもう存在しません。","文件夹已经在这个位置。":"フォルダーはすでにこの場所にあります。","文件夹路径":"フォルダパス","文件夹颜色":"フォルダーの色","文件夹：{0}":"フォルダ: {0}","文件已不存在，请刷新导航。":"ファイルはもう存在しません。ナビゲーションを更新してください。","文件已不存在，请刷新日历。":"ファイルはもう存在しません。カレンダーを更新してください。","文件已经在这个文件夹中。":"ファイルはすでにこのフォルダー内にあります。","文件或文件夹已不存在。":"ファイルまたはフォルダーはもう存在しません。","文件操作":"ファイル操作","文件操作已完成，但导航更新失败：{0}":"ファイル操作は完了しましたが、ナビゲーションの更新に失敗しました: {0}","文件类型":"ファイルの種類","文件：{0}":"ファイル: {0}","文字大小":"文字サイズ","文字大小保存失败：{0}":"テキスト サイズの保存に失敗しました: {0}","文字大小刻度":"テキストサイズスケール","文字大小实时预览":"文字サイズのリアルタイムプレビュー","文字大小：{0}%":"テキストサイズ: {0}%","新 → 旧":"新しい→古い","新到旧":"新しいものから古いものまで","新建":"新しい","新建{0}":"新しい{0}","新建快捷操作":"新しいショートカット アクションを作成する","新建文件夹":"フォルダーを作成","新建日记":"日記を作成","新建日记时使用；支持 {{date}}、{{time}}、{{weekday}}。当天文件已存在时只打开，不改写内容。":"新しい日記を作成するときに使用します。 {{date}}、{{time}}、{{weekday}} をサポートします。当日のファイルがすでに存在する場合は、そのファイルが開かれるだけで、内容は書き換えられません。","新建笔记":"ノートを作成","新建筛选文件夹":"フィルターフォルダーを作成","新建速记":"クイックノートを作成","方格资料柜":"市松模様の情報キャビネット","无框画廊":"フレームレスギャラリー","无法创建这种类型。":"このタイプは作成できません。","无法备份同名笔记，已保留原文件：{0}":"同じ名前のメモをバックアップできません。元のファイルが保持されています: {0}","无法显示确认框，已取消清理。":"確認ボックスを表示できません。クリーンアップはキャンセルされました。","无法显示确认框，已取消重新初始化。":"確認ボックスを表示できません。再初期化はキャンセルされました。","无法读取预览":"プレビューを読み取れません","日历":"カレンダー","日记":"日記","日记与模板不能使用同一路径，请更换日记目录。":"日記とテンプレートは同じパスを使用できません。日記ディレクトリを変更してください。","日记与速记":"日記とクイックノート","日记保存文件夹":"日記保存フォルダ","日记模板":"日記テンプレート","日记模板已不存在，请在设置中重新选择或打开模板。":"日記テンプレートはもう存在しません。再選択するか、設定でテンプレートを開いてください。","旧 → 新":"古い→新しい","显示":"表示","显示 0 项文件夹":"0 個のフォルダーを表示しています","显示文件和文件夹操作按钮":"ファイルとフォルダーのアクション ボタンを表示する","显示文件夹导航 Markdown":"フォルダーナビゲーションマークダウンを表示","显示方式":"表示形式","显示的文件类型":"表示されるファイルの種類","显示设置":"表示設定","显示设置保存失败：{0}":"ディスプレイ設定を保存できませんでした: {0}","暂无已有标签":"既存のタグはまだありません","暂无已有状态":"既存のステータスはありません","暂无正文":"まだテキストがありません","暂时没有未完成的待办，留点时间给自己。":"今のところやり残したやるべきことはありません。自分のために少し時間をとってください。","暖纸":"暖かい紙","更多条件":"その他の条件","更多选项":"その他のオプション","更改后重新启用插件或重启 Obsidian 即可生效。":"変更を適用するには、プラグインを再度有効にするか、Obsidian を再起動してください。","更新导航页":"ナビゲーションページを更新する","最近":"最近の","最近一个月":"先月","最近一个月没有修改的文件":"過去1か月に更新されたファイルはありません。","最近一周":"先週","最近三天":"ここ3日間","最近编辑":"最近編集した","未发现孤立导航页。":"孤立したナビゲーション ページが見つかりません。","未填写属性，直接创建笔记。":"プロパティを入力せずにノートを作成します。","未知导航分类。":"不明なナビゲーション カテゴリです。","未设置":"設定されていません","本周新增":"今週の新作","柔光":"柔らかな光","柔和圆润":"柔らかくて丸い","柔紫":"柔らかな紫色","查看全部":"すべて見る","查看属性预览":"物件のプレビューを見る","标签":"タグ","标签匹配":"タグマッチング","标签漫游":"タグローミング","标签笔记列表":"タグノート一覧","标签请使用文字、数字、下划线、短横线或 /，不能只有数字。":"タグには文字、数字、アンダースコア、ハイフン、または / を使用してください。数字だけのタグは使用できません。","标签：#{0}":"タグ: #{0}","标题不能包含路径或特殊字符。":"タイトルにパスや特殊文字は使用できません。","标题最多 100 个字符。":"タイトルは最大 100 文字まで入力できます。","根目录":"ルートディレクトリ","模板的 YAML 属性格式无效，请修正模板后创建。":"The YAML attribute format of the template is invalid.テンプレートを修正して作成してください。","模板重名过多，请先选择已有模板。":"同名のテンプレートが多すぎます。既存のテンプレートを選んでください。","正在保存速记，请稍候。":"速記を保存しています。お待ちください。","此目录没有可选的子文件夹":"このディレクトリにはオプションのサブフォルダはありません","每次写完导航页后调用文件浏览器的置顶接口，使其显示在所属目录列表的最上方。关闭则不强制置顶。使用 Obsidian 私有 API，少数版本可能失效。":"各ナビゲーション ページを作成した後、ファイル ブラウザの上部インターフェイスを呼び出して、そのページをディレクトリ リストの上部に表示します。閉じている場合は、強制的に上部に移動することはありません。 Obsidian プライベート API を使用すると、いくつかのバージョンが機能しない可能性があります。","每行一个相对库根目录的路径，包含子目录。例如 Daily/2024 会排除 Daily/2024 及以下。":"保管庫のルートからの相対パスを1行に1つ入力します。子フォルダーも含みます。例：Daily/2024 はそのフォルダーと配下を除外します。","没有匹配的已有标签":"一致する既存のタグがありません","没有匹配的已有状态":"一致する既存の状態がありません","没有匹配的文件夹":"一致するフォルダーがありません","没有匹配的文件夹或笔记":"一致するフォルダーまたはメモが​​ありません","没有匹配的笔记。":"一致するノートはありません。","没有匹配的结果":"一致する結果はありません","没有插件托管的导航页可删除。":"削除できるプラグイン管理のナビゲーションページはありません。","没有符合筛选条件的内容":"フィルタ条件に一致するコンテンツはありませんでした","浏览与整理你的资料":"情報を閲覧して整理する","浏览区域宽度":"ブラウズエリアの幅","浏览文件、收藏与已保存的筛选文件夹":"ファイル、お気に入り、保存したフィルターフォルダーを閲覧","浏览视图":"ビューの参照","浮动（跟随 Obsidian）":"フロート (Obsidian に従う)","添加属性":"プロパティの追加","清理孤立导航页":"孤立したナビゲーション ページをクリーンアップする","清除颜色标记":"クリアカラーマーカー","状态":"ステータス","状态 status":"ステータス","状态匹配":"ステータスマッチ","独立选择雾绿、柔紫、暖纸、雾蓝或跟随 Obsidian；自动适配浅色与深色，不改变布局和卡片形状。":"Independently choose fog green, soft purple, warm paper, fog blue or follow Obsidian;レイアウトやカードの形状を変更することなく、明るい色と暗い色に自動的に適応します。","玻璃":"ガラス","生成导航页":"ナビゲーションページの生成","用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。":"プラグインをホスティングするためのディレクトリ ページを作成するために使用されます。 {{navigator}} を含める必要があります。プラグインは自動ナビゲーション領域のみを更新します。","用模板重新生成":"テンプレートを使用して再生成する","界面语言":"表示言語","监听库内文件事件，自动重建受影响的导航页。":"保管庫のファイル変更を監視し、関連するナビゲーションページを自動で再構築します。","目录":"目次","目录快捷导航":"ディレクトリのクイックナビゲーション","目录页模板":"コンテンツページのテンプレート","目录页模板必须包含 {{navigator}}。":"ナビゲーションページのテンプレートには {{navigator}} が必要です。","目标文件夹已不存在。":"宛先フォルダーは存在しません。","目标文件夹路径":"宛先フォルダーのパス","目标目录已有“{0}”，请选择其他目录。":"ターゲット ディレクトリにはすでに「{0}」が含まれています。別のディレクトリを選択してください。","目标目录已有同名文件或文件夹，请选择其他目录。":"ターゲット ディレクトリには、同じ名前のファイルまたはフォルダーが既に存在します。別のディレクトリを選択してください。","目标目录已有同名文件，无法移动。请先重命名或选择其他目录。":"ターゲット ディレクトリには既に同じ名前のファイルが存在するため、移動できません。まず名前を変更するか、別のディレクトリを選択してください。","相对库根目录，留空表示根目录。":"ライブラリのルート ディレクトリを基準として、ルート ディレクトリを示すには空白のままにします。","看板":"カンバン","确认":"確認する","移入回收站":"ごみ箱に移動する","移动":"動く","移动到":"に移動します","移动到…":"に移動します…","移动文件":"ファイルの移動","移动文件夹":"フォルダを移動する","移至回收站":"ゴミ箱に移動","移除":"取り除く","窄一点":"狭い","立体":"三次元","立即保存":"今すぐ保存","立即全量重建":"すぐに完全に再構築する","笔记":"メモ","笔记和文件夹在当前标签页打开；进入首页后清空该标签页的浏览历史。":"メモとフォルダーは現在のタブで開きます。ホームページに入ったら、そのタブの閲覧履歴をクリアしてください。","笔记属性":"ノートのプロパティ","笔记库统计":"データベース統計に注意してください","笔记或目录已不存在。":"注または目次はもう存在しません。","第 {0} 页":"ページ {0}","等于":"等しい","筛选":"フィルター","筛选 MD 的 filter JSON 无效，请修正后重试":"フィルターノートの filter JSON が無効です。修正してから再試行してください。","筛选 MD 缺少 filter 条件":"フィルター MD 欠落フィルター条件","筛选文件夹":"フィルターフォルダー","筛选条件格式有误":"フィルタの形式が間違っています","筛选范围更新失败：{0}":"フィルター範囲の更新に失敗しました: {0}","筛选页面名称冲突过多":"フィルターページ名の競合が多すぎます","筛选页面已不存在。":"フィルター ページはもう存在しません。","筛选页面已不存在或格式已变化，未覆盖":"フィルターノートが削除されたか形式が変わっています。上書きしませんでした。","筛选页面格式无效":"フィルターページの形式が無効です","筛选：{0}":"フィルター: {0}","管理":"管理","篇笔记":"メモ","红色":"赤","红色标记":"赤いマーク","纸页书架":"紙の本棚","线框":"ワイヤーフレーム","经典布局":"クラシックなレイアウト","继续阅读":"続きを読む","继续阅读：{0}":"続きを読む: {0}","编辑筛选":"フィルターの編集","编辑筛选 ":"フィルターの編集","编辑筛选文件夹":"フィルターフォルダーを編集","缺少设置项：{0}":"設定がありません: {0}","置顶笔记":"固定されたメモ","置顶该目录":"このディレクトリを先頭に固定します","自动保存工作区快照，并在重新打开 Obsidian 时恢复上次关闭前打开的标签页和窗口布局。":"ワークスペースのスナップショットを自動的に保存し、Obsidian を再度開いたときに開いていたタブとウィンドウのレイアウトを復元します。","自动创建缺失的导航页":"不足しているナビゲーション ページを自動的に作成する","自动化":"自動化","自动隐藏任意层级的 attachments、Attachments、attachment 和 attenments 文件夹及其中的内容。默认开启。":"添付ファイル、添付ファイル、添付ファイル、出席フォルダーとその内容を任意のレベルで自動的に非表示にします。デフォルトで有効になっています。","自动隐藏任意层级的 webviews 工具数据目录及其中的内容，名称不区分大小写。默认开启。":"Webviews ツールのデータ ディレクトリとその内容を任意のレベルで自動的に非表示にします。名前では大文字と小文字は区別されません。デフォルトで有効になっています。","自定义工作台":"カスタムワークベンチ","自定义排除":"カスタム除外","自定义颜色":"カスタムカラー","范围":"範囲","范围 · 属性 · 链接":"スコープ・属性・リンク","蓝色":"青","蓝色标记":"青いマーク","行为":"行動","记录想法，整理知识，随时回顾。":"アイデアを記録し、知識を整理し、いつでも復習できます。","设置分类":"設定カテゴリ","设置未保存：{0}":"設定が保存されていません: {0}","该文件夹正在处理，请稍后再试。":"フォルダーは処理中です。後でもう一度お試しください。","该文件正在处理，请稍后再试。":"ファイルは処理中です。後でもう一度試してください。","请使用库内相对路径，例如 日记/2026；不能包含 .. 或特殊字符。":"ライブラリ内の相対パス (diary/2026 など) を使用してください。 .. または特殊文字を含めることはできません。","请先在Mobile Home设置中点击“初始化导航页”。":"まずモバイルナビ設定の「ナビゲーションページの初期化」をクリックしてください。","请先在设置 → 核心插件中启用“文件列表”。":"まず「設定」→「コアプラグイン」で「ファイルリスト」を有効にしてください。","请先输入速记内容。":"最初に短縮内容を入力してください。","请先选择文件或文件夹。":"最初にファイルまたはフォルダーを選択してください。","请在导航页维护设置中管理自动生成的导航页。":"自動生成されたナビゲーションページはナビゲーションページのメンテナンス設定で管理してください。","请填写有效的筛选文件夹名称":"有効なフィルターフォルダー名を入力してください","请输入名称。":"名前を入力してください。","请输入库内文件夹路径。":"ライブラリ内のフォルダーへのパスを入力してください。","请输入文件夹名称。":"フォルダ名を入力してください。","请输入有效的属性名。":"有効な属性名を入力してください。","请选择包含 view: filtered 和 filter 条件的筛选 MD":"ビュー: フィルタ済みおよびフィルタ条件を含むフィルタ済み MD を選択してください","读取文件夹失败：{0}":"フォルダーの読み取りに失敗しました: {0}","调试":"デバッグ","调试日志":"デバッグログ","跟随 Obsidian":"黒曜石をフォローする","跟随主题色":"テーマカラーに従ってください","轻盈圆角":"軽く丸い角","输入{0}名称":"{0} の名前を入力してください","输入名称或路径搜索…":"名前またはパスを入力して検索します…","输入或选择状态":"ステータスを入力または選択します","输入标签，空格或逗号分隔":"タグをスペースまたはカンマで区切って入力します","返回上级：[[{0}]]":"前のレベルに戻ります: [[{0}]]","返回首页":"ホームページに戻る","还没有收藏的文件夹":"お気に入りフォルダーはまだありません","这一天没有记录到文件修改。":"この日はファイルの変更は記録されませんでした。","这个命令当前不可用。":"このコマンドは現在使用できません。","这个文件已不存在，请刷新首页。":"このファイルはもう存在しません。ホームページを更新してください。","这个目录还没有笔记":"このディレクトリにはまだメモがありません","选择{0}":"{0}を選択してください","选择创建位置":"作成場所を選択","选择喜欢的风格，图标和列表视图均生效。所有样式使用相同尺寸，预览与导航页同步。红黄蓝标记颜色仍优先显示。":"好みのスタイルを選択すると、アイコン表示とリスト表示の両方が有効になります。すべてのスタイルは同じ寸法を使用し、プレビューはナビゲーション ページと同期されます。赤、黄、青のマーカーの色が最初に表示されます。","选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。":"最初の画像とテキストを含むアイコン、リスト、またはカードを選択するか、ナビゲーション ページの「表示」メニューで切り替えます。","选择圆角、方格、纸页或无框画廊等排版，与上方颜色风格自由组合。只影响插件的导航页面。":"角丸、正方形、紙ページ、フレームレスギャラリーなどのレイアウトを選択し、上記のカラースタイルと自由に組み合わせてください。プラグインのナビゲーション ページにのみ影響します。","选择已有模板":"既存のテンプレートを選択します","选择已有筛选页面的路径":"既存のフィルター ページへのパスを選択します","选择收藏、日记或最近；收藏集中展示置顶笔记与常用目录。":"コレクション、日記、または最近を選択します。コレクションには、固定されたメモと頻繁に使用されるディレクトリが 1 か所に表示されます。","选择文件夹":"フォルダを選択","选择日期":"日付を選択してください","选择的项目中有同名的“{0}”，请分批操作。":"選択したプロジェクトには同名の「{0}」が含まれています。一括して操作してください。","选择的项目已不存在，请重新选择。":"選択した項目は存在しません。再度選択してください。","选择首页显示的模块并调整顺序；各模块内容在自己的入口配置。":"ホームページに表示されるモジュールを選択し、順序を調整します。各モジュールのコンテンツは独自の入り口で構成されます。","通常小、中、大显示约 6、10、14 行正文；方格资料柜采用单列条目，分别约 2、3、5 行。其余皮肤手机小／中为双列、大为单列；无框画廊的文字封面按比例裁切。":"通常、小、中、大では約 6、10、14 行のテキストが表示されます。グリッド データ キャビネットは、それぞれ約 2、3、および 5 行の単一列エントリを使用します。残りのスキンは、小型/中型電話機の場合は 2 列、大型電話機の場合は 1 列です。フレームレス ギャラリーのテキスト カバーは比例して切り取られます。","速记":"クイックノート","速记 {0} {1}":"略記 {0} {1}","速记保存文件夹":"短縮形の保存フォルダー","速记按日期和时间自动命名。":"短縮表記には日付と時刻に基づいて自動的に名前が付けられます。","配置":"構成","重名文件过多，请换一个标题。":"同じ名前のファイルが多すぎるため、タイトルを変更してください。","重名文件过多，请稍后重试。":"同じ名前のファイルが多すぎます。後でもう一度試してください。","重命名":"名前の変更","重命名文件夹":"フォルダーの名前を変更する","重命名文件夹…":"フォルダーの名前を変更…","重建当前导航页":"現在のナビゲーション ページを再構築します","重新初始化":"再初期化","重新初始化会用当前目录页模板覆盖所有插件托管的导航页，包括用户可编辑区域。未由插件托管的同名笔记仍不会被直接覆盖。是否继续？":"再初期化すると、ユーザー編集可能領域を含むプラグインがホストするすべてのナビゲーション ページが現在のディレクトリ ページ テンプレートで上書きされます。プラグインによってホストされていない同じ名前のメモは、引き続き直接上書きされません。続く？","重新生成会用当前模板替换所有托管导航页，包括你在目录说明中写的内容。仅更新目录链接时，请使用“更新导航页”。":"再生成により、ホストされているすべてのナビゲーション ページが、カタログの説明に書き込んだ内容を含む現在のテンプレートに置き換えられます。ディレクトリ リンクのみを更新する場合は、ナビゲーション ページの更新を使用します。","重新生成全部导航页":"すべてのナビゲーション ページを再生成する","重置":"リセット","铺满":"カバーされた","链接已有筛选 MD（可选）":"リンクにはすでにフィルタリングされた MD があります (オプション)","闪电":"稲妻","随机回顾":"ランダムレビュー","隐藏 webviews 文件夹":"Webviews フォルダーを非表示にする","隐藏文件夹":"隠しフォルダー","隐藏附件文件夹":"添付ファイルフォルダーを非表示にする","雾绿":"フォググリーン","雾蓝":"ミストブルー","项目大小":"項目のサイズ","颜色标记":"カラーマーキング","颜色标记保存失败：{0}":"カラーマークの保存に失敗しました: {0}","颜色筛选":"カラーフィルター","颜色风格":"カラースタイル","首字母":"名前","首次初始化会备份已有同名目录页，然后创建由插件托管的导航页。重新初始化会先确认，然后用当前模板覆盖插件托管页的全部内容。":"最初の初期化では、既存のディレクトリ ページが同じ名前でバックアップされ、プラグインによってホストされるナビゲーション ページが作成されます。再初期化では、まず確認が行われ、プラグイン ホスティング ページのコンテンツ全体が現在のテンプレートで上書きされます。","首次打开会将现有模板保存为 Markdown 页面。":"初めて開くと、既存のテンプレートが Markdown ページとして保存されます。","首页":"ホーム","首页 根目录":"ホームページのルート ディレクトリ","首页使用工作台":"ワークベンチを使用したホームページ","首页设置":"ホームページの設定","首页（库根目录）":"ホームページ (ライブラリのルート ディレクトリ)","高级 / 工作区恢复":"アドバンスト/ワークスペースリカバリ","黄色":"黄色","黄色标记":"黄色のマーク","（任一符合）":"(どれか一つが一致します)","（全部符合）":"(すべて一貫しています)","（含子目录）":"(サブディレクトリを含む)","（已不存在）":"(もう存在しません)","（所选项目已在此目录，请选择其他目录）":"(選択したプロジェクトはすでにこのディレクトリにあります。別のディレクトリを選択してください)","（本层）":"(このフロア)","＋ 新建":"+ 新しい","＋ 添加":"+追加","＋ 添加属性条件":"+ 属性条件を追加","笔记与模板":"ノートとテンプレート","空白笔记":"空白のノート","模板不可用，请重新选择：{0}":"テンプレートを選び直してください：{0}","选择模板":"テンプレートを選択","新建模板":"新規テンプレート","模板文件夹":"テンプレートフォルダ","新建笔记默认模板":"ノートの既定テンプレート","速记默认模板":"クイックノートの既定テンプレート","新建时显示模板选择":"作成時にテンプレートを選択","记住上次使用的模板":"前回のテンプレートを記憶","创建成功后，分别更新普通笔记和速记的默认模板。":"作成後、通常のノートとクイックノートの既定値を個別に更新します。","标题（选填）":"タイトル（任意）","可选择库内的 Markdown 文件，支持 {{title}}、{{date}}、{{time}}、{{weekday}}、{{folder}} 和 {{date:YYYY-MM}}。":"保管庫内の Markdown ファイルを選択できます。対応変数 {{title}}, {{date}}, {{time}}, {{weekday}}, {{folder}}, {{date:YYYY-MM}}.","标题 · 位置 · 属性":"タイトル・場所・プロパティ","标题 · 属性":"タイトル · プロパティ","模板已更改，请重新选择。":"テンプレートが変更されました。選択し直してください。","属性值格式无效，请检查：{0}":"プロパティの値が無効です：{0}","认领模板":"テンプレートを取り込む","已复制到模板文件夹：{0}":"テンプレートフォルダにコピーしました：{0}","目录及子目录中的 Markdown 文件自动可用。认领模板会复制所选笔记，保留原文件。":"このフォルダとサブフォルダ内の Markdown ファイルをテンプレートとして使用できます。取り込み時はノートをコピーし、元のファイルを残します。","一键速记":"ワンタップでクイックノート","跳过表单，按默认模板在速记文件夹中创建并打开笔记。":"フォームを省略し、既定のテンプレートでクイックノートフォルダにノートを作成して開きます。"},"ko":{"## 今日回顾":"## 오늘의 리뷰","## 今日计划":"## 오늘의 계획","## 今日记录":"## 오늘의 기록","## 自动导航":"## 자동 탐색","## 说明":"## 설명","### 上级":"### 우수한","### 子目录":"### 하위 디렉터리","### 笔记":"### 메모","(库根目录)":"(라이브러리 루트 디렉터리)","1 秒":"1초","100 毫秒":"100밀리초","10月3日 · 12 项":"10월 3일 · 12개 항목","250 毫秒":"250밀리초","500 毫秒":"500밀리초","> 此区域由Mobile Home自动维护，请不要手动修改本节内容。":"> 이 영역은 모바일 내비게이터에 의해 자동으로 관리되므로 이 섹션의 내용을 수동으로 수정하지 마십시오.","Canvas · 无法读取画布，点击打开查看":"캔버스 · 캔버스를 읽을 수 없습니다. 열려면 클릭하세요.","Canvas · 画布较大，点击打开查看":"캔버스 · 캔버스가 더 큽니다. 클릭하면 열 수 있습니다.","Canvas · 画布预览加载中":"캔버스 · 캔버스 미리보기 로딩","Canvas 文件":"캔버스 파일","Home":"홈","Home 所在目录":"홈 디렉토리","Home 文件名":"홈 파일 이름","MD 文件":"MD 파일","MD 笔记":"MD 노트","Mobile Home":"Mobile Home","Mobile Home 设置":"모바일 네비게이터 설정","Mobile Home尚未初始化，请先运行“初始化当前库”。":"모바일 내비게이터가 아직 초기화되지 않았습니다. 먼저 \"현재 라이브러리 초기화\"를 실행하십시오.","PDF · {0} 页":"PDF · {0}페이지","PDF · 文件较大，点击打开阅读":"PDF · 파일이 큽니다. 클릭하여 열어서 읽으세요.","PDF · 暂时无法生成预览，点击打开阅读":"PDF · 일시적으로 미리보기를 생성할 수 없습니다. 클릭하여 열고 읽으세요.","PDF · 需要密码，点击打开阅读":"PDF · 비밀번호가 필요합니다. 열어서 읽으려면 클릭하세요.","PDF 文件":"PDF 파일","PDF 文档":"PDF 문서","UI 风格":"UI 스타일","[navigator-cards] 保存日历活动失败":"[navigator-cards] 캘린더 이벤트를 저장하지 못했습니다.","[navigator-cards] 保存阅读位置失败":"[네비게이터 카드] 읽는 위치를 저장하지 못했습니다.","[navigator-cards] 保存阅读记录失败":"[네비게이터 카드] 읽기 기록을 저장하지 못했습니다.","[navigator-cards] 工作台路径更新失败":"[navigator-cards] 워크벤치 경로 업데이트 실패","_node 子目录名":"_node 하위 디렉터리 이름","_node 子目录（新建笔记自动归集）":"_node 하위 디렉터리(새 메모가 자동으로 수집됨)","{0} 个文件":"{0} 파일","{0} 个较大或不可读取文件未计入":"{0} 크거나 읽을 수 없는 파일은 계산되지 않습니다.","{0} 文件":"{0} 파일","{0} 篇":"{0}개의 기사","{0} 篇 · {1} 个文件夹":"{0}개 ​​기사 · {1}개 폴더","{0} 篇笔记":"{0} 메모","{0} 篇笔记中的待办":"{0} 노트의 할 일","{0} 项":"{0}개 ​​항목","{0} 项 · {1} 文件夹":"{0}개 ​​항목 · {1}개 폴더","{0} 项{1}":"{0} 항목{1}","{0}{1}":"{0} {1}","{0}名称":"{0} 이름","{0}年{1}月{2}日 {3}:{4}":"{0} {1}월 {2}일 {3}:{4}","{0}操作":"{0} 작업","{0}标记":"{0} 표시","{0}筛选":"{0}(으)로 필터링","{0}，修改 {1} 个文件":"{0}, 수정된 {1} 파일","“{0}”已经在目标目录中，请选择其他目录。":"\"{0}\"은(는) 이미 대상 디렉터리에 있습니다. 다른 디렉터리를 선택하세요.","“{0}”是文件，不能作为保存文件夹。":"\"{0}\"은(는) 파일이므로 저장 폴더로 사용할 수 없습니다.","“{0}”正在处理，请稍后再试。":"\"{0}\"을(를) 처리 중입니다. 나중에 다시 시도해 주세요.","三种视图共用，默认铺满导航页。拖动滑条或点击按钮调整两侧留白。":"세 가지 보기가 공유되며 탐색 페이지는 기본적으로 덮여 있습니다. 슬라이더를 끌거나 버튼을 클릭하여 양쪽의 공백을 조정합니다.","上一级":"이전 레벨","上个月":"전달","上次位置":"마지막 위치","上移":"위로 이동","上级目录":"상위 디렉터리","下个月":"다음 달","下移":"아래로 이동","不含扩展名，默认 Home。":"확장자가 없으면 기본값은 Home입니다.","不含点，小写。例：excalidraw 会排除 .excalidraw.md / .excalidraw。":"점이 없고 소문자입니다. 예: excalidraw는 .excalidraw.md / .excalidraw를 제외합니다.","不支持的批量操作。":"지원되지 않는 일괄 작업입니다.","不等于":"같지 않음","不能单独复制或移动自动生成的导航页。":"자동으로 생성된 탐색 페이지는 개별적으로 복사하거나 이동할 수 없습니다.","不能将文件夹复制或移入自身或它的子文件夹。":"폴더는 폴더 자체 또는 하위 폴더로 복사하거나 이동할 수 없습니다.","不能将文件夹移入自身或它的子文件夹。":"폴더는 폴더 자체 또는 하위 폴더로 이동할 수 없습니다.","个 Canvas":"캔버스","个 PDF":"PDF","中":"가운데","主页":"홈","主页路径保存失败：{0}":"홈페이지 경로를 저장하지 못했습니다: {0}","仅当从普通笔记中通过 [[xxx]] 创建新笔记时，才会将新笔记移动到当前目录的 _node。从导航页或文件浏览器创建的笔记保持在原目录，便于作为一级笔记使用。":"일반 노트에서 [[xxx]]를 통해 새 노트를 생성하는 경우에만 새 노트가 현재 디렉터리의 _node로 이동됩니다. 탐색 페이지나 파일 브라우저에서 생성된 메모는 첫 번째 수준 메모로 쉽게 사용할 수 있도록 원래 디렉터리에 유지됩니다.","仅配置{0}。":"{0}만 구성하세요.","今天":"오늘","从这里或左侧首页图标进入文件夹卡片。":"여기에서 또는 왼쪽 홈 페이지 아이콘에서 폴더 카드를 입력하세요.","任一标签":"태그 중 하나","任一符合":"하나라도 일치","任务":"일","任务已在其他地方修改，请刷新后再试。":"작업이 다른 곳에서 수정되었습니다. 새로고침하고 다시 시도하세요.","任务来源已不存在。":"퀘스트 소스가 더 이상 존재하지 않습니다.","任务来源已不存在或被隐藏。":"퀘스트 소스가 더 이상 존재하지 않거나 숨겨져 있습니다.","任意层级的目录名匹配，大小写不敏感。":"모든 수준의 디렉터리 이름은 일치하며 대소문자를 구분하지 않습니다.","位置 · 属性":"위치·부동산","位置：{0}":"위치: {0}","使用导航页作为默认主页":"탐색 페이지를 기본 홈 페이지로 사용","例如：进行中的项目":"예: 진행 중인 프로젝트","侧边栏 Home 图标":"사이드바 홈 아이콘","保存":"저장","保存位置与导航页冲突，请更换文件夹。":"저장 위치가 탐색 페이지와 충돌합니다. 폴더를 변경하세요.","保存位置已有同名文件夹。":"저장 위치에 이미 같은 이름의 폴더가 있습니다.","保存修改":"변경사항 저장","保存失败：{0}":"저장 실패: {0}","保存工作区快照":"작업공간 스냅샷 저장","保存并查看":"저장하고 보기","保存文件类型失败：{0}":"파일 형식을 저장하지 못했습니다: {0}","保存标签、状态等筛选条件，像文件夹一样打开":"태그, 상태 등의 필터를 저장하고 폴더처럼 열어보세요","修改文件数":"수정된 파일 수","修改时间":"수정 날짜","倒序 / 新到旧":"역순 / 최신 항목부터 오래된 항목 순","入口名称（选填）":"항목 이름(선택 사항)","入口图标":"입구 아이콘","全不选":"없음을 선택하세요","全选":"모두 선택","全部可见文件":"보이는 모든 파일","全部文件":"모든 파일","全部标签":"모든 태그","全部符合":"모두 일치","全量重建导航页":"탐색 페이지를 완전히 다시 빌드합니다.","共 {0} 项，显示前 80 项；继续输入可缩小范围。":"총 {0}개 항목, 처음 80개 항목 표시 범위를 좁히려면 계속 입력하세요.","关闭":"닫기","关闭后隐藏没有可浏览文件的目录；包含子目录中的文件，按当前文件类型和隐藏规则计数。":"닫을 때 탐색 가능한 파일이 없는 디렉토리를 숨깁니다. 현재 파일 형식 및 숨기기 규칙에 따라 계산된 하위 디렉터리의 파일을 포함합니다.","关闭搜索":"검색 닫기","写日记":"일기를 쓰다","分类导航":"카테고리 탐색","列表":"목록","列表视图":"목록 보기","创建":"만들다","创建位置":"위치 생성","创建时间":"만든 날짜","初始化":"초기화","初始化后，当目录里没有同名导航页时，自动创建插件托管的导航页。":"초기화 후 디렉토리에 동일한 이름의 탐색 페이지가 없으면 플러그인에서 호스팅하는 탐색 페이지가 자동으로 생성됩니다.","初始化当前库":"현재 라이브러리 초기화","删除":"삭제","删除…":"삭제…","删除全部导航页":"모든 탐색 페이지 삭제","删除全部导航页…":"모든 탐색 페이지 삭제…","删除全部导航页（移至回收站）":"모든 탐색 페이지 삭제(휴지통으로 이동)","删除属性":"속성 삭제","删除文件":"파일 삭제","删除筛选文件夹":"필터 폴더 삭제","刷新":"새로 고치다","勾选并点亮的类型会显示，未选中的类型隐藏。默认仅显示 Markdown、Canvas 和 PDF。":"체크된 유형과 점등된 유형이 표시되고, 선택되지 않은 유형은 숨겨집니다. 기본적으로 Markdown, Canvas 및 PDF만 표시됩니다.","包含":"포함하다","包含 Home 和孤立导航页。移至 .trash 后暂停自动生成，不删除普通笔记。":"홈 및 고아 탐색 페이지가 포함되어 있습니다. .trash로 이동한 후 자동 생성을 일시 중지하고 일반 메모를 삭제하지 않습니다.","包含子目录":"하위 디렉터리가 포함되어 있습니다.","匹配文件名（不含扩展），大小写不敏感。":"파일 이름(확장자 제외)과 일치하며 대소문자를 구분하지 않습니다.","匹配方式":"매칭 방법","卡片":"카드","卡片与文件列表":"카드 및 파일 목록","卡片视图":"카드 보기","卡片视图大小":"카드 보기 크기","历史记录来自已有编辑记录及文件最后修改日期；此后每天的修改会持续记录。同一天同一文件只计一次。":"내역 기록은 기존 편집 기록과 파일의 마지막 수정 날짜에서 나옵니다. 이후의 일일 수정사항은 계속해서 기록됩니다. 같은 날 같은 파일은 한 번만 카운트됩니다.","双色":"두 가지 색상","取消":"취소","取消置顶笔记":"고정된 메모 취소","取消置顶该目录":"이 디렉터리 고정 해제","取消颜色筛选":"컬러 필터 취소","叠层":"쌓인","可以在这里写目录说明、项目背景、常用链接。插件不会修改本节内容。":"여기에 디렉토리 설명, 프로젝트 배경, 공통 링크를 작성할 수 있습니다. 플러그인은 이 섹션의 내용을 수정하지 않습니다.","名称":"이름","名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。":"이름에는 / \\ : * ?를 포함할 수 없습니다. \" < > | 또는 . 또는 ..이거나 마침표로 끝납니다.","名称不能包含路径或特殊字符。":"이름에는 경로나 특수 문자를 포함할 수 없습니다.","启动 Obsidian 和点击加号新建标签页时，打开导航首页。默认开启。":"Obsidian을 실행하고 더하기 기호를 클릭하여 새 탭을 생성하면 탐색 홈페이지가 열립니다. 기본적으로 활성화되어 있습니다.","启用 _node 自动归集":"_node 자동 수집 활성화","固定展示继续阅读、待办、标签和笔记库统计，自动适配窄屏和宽屏。关闭后恢复文件夹首页。":"계속 읽기, 할 일, 태그 및 노트 라이브러리 통계 표시가 좁고 넓은 화면에 자동으로 적용되도록 수정되었습니다. 폴더를 닫은 후 폴더 홈페이지를 복원하세요.","固定工作台":"고정 대시보드","图标":"아이콘","图标视图":"아이콘 보기","图标视图大小":"아이콘 보기 크기","图标颜色":"아이콘 색상","图标颜色保存失败：{0}":"아이콘 색상을 저장하지 못했습니다: {0}","圆润":"부드러운","在 console 打印 [moc-nav] 日志。":"[moc-nav] 로그를 콘솔에 인쇄합니다.","在 ribbon 显示 Home 按钮，点击新标签页打开 Home.md。":"리본에 홈 버튼을 표시하고 새 탭을 클릭하여 Home.md를 엽니다.","在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。":"아이콘 또는 미리보기 썸네일의 오른쪽 상단에 점 3개 수직 버튼을 배치하고 클릭하여 작업 메뉴를 엽니다. 길게 누르는 작업의 불편함을 피하기 위해 iOS 및 iPad에서는 이 기능을 켜는 것이 좋습니다.","在左侧工具栏显示首页入口，点击在当前标签页打开导航首页。":"왼쪽 툴바에 홈페이지 입구가 표시되며, 클릭하면 현재 탭에서 네비게이션 홈페이지가 열립니다.","在文件列表中显示各文件夹的导航页；关闭则隐藏，包括主页导航文件。":"파일 목록에 있는 각 폴더의 탐색 페이지를 표시합니다. 홈페이지 탐색 파일을 포함하여 숨기려면 이 기능을 끄세요.","在新标签页后台打开":"새 탭에서 백그라운드로 열기","在每个目录下用于归集新笔记的子目录名。留空则使用 _node。改名前会保留旧目录。":"새 메모를 수집하는 데 사용되는 각 디렉터리 아래의 하위 디렉터리 이름입니다. _node를 사용하려면 비워 두세요. 이름을 바꾸기 전에 이전 디렉토리는 유지됩니다.","在笔记中添加 #标签，让想法有迹可循。":"아이디어를 추적하려면 노트에 #태그를 추가하세요.","复制":"복사","复制到":"복사 위치","复制已完成，但颜色标记保存失败：{0}":"복사가 완료되었지만 색상 표시 저장에 실패했습니다: {0}","多选":"객관식","大":"큰","始终显示":"항상 보여줘","始终隐藏":"항상 숨겨졌어","完成：{0}":"완료됨: {0}","实时更新等待时间":"실시간 업데이트 대기 시간","宽一点":"더 넓어짐","宽度未保存：{0}":"저장되지 않은 너비: {0}","对应插件未启用或命令已不存在，请重新配置入口。":"해당 플러그인이 활성화되지 않았거나 명령이 더 이상 존재하지 않습니다. 항목을 다시 구성하십시오.","导航工具栏":"탐색 도구 모음","导航搜索":"내비게이션 검색","导航显示失败：{0}":"탐색 표시 실패: {0}","导航更新失败：{0}":"내비게이션 업데이트 실패: {0}","导航自动更新":"내비게이션이 자동으로 업데이트되었습니다.","导航设置":"탐색 설정","导航页中的自写说明也会一并移入回收站。普通笔记和备份文件不会删除，自动生成会暂停。再次点击“生成导航页”可以重新建立导航。":"탐색 페이지에서 직접 작성한 설명도 휴지통으로 이동됩니다. 일반 메모와 백업 파일은 삭제되지 않으며, 자동 생성이 일시 중지됩니다. 탐색을 다시 설정하려면 \"탐색 페이지 생성\"을 다시 클릭하십시오.","导航页名称冲突过多。":"탐색 페이지 이름 충돌이 너무 많습니다.","导航页名称冲突过多，请先整理目标目录。":"탐색 페이지 이름에 충돌이 너무 많습니다. 먼저 대상 디렉터리를 정렬해 주세요.","导航页管理":"탐색 페이지 관리","导航页自动维护":"탐색 페이지 자동 유지 관리","导航页重名过多，请调整已有文件名。":"탐색 페이지에 중복된 이름이 너무 많습니다. 기존 파일 이름을 조정하세요.","将 {0} 项移入笔记库的 .trash 回收站。所选文件夹及其内容会一起移入。":"항목 {0}개를 보관함의 .trash 폴더로 옮깁니다. 선택한 폴더는 내용과 함께 옮깁니다.","将 {0} 移入笔记库的 .trash 回收站。":"{0}을(를) 노트 라이브러리의 .trash 휴지통으로 이동하세요.","将 {0} 篇由插件生成的导航页（含 Home）移到 Obsidian 的 .trash 回收站。":"플러그인에 의해 생성된 {0} 탐색 페이지(홈 포함)를 Obsidian의 .trash 휴지통으로 이동합니다.","将“{0}”移入回收站，只删除筛选页面，匹配到的笔记会保留。":"\"{0}\"을(를) 휴지통으로 이동하면 필터링된 페이지만 삭제되고 일치하는 메모는 유지됩니다.","将移动到回收站 {count} 个孤立导航页：\n{preview}\n\n是否继续？":"연결되지 않은 탐색 페이지 {count}개를 휴지통으로 옮깁니다.\n{preview}\n\n계속하시겠습니까?","小":"작은","尚未添加，可通过搜索选择。":"아직 추가되지 않았으며 검색을 통해 선택할 수 있습니다.","展开上级目录":"상위 디렉터리 확장","属性值":"속성 값","属性名":"속성 이름","属性名重复，请合并后再创建。":"속성 이름이 중복되었습니다. 병합한 후 다시 생성하세요.","属性用于新日记；当天已有日记时直接打开，保留原有内容和属性。":"속성은 새 일기에 사용됩니다. 그날의 일기가 있으면 직접 열어서 원래 내용과 속성을 유지하세요.","工作区快照保存失败，请查看控制台日志。":"작업공간 스냅샷을 저장하지 못했습니다. 콘솔 로그를 확인하세요.","工作区快照已保存。":"작업공간 스냅샷이 저장되었습니다.","工作台":"대시보드","已{0}为 {1}，保留文件夹导航页。":"{0}은(는) {1}로 변환되었으며 폴더 탐색 페이지는 그대로 유지됩니다.","已创建，但导航更新失败：{0}":"생성되었으나 탐색 업데이트에 실패했습니다: {0}","已删除 {0} 篇；其余导航页保留。删除失败：{1}":"{0}개의 기사가 삭제되었습니다. 나머지 탐색 페이지는 그대로 유지됩니다. 삭제 실패: {1}","已取消置顶":"고정 해제됨","已取消置顶 {count} 个目录页。":"{count}개의 디렉터리 페이지가 고정 해제되었습니다.","已处理 {mocCount} 个导航页和 Home（新建 {createdCount}，备份 {backupCount}）":"{mocCount} 탐색 페이지 및 홈 처리됨(새 {createdCount}, 백업 {backupCount})","已完成 {0}/{1} 项：{2}。请检查目标目录后再处理剩余项目。":"완료된 {0}/{1} 항목: {2}. 나머지 항목을 처리하기 전에 대상 디렉터리를 확인하십시오.","已将 {0} 篇导航页移至 .trash，自动生成已暂停。":"{0} 탐색 페이지가 .trash로 이동되었으며 자동 생성이 일시 중지되었습니다.","已有同名筛选文件夹，请换一个名称。":"동일한 이름의 필터 폴더가 이미 존재합니다. 이름을 변경하세요.","已有标签":"이미 태그됨","已有状态":"이미 상태임","已移动到回收站 {count} 个孤立导航页。":"{count}개의 분리된 탐색 페이지가 휴지통으로 이동되었습니다.","已移动，保留文件夹导航页，笔记命名为 {0}":"이동됨, 폴더 탐색 페이지 유지, 이름이 {0}인 메모","已置顶 {count} 个目录页。":"{count} 디렉터리 페이지가 고정되었습니다.","已置顶到工作台":"작업대에 고정됨","已置顶到常用目录":"자주 사용하는 디렉토리에 고정됨","已设置":"이미 설정됨","已移至回收站 {0}/{1} 项：{2}":"항목 {1}개 중 {0}개를 휴지통으로 옮겼습니다: {2}","已选 {0} 项":"{0}개 ​​항목이 선택됨","已选择 {0} 个项目":"{0}개 ​​항목이 선택됨","布局":"공들여 나열한 것","常用目录":"일반적으로 사용되는 디렉토리","平面":"평평한","库内相对路径；可选择已有文件夹，也可输入新路径，首次保存时自动创建。留空表示库根目录。":"라이브러리 내의 상대 경로입니다. 기존 폴더를 선택하거나 처음 저장할 때 자동으로 생성되는 새 경로를 입력할 수 있습니다. 라이브러리 루트 디렉토리를 나타내려면 공백으로 두십시오.","库根目录":"라이브러리 루트 디렉터리","底栏最后一个按钮":"하단 표시줄의 마지막 버튼","开启后扫描器会跳过名为 _node 的子目录，里面的笔记不会出现在父目录导航页的直接笔记中；关闭则会列出。":"켜져 있으면 스캐너는 _node라는 하위 디렉터리를 건너뛰고 거기에 있는 메모는 상위 디렉터리 탐색 페이지의 직접 메모에 표시되지 않습니다. 꺼져 있으면 목록에 표시됩니다.","当前文件夹已不存在，或不能移动根目录。":"현재 폴더가 더 이상 존재하지 않거나 루트 디렉터리를 이동할 수 없습니다.","当前文件夹已不存在，或不能重命名根目录。":"현재 폴더가 더 이상 존재하지 않거나 루트 디렉터리의 이름을 바꿀 수 없습니다.","当前文件夹已不存在，请先刷新导航。":"현재 폴더가 더 이상 존재하지 않습니다. 먼저 탐색을 새로 고치십시오.","当前版本 {0}":"현재 버전 {0}","当前目录已存在同名文件或文件夹，请换一个名称。":"현재 디렉터리에 같은 이름의 파일이나 폴더가 이미 존재합니다. 이름을 변경해 주세요.","当前目标文件夹已不存在或已隐藏，请重新选择。":"현재 대상 폴더가 더 이상 존재하지 않거나 숨겨져 있습니다. 다시 선택하십시오.","当前筛选条件":"현재 필터","待办清单":"할 일 목록","待读队列":"대기열 읽기","快捷入口":"빠른 입력","快捷入口自定义":"빠른 입력 사용자 정의","快捷筛选":"빠른 필터","恢复上次工作区":"마지막 작업공간 복원","恢复文件目录侧栏":"파일 디렉터리 사이드바 복원","恢复默认":"기본값 복원","我的笔记 · Reading Notes":"내 노트 · 독서 노트","所有":"모두","所有文件":"모든 파일","所有文件夹":"모든 폴더","所有颜色标记":"모든 색상 마커","所选日期修改的文件":"선택한 날짜에 수정된 파일","所选日期的文件列表":"선택한 날짜의 파일 목록","手机小／中／大分别每行显示 4／3／2 个项目，也可在导航页的“显示”菜单调整；列表视图不受影响。":"소형/중형/대형 휴대폰은 각각 한 줄에 4/3/2개의 항목을 표시합니다. 이는 탐색 페이지의 \"디스플레이\" 메뉴에서도 조정할 수 있습니다. 목록 보기는 영향을 받지 않습니다.","打开 Home":"오픈 홈","打开 Home 失败。":"홈을 열지 못했습니다.","打开Mobile Home":"모바일 네비게이터 열기","打开{0}":"{0} 열기","打开今日日记":"오늘의 일기를 열어보세요","打开失败：{0}":"열기 실패: {0}","打开导航":"탐색 열기","打开导航失败：{0}":"탐색을 열지 못했습니다: {0}","打开插件设置":"플러그인 설정 열기","打开文件失败：{0}":"파일을 열지 못했습니다: {0}","打开文件夹：{0}":"폴더 열기: {0}","打开来源":"오픈 소스","打开模板页面":"템플릿 페이지 열기","打开目标文件夹：{0}":"대상 폴더 열기: {0}","打开笔记或资料后，从这里接着读。":"메모나 정보를 연 후 여기부터 계속 읽으세요.","打开笔记：{0}":"메모 열기: {0}","扫描全库重建所有导航页与 Home。会覆盖现有托管内容。":"전체 데이터베이스를 스캔하고 모든 탐색 페이지와 홈을 다시 구축합니다. 기존 호스팅 콘텐츠를 덮어씁니다.","批量{0}":"일괄 {0}","批量操作":"일괄 작업","找到 {0} 篇笔记":"{0}개의 메모를 찾았습니다.","把 _node 排除出导航页扫描":"탐색 페이지 스캔에서 _node 제외","把目录页固定在目录最上方":"목차 페이지를 목차 상단에 고정합니다.","拖动滑条或点击刻度，调整名称、日期、预览和工具栏文字。三种视图均生效，默认 100%。":"슬라이더를 끌거나 눈금을 클릭하여 이름, 날짜, 미리보기 및 도구 모음 텍스트를 조정합니다. 세 가지 보기가 모두 유효하며 기본값은 100%입니다.","按已保存的条件查看笔记":"저장된 기준으로 메모 보기","按当前可浏览的笔记、PDF 和 Canvas 统计":"현재 볼 수 있는 노트, PDF 및 캔버스별 통계","排序":"정렬","排除扩展名":"확장자 제외","排除文件名（basename）":"파일 이름 제외(기본 이름)","排除目录名（任意层级）":"디렉터리 이름 제외(모든 수준)","排除目录（路径前缀）":"디렉터리 제외(경로 접두사)","排除规则":"제외 규칙","插件快捷入口":"플러그인 빠른 입력","插件版本":"플러그인 버전","搜索":"검색","搜索全部文件":"모든 파일 검색","搜索命令":"검색 명령","搜索失败：{0}":"검색 실패: {0}","搜索已启用插件的命令名称或 ID。禁用或卸载后入口显示为不可用。":"활성화된 플러그인의 명령 이름이나 ID를 검색하세요. 포털을 비활성화하거나 제거한 후에는 사용할 수 없는 것으로 나타납니다.","搜索已有标签":"기존 태그 검색","搜索已有状态":"기존현황 검색","搜索并添加命令":"명령 검색 및 추가","搜索并添加目录":"디렉토리 검색 및 추가","搜索并添加笔记":"메모 검색 및 추가","搜索当前文件夹":"현재 폴더 검색","搜索所有可见文件夹":"보이는 모든 폴더 검색","搜索日记模板":"일기 템플릿 검색","搜索标签笔记":"태그된 노트 검색","搜索目录":"카탈로그 검색","搜索目标文件夹":"검색 대상 폴더","搜索笔记":"노트 검색","搜索笔记名称或路径":"노트 이름 또는 경로 검색","搜索筛选结果":"검색 필터 결과","操作":"작동하다","操作失败：{0}":"작업 실패: {0}","支持开发":"개발 지원","收藏":"즐겨찾기","收藏的文件夹":"즐겨찾는 폴더","收起新建菜单":"새 메뉴 닫기","整个笔记库":"전체 노트 라이브러리","文件":"문서","文件修改日历":"파일 수정 달력","文件分类":"파일 분류","文件变化后合并更新。默认 250 毫秒；连续操作会排队，避免同时写入。":"파일 변경 후 업데이트를 병합합니다. 기본값은 250밀리초입니다. 동시 쓰기를 방지하기 위해 연속 작업이 대기열에 추가됩니다.","文件变更时自动重建":"파일이 변경되면 자동으로 다시 빌드","文件名与目录导航页同名，请更换保存文件夹。":"파일 이름은 디렉터리 탐색 페이지의 이름과 동일합니다. 저장폴더를 바꿔주세요.","文件名为 YYYY-MM-DD.md；当天已有日记直接继续写，否则按模板新建。":"파일 이름은 YYYY-MM-DD.md입니다. 그날의 일기가 이미 있다면 계속해서 직접 작성하고, 그렇지 않으면 템플릿에 따라 새 일기를 만드세요.","文件名：{0}.md":"파일 이름: {0}.md","文件夹":"접는 사람","文件夹名称":"폴더 이름","文件夹图标":"폴더 아이콘","文件夹图标样式":"폴더 아이콘 스타일","文件夹图标：{0}":"폴더 아이콘: {0}","文件夹已不存在。":"폴더가 더 이상 존재하지 않습니다.","文件夹已经在这个位置。":"폴더가 이미 이 위치에 있습니다.","文件夹路径":"폴더 경로","文件夹颜色":"폴더 색상","文件夹：{0}":"폴더: {0}","文件已不存在，请刷新导航。":"파일이 더 이상 존재하지 않습니다. 탐색을 새로 고치십시오.","文件已不存在，请刷新日历。":"파일이 더 이상 존재하지 않습니다. 캘린더를 새로 고치세요.","文件已经在这个文件夹中。":"파일이 이미 이 폴더에 있습니다.","文件或文件夹已不存在。":"파일이나 폴더가 더 이상 존재하지 않습니다.","文件操作":"파일 작업","文件操作已完成，但导航更新失败：{0}":"파일 작업이 완료되었지만 탐색 업데이트에 실패했습니다: {0}","文件类型":"파일 형식","文件：{0}":"파일: {0}","文字大小":"텍스트 크기","文字大小保存失败：{0}":"텍스트 크기 저장 실패: {0}","文字大小刻度":"텍스트 크기 척도","文字大小实时预览":"텍스트 크기 실시간 미리보기","文字大小：{0}%":"텍스트 크기: {0}%","新 → 旧":"새로운 → 오래된","新到旧":"새로운 것부터 오래된 것까지","新建":"새로운","新建{0}":"새로운 {0}","新建快捷操作":"새 바로가기 동작 만들기","新建文件夹":"새 폴더","新建日记":"새 일지","新建日记时使用；支持 {{date}}、{{time}}、{{weekday}}。当天文件已存在时只打开，不改写内容。":"새 일지를 만들 때 사용합니다. {{date}}, {{time}}, {{weekday}}를 지원합니다. 오늘 파일이 있으면 내용을 덮어쓰지 않고 엽니다.","新建笔记":"새 노트","新建筛选文件夹":"새 필터 폴더","新建速记":"새 빠른 노트","方格资料柜":"체크 무늬 정보 캐비닛","无框画廊":"프레임리스 갤러리","无法创建这种类型。":"이 유형은 생성할 수 없습니다.","无法备份同名笔记，已保留原文件：{0}":"동일한 이름의 메모를 백업할 수 없습니다. 원본 파일은 그대로 유지됩니다: {0}","无法显示确认框，已取消清理。":"확인 상자를 표시할 수 없어 정리가 취소되었습니다.","无法显示确认框，已取消重新初始化。":"확인 상자를 표시할 수 없어 재초기화가 취소되었습니다.","无法读取预览":"미리보기를 읽을 수 없습니다.","日历":"달력","日记":"일지","日记与模板不能使用同一路径，请更换日记目录。":"다이어리와 템플릿은 동일한 경로를 사용할 수 없습니다. 일기장 디렉토리를 바꿔주세요.","日记与速记":"일지 및 빠른 노트","日记保存文件夹":"일기 저장 폴더","日记模板":"일기장 템플릿","日记模板已不存在，请在设置中重新选择或打开模板。":"일기 템플릿이 더 이상 존재하지 않습니다. 설정에서 템플릿을 다시 선택하거나 열어주세요.","旧 → 新":"오래된 → 새로운","显示":"표시","显示 0 项文件夹":"폴더 0개 표시 중","显示文件和文件夹操作按钮":"파일 및 폴더 작업 버튼 표시","显示文件夹导航 Markdown":"폴더 탐색 마크다운 표시","显示方式":"보기 방식","显示的文件类型":"표시된 파일 형식","显示设置":"디스플레이 설정","显示设置保存失败：{0}":"디스플레이 설정을 저장하지 못했습니다: {0}","暂无已有标签":"아직 기존 태그가 없습니다.","暂无已有状态":"기존 상태 없음","暂无正文":"아직 문자가 없습니다","暂时没有未完成的待办，留点时间给自己。":"아직 끝나지 않은 할 일이 없습니다. 잠시 시간을 내시기 바랍니다.","暖纸":"따뜻한 종이","更多条件":"추가 조건","更多选项":"추가 옵션","更改后重新启用插件或重启 Obsidian 即可生效。":"변경 사항을 적용하려면 플러그인을 다시 활성화하거나 Obsidian을 다시 시작하세요.","更新导航页":"탐색 페이지 업데이트","最近":"최근의","最近一个月":"전달","最近一个月没有修改的文件":"지난달에 수정되지 않은 파일","最近一周":"지난주","最近三天":"지난 3일","最近编辑":"최근 수정됨","未发现孤立导航页。":"고아 탐색 페이지를 찾을 수 없습니다.","未填写属性，直接创建笔记。":"속성을 입력하지 않으면 메모가 바로 생성됩니다.","未知导航分类。":"알 수 없는 탐색 카테고리입니다.","未设置":"설정되지 않음","本周新增":"이번주 새로운","柔光":"부드러운 빛","柔和圆润":"부드럽고 둥글다","柔紫":"부드러운 보라색","查看全部":"모두 보기","查看属性预览":"속성 미리보기 보기","标签":"태그","标签匹配":"태그 매칭","标签漫游":"태그 로밍","标签笔记列表":"태그노트 목록","标签请使用文字、数字、下划线、短横线或 /，不能只有数字。":"라벨에는 숫자만 사용하지 말고 텍스트, 숫자, 밑줄, 대시 또는 /를 사용하세요.","标签：#{0}":"태그: #{0}","标题不能包含路径或特殊字符。":"제목에는 경로나 특수 문자를 포함할 수 없습니다.","标题最多 100 个字符。":"제목은 최대 100자까지 가능합니다.","根目录":"루트 디렉터리","模板的 YAML 属性格式无效，请修正模板后创建。":"템플릿의 YAML 속성 형식이 잘못되었습니다. 템플릿을 수정하여 작성해 주세요.","模板重名过多，请先选择已有模板。":"동일한 이름의 템플릿이 너무 많습니다. 먼저 기존 템플릿을 선택하세요.","正在保存速记，请稍候。":"단축어를 저장 중입니다. 잠시 기다려 주세요.","此目录没有可选的子文件夹":"이 디렉터리에는 선택적 하위 폴더가 없습니다.","每次写完导航页后调用文件浏览器的置顶接口，使其显示在所属目录列表的最上方。关闭则不强制置顶。使用 Obsidian 私有 API，少数版本可能失效。":"각 탐색 페이지가 작성된 후 파일 브라우저의 최상위 인터페이스를 호출하여 디렉토리 목록 상단에 표시합니다. 닫혀 있으면 강제로 위로 올라가지 않습니다. Obsidian 비공개 API를 사용하면 일부 버전이 작동하지 않을 수 있습니다.","每行一个相对库根目录的路径，包含子目录。例如 Daily/2024 会排除 Daily/2024 及以下。":"각 줄에는 하위 디렉터리를 포함하여 라이브러리 루트 디렉터리에 대한 상대 경로가 포함되어 있습니다. 예를 들어 Daily/2024는 Daily/2024 이하를 제외합니다.","没有匹配的已有标签":"일치하는 기존 태그가 없습니다.","没有匹配的已有状态":"일치하는 기존 상태가 없습니다.","没有匹配的文件夹":"일치하는 폴더가 없습니다.","没有匹配的文件夹或笔记":"일치하는 폴더나 메모가 없습니다.","没有匹配的笔记。":"일치하는 메모가 없습니다.","没有匹配的结果":"일치하는 결과가 없습니다","没有插件托管的导航页可删除。":"플러그인 없이 호스팅된 탐색 페이지는 삭제할 수 있습니다.","没有符合筛选条件的内容":"필터 기준과 일치하는 콘텐츠가 없습니다.","浏览与整理你的资料":"정보 탐색 및 정리","浏览区域宽度":"영역 너비 찾아보기","浏览文件、收藏与已保存的筛选文件夹":"파일, 컬렉션 및 저장된 필터 폴더 찾아보기","浏览视图":"찾아보기 보기","浮动（跟随 Obsidian）":"플로트(흑요석을 따름)","添加属性":"속성 추가","清理孤立导航页":"고아 탐색 페이지 정리","清除颜色标记":"클리어 컬러 마커","状态":"상태","状态 status":"상태","状态匹配":"상태 일치","独立选择雾绿、柔紫、暖纸、雾蓝或跟随 Obsidian；自动适配浅色与深色，不改变布局和卡片形状。":"안개 녹색, 부드러운 보라색, 따뜻한 종이, 안개 파란색을 독립적으로 선택하거나 흑요석을 따르십시오. 레이아웃과 카드 모양을 변경하지 않고도 밝은 색상과 어두운 색상을 자동으로 조정합니다.","玻璃":"유리","生成导航页":"탐색 페이지 생성","用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。":"플러그인 호스팅을 위한 디렉토리 페이지를 생성하는 데 사용됩니다. {{navigator}}를 포함해야 합니다. 플러그인은 자동 탐색 영역만 업데이트합니다.","用模板重新生成":"템플릿으로 재생성","界面语言":"인터페이스 언어","监听库内文件事件，自动重建受影响的导航页。":"라이브러리의 파일 이벤트를 모니터링하고 영향을 받은 탐색 페이지를 자동으로 다시 빌드합니다.","目录":"목차","目录快捷导航":"디렉토리 빠른 탐색","目录页模板":"콘텐츠 페이지 템플릿","目录页模板必须包含 {{navigator}}。":"콘텐츠 페이지 템플릿에는 {{navigator}}가 포함되어야 합니다.","目标文件夹已不存在。":"대상 폴더가 더 이상 존재하지 않습니다.","目标文件夹路径":"대상 폴더 경로","目标目录已有“{0}”，请选择其他目录。":"대상 디렉터리에 이미 \"{0}\"이(가) 있습니다. 다른 디렉터리를 선택하십시오.","目标目录已有同名文件或文件夹，请选择其他目录。":"대상 디렉터리에 동일한 이름의 파일이나 폴더가 이미 있습니다. 다른 디렉토리를 선택하십시오.","目标目录已有同名文件，无法移动。请先重命名或选择其他目录。":"대상 디렉터리에 동일한 이름의 파일이 이미 있으므로 이동할 수 없습니다. 먼저 이름을 바꾸거나 다른 디렉터리를 선택하세요.","相对库根目录，留空表示根目录。":"라이브러리 루트 디렉터리와 관련하여 루트 디렉터리를 나타내려면 공백으로 둡니다.","看板":"칸반","确认":"확인하다","移入回收站":"휴지통으로 이동","移动":"이동하다","移动到":"이동하다","移动到…":"다음으로 이동…","移动文件":"파일 이동","移动文件夹":"폴더 이동","移至回收站":"휴지통으로 이동","移除":"제거하다","窄一点":"더 좁아지다","立体":"입체적인","立即保存":"지금 저장","立即全量重建":"즉시 전체 재구축","笔记":"메모","笔记和文件夹在当前标签页打开；进入首页后清空该标签页的浏览历史。":"메모와 폴더는 현재 탭에서 열립니다. 홈페이지에 들어간 후 해당 탭의 검색 기록을 지웁니다.","笔记属性":"노트 속성","笔记库统计":"데이터베이스 통계 참고","笔记或目录已不存在。":"메모나 목차가 더 이상 존재하지 않습니다.","第 {0} 页":"페이지 {0}","等于":"동일한","筛选":"필터","筛选 MD 的 filter JSON 无效，请修正后重试":"MD 필터링을 위한 필터 JSON이 잘못되었습니다. 수정하고 다시 시도하세요.","筛选 MD 缺少 filter 条件":"필터 MD 누락 필터 조건","筛选文件夹":"필터 폴더","筛选条件格式有误":"필터 형식이 잘못되었습니다.","筛选范围更新失败：{0}":"필터 범위 업데이트 실패: {0}","筛选页面名称冲突过多":"필터 페이지 이름 충돌이 너무 많습니다.","筛选页面已不存在。":"필터 페이지가 더 이상 존재하지 않습니다.","筛选页面已不存在或格式已变化，未覆盖":"필터 페이지가 더 이상 존재하지 않거나 형식이 변경되어 다루어지지 않습니다.","筛选页面格式无效":"필터 페이지 형식이 잘못되었습니다.","筛选：{0}":"필터: {0}","管理":"관리하다","篇笔记":"메모","红色":"빨간색","红色标记":"빨간색 표시","纸页书架":"종이 책장","线框":"와이어프레임","经典布局":"클래식 레이아웃","继续阅读":"계속 읽기","继续阅读：{0}":"계속 읽기: {0}","编辑筛选":"필터 편집","编辑筛选 ":"필터 편집","编辑筛选文件夹":"필터 폴더 편집","缺少设置项：{0}":"설정 누락: {0}","置顶笔记":"고정된 노트","置顶该目录":"이 디렉토리를 상단에 고정하세요.","自动保存工作区快照，并在重新打开 Obsidian 时恢复上次关闭前打开的标签页和窗口布局。":"작업 공간의 스냅샷을 자동으로 저장하고 Obsidian을 다시 열었을 때 열려 있던 탭과 창의 레이아웃을 복원합니다.","自动创建缺失的导航页":"누락된 탐색 페이지를 자동으로 생성","自动化":"자동화","自动隐藏任意层级的 attachments、Attachments、attachment 和 attenments 文件夹及其中的内容。默认开启。":"모든 수준에서 첨부 파일, 첨부 파일, 참석 폴더 및 해당 콘텐츠를 자동으로 숨깁니다. 기본적으로 활성화되어 있습니다.","自动隐藏任意层级的 webviews 工具数据目录及其中的内容，名称不区分大小写。默认开启。":"모든 수준에서 webviews 도구 데이터 디렉터리와 해당 콘텐츠를 자동으로 숨깁니다. 이름은 대소문자를 구분하지 않습니다. 기본적으로 활성화되어 있습니다.","自定义工作台":"맞춤형 작업대","自定义排除":"맞춤 제외","自定义颜色":"맞춤 색상","范围":"범위","范围 · 属性 · 链接":"범위 · 속성 · 링크","蓝色":"파란색","蓝色标记":"블루 마크","行为":"행동","记录想法，整理知识，随时回顾。":"언제든지 아이디어를 기록하고, 지식을 정리하고, 검토할 수 있습니다.","设置分类":"설정 범주","设置未保存：{0}":"설정이 저장되지 않았습니다: {0}","该文件夹正在处理，请稍后再试。":"폴더를 처리하는 중입니다. 나중에 다시 시도해 주세요.","该文件正在处理，请稍后再试。":"파일을 처리하는 중입니다. 나중에 다시 시도해 주세요.","请使用库内相对路径，例如 日记/2026；不能包含 .. 或特殊字符。":"일기/2026과 같은 라이브러리 내의 상대 경로를 사용하십시오. .. 또는 특수 문자를 포함할 수 없습니다.","请先在Mobile Home设置中点击“初始化导航页”。":"먼저 모바일 내비게이터 설정에서 \"탐색 페이지 초기화\"를 클릭하세요.","请先在设置 → 核心插件中启用“文件列表”。":"먼저 설정 → 핵심 플러그인에서 \"파일 목록\"을 활성화하십시오.","请先输入速记内容。":"단축어 내용을 먼저 입력해 주세요.","请先选择文件或文件夹。":"먼저 파일이나 폴더를 선택하세요.","请在导航页维护设置中管理自动生成的导航页。":"자동 생성된 탐색 페이지는 탐색 페이지 유지 관리 설정에서 관리해 주세요.","请填写有效的筛选文件夹名称":"유효한 필터 폴더 이름을 입력하세요.","请输入名称。":"이름을 입력하세요.","请输入库内文件夹路径。":"라이브러리에 있는 폴더의 경로를 입력해주세요.","请输入文件夹名称。":"폴더 이름을 입력하세요.","请输入有效的属性名。":"유효한 속성 이름을 입력하세요.","请选择包含 view: filtered 和 filter 条件的筛选 MD":"보기가 포함된 필터링된 MD를 선택하세요: 필터링된 및 필터 조건","读取文件夹失败：{0}":"폴더를 읽지 못했습니다: {0}","调试":"디버그","调试日志":"디버그 로그","跟随 Obsidian":"흑요석을 따라가세요","跟随主题色":"테마 색상을 따르세요","轻盈圆角":"가볍게 둥근 모서리","输入{0}名称":"{0} 이름을 입력하세요","输入名称或路径搜索…":"검색할 이름이나 경로를 입력하세요…","输入或选择状态":"상태 입력 또는 선택","输入标签，空格或逗号分隔":"공백이나 쉼표로 구분하여 태그를 입력하세요.","返回上级：[[{0}]]":"이전 수준으로 돌아가기: [[{0}]]","返回首页":"홈페이지로 돌아가기","还没有收藏的文件夹":"아직 즐겨찾는 폴더가 없습니다.","这一天没有记录到文件修改。":"이 날에는 파일 수정 사항이 기록되지 않았습니다.","这个命令当前不可用。":"이 명령은 현재 사용할 수 없습니다.","这个文件已不存在，请刷新首页。":"이 파일은 더 이상 존재하지 않습니다. 홈페이지를 새로 고치십시오.","这个目录还没有笔记":"이 디렉터리에는 아직 메모가 없습니다.","选择{0}":"{0}을(를) 선택하세요","选择创建位置":"생성 위치 선택","选择喜欢的风格，图标和列表视图均生效。所有样式使用相同尺寸，预览与导航页同步。红黄蓝标记颜色仍优先显示。":"좋아하는 스타일을 선택하면 아이콘과 목록 보기가 모두 적용됩니다. 모든 스타일은 동일한 크기를 사용하며 미리보기는 탐색 페이지와 동기화됩니다. 빨간색, 노란색, 파란색 마커 색상이 여전히 먼저 표시됩니다.","选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。":"첫 번째 이미지와 텍스트가 포함된 아이콘, 목록, 카드를 선택하거나 탐색 페이지의 '디스플레이' 메뉴에서 전환하세요.","选择圆角、方格、纸页或无框画廊等排版，与上方颜色风格自由组合。只影响插件的导航页面。":"둥근 모서리, 정사각형, 종이 페이지, 프레임 없는 갤러리 등의 레이아웃을 선택하고 위의 색상 스타일과 자유롭게 결합하세요. 플러그인의 탐색 페이지에만 영향을 미칩니다.","选择已有模板":"기존 템플릿 선택","选择已有筛选页面的路径":"기존 필터 페이지의 경로를 선택하세요.","选择收藏、日记或最近；收藏集中展示置顶笔记与常用目录。":"컬렉션, 일기 또는 최근 항목을 선택하세요. 컬렉션은 고정된 메모와 자주 사용하는 디렉토리를 한 곳에 표시합니다.","选择文件夹":"폴더 선택","选择日期":"날짜 선택","选择的项目中有同名的“{0}”，请分批操作。":"선택한 프로젝트에 동일한 이름의 \"{0}\"이(가) 포함되어 있습니다. 일괄적으로 작업하세요.","选择的项目已不存在，请重新选择。":"선택한 항목이 더 이상 존재하지 않습니다. 다시 선택하세요.","选择首页显示的模块并调整顺序；各模块内容在自己的入口配置。":"홈페이지에 표시된 모듈을 선택하고 순서를 조정합니다. 각 모듈의 내용은 해당 입구에서 구성됩니다.","通常小、中、大显示约 6、10、14 行正文；方格资料柜采用单列条目，分别约 2、3、5 行。其余皮肤手机小／中为双列、大为单列；无框画廊的文字封面按比例裁切。":"일반적으로 소형, 중형, 대형은 약 6줄, 10줄, 14줄의 텍스트를 표시합니다. 그리드 데이터 캐비닛은 각각 약 2, 3, 5줄의 단일 열 항목을 사용합니다. 나머지 스킨은 소형/중형 전화기의 경우 이중 열이고 대형 전화기의 경우 단일 열입니다. 프레임 없는 갤러리의 텍스트 표지는 비례적으로 잘립니다.","速记":"빠른 노트","速记 {0} {1}":"속기 {0} {1}","速记保存文件夹":"약식 저장 폴더","速记按日期和时间自动命名。":"속기는 날짜와 시간에 따라 자동으로 이름이 지정됩니다.","配置":"구성","重名文件过多，请换一个标题。":"같은 이름의 파일이 너무 많습니다. 제목을 변경하세요.","重名文件过多，请稍后重试。":"동일한 이름의 파일이 너무 많습니다. 나중에 다시 시도해 주세요.","重命名":"이름 바꾸기","重命名文件夹":"폴더 이름 바꾸기","重命名文件夹…":"폴더 이름 바꾸기…","重建当前导航页":"현재 탐색 페이지 다시 작성","重新初始化":"다시 초기화","重新初始化会用当前目录页模板覆盖所有插件托管的导航页，包括用户可编辑区域。未由插件托管的同名笔记仍不会被直接覆盖。是否继续？":"다시 초기화하면 사용자 편집 가능 영역을 포함하여 모든 플러그인 호스팅 탐색 페이지를 현재 디렉터리 페이지 템플릿으로 덮어씁니다. 플러그인에 의해 호스팅되지 않는 동일한 이름의 노트는 여전히 직접 덮어쓰여지지 않습니다. 계속하다?","重新生成会用当前模板替换所有托管导航页，包括你在目录说明中写的内容。仅更新目录链接时，请使用“更新导航页”。":"재생성은 카탈로그 설명에 작성한 내용을 포함하여 호스팅된 모든 탐색 페이지를 현재 템플릿으로 대체합니다. 디렉터리 링크만 업데이트하는 경우 업데이트 탐색 페이지를 사용하세요.","重新生成全部导航页":"모든 탐색 페이지를 다시 생성합니다.","重置":"다시 놓기","铺满":"덮음","链接已有筛选 MD（可选）":"링크가 이미 MD를 필터링했습니다(선택사항).","闪电":"번개","随机回顾":"무작위 검토","隐藏 webviews 文件夹":"웹뷰 폴더 숨기기","隐藏文件夹":"숨겨진 폴더","隐藏附件文件夹":"첨부 파일 폴더 숨기기","雾绿":"안개 녹색","雾蓝":"미스트 블루","项目大小":"항목 크기","颜色标记":"색상 표시","颜色标记保存失败：{0}":"색상 표시 저장 실패: {0}","颜色筛选":"컬러 필터","颜色风格":"색상 스타일","首字母":"이름","首次初始化会备份已有同名目录页，然后创建由插件托管的导航页。重新初始化会先确认，然后用当前模板覆盖插件托管页的全部内容。":"첫 번째 초기화에서는 동일한 이름으로 기존 디렉터리 페이지를 백업한 다음 플러그인에서 호스팅하는 탐색 페이지를 만듭니다. 다시 초기화하면 먼저 확인하고 플러그인 호스팅 페이지의 전체 콘텐츠를 현재 템플릿으로 덮어씁니다.","首次打开会将现有模板保存为 Markdown 页面。":"처음 열면 기존 템플릿이 마크다운 페이지로 저장됩니다.","首页":"홈","首页 根目录":"홈 페이지 루트 디렉토리","首页使用工作台":"워크벤치를 이용한 홈페이지","首页设置":"홈페이지 설정","首页（库根目录）":"홈 페이지(라이브러리 루트 디렉터리)","高级 / 工作区恢复":"고급/작업 공간 복구","黄色":"노란색","黄色标记":"노란색 표시","（任一符合）":"(아무거나 일치)","（全部符合）":"(모두 일관됨)","（含子目录）":"(하위 디렉터리 포함)","（已不存在）":"(더 이상 존재하지 않습니다)","（所选项目已在此目录，请选择其他目录）":"(선택한 프로젝트는 이미 이 디렉터리에 있습니다. 다른 디렉터리를 선택하십시오.)","（本层）":"(이 층)","＋ 新建":"+ 신규","＋ 添加":"+ 추가","＋ 添加属性条件":"+ 속성 조건 추가","笔记与模板":"노트 및 템플릿","空白笔记":"빈 노트","模板不可用，请重新选择：{0}":"템플릿을 사용할 수 없습니다. 다시 선택하세요: {0}","选择模板":"템플릿 선택","新建模板":"새 템플릿","模板文件夹":"템플릿 폴더","新建笔记默认模板":"기본 노트 템플릿","速记默认模板":"기본 빠른 노트 템플릿","新建时显示模板选择":"생성 시 템플릿 선택 표시","记住上次使用的模板":"마지막 템플릿 기억","创建成功后，分别更新普通笔记和速记的默认模板。":"생성 후 일반 노트와 빠른 노트의 기본값을 따로 업데이트합니다.","标题（选填）":"제목(선택 사항)","可选择库内的 Markdown 文件，支持 {{title}}、{{date}}、{{time}}、{{weekday}}、{{folder}} 和 {{date:YYYY-MM}}。":"보관함의 Markdown 파일을 선택하세요. 지원 변수 {{title}}, {{date}}, {{time}}, {{weekday}}, {{folder}}, {{date:YYYY-MM}}.","标题 · 位置 · 属性":"제목 · 위치 · 속성","标题 · 属性":"제목 · 속성","模板已更改，请重新选择。":"템플릿이 변경되었습니다. 다시 선택하세요.","属性值格式无效，请检查：{0}":"잘못된 속성 값입니다: {0}","认领模板":"템플릿 가져오기","已复制到模板文件夹：{0}":"템플릿 폴더에 복사했습니다: {0}","目录及子目录中的 Markdown 文件自动可用。认领模板会复制所选笔记，保留原文件。":"이 폴더와 하위 폴더의 Markdown 파일을 템플릿으로 사용할 수 있습니다. 가져올 때 노트를 복사하고 원본은 그대로 유지합니다.","一键速记":"한 번에 빠른 노트 만들기","跳过表单，按默认模板在速记文件夹中创建并打开笔记。":"양식을 건너뛰고 기본 템플릿을 사용해 빠른 노트 폴더에 노트를 만든 후 엽니다."},"de":{"## 今日回顾":"## Die heutige Rezension","## 今日计划":"## Der heutige Plan","## 今日记录":"## Der heutige Rekord","## 自动导航":"## Automatische Navigation","## 说明":"## Beschreibung","### 上级":"### Vorgesetzter","### 子目录":"### Unterverzeichnis","### 笔记":"### Notizen","(库根目录)":"(Stammverzeichnis der Bibliothek)","1 秒":"1 Sekunde","100 毫秒":"100 Millisekunden","10月3日 · 12 项":"3. Oktober · 12 Artikel","250 毫秒":"250 Millisekunden","500 毫秒":"500 Millisekunden","> 此区域由Mobile Home自动维护，请不要手动修改本节内容。":"> Dieser Bereich wird automatisch von Mobile Home verwaltet. Bitte ändern Sie den Inhalt dieses Abschnitts nicht manuell.","Canvas · 无法读取画布，点击打开查看":"Leinwand · Leinwand kann nicht gelesen werden. Klicken Sie zum Öffnen, um sie anzuzeigen","Canvas · 画布较大，点击打开查看":"Leinwand · Die Leinwand ist größer. Klicken Sie zum Öffnen, um sie anzuzeigen","Canvas · 画布预览加载中":"Canvas · Canvas-Vorschau wird geladen","Canvas 文件":"Canvas-Datei","Home":"Startseite","Home 所在目录":"Home-Verzeichnis","Home 文件名":"Name der Home-Datei","MD 文件":"MD-Datei","MD 笔记":"MD-Notizen","Mobile Home":"Mobile Home","Mobile Home 设置":"Mobile Home-Einstellungen","Mobile Home尚未初始化，请先运行“初始化当前库”。":"Mobile Home wurde noch nicht initialisiert. Bitte führen Sie zuerst „Aktuelle Bibliothek initialisieren“ aus.","PDF · {0} 页":"PDF · {0} Seiten","PDF · 文件较大，点击打开阅读":"PDF · Die Datei ist groß, zum Öffnen und Lesen anklicken","PDF · 暂时无法生成预览，点击打开阅读":"PDF · Vorübergehend keine Vorschau möglich. Klicken Sie zum Öffnen und Lesen","PDF · 需要密码，点击打开阅读":"PDF · Passwort erforderlich, zum Öffnen und Lesen anklicken","PDF 文件":"PDF-Datei","PDF 文档":"PDF-Dokument","UI 风格":"UI-Stil","[navigator-cards] 保存日历活动失败":"[navigator-cards] Kalenderereignis konnte nicht gespeichert werden","[navigator-cards] 保存阅读位置失败":"[navigator-cards] Leseposition konnte nicht gespeichert werden","[navigator-cards] 保存阅读记录失败":"[navigator-cards] Der Leseverlauf konnte nicht gespeichert werden","[navigator-cards] 工作台路径更新失败":"[navigator-cards] Die Aktualisierung des Workbench-Pfads ist fehlgeschlagen","_node 子目录名":"_node-Unterverzeichnisname","_node 子目录（新建笔记自动归集）":"_node-Unterverzeichnis (neue Notizen werden automatisch gesammelt)","{0} 个文件":"{0} Dateien","{0} 个较大或不可读取文件未计入":"{0} große oder unlesbare Dateien werden nicht gezählt","{0} 文件":"{0} Dateien","{0} 篇":"{0} Artikel","{0} 篇 · {1} 个文件夹":"{0} Artikel · {1} Ordner","{0} 篇笔记":"{0} Notizen","{0} 篇笔记中的待办":"Aufgaben in {0} Notizen","{0} 项":"{0} Artikel","{0} 项 · {1} 文件夹":"{0} Elemente · {1} Ordner","{0} 项{1}":"{0} Artikel{1}","{0}{1}":"{0} {1}","{0}名称":"{0} Name","{0}年{1}月{2}日 {3}:{4}":"{0} {1} Monat {2} Tag {3}:{4}","{0}操作":"{0}-Vorgang","{0}标记":"Markierung: {0}","{0}筛选":"Nach {0} filtern","{0}，修改 {1} 个文件":"{0}, {1} Dateien geändert","“{0}”已经在目标目录中，请选择其他目录。":"„{0}“ befindet sich bereits im Zielverzeichnis, bitte wählen Sie ein anderes Verzeichnis.","“{0}”是文件，不能作为保存文件夹。":"„{0}“ ist eine Datei und kann nicht als Speicherordner verwendet werden.","“{0}”正在处理，请稍后再试。":"„{0}“ wird verarbeitet. Bitte versuchen Sie es später noch einmal.","三种视图共用，默认铺满导航页。拖动滑条或点击按钮调整两侧留白。":"Die drei Ansichten werden gemeinsam genutzt und die Navigationsseite ist standardmäßig abgedeckt. Ziehen Sie den Schieberegler oder klicken Sie auf die Schaltfläche, um den Leerraum auf beiden Seiten anzupassen.","上一级":"Vorheriges Level","上个月":"letzten Monat","上次位置":"letzter Standort","上移":"nach oben bewegen","上级目录":"Übergeordnetes Verzeichnis","下个月":"nächsten Monat","下移":"nach unten bewegen","不含扩展名，默认 Home。":"Ohne Erweiterung ist die Standardeinstellung „Home“.","不含点，小写。例：excalidraw 会排除 .excalidraw.md / .excalidraw。":"Keine Punkte, Kleinbuchstaben. Beispiel: excalidraw schließt .excalidraw.md / .excalidraw aus.","不支持的批量操作。":"Nicht unterstützte Batch-Vorgänge.","不等于":"nicht gleich","不能单独复制或移动自动生成的导航页。":"Automatisch generierte Navigationsseiten können nicht einzeln kopiert oder verschoben werden.","不能将文件夹复制或移入自身或它的子文件夹。":"Ein Ordner kann nicht in sich selbst oder seine Unterordner kopiert oder verschoben werden.","不能将文件夹移入自身或它的子文件夹。":"Ein Ordner kann nicht in sich selbst oder seine Unterordner verschoben werden.","个 Canvas":"Leinwand","个 PDF":"PDF","中":"Mitte","主页":"Startseite","主页路径保存失败：{0}":"Der Homepage-Pfad konnte nicht gespeichert werden: {0}","仅当从普通笔记中通过 [[xxx]] 创建新笔记时，才会将新笔记移动到当前目录的 _node。从导航页或文件浏览器创建的笔记保持在原目录，便于作为一级笔记使用。":"Nur beim Erstellen einer neuen Notiz über [[xxx]] aus einer normalen Notiz wird die neue Notiz in den _node des aktuellen Verzeichnisses verschoben. Über die Navigationsseite oder den Dateibrowser erstellte Notizen bleiben im Originalverzeichnis und können so einfach als Notizen der ersten Ebene verwendet werden.","仅配置{0}。":"Konfigurieren Sie nur {0}.","今天":"Heute","从这里或左侧首页图标进入文件夹卡片。":"Rufen Sie die Ordnerkarte hier oder über das Startseitensymbol auf der linken Seite auf.","任一标签":"Beliebiges Tag","任一符合":"Mindestens eine erfüllen","任务":"Aufgabe","任务已在其他地方修改，请刷新后再试。":"Die Aufgabe wurde an anderer Stelle geändert. Bitte aktualisieren Sie sie und versuchen Sie es erneut.","任务来源已不存在。":"Die Questquelle existiert nicht mehr.","任务来源已不存在或被隐藏。":"Die Questquelle existiert nicht mehr oder ist ausgeblendet.","任意层级的目录名匹配，大小写不敏感。":"Verzeichnisnamen auf jeder Ebene werden abgeglichen, wobei die Groß-/Kleinschreibung nicht beachtet wird.","位置 · 属性":"Standort·Objekt","位置：{0}":"Standort: {0}","使用导航页作为默认主页":"Verwenden Sie die Navigationsseite als Standard-Homepage","例如：进行中的项目":"Zum Beispiel: laufende Projekte","侧边栏 Home 图标":"Home-Symbol in der Seitenleiste","保存":"Speichern","保存位置与导航页冲突，请更换文件夹。":"Der Speicherort steht in Konflikt mit der Navigationsseite. Bitte ändern Sie den Ordner.","保存位置已有同名文件夹。":"Der Speicherort verfügt bereits über einen Ordner mit demselben Namen.","保存修改":"Änderungen speichern","保存失败：{0}":"Speichern fehlgeschlagen: {0}","保存工作区快照":"Speichern Sie einen Arbeitsbereichs-Snapshot","保存并查看":"Speichern und anzeigen","保存文件类型失败：{0}":"Dateityp konnte nicht gespeichert werden: {0}","保存标签、状态等筛选条件，像文件夹一样打开":"Speichern Sie Filter wie Tags und Status und öffnen Sie sie wie einen Ordner","修改文件数":"Anzahl der geänderten Dateien","修改时间":"Änderungsdatum","倒序 / 新到旧":"Umgekehrte Reihenfolge / vom Neuesten zum Ältesten","入口名称（选填）":"Eintragsname (optional)","入口图标":"Eingangssymbol","全不选":"Wählen Sie „Keine“ aus","全选":"Alles auswählen","全部可见文件":"Alle sichtbaren Dateien","全部文件":"Alle Dateien","全部标签":"Alle Tags","全部符合":"Alle erfüllen","全量重建导航页":"Erstellen Sie die Navigationsseite vollständig neu","共 {0} 项，显示前 80 项；继续输入可缩小范围。":"Insgesamt {0} Artikel, die ersten 80 Artikel werden angezeigt; Geben Sie weiter ein, um den Bereich einzugrenzen.","关闭":"Schließen","关闭后隐藏没有可浏览文件的目录；包含子目录中的文件，按当前文件类型和隐藏规则计数。":"Versteckt beim Schließen Verzeichnisse ohne durchsuchbare Dateien; Schließt Dateien in Unterverzeichnissen ein, gezählt nach dem aktuellen Dateityp und den Versteckregeln.","关闭搜索":"Suche schließen","写日记":"ein Tagebuch führen","分类导航":"Kategorienavigation","列表":"Liste","列表视图":"Listenansicht","创建":"erstellen","创建位置":"Standort erstellen","创建时间":"Erstellungsdatum","初始化":"Initialisierung","初始化后，当目录里没有同名导航页时，自动创建插件托管的导航页。":"Wenn nach der Initialisierung keine Navigationsseite mit demselben Namen im Verzeichnis vorhanden ist, wird die vom Plug-in gehostete Navigationsseite automatisch erstellt.","初始化当前库":"Initialisieren Sie die aktuelle Bibliothek","删除":"Löschen","删除…":"löschen…","删除全部导航页":"Alle Navigationsseiten löschen","删除全部导航页…":"Alle Navigationsseiten löschen…","删除全部导航页（移至回收站）":"Alle Navigationsseiten löschen (in den Papierkorb verschieben)","删除属性":"Attribute löschen","删除文件":"Dateien löschen","删除筛选文件夹":"Filterordner löschen","刷新":"auffrischen","勾选并点亮的类型会显示，未选中的类型隐藏。默认仅显示 Markdown、Canvas 和 PDF。":"Markierte und beleuchtete Typen werden angezeigt und nicht markierte Typen werden ausgeblendet. Standardmäßig werden nur Markdown, Canvas und PDF angezeigt.","包含":"Enthalten","包含 Home 和孤立导航页。移至 .trash 后暂停自动生成，不删除普通笔记。":"Enthält Startseiten und verwaiste Navigationsseiten. Hält die automatische Generierung nach dem Verschieben in den Papierkorb an und löscht keine normalen Notizen.","包含子目录":"Enthält Unterverzeichnisse","匹配文件名（不含扩展），大小写不敏感。":"Entspricht Dateinamen (ohne Erweiterung), Groß- und Kleinschreibung wird nicht beachtet.","匹配方式":"Matching-Methode","卡片":"Karten","卡片与文件列表":"Karten- und Aktenlisten","卡片视图":"Kartenansicht","卡片视图大小":"Kartenansichtsgröße","历史记录来自已有编辑记录及文件最后修改日期；此后每天的修改会持续记录。同一天同一文件只计一次。":"Verlaufsdatensätze stammen aus vorhandenen Bearbeitungsdatensätzen und dem Datum der letzten Änderung der Datei. Nachfolgende tägliche Änderungen werden weiterhin aufgezeichnet. Dieselbe Datei am selben Tag wird nur einmal gezählt.","双色":"Zwei Farben","取消":"Abbrechen","取消置顶笔记":"Angeheftete Notiz abbrechen","取消置顶该目录":"Lösen Sie dieses Verzeichnis","取消颜色筛选":"Farbfilter abbrechen","叠层":"Gestapelt","可以在这里写目录说明、项目背景、常用链接。插件不会修改本节内容。":"Hier können Sie eine Verzeichnisbeschreibung, einen Projekthintergrund und allgemeine Links schreiben. Plugins verändern den Inhalt dieses Abschnitts nicht.","名称":"Name","名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。":"Der Name darf / \\ nicht enthalten: * ? \" < > |, oder sein . oder .. oder enden mit einem Punkt.","名称不能包含路径或特殊字符。":"Der Name darf keine Pfade oder Sonderzeichen enthalten.","启动 Obsidian 和点击加号新建标签页时，打开导航首页。默认开启。":"Wenn Sie Obsidian starten und auf das Pluszeichen klicken, um eine neue Registerkarte zu erstellen, wird die Navigations-Homepage geöffnet. Standardmäßig aktiviert.","启用 _node 自动归集":"Aktivieren Sie die automatische _node-Erfassung","固定展示继续阅读、待办、标签和笔记库统计，自动适配窄屏和宽屏。关闭后恢复文件夹首页。":"Die Anzeige von Weiterlesen-, Aufgaben-, Tags- und Notizbibliotheksstatistiken wurde korrigiert und automatisch an schmale und breite Bildschirme angepasst. Stellen Sie die Ordner-Homepage nach dem Schließen wieder her.","固定工作台":"Festes Dashboard","图标":"Symbole","图标视图":"Symbolansicht","图标视图大小":"Größe der Symbolansicht","图标颜色":"Symbolfarbe","图标颜色保存失败：{0}":"Symbolfarbe konnte nicht gespeichert werden: {0}","圆润":"weich","在 console 打印 [moc-nav] 日志。":"Drucken Sie [moc-nav]-Protokolle auf der Konsole.","在 ribbon 显示 Home 按钮，点击新标签页打开 Home.md。":"Zeigen Sie die Home-Schaltfläche im Menüband an und klicken Sie auf die neue Registerkarte, um Home.md zu öffnen.","在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。":"Platzieren Sie eine vertikale Schaltfläche mit drei Punkten in der oberen rechten Ecke des Symbols oder der Vorschau-Miniaturansicht und klicken Sie darauf, um das Aktionsmenü zu öffnen. Es wird empfohlen, dies für iOS und iPad zu aktivieren, um die Unannehmlichkeiten durch langes Drücken zu vermeiden.","在左侧工具栏显示首页入口，点击在当前标签页打开导航首页。":"Der Homepage-Eingang wird in der linken Symbolleiste angezeigt. Klicken Sie hier, um die Navigations-Homepage im aktuellen Tab zu öffnen.","在文件列表中显示各文件夹的导航页；关闭则隐藏，包括主页导航文件。":"Zeigen Sie die Navigationsseite jedes Ordners in der Dateiliste an. Deaktivieren Sie es, um es auszublenden, einschließlich der Homepage-Navigationsdatei.","在新标签页后台打开":"Im Hintergrund in einem neuen Tab öffnen","在每个目录下用于归集新笔记的子目录名。留空则使用 _node。改名前会保留旧目录。":"Der Name des Unterverzeichnisses unter jedem Verzeichnis, das zum Sammeln neuer Notizen verwendet wird. Lassen Sie das Feld leer, um _node zu verwenden. Das alte Verzeichnis bleibt vor dem Umbenennen erhalten.","在笔记中添加 #标签，让想法有迹可循。":"Fügen Sie Ihren Notizen #Tags hinzu, um Ihre Ideen auf dem Laufenden zu halten.","复制":"Kopie","复制到":"Kopieren nach","复制已完成，但颜色标记保存失败：{0}":"Der Kopiervorgang wurde abgeschlossen, aber das Speichern der Farbmarkierung ist fehlgeschlagen: {0}","多选":"Multiple Choice","大":"groß","始终显示":"immer zeigen","始终隐藏":"immer verborgen","完成：{0}":"Abgeschlossen: {0}","实时更新等待时间":"Wartezeit für Echtzeit-Updates","宽一点":"Breiter","宽度未保存：{0}":"Breite nicht gespeichert: {0}","对应插件未启用或命令已不存在，请重新配置入口。":"Das entsprechende Plug-In ist nicht aktiviert oder der Befehl existiert nicht mehr. Bitte konfigurieren Sie den Eintrag neu.","导航工具栏":"Navigationssymbolleiste","导航搜索":"Navigationssuche","导航显示失败：{0}":"Navigationsanzeige fehlgeschlagen: {0}","导航更新失败：{0}":"Navigationsaktualisierung fehlgeschlagen: {0}","导航自动更新":"Navigation automatisch aktualisiert","导航设置":"Navigationseinstellungen","导航页中的自写说明也会一并移入回收站。普通笔记和备份文件不会删除，自动生成会暂停。再次点击“生成导航页”可以重新建立导航。":"Auch selbst verfasste Beschreibungen auf der Navigationsseite werden in den Papierkorb verschoben. Gewöhnliche Notizen und Sicherungsdateien werden nicht gelöscht und die automatische Generierung wird angehalten. Klicken Sie erneut auf „Navigationsseite generieren“, um die Navigation wiederherzustellen.","导航页名称冲突过多。":"Es gibt zu viele Namenskonflikte für die Navigationsseite.","导航页名称冲突过多，请先整理目标目录。":"Es gibt zu viele Konflikte in den Namen der Navigationsseiten. Bitte klären Sie zunächst das Zielverzeichnis.","导航页管理":"Verwaltung der Navigationsseite","导航页自动维护":"Automatische Wartung der Navigationsseite","导航页重名过多，请调整已有文件名。":"Die Navigationsseite enthält zu viele doppelte Namen. Bitte passen Sie den vorhandenen Dateinamen an.","将 {0} 项移入笔记库的 .trash 回收站。所选文件夹及其内容会一起移入。":"{0} Einträge in den .trash-Ordner des Tresors verschieben. Ausgewählte Ordner werden mitsamt ihrem Inhalt verschoben.","将 {0} 移入笔记库的 .trash 回收站。":"Verschieben Sie {0} in den .trash-Papierkorb der Notizbibliothek.","将 {0} 篇由插件生成的导航页（含 Home）移到 Obsidian 的 .trash 回收站。":"Verschieben Sie {0} von Plug-ins generierte Navigationsseiten (einschließlich Startseite) in den .trash-Papierkorb von Obsidian.","将“{0}”移入回收站，只删除筛选页面，匹配到的笔记会保留。":"Verschieben Sie „{0}“ in den Papierkorb. Nur die gefilterte Seite wird gelöscht und die passenden Notizen bleiben erhalten.","将移动到回收站 {count} 个孤立导航页：\n{preview}\n\n是否继续？":"{count} verwaiste Navigationsseiten in den Papierkorb verschieben:\n{preview}\n\nFortfahren?","小":"Klein","尚未添加，可通过搜索选择。":"Noch nicht hinzugefügt, kann über die Suche ausgewählt werden.","展开上级目录":"Erweitern Sie das übergeordnete Verzeichnis","属性值":"Attributwert","属性名":"Attributname","属性名重复，请合并后再创建。":"Die Attributnamen sind doppelt vorhanden. Bitte führen Sie sie zusammen und erstellen Sie sie erneut.","属性用于新日记；当天已有日记时直接打开，保留原有内容和属性。":"Eigenschaften werden für neue Tagebücher verwendet; Wenn es ein Tagebuch für den Tag gibt, öffnen Sie es direkt und behalten Sie den ursprünglichen Inhalt und die ursprünglichen Eigenschaften bei.","工作区快照保存失败，请查看控制台日志。":"Der Arbeitsbereichs-Snapshot konnte nicht gespeichert werden. Bitte überprüfen Sie das Konsolenprotokoll.","工作区快照已保存。":"Arbeitsbereichs-Snapshot gespeichert.","工作台":"Dashboard","已{0}为 {1}，保留文件夹导航页。":"{0} wurde in {1} konvertiert, wobei die Ordnernavigationsseite beibehalten wurde.","已创建，但导航更新失败：{0}":"Erstellt, aber Navigationsaktualisierung fehlgeschlagen: {0}","已删除 {0} 篇；其余导航页保留。删除失败：{1}":"{0} Artikel wurden gelöscht; Die restlichen Navigationsseiten bleiben erhalten. Löschen fehlgeschlagen: {1}","已取消置顶":"Nicht angepinnt","已取消置顶 {count} 个目录页。":"{count} Verzeichnisseiten wurden gelöst.","已处理 {mocCount} 个导航页和 Home（新建 {createdCount}，备份 {backupCount}）":"{mocCount} Navigationsseiten und Startseite verarbeitet (neuer {createdCount}, Backup {backupCount})","已完成 {0}/{1} 项：{2}。请检查目标目录后再处理剩余项目。":"Abgeschlossene {0}/{1} Elemente: {2}. Bitte überprüfen Sie das Zielverzeichnis, bevor Sie die restlichen Elemente verarbeiten.","已将 {0} 篇导航页移至 .trash，自动生成已暂停。":"{0} Navigationsseiten wurden in den Papierkorb verschoben und die automatische Generierung wurde ausgesetzt.","已有同名筛选文件夹，请换一个名称。":"Es existiert bereits ein Filterordner mit demselben Namen. Bitte ändern Sie seinen Namen.","已有标签":"Bereits markiert","已有状态":"Bereits im Status","已移动到回收站 {count} 个孤立导航页。":"{count} verwaiste Navigationsseiten wurden in den Papierkorb verschoben.","已移动，保留文件夹导航页，笔记命名为 {0}":"Verschoben, Ordnernavigationsseite beibehalten, Notiz mit dem Namen {0}","已置顶 {count} 个目录页。":"{count} Verzeichnisseiten wurden angepinnt.","已置顶到工作台":"An Werkbank gepinnt","已置顶到常用目录":"An häufig verwendetes Verzeichnis angeheftet","已设置":"Bereits eingestellt","已移至回收站 {0}/{1} 项：{2}":"{0} von {1} Einträgen in den Papierkorb verschoben: {2}","已选 {0} 项":"{0} Artikel ausgewählt","已选择 {0} 个项目":"{0} Artikel ausgewählt","布局":"Layout","常用目录":"Häufig verwendete Verzeichnisse","平面":"Wohnung","库内相对路径；可选择已有文件夹，也可输入新路径，首次保存时自动创建。留空表示库根目录。":"Relativer Pfad innerhalb der Bibliothek; Sie können einen vorhandenen Ordner auswählen oder einen neuen Pfad eingeben, der beim ersten Speichern automatisch erstellt wird. Lassen Sie das Feld leer, um das Stammverzeichnis der Bibliothek anzugeben.","库根目录":"Stammverzeichnis der Bibliothek","底栏最后一个按钮":"Die letzte Schaltfläche in der unteren Leiste","开启后扫描器会跳过名为 _node 的子目录，里面的笔记不会出现在父目录导航页的直接笔记中；关闭则会列出。":"Wenn der Scanner eingeschaltet ist, überspringt er das Unterverzeichnis mit dem Namen _node und die Notizen dort werden nicht in den direkten Notizen auf der Navigationsseite des übergeordneten Verzeichnisses angezeigt. Wenn es deaktiviert ist, wird es aufgelistet.","当前文件夹已不存在，或不能移动根目录。":"Der aktuelle Ordner existiert nicht mehr oder das Stammverzeichnis kann nicht verschoben werden.","当前文件夹已不存在，或不能重命名根目录。":"Der aktuelle Ordner existiert nicht mehr oder das Stammverzeichnis kann nicht umbenannt werden.","当前文件夹已不存在，请先刷新导航。":"Der aktuelle Ordner existiert nicht mehr, bitte aktualisieren Sie zunächst die Navigation.","当前版本 {0}":"Aktuelle Version {0}","当前目录已存在同名文件或文件夹，请换一个名称。":"Im aktuellen Verzeichnis ist bereits eine Datei oder ein Ordner mit demselben Namen vorhanden. Bitte ändern Sie den Namen.","当前目标文件夹已不存在或已隐藏，请重新选择。":"Der aktuelle Zielordner existiert nicht mehr oder ist ausgeblendet. Bitte wählen Sie ihn erneut aus.","当前筛选条件":"Aktuelle Filter","待办清单":"To-Do-Liste","待读队列":"Lesewarteschlange","快捷入口":"Schneller Einstieg","快捷入口自定义":"Schnelle Anpassung der Eingabe","快捷筛选":"Schnellfilter","恢复上次工作区":"Letzten Arbeitsbereich wiederherstellen","恢复文件目录侧栏":"Seitenleiste des Dateiverzeichnisses wiederherstellen","恢复默认":"Standard wiederherstellen","我的笔记 · Reading Notes":"Meine Notizen · Notizen lesen","所有":"alle","所有文件":"Alle Dateien","所有文件夹":"Alle Ordner","所有颜色标记":"Alle Farbmarkierungen","所选日期修改的文件":"Am ausgewählten Datum geänderte Dateien","所选日期的文件列表":"Liste der Dateien für das ausgewählte Datum","手机小／中／大分别每行显示 4／3／2 个项目，也可在导航页的“显示”菜单调整；列表视图不受影响。":"Kleine/mittlere/große Mobiltelefone zeigen jeweils 4/3/2 Elemente pro Zeile an, was auch im Menü „Anzeige“ auf der Navigationsseite angepasst werden kann; Die Listenansicht ist davon nicht betroffen.","打开 Home":"Öffnen Sie das Zuhause","打开 Home 失败。":"Home konnte nicht geöffnet werden.","打开Mobile Home":"Öffnen Sie Mobile Home","打开{0}":"Öffnen Sie {0}","打开今日日记":"Öffnen Sie das heutige Tagebuch","打开失败：{0}":"Öffnen fehlgeschlagen: {0}","打开导航":"Navigation öffnen","打开导航失败：{0}":"Navigation konnte nicht geöffnet werden: {0}","打开插件设置":"Öffnen Sie die Plugin-Einstellungen","打开文件失败：{0}":"Datei konnte nicht geöffnet werden: {0}","打开文件夹：{0}":"Ordner öffnen: {0}","打开来源":"Open Source","打开模板页面":"Vorlagenseite öffnen","打开目标文件夹：{0}":"Zielordner öffnen: {0}","打开笔记或资料后，从这里接着读。":"Nachdem Sie die Notiz oder Information geöffnet haben, lesen Sie von hier aus weiter.","打开笔记：{0}":"Offene Notiz: {0}","扫描全库重建所有导航页与 Home。会覆盖现有托管内容。":"Scannen Sie die gesamte Datenbank und erstellen Sie alle Navigationsseiten und die Startseite neu. Vorhandene gehostete Inhalte werden überschrieben.","批量{0}":"Stapel {0}","批量操作":"Batch-Operationen","找到 {0} 篇笔记":"{0} Notizen gefunden","把 _node 排除出导航页扫描":"Schließen Sie _node vom Scannen der Navigationsseite aus","把目录页固定在目录最上方":"Heften Sie die Seite mit dem Inhaltsverzeichnis oben im Inhaltsverzeichnis an","拖动滑条或点击刻度，调整名称、日期、预览和工具栏文字。三种视图均生效，默认 100%。":"Ziehen Sie den Schieberegler oder klicken Sie auf die Skala, um den Namen, das Datum, die Vorschau und den Symbolleistentext anzupassen. Alle drei Ansichten sind gültig, der Standardwert ist 100 %.","按已保存的条件查看笔记":"Notizen nach gespeicherten Kriterien anzeigen","按当前可浏览的笔记、PDF 和 Canvas 统计":"Statistiken nach aktuell sichtbaren Notizen, PDFs und Canvas","排序":"Sortieren","排除扩展名":"Verlängerung ausschließen","排除文件名（basename）":"Dateinamen ausschließen (Basisname)","排除目录名（任意层级）":"Verzeichnisnamen ausschließen (beliebige Ebene)","排除目录（路径前缀）":"Verzeichnisse ausschließen (Pfadpräfix)","排除规则":"Ausschlussregeln","插件快捷入口":"Plug-in-Schnelleinstieg","插件版本":"Plugin-Version","搜索":"Suchen","搜索全部文件":"Alle Dateien durchsuchen","搜索命令":"Suchbefehl","搜索失败：{0}":"Suche fehlgeschlagen: {0}","搜索已启用插件的命令名称或 ID。禁用或卸载后入口显示为不可用。":"Suchen Sie nach dem Befehlsnamen oder der ID eines aktivierten Plugins. Das Portal scheint nach der Deaktivierung oder Deinstallation nicht verfügbar zu sein.","搜索已有标签":"Durchsuchen Sie vorhandene Tags","搜索已有状态":"Vorhandenen Status durchsuchen","搜索并添加命令":"Befehle suchen und hinzufügen","搜索并添加目录":"Verzeichnisse suchen und hinzufügen","搜索并添加笔记":"Notizen suchen und hinzufügen","搜索当前文件夹":"Aktuellen Ordner durchsuchen","搜索所有可见文件夹":"Durchsuchen Sie alle sichtbaren Ordner","搜索日记模板":"Tagebuchvorlagen durchsuchen","搜索标签笔记":"Durchsuchen Sie getaggte Notizen","搜索目录":"Katalog durchsuchen","搜索目标文件夹":"Zielordner durchsuchen","搜索笔记":"Notizen durchsuchen","搜索笔记名称或路径":"Suchen Sie nach dem Namen oder Pfad der Notiz","搜索筛选结果":"Suchfilterergebnisse","操作":"arbeiten","操作失败：{0}":"Vorgang fehlgeschlagen: {0}","支持开发":"Entwicklung unterstützen","收藏":"Favoriten","收藏的文件夹":"Favoritenordner","收起新建菜单":"Schließen Sie das neue Menü","整个笔记库":"Komplette Notizenbibliothek","文件":"dokumentieren","文件修改日历":"Dateiänderungskalender","文件分类":"Dateiklassifizierung","文件变化后合并更新。默认 250 毫秒；连续操作会排队，避免同时写入。":"Führen Sie Aktualisierungen nach Dateiänderungen zusammen. Standard 250 Millisekunden; Aufeinanderfolgende Vorgänge werden in die Warteschlange gestellt, um gleichzeitige Schreibvorgänge zu vermeiden.","文件变更时自动重建":"Automatisch neu erstellen, wenn sich Dateien ändern","文件名与目录导航页同名，请更换保存文件夹。":"Der Dateiname hat den gleichen Namen wie die Verzeichnisnavigationsseite. Bitte ändern Sie den Speicherordner.","文件名为 YYYY-MM-DD.md；当天已有日记直接继续写，否则按模板新建。":"Der Dateiname lautet JJJJ-MM-TT.md; Wenn für den Tag bereits ein Tagebuch vorhanden ist, schreiben Sie direkt weiter, ansonsten erstellen Sie ein neues gemäß der Vorlage.","文件名：{0}.md":"Dateiname: {0}.md","文件夹":"Ordner","文件夹名称":"Ordnername","文件夹图标":"Ordnersymbol","文件夹图标样式":"Ordnersymbolstil","文件夹图标：{0}":"Ordnersymbol: {0}","文件夹已不存在。":"Der Ordner existiert nicht mehr.","文件夹已经在这个位置。":"Der Ordner befindet sich bereits an diesem Speicherort.","文件夹路径":"Ordnerpfad","文件夹颜色":"Ordnerfarbe","文件夹：{0}":"Ordner: {0}","文件已不存在，请刷新导航。":"Die Datei existiert nicht mehr. Bitte aktualisieren Sie die Navigation.","文件已不存在，请刷新日历。":"Die Datei existiert nicht mehr. Bitte aktualisieren Sie den Kalender.","文件已经在这个文件夹中。":"Die Datei befindet sich bereits in diesem Ordner.","文件或文件夹已不存在。":"Die Datei oder der Ordner existiert nicht mehr.","文件操作":"Dateioperationen","文件操作已完成，但导航更新失败：{0}":"Dateivorgang abgeschlossen, aber Navigationsaktualisierung fehlgeschlagen: {0}","文件类型":"Dateityp","文件：{0}":"Datei: {0}","文字大小":"Textgröße","文字大小保存失败：{0}":"Speichern der Textgröße fehlgeschlagen: {0}","文字大小刻度":"Textgrößenskala","文字大小实时预览":"Echtzeitvorschau der Textgröße","文字大小：{0}%":"Textgröße: {0} %","新 → 旧":"neu → alt","新到旧":"neu zu alt","新建":"Neu","新建{0}":"Neu {0}","新建快捷操作":"Erstellen Sie eine neue Verknüpfungsaktion","新建文件夹":"Neuer Ordner","新建日记":"Neuer Tagebucheintrag","新建日记时使用；支持 {{date}}、{{time}}、{{weekday}}。当天文件已存在时只打开，不改写内容。":"Wird beim Erstellen eines neuen Tagebuchs verwendet; unterstützt {{date}}, {{time}}, {{weekday}}. Wenn die Datei des aktuellen Tages bereits vorhanden ist, wird sie nur geöffnet und der Inhalt wird nicht neu geschrieben.","新建笔记":"Neue Notiz","新建筛选文件夹":"Neuer Filterordner","新建速记":"Neue Schnellnotiz","方格资料柜":"Karierter Informationsschrank","无框画廊":"Rahmenlose Galerie","无法创建这种类型。":"Dieser Typ kann nicht erstellt werden.","无法备份同名笔记，已保留原文件：{0}":"Die Notiz mit demselben Namen konnte nicht gesichert werden. Die Originaldatei wurde beibehalten: {0}","无法显示确认框，已取消清理。":"Bestätigungsfeld kann nicht angezeigt werden, Bereinigung abgebrochen.","无法显示确认框，已取消重新初始化。":"Bestätigungsfeld kann nicht angezeigt werden, Neuinitialisierung abgebrochen.","无法读取预览":"Vorschau kann nicht gelesen werden","日历":"Kalender","日记":"Tagebuch","日记与模板不能使用同一路径，请更换日记目录。":"Das Tagebuch und die Vorlage dürfen nicht denselben Pfad verwenden. Bitte ändern Sie das Tagebuchverzeichnis.","日记与速记":"Tagebuch und Schnellnotizen","日记保存文件夹":"Ordner zum Speichern des Tagebuchs","日记模板":"Tagebuchvorlage","日记模板已不存在，请在设置中重新选择或打开模板。":"Die Tagebuchvorlage existiert nicht mehr. Bitte wählen Sie die Vorlage erneut aus oder öffnen Sie sie in den Einstellungen.","旧 → 新":"alt → neu","显示":"Anzeige","显示 0 项文件夹":"Es werden 0 Ordner angezeigt","显示文件和文件夹操作按钮":"Aktionsschaltflächen für Dateien und Ordner anzeigen","显示文件夹导航 Markdown":"Markdown für Ordnernavigation anzeigen","显示方式":"Ansicht","显示的文件类型":"Angezeigte Dateitypen","显示设置":"Anzeigeeinstellungen","显示设置保存失败：{0}":"Anzeigeeinstellungen konnten nicht gespeichert werden: {0}","暂无已有标签":"Noch keine vorhandenen Tags","暂无已有状态":"Kein vorhandener Status","暂无正文":"Noch kein Text","暂时没有未完成的待办，留点时间给自己。":"Im Moment gibt es keine unerledigten Aufgaben, nehmen Sie sich einfach etwas Zeit für sich.","暖纸":"warmes Papier","更多条件":"Weitere Bedingungen","更多选项":"Weitere Optionen","更改后重新启用插件或重启 Obsidian 即可生效。":"Aktiviere das Plugin erneut oder starte Obsidian neu, um die Änderung anzuwenden.","更新导航页":"Navigationsseite aktualisieren","最近":"jüngste","最近一个月":"letzten Monat","最近一个月没有修改的文件":"Dateien, die im letzten Monat nicht geändert wurden","最近一周":"letzte Woche","最近三天":"letzten drei Tage","最近编辑":"Kürzlich bearbeitet","未发现孤立导航页。":"Keine verwaiste Navigationsseite gefunden.","未填写属性，直接创建笔记。":"Wenn die Attribute nicht ausgefüllt sind, wird die Notiz direkt erstellt.","未知导航分类。":"Unbekannte Navigationskategorie.","未设置":"nicht eingestellt","本周新增":"Neu in dieser Woche","柔光":"weiches licht","柔和圆润":"Weich und rund","柔紫":"Sanftes Lila","查看全部":"Alle anzeigen","查看属性预览":"Immobilienvorschau ansehen","标签":"Tags","标签匹配":"Tag-Übereinstimmung","标签漫游":"Tag-Roaming","标签笔记列表":"Tag-Notizliste","标签请使用文字、数字、下划线、短横线或 /，不能只有数字。":"Bitte verwenden Sie für Beschriftungen Text, Zahlen, Unterstriche, Bindestriche oder /, nicht nur Zahlen.","标签：#{0}":"Schlagwort: #{0}","标题不能包含路径或特殊字符。":"Der Titel darf keine Pfade oder Sonderzeichen enthalten.","标题最多 100 个字符。":"Der Titel kann bis zu 100 Zeichen lang sein.","根目录":"Stammverzeichnis","模板的 YAML 属性格式无效，请修正模板后创建。":"Das YAML-Attributformat der Vorlage ist ungültig. Bitte korrigieren Sie die Vorlage und erstellen Sie sie.","模板重名过多，请先选择已有模板。":"Es gibt zu viele Vorlagen mit demselben Namen. Bitte wählen Sie zuerst eine vorhandene Vorlage aus.","正在保存速记，请稍候。":"Stenografie gespeichert, bitte warten.","此目录没有可选的子文件夹":"Dieses Verzeichnis hat keine optionalen Unterordner","每次写完导航页后调用文件浏览器的置顶接口，使其显示在所属目录列表的最上方。关闭则不强制置顶。使用 Obsidian 私有 API，少数版本可能失效。":"Rufen Sie nach dem Schreiben jeder Navigationsseite die obere Schnittstelle des Dateibrowsers auf, um sie oben in der Verzeichnisliste anzuzeigen. Wenn es geschlossen ist, wird es nicht nach oben gezwungen. Bei Verwendung der privaten Obsidian-API funktionieren einige Versionen möglicherweise nicht.","每行一个相对库根目录的路径，包含子目录。例如 Daily/2024 会排除 Daily/2024 及以下。":"Jede Zeile enthält einen Pfad relativ zum Stammverzeichnis der Bibliothek, einschließlich der Unterverzeichnisse. Beispielsweise schließt „Täglich/2024“ „Täglich/2024“ und darunter aus.","没有匹配的已有标签":"Keine passenden vorhandenen Tags","没有匹配的已有状态":"Kein passender vorhandener Status","没有匹配的文件夹":"Kein passender Ordner","没有匹配的文件夹或笔记":"Kein passender Ordner oder keine passende Notiz","没有匹配的笔记。":"Es gibt keine passenden Notizen.","没有匹配的结果":"Keine passenden Ergebnisse","没有插件托管的导航页可删除。":"Ohne Plugins gehostete Navigationsseiten können gelöscht werden.","没有符合筛选条件的内容":"Kein Inhalt entsprach den Filterkriterien","浏览与整理你的资料":"Durchsuchen und organisieren Sie Ihre Informationen","浏览区域宽度":"Breite des Suchbereichs","浏览文件、收藏与已保存的筛选文件夹":"Durchsuchen Sie Dateien, Sammlungen und gespeicherte Filterordner","浏览视图":"Ansicht durchsuchen","浮动（跟随 Obsidian）":"Float (folgt Obsidian)","添加属性":"Eigenschaften hinzufügen","清理孤立导航页":"Bereinigen Sie verwaiste Navigationsseiten","清除颜色标记":"Klare Farbmarkierungen","状态":"Status","状态 status":"Status","状态匹配":"Statusübereinstimmung","独立选择雾绿、柔紫、暖纸、雾蓝或跟随 Obsidian；自动适配浅色与深色，不改变布局和卡片形状。":"Wählen Sie unabhängig voneinander Nebelgrün, sanftes Lila, warmes Papier, Nebelblau oder folgen Sie Obsidian; Passt sich automatisch an helle und dunkle Farben an, ohne das Layout und die Kartenform zu ändern.","玻璃":"Glas","生成导航页":"Navigationsseite generieren","用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。":"Wird zum Erstellen von Verzeichnisseiten für das Plugin-Hosting verwendet. Muss {{navigator}} enthalten; Das Plugin aktualisiert nur den Bereich für die automatische Navigation.","用模板重新生成":"Mit Vorlage neu generieren","界面语言":"Oberflächensprache","监听库内文件事件，自动重建受影响的导航页。":"Überwachen Sie Dateiereignisse in der Bibliothek und erstellen Sie die betroffene Navigationsseite automatisch neu.","目录":"Inhaltsverzeichnis","目录快捷导航":"Schnelle Navigation im Verzeichnis","目录页模板":"Vorlage für die Inhaltsseite","目录页模板必须包含 {{navigator}}。":"Die Inhaltsseitenvorlage muss {{navigator}} enthalten.","目标文件夹已不存在。":"Der Zielordner existiert nicht mehr.","目标文件夹路径":"Pfad des Zielordners","目标目录已有“{0}”，请选择其他目录。":"Das Zielverzeichnis hat bereits „{0}“, bitte wählen Sie ein anderes Verzeichnis.","目标目录已有同名文件或文件夹，请选择其他目录。":"Das Zielverzeichnis enthält bereits eine Datei oder einen Ordner mit demselben Namen. Bitte wählen Sie ein anderes Verzeichnis aus.","目标目录已有同名文件，无法移动。请先重命名或选择其他目录。":"Das Zielverzeichnis enthält bereits eine Datei mit demselben Namen und kann nicht verschoben werden. Bitte benennen Sie das Verzeichnis zunächst um oder wählen Sie ein anderes aus.","相对库根目录，留空表示根目录。":"Lassen Sie das Feld relativ zum Stammverzeichnis der Bibliothek leer, um das Stammverzeichnis anzugeben.","看板":"Kanban","确认":"bestätigen","移入回收站":"In den Papierkorb verschieben","移动":"bewegen","移动到":"umziehen","移动到…":"Umzug nach…","移动文件":"Dateien verschieben","移动文件夹":"Ordner verschieben","移至回收站":"In den Papierkorb verschieben","移除":"Entfernen","窄一点":"schmaler","立体":"dreidimensional","立即保存":"Jetzt speichern","立即全量重建":"Sofort komplett neu aufbauen","笔记":"Notizen","笔记和文件夹在当前标签页打开；进入首页后清空该标签页的浏览历史。":"Notizen und Ordner werden im aktuellen Tab geöffnet; Löschen Sie den Browserverlauf dieser Registerkarte, nachdem Sie die Startseite aufgerufen haben.","笔记属性":"Eigenschaften beachten","笔记库统计":"Beachten Sie die Datenbankstatistiken","笔记或目录已不存在。":"Die Notiz oder das Inhaltsverzeichnis existiert nicht mehr.","第 {0} 页":"Seite {0}","等于":"gleich","筛选":"Filter","筛选 MD 的 filter JSON 无效，请修正后重试":"Der Filter-JSON zum Filtern von MD ist ungültig. Bitte korrigieren Sie ihn und versuchen Sie es erneut.","筛选 MD 缺少 filter 条件":"Filter MD fehlt Filterbedingung","筛选文件夹":"Filterordner","筛选条件格式有误":"Das Filterformat ist falsch","筛选范围更新失败：{0}":"Aktualisierung des Filterbereichs fehlgeschlagen: {0}","筛选页面名称冲突过多":"Zu viele Namenskonflikte bei Filterseiten","筛选页面已不存在。":"Die Filterseite existiert nicht mehr.","筛选页面已不存在或格式已变化，未覆盖":"Die Filterseite existiert nicht mehr oder das Format hat sich geändert und wird nicht abgedeckt.","筛选页面格式无效":"Das Format der Filterseite ist ungültig","筛选：{0}":"Filter: {0}","管理":"verwalten","篇笔记":"Notizen","红色":"Rot","红色标记":"rote Markierung","纸页书架":"Bücherregal aus Papier","线框":"Drahtmodell","经典布局":"klassisches Layout","继续阅读":"Lesen Sie weiter","继续阅读：{0}":"Weiterlesen: {0}","编辑筛选":"Filter bearbeiten","编辑筛选 ":"Filter bearbeiten","编辑筛选文件夹":"Filterordner bearbeiten","缺少设置项：{0}":"Fehlende Einstellung: {0}","置顶笔记":"Angepinnte Notizen","置顶该目录":"Pinnen Sie dieses Verzeichnis oben","自动保存工作区快照，并在重新打开 Obsidian 时恢复上次关闭前打开的标签页和窗口布局。":"Speichern Sie automatisch einen Schnappschuss Ihres Arbeitsbereichs und stellen Sie das Layout der Registerkarten und Fenster wieder her, die beim erneuten Öffnen von Obsidian geöffnet waren.","自动创建缺失的导航页":"Fehlende Navigationsseiten automatisch erstellen","自动化":"Automatisierung","自动隐藏任意层级的 attachments、Attachments、attachment 和 attenments 文件夹及其中的内容。默认开启。":"Anhänge, Anhänge, Anhänge und Anwesenheitsordner sowie deren Inhalte auf jeder Ebene automatisch ausblenden. Standardmäßig aktiviert.","自动隐藏任意层级的 webviews 工具数据目录及其中的内容，名称不区分大小写。默认开启。":"Blenden Sie das Datenverzeichnis des Webviews-Tools und seinen Inhalt auf jeder Ebene automatisch aus. Beim Namen wird die Groß-/Kleinschreibung nicht beachtet. Standardmäßig aktiviert.","自定义工作台":"Maßgeschneiderte Werkbank","自定义排除":"benutzerdefinierte Ausschlüsse","自定义颜色":"Benutzerdefinierte Farbe","范围":"Umfang","范围 · 属性 · 链接":"Umfang · Attribut · Link","蓝色":"Blau","蓝色标记":"blaue Markierung","行为":"Verhalten","记录想法，整理知识，随时回顾。":"Zeichnen Sie Ideen auf, organisieren Sie Wissen und überprüfen Sie es jederzeit.","设置分类":"Einstellungskategorien","设置未保存：{0}":"Einstellungen nicht gespeichert: {0}","该文件夹正在处理，请稍后再试。":"Der Ordner wird verarbeitet. Bitte versuchen Sie es später noch einmal.","该文件正在处理，请稍后再试。":"Die Datei wird verarbeitet. Bitte versuchen Sie es später noch einmal.","请使用库内相对路径，例如 日记/2026；不能包含 .. 或特殊字符。":"Bitte verwenden Sie einen relativen Pfad innerhalb der Bibliothek, z. B. Tagebuch/2026; Es darf weder .. noch Sonderzeichen enthalten.","请先在Mobile Home设置中点击“初始化导航页”。":"Bitte klicken Sie zunächst in den Mobile Home-Einstellungen auf „Navigationsseite initialisieren“.","请先在设置 → 核心插件中启用“文件列表”。":"Bitte aktivieren Sie zunächst „Dateiliste“ unter Einstellungen → Kern-Plugins.","请先输入速记内容。":"Bitte geben Sie zuerst den Kurztextinhalt ein.","请先选择文件或文件夹。":"Bitte wählen Sie zunächst eine Datei oder einen Ordner aus.","请在导航页维护设置中管理自动生成的导航页。":"Bitte verwalten Sie die automatisch generierte Navigationsseite in den Einstellungen für die Navigationsseitenpflege.","请填写有效的筛选文件夹名称":"Bitte geben Sie einen gültigen Filterordnernamen ein","请输入名称。":"Bitte geben Sie einen Namen ein.","请输入库内文件夹路径。":"Bitte geben Sie den Pfad zum Ordner in der Bibliothek ein.","请输入文件夹名称。":"Bitte geben Sie einen Ordnernamen ein.","请输入有效的属性名。":"Bitte geben Sie einen gültigen Attributnamen ein.","请选择包含 view: filtered 和 filter 条件的筛选 MD":"Bitte wählen Sie ein gefiltertes MD aus, das die Ansicht „Gefiltert“ und die Filterbedingungen enthält","读取文件夹失败：{0}":"Ordner konnte nicht gelesen werden: {0}","调试":"debuggen","调试日志":"Debug-Protokoll","跟随 Obsidian":"Folgen Sie Obsidian","跟随主题色":"Folgen Sie der Themenfarbe","轻盈圆角":"Leicht abgerundete Ecken","输入{0}名称":"Geben Sie den Namen {0} ein","输入名称或路径搜索…":"Geben Sie einen Namen oder Pfad zur Suche ein …","输入或选择状态":"Geben Sie den Status ein oder wählen Sie ihn aus","输入标签，空格或逗号分隔":"Geben Sie Tags durch Leerzeichen oder Kommas getrennt ein","返回上级：[[{0}]]":"Zurück zur vorherigen Ebene: [[{0}]]","返回首页":"Zurück zur Startseite","还没有收藏的文件夹":"Es sind noch keine Favoritenordner vorhanden","这一天没有记录到文件修改。":"An diesem Tag wurden keine Dateiänderungen aufgezeichnet.","这个命令当前不可用。":"Dieser Befehl ist derzeit nicht verfügbar.","这个文件已不存在，请刷新首页。":"Diese Datei existiert nicht mehr. Bitte aktualisieren Sie die Homepage.","这个目录还没有笔记":"In diesem Verzeichnis sind noch keine Notizen vorhanden","选择{0}":"Wählen Sie {0}","选择创建位置":"Wählen Sie den Erstellungsort aus","选择喜欢的风格，图标和列表视图均生效。所有样式使用相同尺寸，预览与导航页同步。红黄蓝标记颜色仍优先显示。":"Wählen Sie Ihren bevorzugten Stil. Sowohl das Symbol als auch die Listenansicht werden wirksam. Alle Stile verwenden die gleichen Abmessungen und die Vorschau wird mit der Navigationsseite synchronisiert. Die Markierungsfarben Rot, Gelb und Blau werden weiterhin zuerst angezeigt.","选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。":"Wählen Sie ein Symbol, eine Liste oder eine Karte mit dem ersten Bild und Text aus oder wechseln Sie im Menü „Anzeige“ auf der Navigationsseite.","选择圆角、方格、纸页或无框画廊等排版，与上方颜色风格自由组合。只影响插件的导航页面。":"Wählen Sie Layouts wie abgerundete Ecken, Quadrate, Papierseiten oder rahmenlose Galerien und kombinieren Sie diese frei mit den oben genannten Farbstilen. Betrifft nur die Navigationsseite des Plugins.","选择已有模板":"Wählen Sie eine vorhandene Vorlage aus","选择已有筛选页面的路径":"Wählen Sie den Pfad zu einer vorhandenen Filterseite aus","选择收藏、日记或最近；收藏集中展示置顶笔记与常用目录。":"Wählen Sie „Sammlung“, „Tagebuch“ oder „Zuletzt verwendet“ aus. Die Sammlung zeigt angeheftete Notizen und häufig verwendete Verzeichnisse an einem Ort an.","选择文件夹":"Ordner auswählen","选择日期":"Datum auswählen","选择的项目中有同名的“{0}”，请分批操作。":"Das ausgewählte Projekt enthält „{0}“ mit demselben Namen. Bitte arbeiten Sie stapelweise.","选择的项目已不存在，请重新选择。":"Das ausgewählte Element ist nicht mehr vorhanden. Bitte wählen Sie es erneut aus.","选择首页显示的模块并调整顺序；各模块内容在自己的入口配置。":"Wählen Sie die auf der Startseite angezeigten Module aus und passen Sie die Reihenfolge an; Der Inhalt jedes Moduls wird an einem eigenen Eingang konfiguriert.","通常小、中、大显示约 6、10、14 行正文；方格资料柜采用单列条目，分别约 2、3、5 行。其余皮肤手机小／中为双列、大为单列；无框画廊的文字封面按比例裁切。":"Normalerweise zeigen kleine, mittlere und große Anzeigen etwa 6, 10 und 14 Textzeilen an. Rasterdatenschränke verwenden einspaltige Einträge, etwa 2, 3 bzw. 5 Zeilen. Die übrigen Skins sind zweispaltig für kleine/mittlere Telefone und einspaltig für große Telefone; Das Textcover der rahmenlosen Galerie wird proportional zugeschnitten.","速记":"Schnellnotiz","速记 {0} {1}":"Kurzschrift {0} {1}","速记保存文件夹":"Kurzschrift-Speicherordner","速记按日期和时间自动命名。":"Kurzschriften werden automatisch nach Datum und Uhrzeit benannt.","配置":"Konfiguration","重名文件过多，请换一个标题。":"Es gibt zu viele Dateien mit demselben Namen. Bitte ändern Sie den Titel.","重名文件过多，请稍后重试。":"Es sind zu viele Dateien mit demselben Namen vorhanden. Bitte versuchen Sie es später erneut.","重命名":"Umbenennen","重命名文件夹":"Ordner umbenennen","重命名文件夹…":"Ordner umbenennen…","重建当前导航页":"Aktuelle Navigationsseite neu erstellen","重新初始化":"Neu initialisieren","重新初始化会用当前目录页模板覆盖所有插件托管的导航页，包括用户可编辑区域。未由插件托管的同名笔记仍不会被直接覆盖。是否继续？":"Durch die Neuinitialisierung werden alle vom Plugin gehosteten Navigationsseiten, einschließlich der vom Benutzer bearbeitbaren Bereiche, mit der aktuellen Verzeichnisseitenvorlage überschrieben. Notizen mit demselben Namen, die nicht vom Plugin gehostet werden, werden weiterhin nicht direkt überschrieben. Weitermachen?","重新生成会用当前模板替换所有托管导航页，包括你在目录说明中写的内容。仅更新目录链接时，请使用“更新导航页”。":"Durch die Neugenerierung werden alle gehosteten Navigationsseiten durch die aktuelle Vorlage ersetzt, einschließlich dessen, was Sie in der Katalogbeschreibung geschrieben haben. Wenn Sie nur Verzeichnislinks aktualisieren, verwenden Sie „Navigationsseite aktualisieren“.","重新生成全部导航页":"Alle Navigationsseiten neu generieren","重置":"zurücksetzen","铺满":"Bedeckt","链接已有筛选 MD（可选）":"Link hat MD bereits gefiltert (optional)","闪电":"Blitz","随机回顾":"zufällige Überprüfung","隐藏 webviews 文件夹":"Webviews-Ordner ausblenden","隐藏文件夹":"Versteckter Ordner","隐藏附件文件夹":"Ordner mit Anhängen ausblenden","雾绿":"Nebelgrün","雾蓝":"Nebelblau","项目大小":"Elementgröße","颜色标记":"Farbmarkierung","颜色标记保存失败：{0}":"Speichern der Farbmarkierung fehlgeschlagen: {0}","颜色筛选":"Farbfilter","颜色风格":"Farbstil","首字母":"Name","首次初始化会备份已有同名目录页，然后创建由插件托管的导航页。重新初始化会先确认，然后用当前模板覆盖插件托管页的全部内容。":"Bei der ersten Initialisierung wird die vorhandene Verzeichnisseite mit demselben Namen gesichert und anschließend eine vom Plug-in gehostete Navigationsseite erstellt. Durch die Neuinitialisierung wird zunächst der gesamte Inhalt der Plug-in-Hosting-Seite bestätigt und dann mit der aktuellen Vorlage überschrieben.","首次打开会将现有模板保存为 Markdown 页面。":"Beim ersten Öffnen wird die vorhandene Vorlage als Markdown-Seite gespeichert.","首页":"Startseite","首页 根目录":"Stammverzeichnis der Homepage","首页使用工作台":"Startseite mit Workbench","首页设置":"Homepage-Einstellungen","首页（库根目录）":"Startseite (Stammverzeichnis der Bibliothek)","高级 / 工作区恢复":"Erweitert/Arbeitsbereich-Wiederherstellung","黄色":"Gelb","黄色标记":"gelbe Markierung","（任一符合）":"(jedes passt)","（全部符合）":"(Alles konsistent)","（含子目录）":"(einschließlich Unterverzeichnisse)","（已不存在）":"(existiert nicht mehr)","（所选项目已在此目录，请选择其他目录）":"(Das ausgewählte Projekt befindet sich bereits in diesem Verzeichnis, bitte wählen Sie ein anderes Verzeichnis)","（本层）":"(diese Etage)","＋ 新建":"+ Neu","＋ 添加":"+ Hinzufügen","＋ 添加属性条件":"+ Attributbedingungen hinzufügen","笔记与模板":"Notizen und Vorlagen","空白笔记":"Leere Notiz","模板不可用，请重新选择：{0}":"Vorlage nicht verfügbar. Bitte neu auswählen: {0}","选择模板":"Vorlage wählen","新建模板":"Neue Vorlage","模板文件夹":"Vorlagenordner","新建笔记默认模板":"Standardvorlage für Notizen","速记默认模板":"Standardvorlage für Schnellnotizen","新建时显示模板选择":"Vorlagenauswahl beim Erstellen anzeigen","记住上次使用的模板":"Letzte Vorlage merken","创建成功后，分别更新普通笔记和速记的默认模板。":"Nach dem Erstellen die Standardvorlage für Notizen und Schnellnotizen getrennt aktualisieren.","标题（选填）":"Titel (optional)","可选择库内的 Markdown 文件，支持 {{title}}、{{date}}、{{time}}、{{weekday}}、{{folder}} 和 {{date:YYYY-MM}}。":"Wähle eine Markdown-Datei im Tresor. Unterstützte Variablen sind {{title}}, {{date}}, {{time}}, {{weekday}}, {{folder}}, {{date:YYYY-MM}}.","标题 · 位置 · 属性":"Titel · Ort · Eigenschaften","标题 · 属性":"Titel · Eigenschaften","模板已更改，请重新选择。":"Die Vorlage wurde geändert. Bitte erneut auswählen.","属性值格式无效，请检查：{0}":"Ungültiger Eigenschaftswert: {0}","认领模板":"Vorlage importieren","已复制到模板文件夹：{0}":"In den Vorlagenordner kopiert: {0}","目录及子目录中的 Markdown 文件自动可用。认领模板会复制所选笔记，保留原文件。":"Markdown-Dateien in diesem Ordner und seinen Unterordnern stehen als Vorlagen zur Verfügung. Beim Import wird die Notiz kopiert. Das Original bleibt erhalten.","一键速记":"Schnellnotiz mit einem Tippen","跳过表单，按默认模板在速记文件夹中创建并打开笔记。":"Formular überspringen und eine neue Notiz mit der Standardvorlage im Schnellnotizen-Ordner erstellen und öffnen."},"fr":{"## 今日回顾":"## L'avis du jour","## 今日计划":"## Le plan du jour","## 今日记录":"## Le record du jour","## 自动导航":"## Navigation automatique","## 说明":"## Description","### 上级":"### Supérieur","### 子目录":"### Sous-répertoire","### 笔记":"### Remarques","(库根目录)":"(répertoire racine de la bibliothèque)","1 秒":"1 seconde","100 毫秒":"100 millisecondes","10月3日 · 12 项":"3 octobre · 12 articles","250 毫秒":"250 millisecondes","500 毫秒":"500 millisecondes","> 此区域由Mobile Home自动维护，请不要手动修改本节内容。":"> Cette zone est automatiquement entretenue par Mobile Home, merci de ne pas modifier le contenu de cette section manuellement.","Canvas · 无法读取画布，点击打开查看":"Toile · Impossible de lire la toile, cliquez pour ouvrir et voir","Canvas · 画布较大，点击打开查看":"Toile · La toile est plus grande, cliquez pour ouvrir et voir","Canvas · 画布预览加载中":"Toile · Chargement de l'aperçu de la toile","Canvas 文件":"Fichier de toile","Home":"Accueil","Home 所在目录":"Répertoire personnel","Home 文件名":"Nom du fichier personnel","MD 文件":"Fichier MD","MD 笔记":"Notes du médecin","Mobile Home":"Mobile Home","Mobile Home 设置":"Paramètres du navigateur mobile","Mobile Home尚未初始化，请先运行“初始化当前库”。":"Mobile Home n'a pas encore été initialisé, veuillez d'abord exécuter \"Initialiser la bibliothèque actuelle\".","PDF · {0} 页":"PDF · {0} pages","PDF · 文件较大，点击打开阅读":"PDF · Le fichier est volumineux, cliquez pour l'ouvrir et le lire","PDF · 暂时无法生成预览，点击打开阅读":"PDF · Temporairement impossible de générer un aperçu, cliquez pour ouvrir et lire","PDF · 需要密码，点击打开阅读":"PDF · Mot de passe requis, cliquez pour ouvrir et lire","PDF 文件":"Fichier PDF","PDF 文档":"Document PDF","UI 风格":"Style d'interface utilisateur","[navigator-cards] 保存日历活动失败":"[navigator-cards] Échec de l'enregistrement de l'événement du calendrier","[navigator-cards] 保存阅读位置失败":"[navigator-cards] Échec de l'enregistrement de la position de lecture","[navigator-cards] 保存阅读记录失败":"[navigator-cards] Échec de la sauvegarde de l'historique de lecture","[navigator-cards] 工作台路径更新失败":"[navigator-cards] La mise à jour du chemin du Workbench a échoué","_node 子目录名":"nom du sous-répertoire _node","_node 子目录（新建笔记自动归集）":"Sous-répertoire _node (les nouvelles notes sont automatiquement collectées)","{0} 个文件":"{0} fichiers","{0} 个较大或不可读取文件未计入":"{0} les fichiers volumineux ou illisibles ne sont pas comptabilisés","{0} 文件":"{0} fichiers","{0} 篇":"{0} articles","{0} 篇 · {1} 个文件夹":"{0} articles · {1} dossiers","{0} 篇笔记":"{0} remarques","{0} 篇笔记中的待办":"Tâches dans {0} notes","{0} 项":"{0} articles","{0} 项 · {1} 文件夹":"{0} éléments · {1} dossiers","{0} 项{1}":"{0} articles{1}","{0}{1}":"{0} {1}","{0}名称":"{0} nom","{0}年{1}月{2}日 {3}:{4}":"{0} {1} mois {2} jour {3} :{4}","{0}操作":"{0} opération","{0}标记":"Marqueur : {0}","{0}筛选":"Filtrer par {0}","{0}，修改 {1} 个文件":"{0}, modification de {1} fichiers","“{0}”已经在目标目录中，请选择其他目录。":"\"{0}\" se trouve déjà dans le répertoire cible, veuillez en sélectionner un autre.","“{0}”是文件，不能作为保存文件夹。":"\"{0}\" est un fichier et ne peut pas être utilisé comme dossier de sauvegarde.","“{0}”正在处理，请稍后再试。":"\"{0}\" est en cours de traitement, veuillez réessayer plus tard.","三种视图共用，默认铺满导航页。拖动滑条或点击按钮调整两侧留白。":"Les trois vues sont partagées et la page de navigation est couverte par défaut. Faites glisser le curseur ou cliquez sur le bouton pour ajuster l'espace blanc des deux côtés.","上一级":"Niveau précédent","上个月":"mois dernier","上次位置":"dernier emplacement","上移":"monter","上级目录":"Annuaire parent","下个月":"mois prochain","下移":"descendre","不含扩展名，默认 Home。":"Sans extension, la valeur par défaut est Accueil.","不含点，小写。例：excalidraw 会排除 .excalidraw.md / .excalidraw。":"Pas de points, minuscules. Exemple : excalidraw exclura .excalidraw.md / .excalidraw.","不支持的批量操作。":"Opérations par lots non prises en charge.","不等于":"pas égal à","不能单独复制或移动自动生成的导航页。":"Les pages de navigation générées automatiquement ne peuvent pas être copiées ou déplacées individuellement.","不能将文件夹复制或移入自身或它的子文件夹。":"Un dossier ne peut pas être copié ou déplacé dans lui-même ou dans ses sous-dossiers.","不能将文件夹移入自身或它的子文件夹。":"Un dossier ne peut pas être déplacé dans lui-même ou dans ses sous-dossiers.","个 Canvas":"Toile","个 PDF":"PDF","中":"milieu","主页":"Accueil","主页路径保存失败：{0}":"Échec de l'enregistrement du chemin de la page d'accueil : {0}","仅当从普通笔记中通过 [[xxx]] 创建新笔记时，才会将新笔记移动到当前目录的 _node。从导航页或文件浏览器创建的笔记保持在原目录，便于作为一级笔记使用。":"Ce n'est que lors de la création d'une nouvelle note via [[xxx]] à partir d'une note normale que la nouvelle note sera déplacée vers le _node du répertoire actuel. Les notes créées à partir de la page de navigation ou du navigateur de fichiers restent dans le répertoire d'origine pour une utilisation facile en tant que notes de premier niveau.","仅配置{0}。":"Configurez {0} uniquement.","今天":"aujourd'hui","从这里或左侧首页图标进入文件夹卡片。":"Entrez la fiche du dossier à partir d'ici ou depuis l'icône de la page d'accueil à gauche.","任一标签":"N’importe quelle étiquette","任一符合":"Au moins une condition","任务":"Tâche","任务已在其他地方修改，请刷新后再试。":"La tâche a été modifiée ailleurs, veuillez actualiser et réessayer.","任务来源已不存在。":"La source de la quête n'existe plus.","任务来源已不存在或被隐藏。":"La source de la quête n'existe plus ou est masquée.","任意层级的目录名匹配，大小写不敏感。":"Les noms de répertoire à tous les niveaux correspondent et ne sont pas sensibles à la casse.","位置 · 属性":"Emplacement·Propriété","位置：{0}":"Emplacement : {0}","使用导航页作为默认主页":"Utiliser la page de navigation comme page d'accueil par défaut","例如：进行中的项目":"Par exemple : les projets en cours","侧边栏 Home 图标":"Icône d'accueil de la barre latérale","保存":"Enregistrer","保存位置与导航页冲突，请更换文件夹。":"L'emplacement de sauvegarde est en conflit avec la page de navigation, veuillez modifier le dossier.","保存位置已有同名文件夹。":"L'emplacement de sauvegarde contient déjà un dossier du même nom.","保存修改":"Enregistrer les modifications","保存失败：{0}":"Échec de l'enregistrement : {0}","保存工作区快照":"Enregistrer un instantané d'espace de travail","保存并查看":"Enregistrer et afficher","保存文件类型失败：{0}":"Échec de l'enregistrement du type de fichier : {0}","保存标签、状态等筛选条件，像文件夹一样打开":"Enregistrez les filtres tels que les balises et le statut et ouvrez-les comme un dossier","修改文件数":"Nombre de fichiers modifiés","修改时间":"Date de modification","倒序 / 新到旧":"Ordre inversé / Du plus récent au plus ancien","入口名称（选填）":"Nom de l'entrée (facultatif)","入口图标":"icône d'entrée","全不选":"N'en sélectionner aucun","全选":"Tout sélectionner","全部可见文件":"Tous les fichiers visibles","全部文件":"Tous les fichiers","全部标签":"Toutes les étiquettes","全部符合":"Toutes les conditions","全量重建导航页":"Reconstruire entièrement la page de navigation","共 {0} 项，显示前 80 项；继续输入可缩小范围。":"{0} éléments au total, affichant les 80 premiers éléments ; continuez à taper pour réduire la plage.","关闭":"Fermer","关闭后隐藏没有可浏览文件的目录；包含子目录中的文件，按当前文件类型和隐藏规则计数。":"Masque les répertoires sans fichiers consultables lorsqu'ils sont fermés ; inclut les fichiers dans des sous-répertoires, comptés en fonction du type de fichier actuel et des règles de masquage.","关闭搜索":"Fermer la recherche","写日记":"tenir un journal","分类导航":"Navigation par catégorie","列表":"Liste","列表视图":"Vue en liste","创建":"créer","创建位置":"Créer un emplacement","创建时间":"Date de création","初始化":"initialisation","初始化后，当目录里没有同名导航页时，自动创建插件托管的导航页。":"Après initialisation, lorsqu'il n'y a pas de page de navigation du même nom dans l'annuaire, la page de navigation hébergée par le plug-in est automatiquement créée.","初始化当前库":"Initialiser la bibliothèque actuelle","删除":"Supprimer","删除…":"supprimer…","删除全部导航页":"Supprimer toutes les pages de navigation","删除全部导航页…":"Supprimer toutes les pages de navigation…","删除全部导航页（移至回收站）":"Supprimer toutes les pages de navigation (placer vers la corbeille)","删除属性":"Supprimer les attributs","删除文件":"Supprimer des fichiers","删除筛选文件夹":"Supprimer le dossier filtré","刷新":"rafraîchir","勾选并点亮的类型会显示，未选中的类型隐藏。默认仅显示 Markdown、Canvas 和 PDF。":"Les types cochés et allumés seront affichés et les types non cochés seront masqués. Seuls Markdown, Canvas et PDF sont affichés par défaut.","包含":"Inclure","包含 Home 和孤立导航页。移至 .trash 后暂停自动生成，不删除普通笔记。":"Contient les pages de navigation d'accueil et orphelines. Met en pause la génération automatique après le déplacement vers .trash et ne supprime pas les notes normales.","包含子目录":"Contient des sous-répertoires","匹配文件名（不含扩展），大小写不敏感。":"Correspond aux noms de fichiers (sans extension), insensible à la casse.","匹配方式":"Méthode de correspondance","卡片":"Cartes","卡片与文件列表":"Listes de cartes et de fichiers","卡片视图":"Vue en cartes","卡片视图大小":"taille de la vue de la carte","历史记录来自已有编辑记录及文件最后修改日期；此后每天的修改会持续记录。同一天同一文件只计一次。":"Les enregistrements d'historique proviennent des enregistrements d'édition existants et de la date de dernière modification du fichier ; les modifications quotidiennes ultérieures continueront d’être enregistrées. Un même dossier le même jour n'est comptabilisé qu'une seule fois.","双色":"Deux couleurs","取消":"Annuler","取消置顶笔记":"Annuler la note épinglée","取消置顶该目录":"Détacher ce répertoire","取消颜色筛选":"Annuler le filtre de couleur","叠层":"Empilé","可以在这里写目录说明、项目背景、常用链接。插件不会修改本节内容。":"Vous pouvez rédiger ici une description du répertoire, l’historique du projet et des liens communs. Les plugins ne modifieront pas le contenu de cette section.","名称":"nom","名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。":"Le nom ne peut pas contenir / \\ : * ? \" < > |, ou être . ou .. ou terminer par un point.","名称不能包含路径或特殊字符。":"Le nom ne peut pas contenir de chemins ni de caractères spéciaux.","启动 Obsidian 和点击加号新建标签页时，打开导航首页。默认开启。":"Lorsque vous lancez Obsidian et cliquez sur le signe plus pour créer un nouvel onglet, la page d'accueil de navigation s'ouvre. Activé par défaut.","启用 _node 自动归集":"Activer la collecte automatique _node","固定展示继续阅读、待办、标签和笔记库统计，自动适配窄屏和宽屏。关闭后恢复文件夹首页。":"Correction de l'affichage des statistiques de lecture continue, de tâches à faire, de balises et de bibliothèque de notes, automatiquement adapté aux écrans étroits et larges. Restaurez la page d'accueil du dossier après la fermeture.","固定工作台":"Tableau de bord épinglé","图标":"Icônes","图标视图":"Vue en icônes","图标视图大小":"Taille d'affichage de l'icône","图标颜色":"couleur de l'icône","图标颜色保存失败：{0}":"Échec de l'enregistrement de la couleur de l'icône : {0}","圆润":"moelleux","在 console 打印 [moc-nav] 日志。":"Imprimez les journaux [moc-nav] sur la console.","在 ribbon 显示 Home 按钮，点击新标签页打开 Home.md。":"Affichez le bouton Accueil dans le ruban et cliquez sur le nouvel onglet pour ouvrir Home.md.","在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。":"Placez un bouton vertical à trois points dans le coin supérieur droit de l’icône ou de la vignette d’aperçu, puis cliquez dessus pour ouvrir le menu d’action. Il est recommandé de l'activer pour iOS et iPad afin d'éviter les désagréments liés aux opérations d'appui long.","在左侧工具栏显示首页入口，点击在当前标签页打开导航首页。":"L'entrée de la page d'accueil s'affiche dans la barre d'outils de gauche et cliquez pour ouvrir la page d'accueil de navigation dans l'onglet actuel.","在文件列表中显示各文件夹的导航页；关闭则隐藏，包括主页导航文件。":"Afficher la page de navigation de chaque dossier dans la liste des fichiers ; désactivez-le pour le masquer, y compris le fichier de navigation de la page d'accueil.","在新标签页后台打开":"Ouvrir en arrière-plan dans un nouvel onglet","在每个目录下用于归集新笔记的子目录名。留空则使用 _node。改名前会保留旧目录。":"Le nom du sous-répertoire sous chaque répertoire utilisé pour collecter les nouvelles notes. Laissez vide pour utiliser _node. L'ancien répertoire sera conservé avant d'être renommé.","在笔记中添加 #标签，让想法有迹可循。":"Ajoutez des #tags à vos notes pour garder vos idées sur la bonne voie.","复制":"copie","复制到":"Copier vers","复制已完成，但颜色标记保存失败：{0}":"Copie terminée, mais l'enregistrement des marques de couleur a échoué : {0}","多选":"Choix multiple","大":"grand","始终显示":"toujours montrer","始终隐藏":"toujours caché","完成：{0}":"Terminé : {0}","实时更新等待时间":"Temps d'attente de mise à jour en temps réel","宽一点":"Plus large","宽度未保存：{0}":"Largeur non enregistrée : {0}","对应插件未启用或命令已不存在，请重新配置入口。":"Le plug-in correspondant n'est pas activé ou la commande n'existe plus. Veuillez reconfigurer l'entrée.","导航工具栏":"Barre d'outils de navigation","导航搜索":"Recherche de navigation","导航显示失败：{0}":"Échec de l'affichage de la navigation : {0}","导航更新失败：{0}":"Échec de la mise à jour de la navigation : {0}","导航自动更新":"Navigation automatiquement mise à jour","导航设置":"Paramètres de navigation","导航页中的自写说明也会一并移入回收站。普通笔记和备份文件不会删除，自动生成会暂停。再次点击“生成导航页”可以重新建立导航。":"Les descriptions auto-écrites dans la page de navigation seront également déplacées vers la corbeille. Les notes ordinaires et les fichiers de sauvegarde ne seront pas supprimés et la génération automatique sera suspendue. Cliquez à nouveau sur « Générer une page de navigation » pour rétablir la navigation.","导航页名称冲突过多。":"Il y a trop de conflits de noms de pages de navigation.","导航页名称冲突过多，请先整理目标目录。":"Il y a trop de conflits dans les noms des pages de navigation. Veuillez d'abord trier le répertoire cible.","导航页管理":"Gestion des pages de navigation","导航页自动维护":"Maintenance automatique de la page de navigation","导航页重名过多，请调整已有文件名。":"La page de navigation comporte trop de noms en double. Veuillez ajuster le nom du fichier existant.","将 {0} 项移入笔记库的 .trash 回收站。所选文件夹及其内容会一起移入。":"Déplacer {0} éléments vers le dossier .trash du coffre. Les dossiers sélectionnés seront déplacés avec leur contenu.","将 {0} 移入笔记库的 .trash 回收站。":"Déplacez {0} vers la corbeille .trash de la bibliothèque de notes.","将 {0} 篇由插件生成的导航页（含 Home）移到 Obsidian 的 .trash 回收站。":"Déplacez {0} pages de navigation (y compris Accueil) générées par les plug-ins vers la corbeille .trash d'Obsidian.","将“{0}”移入回收站，只删除筛选页面，匹配到的笔记会保留。":"Déplacez \"{0}\" vers la corbeille, seule la page filtrée sera supprimée et les notes correspondantes seront conservées.","将移动到回收站 {count} 个孤立导航页：\n{preview}\n\n是否继续？":"Déplacer {count} pages de navigation orphelines vers la corbeille :\n{preview}\n\nContinuer ?","小":"Petit","尚未添加，可通过搜索选择。":"Pas encore ajouté, peut être sélectionné via la recherche.","展开上级目录":"Développer le répertoire parent","属性值":"valeur d'attribut","属性名":"nom d'attribut","属性名重复，请合并后再创建。":"Les noms d'attributs sont dupliqués, veuillez les fusionner et les créer à nouveau.","属性用于新日记；当天已有日记时直接打开，保留原有内容和属性。":"Les propriétés sont utilisées pour les nouveaux journaux ; s'il y a un agenda pour la journée, ouvrez-le directement et conservez le contenu et les propriétés d'origine.","工作区快照保存失败，请查看控制台日志。":"L'instantané de l'espace de travail n'a pas pu être enregistré. Veuillez vérifier le journal de la console.","工作区快照已保存。":"Instantané de l'espace de travail enregistré.","工作台":"Tableau de bord","已{0}为 {1}，保留文件夹导航页。":"{0} a été converti en {1}, en conservant la page de navigation des dossiers.","已创建，但导航更新失败：{0}":"Créé, mais la mise à jour de la navigation a échoué : {0}","已删除 {0} 篇；其余导航页保留。删除失败：{1}":"{0} articles ont été supprimés ; les pages de navigation restantes restent. Échec de la suppression : {1}","已取消置顶":"Désépinglé","已取消置顶 {count} 个目录页。":"{count} pages du répertoire ont été désépinglées.","已处理 {mocCount} 个导航页和 Home（新建 {createdCount}，备份 {backupCount}）":"{mocCount} pages de navigation et page d'accueil traitées (nouveau {createdCount}, sauvegarde {backupCount})","已完成 {0}/{1} 项：{2}。请检查目标目录后再处理剩余项目。":"Éléments {0}/{1} terminés : {2}. Veuillez vérifier le répertoire cible avant de traiter les éléments restants.","已将 {0} 篇导航页移至 .trash，自动生成已暂停。":"{0} pages de navigation ont été déplacées vers .trash et la génération automatique a été suspendue.","已有同名筛选文件夹，请换一个名称。":"Un dossier de filtres portant le même nom existe déjà, veuillez modifier son nom.","已有标签":"Déjà tagué","已有状态":"Déjà en statut","已移动到回收站 {count} 个孤立导航页。":"{count} pages de navigation orphelines ont été déplacées vers la corbeille.","已移动，保留文件夹导航页，笔记命名为 {0}":"Déplacé, conservant la page de navigation du dossier, note nommée {0}","已置顶 {count} 个目录页。":"{count} pages du répertoire ont été épinglées.","已置顶到工作台":"Épinglé sur l'établi","已置顶到常用目录":"Épinglé dans le répertoire fréquemment utilisé","已设置":"Déjà défini","已移至回收站 {0}/{1} 项：{2}":"{0} éléments sur {1} déplacés vers la corbeille : {2}","已选 {0} 项":"{0} éléments sélectionnés","已选择 {0} 个项目":"{0} éléments sélectionnés","布局":"mise en page","常用目录":"Répertoires couramment utilisés","平面":"plat","库内相对路径；可选择已有文件夹，也可输入新路径，首次保存时自动创建。留空表示库根目录。":"Chemin relatif au sein de la bibliothèque ; vous pouvez sélectionner un dossier existant ou saisir un nouveau chemin, qui sera automatiquement créé lors de la première sauvegarde. Laissez vide pour indiquer le répertoire racine de la bibliothèque.","库根目录":"Répertoire racine de la bibliothèque","底栏最后一个按钮":"Le dernier bouton de la barre inférieure","开启后扫描器会跳过名为 _node 的子目录，里面的笔记不会出现在父目录导航页的直接笔记中；关闭则会列出。":"Lorsqu'il est allumé, le scanner ignorera le sous-répertoire nommé _node et les notes qui s'y trouvent n'apparaîtront pas dans les notes directes sur la page de navigation du répertoire parent ; s'il est désactivé, il sera répertorié.","当前文件夹已不存在，或不能移动根目录。":"Le dossier actuel n'existe plus ou le répertoire racine ne peut pas être déplacé.","当前文件夹已不存在，或不能重命名根目录。":"Le dossier actuel n'existe plus ou le répertoire racine ne peut pas être renommé.","当前文件夹已不存在，请先刷新导航。":"Le dossier actuel n'existe plus, veuillez d'abord actualiser la navigation.","当前版本 {0}":"Version actuelle {0}","当前目录已存在同名文件或文件夹，请换一个名称。":"Un fichier ou un dossier du même nom existe déjà dans le répertoire courant. Veuillez changer le nom.","当前目标文件夹已不存在或已隐藏，请重新选择。":"Le dossier de destination actuel n'existe plus ou est masqué, veuillez le sélectionner à nouveau.","当前筛选条件":"Filtres actuels","待办清单":"liste de choses à faire","待读队列":"File d'attente de lecture","快捷入口":"Entrée rapide","快捷入口自定义":"Personnalisation d'entrée rapide","快捷筛选":"Filtre rapide","恢复上次工作区":"Restaurer le dernier espace de travail","恢复文件目录侧栏":"Restaurer la barre latérale du répertoire de fichiers","恢复默认":"Restaurer les valeurs par défaut","我的笔记 · Reading Notes":"Mes notes · Notes de lecture","所有":"tous","所有文件":"Tous les fichiers","所有文件夹":"Tous les dossiers","所有颜色标记":"Tous les marqueurs de couleur","所选日期修改的文件":"Fichiers modifiés à la date sélectionnée","所选日期的文件列表":"Liste des fichiers pour la date sélectionnée","手机小／中／大分别每行显示 4／3／2 个项目，也可在导航页的“显示”菜单调整；列表视图不受影响。":"Les téléphones portables petits/moyens/grands affichent respectivement 4/3/2 éléments par ligne, qui peuvent également être ajustés dans le menu « Affichage » de la page de navigation ; la vue en liste n’est pas affectée.","打开 Home":"Accueil ouvert","打开 Home 失败。":"Échec de l'ouverture de l'accueil.","打开Mobile Home":"Ouvrir le navigateur mobile","打开{0}":"Ouvrir {0}","打开今日日记":"Ouvrir le journal du jour","打开失败：{0}":"Échec de l'ouverture : {0}","打开导航":"Ouvrir la navigation","打开导航失败：{0}":"Échec de l'ouverture de la navigation : {0}","打开插件设置":"Ouvrir les paramètres du plugin","打开文件失败：{0}":"Échec de l'ouverture du fichier : {0}","打开文件夹：{0}":"Ouvrir le dossier : {0}","打开来源":"source ouverte","打开模板页面":"Ouvrir la page du modèle","打开目标文件夹：{0}":"Ouvrir le dossier de destination : {0}","打开笔记或资料后，从这里接着读。":"Après avoir ouvert la note ou les informations, continuez à lire à partir d'ici.","打开笔记：{0}":"Ouvrir la note : {0}","扫描全库重建所有导航页与 Home。会覆盖现有托管内容。":"Analysez l'intégralité de la base de données et reconstruisez toutes les pages de navigation et l'accueil. Le contenu hébergé existant sera écrasé.","批量{0}":"Lot {0}","批量操作":"Opérations par lots","找到 {0} 篇笔记":"{0} notes trouvées","把 _node 排除出导航页扫描":"Exclure _node de l'analyse des pages de navigation","把目录页固定在目录最上方":"Épingler la page de table des matières en haut de la table des matières","拖动滑条或点击刻度，调整名称、日期、预览和工具栏文字。三种视图均生效，默认 100%。":"Faites glisser le curseur ou cliquez sur l'échelle pour ajuster le nom, la date, l'aperçu et le texte de la barre d'outils. Les trois vues sont valides, la valeur par défaut est 100 %.","按已保存的条件查看笔记":"Afficher les notes par critères enregistrés","按当前可浏览的笔记、PDF 和 Canvas 统计":"Statistiques par notes, PDF et Canvas actuellement consultables","排序":"Trier","排除扩展名":"Exclure l'extension","排除文件名（basename）":"Exclure le nom de fichier (nom de base)","排除目录名（任意层级）":"Exclure les noms de répertoires (n'importe quel niveau)","排除目录（路径前缀）":"exclure les répertoires (préfixe du chemin)","排除规则":"Règles d'exclusion","插件快捷入口":"Entrée rapide du plug-in","插件版本":"Version de l’extension","搜索":"Rechercher","搜索全部文件":"Rechercher tous les fichiers","搜索命令":"commande de recherche","搜索失败：{0}":"Échec de la recherche : {0}","搜索已启用插件的命令名称或 ID。禁用或卸载后入口显示为不可用。":"Recherchez le nom de commande ou l’ID d’un plugin activé. Le portail semble indisponible après avoir été désactivé ou désinstallé.","搜索已有标签":"Rechercher des balises existantes","搜索已有状态":"Rechercher un statut existant","搜索并添加命令":"Rechercher et ajouter des commandes","搜索并添加目录":"Rechercher et ajouter des répertoires","搜索并添加笔记":"Rechercher et ajouter des notes","搜索当前文件夹":"Rechercher le dossier actuel","搜索所有可见文件夹":"Rechercher tous les dossiers visibles","搜索日记模板":"Rechercher des modèles de journal","搜索标签笔记":"Rechercher des notes taguées","搜索目录":"Rechercher dans le catalogue","搜索目标文件夹":"Rechercher le dossier cible","搜索笔记":"Notes de recherche","搜索笔记名称或路径":"Rechercher le nom ou le chemin de la note","搜索筛选结果":"Résultats du filtre de recherche","操作":"fonctionner","操作失败：{0}":"Échec de l'opération : {0}","支持开发":"Soutenir le développement","收藏":"Favoris","收藏的文件夹":"Dossiers favoris","收起新建菜单":"Fermez le nouveau menu","整个笔记库":"Bibliothèque de notes complète","文件":"document","文件修改日历":"Calendrier de modification des fichiers","文件分类":"Classement des fichiers","文件变化后合并更新。默认 250 毫秒；连续操作会排队，避免同时写入。":"Fusionnez les mises à jour après les modifications de fichiers. Par défaut 250 millisecondes ; les opérations consécutives sont mises en file d'attente pour éviter les écritures simultanées.","文件变更时自动重建":"Reconstruire automatiquement lorsque les fichiers changent","文件名与目录导航页同名，请更换保存文件夹。":"Le nom du fichier porte le même nom que la page de navigation du répertoire. Veuillez modifier le dossier de sauvegarde.","文件名为 YYYY-MM-DD.md；当天已有日记直接继续写，否则按模板新建。":"Le nom du fichier est AAAA-MM-JJ.md ; s'il existe déjà un journal pour la journée, continuez à écrire directement, sinon créez-en un nouveau selon le modèle.","文件名：{0}.md":"Nom du fichier : {0}.md","文件夹":"dossier","文件夹名称":"nom du dossier","文件夹图标":"icône de dossier","文件夹图标样式":"Style d'icône de dossier","文件夹图标：{0}":"Icône de dossier : {0}","文件夹已不存在。":"Le dossier n'existe plus.","文件夹已经在这个位置。":"Le dossier se trouve déjà à cet emplacement.","文件夹路径":"chemin du dossier","文件夹颜色":"Couleur du dossier","文件夹：{0}":"Dossier : {0}","文件已不存在，请刷新导航。":"Le fichier n'existe plus, veuillez actualiser la navigation.","文件已不存在，请刷新日历。":"Le fichier n'existe plus, veuillez actualiser le calendrier.","文件已经在这个文件夹中。":"Le fichier est déjà dans ce dossier.","文件或文件夹已不存在。":"Le fichier ou le dossier n'existe plus.","文件操作":"Opérations sur les fichiers","文件操作已完成，但导航更新失败：{0}":"Opération sur le fichier terminée, mais la mise à jour de la navigation a échoué : {0}","文件类型":"Type de fichier","文件：{0}":"Fichier : {0}","文字大小":"taille du texte","文字大小保存失败：{0}":"Échec de l'enregistrement de la taille du texte : {0}","文字大小刻度":"échelle de taille du texte","文字大小实时预览":"Aperçu en temps réel de la taille du texte","文字大小：{0}%":"Taille du texte : {0} %","新 → 旧":"nouveau → ancien","新到旧":"du nouveau à l'ancien","新建":"Nouveau","新建{0}":"Nouveau {0}","新建快捷操作":"Créer une nouvelle action de raccourci","新建文件夹":"Nouveau dossier","新建日记":"Nouvelle entrée de journal","新建日记时使用；支持 {{date}}、{{time}}、{{weekday}}。当天文件已存在时只打开，不改写内容。":"Utilisé lors de la création d'un nouveau journal ; prend en charge {{date}}, {{time}}, {{weekday}}. Si le fichier du jour en cours existe déjà, il sera seulement ouvert et le contenu ne sera pas réécrit.","新建笔记":"Nouvelle note","新建筛选文件夹":"Nouveau dossier filtré","新建速记":"Nouvelle note rapide","方格资料柜":"Armoire d'information à carreaux","无框画廊":"galerie sans cadre","无法创建这种类型。":"Ce type ne peut pas être créé.","无法备份同名笔记，已保留原文件：{0}":"Impossible de sauvegarder la note portant le même nom, le fichier d'origine a été conservé : {0}","无法显示确认框，已取消清理。":"Impossible d'afficher la boîte de confirmation, nettoyage annulé.","无法显示确认框，已取消重新初始化。":"Impossible d'afficher la boîte de confirmation, réinitialisation annulée.","无法读取预览":"Impossible de lire l'aperçu","日历":"calendrier","日记":"Journal","日记与模板不能使用同一路径，请更换日记目录。":"Le journal et le modèle ne peuvent pas utiliser le même chemin. Veuillez modifier le répertoire du journal.","日记与速记":"Journal et notes rapides","日记保存文件夹":"Dossier de sauvegarde du journal","日记模板":"modèle de journal","日记模板已不存在，请在设置中重新选择或打开模板。":"Le modèle de journal n'existe plus, veuillez resélectionner ou ouvrir le modèle dans les paramètres.","旧 → 新":"ancien → nouveau","显示":"Affichage","显示 0 项文件夹":"Affichage de 0 dossiers","显示文件和文件夹操作按钮":"Afficher les boutons d'action des fichiers et des dossiers","显示文件夹导航 Markdown":"Afficher la navigation dans les dossiers Markdown","显示方式":"Mode d’affichage","显示的文件类型":"Types de fichiers affichés","显示设置":"paramètres d'affichage","显示设置保存失败：{0}":"Échec de l'enregistrement des paramètres d'affichage : {0}","暂无已有标签":"Aucune balise existante pour l'instant","暂无已有状态":"Aucun statut existant","暂无正文":"Pas encore de texte","暂时没有未完成的待办，留点时间给自己。":"Il n’y a rien d’inachevé pour l’instant, prenez juste du temps pour vous.","暖纸":"papier chaud","更多条件":"Plus de conditions","更多选项":"Plus d'options","更改后重新启用插件或重启 Obsidian 即可生效。":"Réactivez le module ou redémarrez Obsidian pour appliquer la modification.","更新导航页":"Mettre à jour la page de navigation","最近":"récent","最近一个月":"mois dernier","最近一个月没有修改的文件":"Fichiers qui n'ont pas été modifiés au cours du mois dernier","最近一周":"la semaine dernière","最近三天":"trois derniers jours","最近编辑":"Récemment édité","未发现孤立导航页。":"Aucune page de navigation orpheline trouvée.","未填写属性，直接创建笔记。":"Si les attributs ne sont pas renseignés, la note sera créée directement.","未知导航分类。":"Catégorie de navigation inconnue.","未设置":"pas réglé","本周新增":"Nouveau cette semaine","柔光":"lumière douce","柔和圆润":"Doux et rond","柔紫":"Violet doux","查看全部":"Voir tout","查看属性预览":"Voir l'aperçu de la propriété","标签":"Étiquettes","标签匹配":"correspondance de balises","标签漫游":"itinérance des balises","标签笔记列表":"Liste des notes sur les balises","标签请使用文字、数字、下划线、短横线或 /，不能只有数字。":"Veuillez utiliser du texte, des chiffres, des traits de soulignement, des tirets ou/et des étiquettes, pas uniquement des chiffres.","标签：#{0}":"Balise : #{0}","标题不能包含路径或特殊字符。":"Le titre ne peut pas contenir de chemins ou de caractères spéciaux.","标题最多 100 个字符。":"Le titre peut contenir jusqu'à 100 caractères.","根目录":"répertoire racine","模板的 YAML 属性格式无效，请修正模板后创建。":"Le format de l'attribut YAML du modèle n'est pas valide. Veuillez corriger le modèle et le créer.","模板重名过多，请先选择已有模板。":"Il y a trop de modèles portant le même nom, veuillez d'abord sélectionner un modèle existant.","正在保存速记，请稍候。":"Sauvegarde du raccourci, veuillez patienter.","此目录没有可选的子文件夹":"Ce répertoire n'a pas de sous-dossiers facultatifs","每次写完导航页后调用文件浏览器的置顶接口，使其显示在所属目录列表的最上方。关闭则不强制置顶。使用 Obsidian 私有 API，少数版本可能失效。":"Une fois chaque page de navigation écrite, appelez l'interface supérieure du navigateur de fichiers pour l'afficher en haut de la liste des répertoires. S'il est fermé, il ne sera pas forcé vers le haut. En utilisant l'API privée Obsidian, certaines versions peuvent ne pas fonctionner.","每行一个相对库根目录的路径，包含子目录。例如 Daily/2024 会排除 Daily/2024 及以下。":"Chaque ligne contient un chemin relatif au répertoire racine de la bibliothèque, y compris les sous-répertoires. Par exemple, Daily/2024 exclura Daily/2024 et les versions inférieures.","没有匹配的已有标签":"Aucune balise existante correspondante","没有匹配的已有状态":"Aucun état existant correspondant","没有匹配的文件夹":"Aucun dossier correspondant","没有匹配的文件夹或笔记":"Aucun dossier ou note correspondant","没有匹配的笔记。":"Il n'y a pas de notes correspondantes.","没有匹配的结果":"Aucun résultat correspondant","没有插件托管的导航页可删除。":"Les pages de navigation hébergées sans plugins peuvent être supprimées.","没有符合筛选条件的内容":"Aucun contenu ne correspond aux critères de filtre","浏览与整理你的资料":"Parcourez et organisez vos informations","浏览区域宽度":"Largeur de la zone de navigation","浏览文件、收藏与已保存的筛选文件夹":"Parcourez les fichiers, les collections et les dossiers de filtres enregistrés","浏览视图":"Vue Parcourir","浮动（跟随 Obsidian）":"Flotteur (suit l'obsidienne)","添加属性":"Ajouter des propriétés","清理孤立导航页":"Nettoyer les pages de navigation orphelines","清除颜色标记":"Marqueurs de couleur claire","状态":"Statut","状态 status":"Statut","状态匹配":"correspondance de statut","独立选择雾绿、柔紫、暖纸、雾蓝或跟随 Obsidian；自动适配浅色与深色，不改变布局和卡片形状。":"Choisissez indépendamment le vert brouillard, le violet doux, le papier chaud, le bleu brouillard ou suivez Obsidian ; s'adapte automatiquement aux couleurs claires et foncées sans modifier la disposition et la forme de la carte.","玻璃":"Verre","生成导航页":"Générer une page de navigation","用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。":"Utilisé pour créer des pages de répertoire pour l'hébergement de plugins. Doit contenir {{navigator}} ; le plugin mettra à jour uniquement la zone de navigation automatique.","用模板重新生成":"Régénérer avec un modèle","界面语言":"Langue de l’interface","监听库内文件事件，自动重建受影响的导航页。":"Surveillez les événements de fichiers dans la bibliothèque et reconstruisez automatiquement la page de navigation concernée.","目录":"Table des matières","目录快捷导航":"Navigation rapide dans l'annuaire","目录页模板":"Modèle de page de contenu","目录页模板必须包含 {{navigator}}。":"Le modèle de page de contenu doit contenir {{navigator}}.","目标文件夹已不存在。":"Le dossier de destination n'existe plus.","目标文件夹路径":"Chemin du dossier de destination","目标目录已有“{0}”，请选择其他目录。":"Le répertoire cible contient déjà \"{0}\", veuillez en choisir un autre.","目标目录已有同名文件或文件夹，请选择其他目录。":"Le répertoire cible contient déjà un fichier ou un dossier du même nom. Veuillez sélectionner un autre répertoire.","目标目录已有同名文件，无法移动。请先重命名或选择其他目录。":"Le répertoire cible contient déjà un fichier du même nom et ne peut pas être déplacé. Veuillez d'abord renommer ou sélectionner un autre répertoire.","相对库根目录，留空表示根目录。":"Par rapport au répertoire racine de la bibliothèque, laissez vide pour indiquer le répertoire racine.","看板":"Kanban","确认":"confirmer","移入回收站":"Déplacer vers la corbeille","移动":"se déplacer","移动到":"passer à","移动到…":"Passer à…","移动文件":"Déplacer des fichiers","移动文件夹":"Déplacer le dossier","移至回收站":"Déplacer vers la corbeille","移除":"Retirer","窄一点":"plus étroit","立体":"tridimensionnel","立即保存":"économisez maintenant","立即全量重建":"Reconstruire entièrement immédiatement","笔记":"remarques","笔记和文件夹在当前标签页打开；进入首页后清空该标签页的浏览历史。":"Les notes et les dossiers sont ouverts dans l'onglet actuel ; effacez l’historique de navigation de cet onglet après avoir accédé à la page d’accueil.","笔记属性":"Propriétés des notes","笔记库统计":"Noter les statistiques de la base de données","笔记或目录已不存在。":"La note ou la table des matières n'existe plus.","第 {0} 页":"Page {0}","等于":"égal","筛选":"Filtres","筛选 MD 的 filter JSON 无效，请修正后重试":"Le filtre JSON pour filtrer MD n'est pas valide, veuillez le corriger et réessayer.","筛选 MD 缺少 filter 条件":"État du filtre manquant dans le MD du filtre","筛选文件夹":"Dossiers filtrés","筛选条件格式有误":"Le format du filtre est incorrect","筛选范围更新失败：{0}":"Échec de la mise à jour de la plage de filtre : {0}","筛选页面名称冲突过多":"Trop de conflits de noms de pages de filtrage","筛选页面已不存在。":"La page de filtre n'existe plus.","筛选页面已不存在或格式已变化，未覆盖":"La page filtre n'existe plus ou le format a changé et n'est pas couvert.","筛选页面格式无效":"Le format de la page de filtre n'est pas valide","筛选：{0}":"Filtre : {0}","管理":"gérer","篇笔记":"remarques","红色":"rouge","红色标记":"marque rouge","纸页书架":"bibliothèque en papier","线框":"Filaire","经典布局":"disposition classique","继续阅读":"Continuer la lecture","继续阅读：{0}":"Continuer la lecture : {0}","编辑筛选":"Modifier les filtres","编辑筛选 ":"Modifier les filtres","编辑筛选文件夹":"Modifier le dossier filtré","缺少设置项：{0}":"Paramètre manquant : {0}","置顶笔记":"Notes épinglées","置顶该目录":"Épinglez ce répertoire en haut","自动保存工作区快照，并在重新打开 Obsidian 时恢复上次关闭前打开的标签页和窗口布局。":"Enregistrez automatiquement un instantané de votre espace de travail et restaurez la disposition des onglets et des fenêtres qui étaient ouverts lorsque vous avez rouvert Obsidian.","自动创建缺失的导航页":"Créer automatiquement les pages de navigation manquantes","自动化":"Automatisation","自动隐藏任意层级的 attachments、Attachments、attachment 和 attenments 文件夹及其中的内容。默认开启。":"Masquez automatiquement les pièces jointes, les pièces jointes, les pièces jointes et les dossiers de présence ainsi que leur contenu à n'importe quel niveau. Activé par défaut.","自动隐藏任意层级的 webviews 工具数据目录及其中的内容，名称不区分大小写。默认开启。":"Masquez automatiquement le répertoire de données de l'outil WebViews et son contenu à n'importe quel niveau. Le nom n'est pas sensible à la casse. Activé par défaut.","自定义工作台":"Etabli personnalisé","自定义排除":"exclusions personnalisées","自定义颜色":"Couleur personnalisée","范围":"portée","范围 · 属性 · 链接":"portée · attribut · lien","蓝色":"bleu","蓝色标记":"marque bleue","行为":"Comportement","记录想法，整理知识，随时回顾。":"Enregistrez vos idées, organisez vos connaissances et révisez-les à tout moment.","设置分类":"Catégories des paramètres","设置未保存：{0}":"Paramètres non enregistrés : {0}","该文件夹正在处理，请稍后再试。":"Le dossier est en cours de traitement, veuillez réessayer plus tard.","该文件正在处理，请稍后再试。":"Le fichier est en cours de traitement, veuillez réessayer plus tard.","请使用库内相对路径，例如 日记/2026；不能包含 .. 或特殊字符。":"Veuillez utiliser un chemin relatif dans la bibliothèque, tel que journal/2026 ; il ne peut pas contenir de .. ou de caractères spéciaux.","请先在Mobile Home设置中点击“初始化导航页”。":"Veuillez d'abord cliquer sur « Initialiser la page de navigation » dans les paramètres de Mobile Home.","请先在设置 → 核心插件中启用“文件列表”。":"Veuillez d'abord activer « Liste de fichiers » dans Paramètres → Plugins principaux.","请先输入速记内容。":"Veuillez d'abord saisir le contenu abrégé.","请先选择文件或文件夹。":"Veuillez d'abord sélectionner un fichier ou un dossier.","请在导航页维护设置中管理自动生成的导航页。":"Veuillez gérer la page de navigation générée automatiquement dans les paramètres de maintenance de la page de navigation.","请填写有效的筛选文件夹名称":"Veuillez saisir un nom de dossier de filtre valide","请输入名称。":"Veuillez saisir un nom.","请输入库内文件夹路径。":"Veuillez entrer le chemin d'accès au dossier dans la bibliothèque.","请输入文件夹名称。":"Veuillez saisir un nom de dossier.","请输入有效的属性名。":"Veuillez saisir un nom d'attribut valide.","请选择包含 view: filtered 和 filter 条件的筛选 MD":"Veuillez sélectionner un MD filtré contenant la vue : filtré et conditions de filtrage","读取文件夹失败：{0}":"Échec de la lecture du dossier : {0}","调试":"déboguer","调试日志":"journal de débogage","跟随 Obsidian":"Suivre Obsidienne","跟随主题色":"Suivez la couleur du thème","轻盈圆角":"Coins légèrement arrondis","输入{0}名称":"Saisissez le nom de {0}","输入名称或路径搜索…":"Entrez le nom ou le chemin pour rechercher…","输入或选择状态":"Entrez ou sélectionnez le statut","输入标签，空格或逗号分隔":"Saisissez des balises séparées par des espaces ou des virgules","返回上级：[[{0}]]":"Revenir au niveau précédent : [[{0}]]","返回首页":"Retour à la page d'accueil","还没有收藏的文件夹":"Il n'y a pas encore de dossiers favoris","这一天没有记录到文件修改。":"Aucune modification de fichier n'a été enregistrée à ce jour.","这个命令当前不可用。":"Cette commande est actuellement indisponible.","这个文件已不存在，请刷新首页。":"Ce fichier n'existe plus, veuillez actualiser la page d'accueil.","这个目录还没有笔记":"Il n'y a pas encore de notes dans ce répertoire","选择{0}":"Sélectionnez {0}","选择创建位置":"Sélectionnez l'emplacement de création","选择喜欢的风格，图标和列表视图均生效。所有样式使用相同尺寸，预览与导航页同步。红黄蓝标记颜色仍优先显示。":"Choisissez votre style préféré, l'affichage par icône et par liste prendra effet. Tous les styles utilisent les mêmes dimensions et les aperçus sont synchronisés avec la page de navigation. Les couleurs des marqueurs rouge, jaune et bleu sont toujours affichées en premier.","选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。":"Sélectionnez une icône, une liste ou une carte avec la première image et le texte, ou changez-la dans le menu « Affichage » sur la page de navigation.","选择圆角、方格、纸页或无框画廊等排版，与上方颜色风格自由组合。只影响插件的导航页面。":"Choisissez des mises en page telles que des coins arrondis, des carrés, des pages papier ou des galeries sans cadre, et combinez-les librement avec les styles de couleurs ci-dessus. Affecte uniquement la page de navigation du plugin.","选择已有模板":"Sélectionnez un modèle existant","选择已有筛选页面的路径":"Sélectionnez le chemin d'accès à une page de filtre existante","选择收藏、日记或最近；收藏集中展示置顶笔记与常用目录。":"Sélectionnez Collection, Journal ou Récent ; La collection affiche les notes épinglées et les répertoires fréquemment utilisés en un seul endroit.","选择文件夹":"Sélectionner un dossier","选择日期":"Sélectionnez une date","选择的项目中有同名的“{0}”，请分批操作。":"Le projet sélectionné contient \"{0}\" du même nom, veuillez opérer par lots.","选择的项目已不存在，请重新选择。":"L'élément sélectionné n'existe plus, veuillez le sélectionner à nouveau.","选择首页显示的模块并调整顺序；各模块内容在自己的入口配置。":"Sélectionnez les modules affichés sur la page d'accueil et ajustez l'ordre ; le contenu de chaque module est configuré à sa propre entrée.","通常小、中、大显示约 6、10、14 行正文；方格资料柜采用单列条目，分别约 2、3、5 行。其余皮肤手机小／中为双列、大为单列；无框画廊的文字封面按比例裁切。":"Habituellement, les petits, moyens et grands affichent environ 6, 10 et 14 lignes de texte ; les armoires de données en grille utilisent des entrées à une seule colonne, respectivement environ 2, 3 et 5 lignes. Le reste des skins est à double colonne pour les téléphones petits/moyens et à simple colonne pour les grands téléphones ; la couverture du texte de la galerie sans cadre est recadrée proportionnellement.","速记":"Note rapide","速记 {0} {1}":"Raccourci {0} {1}","速记保存文件夹":"dossier de sauvegarde abrégé","速记按日期和时间自动命名。":"Les raccourcis sont automatiquement nommés par date et heure.","配置":"Configuration","重名文件过多，请换一个标题。":"Il y a trop de fichiers portant le même nom, veuillez modifier le titre.","重名文件过多，请稍后重试。":"Il y a trop de fichiers portant le même nom, veuillez réessayer plus tard.","重命名":"Rebaptiser","重命名文件夹":"Renommer le dossier","重命名文件夹…":"Renommer le dossier…","重建当前导航页":"Reconstruire la page de navigation actuelle","重新初始化":"Réinitialiser","重新初始化会用当前目录页模板覆盖所有插件托管的导航页，包括用户可编辑区域。未由插件托管的同名笔记仍不会被直接覆盖。是否继续？":"La réinitialisation écrasera toutes les pages de navigation hébergées par le plugin, y compris les zones modifiables par l'utilisateur, par le modèle de page de répertoire actuel. Les notes portant le même nom qui ne sont pas hébergées par le plugin ne seront toujours pas écrasées directement. Continuer?","重新生成会用当前模板替换所有托管导航页，包括你在目录说明中写的内容。仅更新目录链接时，请使用“更新导航页”。":"La régénération remplacera toutes les pages de navigation hébergées par le modèle actuel, y compris ce que vous avez écrit dans la description du catalogue. Lors de la mise à jour uniquement des liens de répertoire, utilisez Mettre à jour la page de navigation.","重新生成全部导航页":"Régénérer toutes les pages de navigation","重置":"réinitialiser","铺满":"Couvert","链接已有筛选 MD（可选）":"Le lien a déjà filtré MD (facultatif)","闪电":"foudre","随机回顾":"examen aléatoire","隐藏 webviews 文件夹":"Masquer le dossier des vues Web","隐藏文件夹":"Dossier caché","隐藏附件文件夹":"Masquer le dossier des pièces jointes","雾绿":"vert brouillard","雾蓝":"brume bleue","项目大小":"Taille des éléments","颜色标记":"Marquage couleur","颜色标记保存失败：{0}":"Échec de l'enregistrement des marques de couleur : {0}","颜色筛选":"filtre de couleur","颜色风格":"style de couleur","首字母":"Nom","首次初始化会备份已有同名目录页，然后创建由插件托管的导航页。重新初始化会先确认，然后用当前模板覆盖插件托管页的全部内容。":"La première initialisation sauvegardera la page de répertoire existante du même nom, puis créera une page de navigation hébergée par le plug-in. La réinitialisation confirmera d'abord puis écrasera tout le contenu de la page d'hébergement du plug-in avec le modèle actuel.","首次打开会将现有模板保存为 Markdown 页面。":"L'ouvrir pour la première fois enregistrera le modèle existant en tant que page Markdown.","首页":"Accueil","首页 根目录":"Répertoire racine de la page d'accueil","首页使用工作台":"Page d'accueil utilisant Workbench","首页设置":"Paramètres de la page d'accueil","首页（库根目录）":"Page d'accueil (répertoire racine de la bibliothèque)","高级 / 工作区恢复":"Récupération avancée/espace de travail","黄色":"jaune","黄色标记":"marque jaune","（任一符合）":"(n'importe lequel correspond)","（全部符合）":"(Tous cohérents)","（含子目录）":"(y compris les sous-répertoires)","（已不存在）":"(n'existe plus)","（所选项目已在此目录，请选择其他目录）":"(Le projet sélectionné est déjà dans ce répertoire, veuillez en choisir un autre)","（本层）":"(cet étage)","＋ 新建":"+ Nouveau","＋ 添加":"+ Ajouter","＋ 添加属性条件":"+ Ajouter des conditions d'attribut","笔记与模板":"Notes et modèles","空白笔记":"Note vide","模板不可用，请重新选择：{0}":"Modèle indisponible. Choisissez-en un autre : {0}","选择模板":"Choisir un modèle","新建模板":"Nouveau modèle","模板文件夹":"Dossier des modèles","新建笔记默认模板":"Modèle de note par défaut","速记默认模板":"Modèle de note rapide par défaut","新建时显示模板选择":"Afficher les modèles à la création","记住上次使用的模板":"Mémoriser le dernier modèle","创建成功后，分别更新普通笔记和速记的默认模板。":"Après la création, actualiser séparément le modèle des notes et celui des notes rapides.","标题（选填）":"Titre (facultatif)","可选择库内的 Markdown 文件，支持 {{title}}、{{date}}、{{time}}、{{weekday}}、{{folder}} 和 {{date:YYYY-MM}}。":"Choisissez un fichier Markdown du coffre. Variables disponibles {{title}}, {{date}}, {{time}}, {{weekday}}, {{folder}}, {{date:YYYY-MM}}.","标题 · 位置 · 属性":"Titre · Emplacement · Propriétés","标题 · 属性":"Titre · Propriétés","模板已更改，请重新选择。":"Le modèle a changé. Sélectionnez-le à nouveau.","属性值格式无效，请检查：{0}":"Valeur de propriété incorrecte : {0}","认领模板":"Importer un modèle","已复制到模板文件夹：{0}":"Copié dans le dossier des modèles : {0}","目录及子目录中的 Markdown 文件自动可用。认领模板会复制所选笔记，保留原文件。":"Les fichiers Markdown de ce dossier et de ses sous-dossiers sont disponibles comme modèles. L’import crée une copie de la note et conserve l’original.","一键速记":"Note rapide en un geste","跳过表单，按默认模板在速记文件夹中创建并打开笔记。":"Ignorer le formulaire et ouvrir une nouvelle note dans le dossier des notes rapides avec le modèle par défaut."},"es":{"## 今日回顾":"## Revisión de hoy","## 今日计划":"## El plan de hoy","## 今日记录":"## El récord de hoy","## 自动导航":"## Navegación automática","## 说明":"## Descripción","### 上级":"### Superior","### 子目录":"### Subdirectorio","### 笔记":"### Notas","(库根目录)":"(directorio raíz de la biblioteca)","1 秒":"1 segundo","100 毫秒":"100 milisegundos","10月3日 · 12 项":"3 de octubre · 12 artículos","250 毫秒":"250 milisegundos","500 毫秒":"500 milisegundos","> 此区域由Mobile Home自动维护，请不要手动修改本节内容。":"> Esta área la mantiene Mobile Home automáticamente; no modifique el contenido de esta sección manualmente.","Canvas · 无法读取画布，点击打开查看":"Lienzo · No se puede leer el lienzo, haga clic para abrir y ver","Canvas · 画布较大，点击打开查看":"Lienzo · El lienzo es más grande, haga clic para abrir y ver","Canvas · 画布预览加载中":"Lienzo · Carga previa del lienzo","Canvas 文件":"Archivo de lienzo","Home":"Inicio","Home 所在目录":"Directorio de inicio","Home 文件名":"Nombre del archivo de inicio","MD 文件":"archivo MD","MD 笔记":"notas medicas","Mobile Home":"Mobile Home","Mobile Home 设置":"Configuración del navegador móvil","Mobile Home尚未初始化，请先运行“初始化当前库”。":"Mobile Home aún no se ha inicializado. Primero ejecute \"Inicializar biblioteca actual\".","PDF · {0} 页":"PDF · {0} páginas","PDF · 文件较大，点击打开阅读":"PDF · El archivo es grande, haga clic para abrir y leer","PDF · 暂时无法生成预览，点击打开阅读":"PDF · Temporalmente no se puede generar una vista previa, haga clic para abrir y leer","PDF · 需要密码，点击打开阅读":"PDF · Se requiere contraseña, haga clic para abrir y leer","PDF 文件":"archivo pdf","PDF 文档":"documento pdf","UI 风格":"estilo de interfaz de usuario","[navigator-cards] 保存日历活动失败":"[navigator-cards] No se pudo guardar el evento del calendario","[navigator-cards] 保存阅读位置失败":"[navigator-cards] No se pudo guardar la posición de lectura","[navigator-cards] 保存阅读记录失败":"[navigator-cards] No se pudo guardar el historial de lectura","[navigator-cards] 工作台路径更新失败":"[navigator-cards] Error en la actualización de la ruta del Workbench","_node 子目录名":"_nombre del subdirectorio de nodo","_node 子目录（新建笔记自动归集）":"Subdirectorio _node (las nuevas notas se recopilan automáticamente)","{0} 个文件":"{0} archivos","{0} 个较大或不可读取文件未计入":"{0} archivos grandes o ilegibles no se cuentan","{0} 文件":"{0} archivos","{0} 篇":"{0} artículos","{0} 篇 · {1} 个文件夹":"{0} artículos · {1} carpetas","{0} 篇笔记":"{0} notas","{0} 篇笔记中的待办":"Tareas pendientes en {0} notas","{0} 项":"{0} artículos","{0} 项 · {1} 文件夹":"{0} elementos · {1} carpetas","{0} 项{1}":"{0} elementos{1}","{0}{1}":"{0} {1}","{0}名称":"{0} nombre","{0}年{1}月{2}日 {3}:{4}":"{0} {1} mes {2} día {3}:{4}","{0}操作":"{0} operación","{0}标记":"Marcador: {0}","{0}筛选":"Filtrar por {0}","{0}，修改 {1} 个文件":"{0}, {1} archivos modificados","“{0}”已经在目标目录中，请选择其他目录。":"\"{0}\" ya está en el directorio de destino; seleccione otro directorio.","“{0}”是文件，不能作为保存文件夹。":"\"{0}\" es un archivo y no se puede utilizar como carpeta para guardar.","“{0}”正在处理，请稍后再试。":"\"{0}\" se está procesando. Vuelve a intentarlo más tarde.","三种视图共用，默认铺满导航页。拖动滑条或点击按钮调整两侧留白。":"Las tres vistas se comparten y la página de navegación está cubierta de forma predeterminada. Arrastre el control deslizante o haga clic en el botón para ajustar el espacio en blanco en ambos lados.","上一级":"Nivel anterior","上个月":"mes pasado","上次位置":"última ubicación","上移":"subir","上级目录":"Directorio principal","下个月":"mes próximo","下移":"bajar","不含扩展名，默认 Home。":"Sin extensión, el valor predeterminado es Inicio.","不含点，小写。例：excalidraw 会排除 .excalidraw.md / .excalidraw。":"Sin puntos, en minúsculas. Ejemplo: excalidraw excluirá .excalidraw.md/.excalidraw.","不支持的批量操作。":"Operaciones por lotes no admitidas.","不等于":"no igual a","不能单独复制或移动自动生成的导航页。":"Las páginas de navegación generadas automáticamente no se pueden copiar ni mover individualmente.","不能将文件夹复制或移入自身或它的子文件夹。":"Una carpeta no se puede copiar ni mover dentro de sí misma ni de sus subcarpetas.","不能将文件夹移入自身或它的子文件夹。":"Una carpeta no se puede mover dentro de sí misma ni en sus subcarpetas.","个 Canvas":"Lienzo","个 PDF":"PDF","中":"medio","主页":"Inicio","主页路径保存失败：{0}":"No se pudo guardar la ruta de la página de inicio: {0}","仅当从普通笔记中通过 [[xxx]] 创建新笔记时，才会将新笔记移动到当前目录的 _node。从导航页或文件浏览器创建的笔记保持在原目录，便于作为一级笔记使用。":"Solo cuando se crea una nueva nota a través de [[xxx]] desde una nota normal, la nueva nota se moverá al _nodo del directorio actual. Las notas creadas desde la página de navegación o el explorador de archivos permanecen en el directorio original para facilitar su uso como notas de primer nivel.","仅配置{0}。":"Configure {0} únicamente.","今天":"hoy","从这里或左侧首页图标进入文件夹卡片。":"Ingrese a la tarjeta de carpeta desde aquí o desde el ícono de la página de inicio a la izquierda.","任一标签":"Cualquier etiqueta","任一符合":"Cualquiera de las condiciones","任务":"Tarea","任务已在其他地方修改，请刷新后再试。":"La tarea se ha modificado en otro lugar; actualice e inténtelo de nuevo.","任务来源已不存在。":"La fuente de la misión ya no existe.","任务来源已不存在或被隐藏。":"La fuente de la misión ya no existe o está oculta.","任意层级的目录名匹配，大小写不敏感。":"Los nombres de directorio de cualquier nivel coinciden y no distinguen entre mayúsculas y minúsculas.","位置 · 属性":"Ubicación·Propiedad","位置：{0}":"Ubicación: {0}","使用导航页作为默认主页":"Usar la página de navegación como página de inicio predeterminada","例如：进行中的项目":"Por ejemplo: proyectos en curso","侧边栏 Home 图标":"Icono de inicio de la barra lateral","保存":"Guardar","保存位置与导航页冲突，请更换文件夹。":"La ubicación para guardar entra en conflicto con la página de navegación; cambie la carpeta.","保存位置已有同名文件夹。":"La ubicación para guardar ya tiene una carpeta con el mismo nombre.","保存修改":"Guardar cambios","保存失败：{0}":"Error al guardar: {0}","保存工作区快照":"Guardar una instantánea del espacio de trabajo","保存并查看":"Guardar y ver","保存文件类型失败：{0}":"No se pudo guardar el tipo de archivo: {0}","保存标签、状态等筛选条件，像文件夹一样打开":"Guarde filtros como etiquetas y estados y ábralos como una carpeta","修改文件数":"Número de archivos modificados","修改时间":"Fecha de modificación","倒序 / 新到旧":"Orden inverso/del más nuevo al más antiguo","入口名称（选填）":"Nombre de la entrada (opcional)","入口图标":"icono de entrada","全不选":"No seleccionar ninguno","全选":"Seleccionar todo","全部可见文件":"Todos los archivos visibles","全部文件":"Todos los archivos","全部标签":"Todas las etiquetas","全部符合":"Todas las condiciones","全量重建导航页":"Reconstruir completamente la página de navegación","共 {0} 项，显示前 80 项；继续输入可缩小范围。":"{0} artículos en total, que muestran los primeros 80 artículos; Continúe escribiendo para reducir el rango.","关闭":"Cerrar","关闭后隐藏没有可浏览文件的目录；包含子目录中的文件，按当前文件类型和隐藏规则计数。":"Oculta directorios sin archivos navegables cuando está cerrado; Incluye archivos en subdirectorios, contados según el tipo de archivo actual y las reglas de ocultación.","关闭搜索":"Cerrar búsqueda","写日记":"llevar un diario","分类导航":"Navegación por categorías","列表":"Lista","列表视图":"Vista de lista","创建":"crear","创建位置":"Crear ubicación","创建时间":"Fecha de creación","初始化":"inicialización","初始化后，当目录里没有同名导航页时，自动创建插件托管的导航页。":"Después de la inicialización, cuando no hay una página de navegación con el mismo nombre en el directorio, se crea automáticamente la página de navegación alojada por el complemento.","初始化当前库":"Inicializar la biblioteca actual","删除":"Eliminar","删除…":"borrar…","删除全部导航页":"Eliminar todas las páginas de navegación","删除全部导航页…":"Eliminar todas las páginas de navegación...","删除全部导航页（移至回收站）":"Eliminar todas las páginas de navegación (mover a la papelera)","删除属性":"Eliminar atributos","删除文件":"Eliminar archivos","删除筛选文件夹":"Eliminar la carpeta de filtro","刷新":"refrescar","勾选并点亮的类型会显示，未选中的类型隐藏。默认仅显示 Markdown、Canvas 和 PDF。":"Se mostrarán los tipos marcados e iluminados, y los tipos no marcados se ocultarán. De forma predeterminada, solo se muestran Markdown, Canvas y PDF.","包含":"Incluir","包含 Home 和孤立导航页。移至 .trash 后暂停自动生成，不删除普通笔记。":"Contiene páginas de navegación de inicio y huérfanas. Detiene la generación automática después de pasar a la papelera y no elimina las notas normales.","包含子目录":"Contiene subdirectorios","匹配文件名（不含扩展），大小写不敏感。":"Coincide con nombres de archivos (sin extensión), no distingue entre mayúsculas y minúsculas.","匹配方式":"método de emparejamiento","卡片":"Tarjetas","卡片与文件列表":"Listas de tarjetas y archivos","卡片视图":"Vista de tarjetas","卡片视图大小":"tamaño de vista de tarjeta","历史记录来自已有编辑记录及文件最后修改日期；此后每天的修改会持续记录。同一天同一文件只计一次。":"Los registros históricos provienen de registros de edición existentes y de la última fecha de modificación del archivo; Se seguirán registrando las modificaciones diarias posteriores. El mismo expediente del mismo día sólo se cuenta una vez.","双色":"dos colores","取消":"Cancelar","取消置顶笔记":"Cancelar nota fijada","取消置顶该目录":"Desanclar este directorio","取消颜色筛选":"Cancelar filtro de color","叠层":"apilados","可以在这里写目录说明、项目背景、常用链接。插件不会修改本节内容。":"Puede escribir una descripción del directorio, antecedentes del proyecto y enlaces comunes aquí. Los complementos no modificarán el contenido de esta sección.","名称":"nombre","名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。":"El nombre no puede contener / \\ : * ? \" < > |, o ser . o .. o terminar con un punto.","名称不能包含路径或特殊字符。":"El nombre no puede contener rutas ni caracteres especiales.","启动 Obsidian 和点击加号新建标签页时，打开导航首页。默认开启。":"Cuando inicia Obsidian y hace clic en el signo más para crear una nueva pestaña, se abre la página de inicio de navegación. Habilitado de forma predeterminada.","启用 _node 自动归集":"Habilitar la recopilación automática de _node","固定展示继续阅读、待办、标签和笔记库统计，自动适配窄屏和宽屏。关闭后恢复文件夹首页。":"Se corrigió la visualización de estadísticas de lectura continua, tareas pendientes, etiquetas y biblioteca de notas, adaptadas automáticamente a pantallas estrechas y anchas. Restaure la página de inicio de la carpeta después de cerrarla.","固定工作台":"Panel fijo","图标":"Iconos","图标视图":"Vista de iconos","图标视图大小":"Tamaño de vista de icono","图标颜色":"color del icono","图标颜色保存失败：{0}":"No se pudo guardar el color del icono: {0}","圆润":"meloso","在 console 打印 [moc-nav] 日志。":"Imprima los registros [moc-nav] en la consola.","在 ribbon 显示 Home 按钮，点击新标签页打开 Home.md。":"Muestre el botón Inicio en la cinta y haga clic en la nueva pestaña para abrir Home.md.","在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。":"Coloque un botón vertical de tres puntos en la esquina superior derecha del icono o miniatura de vista previa y haga clic en él para abrir el menú de acciones. Se recomienda activar esto para iOS y iPad para evitar el inconveniente de realizar operaciones de pulsación prolongada.","在左侧工具栏显示首页入口，点击在当前标签页打开导航首页。":"La entrada de la página de inicio se muestra en la barra de herramientas izquierda y haga clic para abrir la página de inicio de navegación en la pestaña actual.","在文件列表中显示各文件夹的导航页；关闭则隐藏，包括主页导航文件。":"Muestra la página de navegación de cada carpeta en la lista de archivos; Desactívelo para ocultarlo, incluido el archivo de navegación de la página de inicio.","在新标签页后台打开":"Abrir en segundo plano en una nueva pestaña","在每个目录下用于归集新笔记的子目录名。留空则使用 _node。改名前会保留旧目录。":"El nombre del subdirectorio bajo cada directorio utilizado para recopilar nuevas notas. Déjelo en blanco para usar _node. El directorio antiguo se conservará antes de cambiarle el nombre.","在笔记中添加 #标签，让想法有迹可循。":"Agregue #etiquetas a sus notas para mantener sus ideas encaminadas.","复制":"Copiar","复制到":"Copiar a","复制已完成，但颜色标记保存失败：{0}":"Copia completada, pero no se pudo guardar la marca de color: {0}","多选":"opción múltiple","大":"grande","始终显示":"mostrar siempre","始终隐藏":"siempre escondido","完成：{0}":"Completado: {0}","实时更新等待时间":"Tiempo de espera de actualización en tiempo real","宽一点":"más ancho","宽度未保存：{0}":"Ancho no guardado: {0}","对应插件未启用或命令已不存在，请重新配置入口。":"El complemento correspondiente no está habilitado o el comando ya no existe. Vuelva a configurar la entrada.","导航工具栏":"Barra de herramientas de navegación","导航搜索":"búsqueda de navegación","导航显示失败：{0}":"Error en la visualización de navegación: {0}","导航更新失败：{0}":"Error en la actualización de navegación: {0}","导航自动更新":"Navegación actualizada automáticamente","导航设置":"Ajustes de navegación","导航页中的自写说明也会一并移入回收站。普通笔记和备份文件不会删除，自动生成会暂停。再次点击“生成导航页”可以重新建立导航。":"Las descripciones escritas por uno mismo en la página de navegación también se moverán a la papelera. Las notas ordinarias y los archivos de respaldo no se eliminarán y se pausará la generación automática. Haga clic en \"Generar página de navegación\" nuevamente para restablecer la navegación.","导航页名称冲突过多。":"Hay demasiados conflictos de nombres de páginas de navegación.","导航页名称冲突过多，请先整理目标目录。":"Hay demasiados conflictos en los nombres de las páginas de navegación. Primero ordene el directorio de destino.","导航页管理":"Gestión de páginas de navegación","导航页自动维护":"Mantenimiento automático de la página de navegación.","导航页重名过多，请调整已有文件名。":"La página de navegación tiene demasiados nombres duplicados. Ajuste el nombre del archivo existente.","将 {0} 项移入笔记库的 .trash 回收站。所选文件夹及其内容会一起移入。":"Mover {0} elementos a la carpeta .trash de la bóveda. Las carpetas seleccionadas se moverán con todo su contenido.","将 {0} 移入笔记库的 .trash 回收站。":"Mueva {0} a la papelera de reciclaje .trash de la biblioteca de notas.","将 {0} 篇由插件生成的导航页（含 Home）移到 Obsidian 的 .trash 回收站。":"Mueva {0} páginas de navegación (incluida la Inicio) generadas por complementos a la papelera de reciclaje .trash de Obsidian.","将“{0}”移入回收站，只删除筛选页面，匹配到的笔记会保留。":"Mueva \"{0}\" a la papelera de reciclaje, solo se eliminará la página filtrada y se conservarán las notas coincidentes.","将移动到回收站 {count} 个孤立导航页：\n{preview}\n\n是否继续？":"Mover {count} páginas de navegación huérfanas a la papelera:\n{preview}\n\n¿Continuar?","小":"Pequeño","尚未添加，可通过搜索选择。":"Aún no agregado, se puede seleccionar mediante la búsqueda.","展开上级目录":"Expandir el directorio principal","属性值":"valor del atributo","属性名":"nombre del atributo","属性名重复，请合并后再创建。":"Los nombres de los atributos están duplicados; combínelos y créelos nuevamente.","属性用于新日记；当天已有日记时直接打开，保留原有内容和属性。":"Las propiedades se utilizan para nuevos diarios; si hay un diario para el día, ábralo directamente y conserve el contenido y las propiedades originales.","工作区快照保存失败，请查看控制台日志。":"No se pudo guardar la instantánea del espacio de trabajo; verifique el registro de la consola.","工作区快照已保存。":"Instantánea del espacio de trabajo guardada.","工作台":"Panel","已{0}为 {1}，保留文件夹导航页。":"{0} se ha convertido en {1}, conservando la página de navegación de carpetas.","已创建，但导航更新失败：{0}":"Creado, pero la actualización de navegación falló: {0}","已删除 {0} 篇；其余导航页保留。删除失败：{1}":"Se han eliminado {0} artículos; las páginas de navegación restantes permanecen. Error al eliminar: {1}","已取消置顶":"Desanclar","已取消置顶 {count} 个目录页。":"Se han desanclado {count} páginas del directorio.","已处理 {mocCount} 个导航页和 Home（新建 {createdCount}，备份 {backupCount}）":"{mocCount} páginas de navegación y Inicio procesadas (nuevo {createdCount}, copia de seguridad {backupCount})","已完成 {0}/{1} 项：{2}。请检查目标目录后再处理剩余项目。":"{0}/{1} elementos completados: {2}. Verifique el directorio de destino antes de procesar los elementos restantes.","已将 {0} 篇导航页移至 .trash，自动生成已暂停。":"{0} páginas de navegación se han movido a .trash y se ha suspendido la generación automática.","已有同名筛选文件夹，请换一个名称。":"Ya existe una carpeta de filtro con el mismo nombre; cambie su nombre.","已有标签":"Ya etiquetado","已有状态":"Ya en estado","已移动到回收站 {count} 个孤立导航页。":"{count} páginas de navegación huérfanas se han movido a la papelera.","已移动，保留文件夹导航页，笔记命名为 {0}":"Movido, manteniendo la página de navegación de carpetas, nota denominada {0}","已置顶 {count} 个目录页。":"Se han fijado {count} páginas del directorio.","已置顶到工作台":"Fijado al banco de trabajo","已置顶到常用目录":"Anclado en un directorio de uso frecuente","已设置":"Ya configurado","已移至回收站 {0}/{1} 项：{2}":"Se movieron {0} de {1} elementos a la papelera: {2}","已选 {0} 项":"{0} elementos seleccionados","已选择 {0} 个项目":"{0} elementos seleccionados","布局":"disposición","常用目录":"Directorios de uso común","平面":"departamento","库内相对路径；可选择已有文件夹，也可输入新路径，首次保存时自动创建。留空表示库根目录。":"Ruta relativa dentro de la biblioteca; puede seleccionar una carpeta existente o ingresar una nueva ruta, que se creará automáticamente al guardarla por primera vez. Déjelo en blanco para indicar el directorio raíz de la biblioteca.","库根目录":"Directorio raíz de la biblioteca","底栏最后一个按钮":"El último botón en la barra inferior.","开启后扫描器会跳过名为 _node 的子目录，里面的笔记不会出现在父目录导航页的直接笔记中；关闭则会列出。":"Cuando se enciende, el escáner omitirá el subdirectorio llamado _node y las notas allí no aparecerán en las notas directas en la página de navegación del directorio principal; si está desactivado, aparecerá en la lista.","当前文件夹已不存在，或不能移动根目录。":"La carpeta actual ya no existe o el directorio raíz no se puede mover.","当前文件夹已不存在，或不能重命名根目录。":"La carpeta actual ya no existe o no se puede cambiar el nombre del directorio raíz.","当前文件夹已不存在，请先刷新导航。":"La carpeta actual ya no existe. Primero actualice la navegación.","当前版本 {0}":"Versión actual {0}","当前目录已存在同名文件或文件夹，请换一个名称。":"Ya existe un archivo o carpeta con el mismo nombre en el directorio actual. Por favor cambie el nombre.","当前目标文件夹已不存在或已隐藏，请重新选择。":"La carpeta de destino actual ya no existe o está oculta; selecciónela nuevamente.","当前筛选条件":"Filtros actuales","待办清单":"lista de tareas pendientes","待读队列":"Cola de lectura","快捷入口":"Entrada rápida","快捷入口自定义":"Personalización de entrada rápida","快捷筛选":"filtro rápido","恢复上次工作区":"Restaurar el último espacio de trabajo","恢复文件目录侧栏":"Restaurar la barra lateral del directorio de archivos","恢复默认":"Restaurar valor predeterminado","我的笔记 · Reading Notes":"Mis notas · Notas de lectura","所有":"todo","所有文件":"Todos los archivos","所有文件夹":"Todas las carpetas","所有颜色标记":"Todos los marcadores de colores.","所选日期修改的文件":"Archivos modificados en la fecha seleccionada.","所选日期的文件列表":"Lista de archivos para la fecha seleccionada","手机小／中／大分别每行显示 4／3／2 个项目，也可在导航页的“显示”菜单调整；列表视图不受影响。":"Los teléfonos móviles pequeños/medianos/grandes muestran 4/3/2 elementos por línea respectivamente, que también se pueden ajustar en el menú \"Pantalla\" en la página de navegación; la vista de lista no se ve afectada.","打开 Home":"Inicio abierto","打开 Home 失败。":"No se pudo abrir Inicio.","打开Mobile Home":"Abrir navegador móvil","打开{0}":"Abrir {0}","打开今日日记":"Abrir el diario de hoy","打开失败：{0}":"Error al abrir: {0}","打开导航":"Abrir navegación","打开导航失败：{0}":"No se pudo abrir la navegación: {0}","打开插件设置":"Abrir la configuración del complemento","打开文件失败：{0}":"No se pudo abrir el archivo: {0}","打开文件夹：{0}":"Abrir carpeta: {0}","打开来源":"fuente abierta","打开模板页面":"Abrir página de plantilla","打开目标文件夹：{0}":"Abrir carpeta de destino: {0}","打开笔记或资料后，从这里接着读。":"Después de abrir la nota o información, continúa leyendo desde aquí.","打开笔记：{0}":"Nota abierta: {0}","扫描全库重建所有导航页与 Home。会覆盖现有托管内容。":"Escanee toda la base de datos y reconstruya todas las páginas de navegación y el Inicio. Se sobrescribirá el contenido alojado existente.","批量{0}":"Lote {0}","批量操作":"Operaciones por lotes","找到 {0} 篇笔记":"{0} notas encontradas","把 _node 排除出导航页扫描":"Excluir _node del escaneo de la página de navegación","把目录页固定在目录最上方":"Fijar la página de la tabla de contenido en la parte superior de la tabla de contenido","拖动滑条或点击刻度，调整名称、日期、预览和工具栏文字。三种视图均生效，默认 100%。":"Arrastre el control deslizante o haga clic en la escala para ajustar el nombre, la fecha, la vista previa y el texto de la barra de herramientas. Las tres vistas son válidas; el valor predeterminado es 100%.","按已保存的条件查看笔记":"Ver notas por criterios guardados","按当前可浏览的笔记、PDF 和 Canvas 统计":"Estadísticas por notas, archivos PDF y Canvas actualmente visibles","排序":"Ordenar","排除扩展名":"Excluir extensión","排除文件名（basename）":"Excluir nombre de archivo (nombre base)","排除目录名（任意层级）":"Excluir nombres de directorio (cualquier nivel)","排除目录（路径前缀）":"excluir directorios (prefijo de ruta)","排除规则":"Reglas de exclusión","插件快捷入口":"Entrada rápida del complemento","插件版本":"Versión del complemento","搜索":"Buscar","搜索全部文件":"Buscar todos los archivos","搜索命令":"comando de búsqueda","搜索失败：{0}":"La búsqueda falló: {0}","搜索已启用插件的命令名称或 ID。禁用或卸载后入口显示为不可用。":"Busque el nombre del comando o el ID de un complemento habilitado. El portal parece no estar disponible después de desactivarlo o desinstalarlo.","搜索已有标签":"Buscar etiquetas existentes","搜索已有状态":"Buscar estado existente","搜索并添加命令":"Buscar y agregar comandos","搜索并添加目录":"Buscar y agregar directorios","搜索并添加笔记":"Buscar y agregar notas","搜索当前文件夹":"Buscar carpeta actual","搜索所有可见文件夹":"Buscar todas las carpetas visibles","搜索日记模板":"Buscar plantillas de diario","搜索标签笔记":"Buscar notas etiquetadas","搜索目录":"Buscar catálogo","搜索目标文件夹":"Buscar carpeta de destino","搜索笔记":"Notas de búsqueda","搜索笔记名称或路径":"Buscar nombre o ruta de la nota","搜索筛选结果":"Resultados del filtro de búsqueda","操作":"funcionar","操作失败：{0}":"Operación fallida: {0}","支持开发":"Apoyar el desarrollo","收藏":"Favoritos","收藏的文件夹":"Carpetas favoritas","收起新建菜单":"Cerrar el nuevo menú","整个笔记库":"Biblioteca de notas completa","文件":"documento","文件修改日历":"Calendario de modificación de archivos","文件分类":"Clasificación de archivos","文件变化后合并更新。默认 250 毫秒；连续操作会排队，避免同时写入。":"Fusionar actualizaciones después de cambios de archivos. Predeterminado 250 milisegundos; Las operaciones consecutivas se ponen en cola para evitar escrituras simultáneas.","文件变更时自动重建":"Reconstruir automáticamente cuando los archivos cambian","文件名与目录导航页同名，请更换保存文件夹。":"El nombre del archivo tiene el mismo nombre que la página de navegación del directorio. Por favor cambie la carpeta de guardado.","文件名为 YYYY-MM-DD.md；当天已有日记直接继续写，否则按模板新建。":"El nombre del archivo es AAAA-MM-DD.md; si ya existe un diario para el día, continúe escribiendo directamente; en caso contrario, cree uno nuevo según la plantilla.","文件名：{0}.md":"Nombre de archivo: {0}.md","文件夹":"carpeta","文件夹名称":"nombre de la carpeta","文件夹图标":"icono de carpeta","文件夹图标样式":"Estilo de icono de carpeta","文件夹图标：{0}":"Icono de carpeta: {0}","文件夹已不存在。":"La carpeta ya no existe.","文件夹已经在这个位置。":"La carpeta ya está en esta ubicación.","文件夹路径":"ruta de la carpeta","文件夹颜色":"Color de carpeta","文件夹：{0}":"Carpeta: {0}","文件已不存在，请刷新导航。":"El archivo ya no existe, actualice la navegación.","文件已不存在，请刷新日历。":"El archivo ya no existe, actualice el calendario.","文件已经在这个文件夹中。":"El archivo ya está en esta carpeta.","文件或文件夹已不存在。":"El archivo o carpeta ya no existe.","文件操作":"Operaciones de archivos","文件操作已完成，但导航更新失败：{0}":"Operación de archivo completada, pero falla la actualización de navegación: {0}","文件类型":"tipo de archivo","文件：{0}":"Archivo: {0}","文字大小":"tamaño del texto","文字大小保存失败：{0}":"Error al guardar el tamaño del texto: {0}","文字大小刻度":"escala de tamaño de texto","文字大小实时预览":"Vista previa en tiempo real del tamaño del texto","文字大小：{0}%":"Tamaño del texto: {0}%","新 → 旧":"nuevo → viejo","新到旧":"nuevo a viejo","新建":"Nuevo","新建{0}":"Nuevo {0}","新建快捷操作":"Crear una nueva acción de acceso directo","新建文件夹":"Nueva carpeta","新建日记":"Nueva entrada del diario","新建日记时使用；支持 {{date}}、{{time}}、{{weekday}}。当天文件已存在时只打开，不改写内容。":"Se usa al crear una entrada del diario y admite {{date}}, {{time}} y {{weekday}}. Si ya existe la nota de hoy, se abre sin modificarla.","新建笔记":"Nueva nota","新建筛选文件夹":"Nueva carpeta de filtro","新建速记":"Nueva nota rápida","方格资料柜":"Gabinete de información a cuadros","无框画廊":"galería sin marco","无法创建这种类型。":"Este tipo no se puede crear.","无法备份同名笔记，已保留原文件：{0}":"No se puede realizar una copia de seguridad de la nota con el mismo nombre; se ha conservado el archivo original: {0}","无法显示确认框，已取消清理。":"No se puede mostrar el cuadro de confirmación, limpieza cancelada.","无法显示确认框，已取消重新初始化。":"No se puede mostrar el cuadro de confirmación, reinicialización cancelada.","无法读取预览":"No se puede leer la vista previa","日历":"calendario","日记":"Diario","日记与模板不能使用同一路径，请更换日记目录。":"El diario y la plantilla no pueden utilizar la misma ruta. Por favor cambie el directorio del diario.","日记与速记":"Diario y notas rápidas","日记保存文件夹":"Carpeta para guardar el diario","日记模板":"plantilla de diario","日记模板已不存在，请在设置中重新选择或打开模板。":"La plantilla del diario ya no existe. Vuelva a seleccionarla o ábrala en la configuración.","旧 → 新":"viejo → nuevo","显示":"Visualización","显示 0 项文件夹":"Mostrando 0 carpetas","显示文件和文件夹操作按钮":"Mostrar botones de acción de archivos y carpetas","显示文件夹导航 Markdown":"Mostrar navegación por carpetas Markdown","显示方式":"Modo de vista","显示的文件类型":"Tipos de archivos mostrados","显示设置":"configuración de pantalla","显示设置保存失败：{0}":"No se pudo guardar la configuración de pantalla: {0}","暂无已有标签":"Aún no existen etiquetas","暂无已有状态":"Sin estado existente","暂无正文":"Aún no hay texto","暂时没有未完成的待办，留点时间给自己。":"No hay ninguna tarea pendiente por ahora, sólo tómate un tiempo para ti.","暖纸":"papel caliente","更多条件":"Más condiciones","更多选项":"Más opciones","更改后重新启用插件或重启 Obsidian 即可生效。":"Vuelve a activar el complemento o reinicia Obsidian para aplicar el cambio.","更新导航页":"Actualizar página de navegación","最近":"reciente","最近一个月":"mes pasado","最近一个月没有修改的文件":"Archivos que no han sido modificados en el último mes","最近一周":"la semana pasada","最近三天":"últimos tres días","最近编辑":"Editado recientemente","未发现孤立导航页。":"No se encontró ninguna página de navegación huérfana.","未填写属性，直接创建笔记。":"Si no se completan los atributos, la nota se creará directamente.","未知导航分类。":"Categoría de navegación desconocida.","未设置":"no establecido","本周新增":"Nuevo esta semana","柔光":"luz suave","柔和圆润":"Suave y redondo","柔紫":"Púrpura suave","查看全部":"Ver todo","查看属性预览":"Ver vista previa de la propiedad","标签":"Etiquetas","标签匹配":"coincidencia de etiquetas","标签漫游":"etiqueta itinerante","标签笔记列表":"Lista de notas de etiquetas","标签请使用文字、数字、下划线、短横线或 /，不能只有数字。":"Utilice texto, números, guiones bajos, guiones o / para las etiquetas, no solo números.","标签：#{0}":"Etiqueta: #{0}","标题不能包含路径或特殊字符。":"El título no puede contener rutas ni caracteres especiales.","标题最多 100 个字符。":"El título puede tener hasta 100 caracteres.","根目录":"directorio raíz","模板的 YAML 属性格式无效，请修正模板后创建。":"El formato del atributo YAML de la plantilla no es válido. Corrija la plantilla y créela.","模板重名过多，请先选择已有模板。":"Hay demasiadas plantillas con el mismo nombre. Seleccione primero una plantilla existente.","正在保存速记，请稍候。":"Guardando taquigrafía, espere.","此目录没有可选的子文件夹":"Este directorio no tiene subcarpetas opcionales.","每次写完导航页后调用文件浏览器的置顶接口，使其显示在所属目录列表的最上方。关闭则不强制置顶。使用 Obsidian 私有 API，少数版本可能失效。":"Después de escribir cada página de navegación, llame a la interfaz superior del explorador de archivos para mostrarla en la parte superior de la lista de directorios. Si está cerrado, no será forzado a subir. Al utilizar la API privada de Obsidian, es posible que algunas versiones no funcionen.","每行一个相对库根目录的路径，包含子目录。例如 Daily/2024 会排除 Daily/2024 及以下。":"Cada línea contiene una ruta relativa al directorio raíz de la biblioteca, incluidos los subdirectorios. Por ejemplo, Diario/2024 excluirá Diario/2024 e inferiores.","没有匹配的已有标签":"No hay etiquetas existentes que coincidan","没有匹配的已有状态":"No hay ningún estado existente coincidente","没有匹配的文件夹":"No hay carpeta coincidente","没有匹配的文件夹或笔记":"No hay carpeta o nota coincidente","没有匹配的笔记。":"No hay notas coincidentes.","没有匹配的结果":"No hay resultados coincidentes","没有插件托管的导航页可删除。":"Las páginas de navegación alojadas sin complementos se pueden eliminar.","没有符合筛选条件的内容":"Ningún contenido coincidió con los criterios de filtro.","浏览与整理你的资料":"Navega y organiza tu información","浏览区域宽度":"Ancho del área de exploración","浏览文件、收藏与已保存的筛选文件夹":"Explorar archivos, colecciones y carpetas de filtros guardados","浏览视图":"Vista de exploración","浮动（跟随 Obsidian）":"Flotador (sigue a la obsidiana)","添加属性":"Agregar propiedades","清理孤立导航页":"Limpiar páginas de navegación huérfanas","清除颜色标记":"Marcadores de colores claros","状态":"Estado","状态 status":"Estado","状态匹配":"coincidencia de estado","独立选择雾绿、柔紫、暖纸、雾蓝或跟随 Obsidian；自动适配浅色与深色，不改变布局和卡片形状。":"Elija de forma independiente verde niebla, violeta suave, papel cálido, azul niebla o siga la obsidiana; se adapta automáticamente a colores claros y oscuros sin cambiar el diseño ni la forma de la tarjeta.","玻璃":"Vaso","生成导航页":"Generar página de navegación","用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。":"Se utiliza para crear páginas de directorio para alojamiento de complementos. Debe contener {{navigator}}; el complemento solo actualizará el área de navegación automática.","用模板重新生成":"Regenerar con plantilla","界面语言":"Idioma de la interfaz","监听库内文件事件，自动重建受影响的导航页。":"Supervise los eventos de archivos en la biblioteca y reconstruya automáticamente la página de navegación afectada.","目录":"Tabla de contenido","目录快捷导航":"Navegación rápida del directorio.","目录页模板":"Plantilla de página de contenido","目录页模板必须包含 {{navigator}}。":"La plantilla de la página de contenido debe contener {{navigator}}.","目标文件夹已不存在。":"La carpeta de destino ya no existe.","目标文件夹路径":"Ruta de la carpeta de destino","目标目录已有“{0}”，请选择其他目录。":"El directorio de destino ya tiene \"{0}\", elija otro directorio.","目标目录已有同名文件或文件夹，请选择其他目录。":"El directorio de destino ya tiene un archivo o carpeta con el mismo nombre. Por favor seleccione otro directorio.","目标目录已有同名文件，无法移动。请先重命名或选择其他目录。":"El directorio de destino ya tiene un archivo con el mismo nombre y no se puede mover. Primero cambie el nombre o seleccione un directorio diferente.","相对库根目录，留空表示根目录。":"En relación con el directorio raíz de la biblioteca, déjelo en blanco para indicar el directorio raíz.","看板":"Kanban","确认":"confirmar","移入回收站":"Mover a la papelera de reciclaje","移动":"mover","移动到":"convidar a","移动到…":"Convidar a…","移动文件":"Mover archivos","移动文件夹":"Mover carpeta","移至回收站":"Mover a la papelera","移除":"Eliminar","窄一点":"más estrecho","立体":"tridimensional","立即保存":"guardar ahora","立即全量重建":"Reconstruir en su totalidad inmediatamente","笔记":"notas","笔记和文件夹在当前标签页打开；进入首页后清空该标签页的浏览历史。":"Las notas y carpetas se abren en la pestaña actual; borre el historial de navegación de esa pestaña después de ingresar a la página de inicio.","笔记属性":"Propiedades de nota","笔记库统计":"Nota estadísticas de la base de datos","笔记或目录已不存在。":"La nota o índice ya no existe.","第 {0} 页":"Página {0}","等于":"igual","筛选":"Filtros","筛选 MD 的 filter JSON 无效，请修正后重试":"El filtro JSON para filtrar MD no es válido, corríjalo e inténtelo nuevamente.","筛选 MD 缺少 filter 条件":"Falta la condición del filtro MD del filtro","筛选文件夹":"Carpetas de filtro","筛选条件格式有误":"El formato del filtro es incorrecto","筛选范围更新失败：{0}":"Error al actualizar el rango de filtro: {0}","筛选页面名称冲突过多":"Demasiados conflictos de nombres de páginas de filtro","筛选页面已不存在。":"La página de filtro ya no existe.","筛选页面已不存在或格式已变化，未覆盖":"La página de filtro ya no existe o el formato ha cambiado y no está cubierta.","筛选页面格式无效":"El formato de la página de filtro no es válido","筛选：{0}":"Filtro: {0}","管理":"administrar","篇笔记":"notas","红色":"rojo","红色标记":"marca roja","纸页书架":"estantería de papel","线框":"estructura alámbrica","经典布局":"diseño clásico","继续阅读":"Continuar leyendo","继续阅读：{0}":"Continuar leyendo: {0}","编辑筛选":"Editar filtros","编辑筛选 ":"Editar filtros","编辑筛选文件夹":"Editar la carpeta de filtro","缺少设置项：{0}":"Configuración faltante: {0}","置顶笔记":"Notas fijadas","置顶该目录":"Fijar este directorio en la parte superior","自动保存工作区快照，并在重新打开 Obsidian 时恢复上次关闭前打开的标签页和窗口布局。":"Guarde automáticamente una instantánea de su espacio de trabajo y restaure el diseño de las pestañas y ventanas que estaban abiertas cuando volvió a abrir Obsidian.","自动创建缺失的导航页":"Crear automáticamente páginas de navegación faltantes","自动化":"Automatización","自动隐藏任意层级的 attachments、Attachments、attachment 和 attenments 文件夹及其中的内容。默认开启。":"Oculte automáticamente archivos adjuntos, archivos adjuntos, archivos adjuntos y carpetas de asistencia y sus contenidos en cualquier nivel. Habilitado de forma predeterminada.","自动隐藏任意层级的 webviews 工具数据目录及其中的内容，名称不区分大小写。默认开启。":"Oculte automáticamente el directorio de datos de la herramienta webviews y su contenido en cualquier nivel. El nombre no distingue entre mayúsculas y minúsculas. Habilitado de forma predeterminada.","自定义工作台":"Banco de trabajo personalizado","自定义排除":"exclusiones personalizadas","自定义颜色":"Color personalizado","范围":"alcance","范围 · 属性 · 链接":"alcance · atributo · enlace","蓝色":"azul","蓝色标记":"marca azul","行为":"Comportamiento","记录想法，整理知识，随时回顾。":"Registre ideas, organice conocimientos y revíselos en cualquier momento.","设置分类":"Categorías de ajustes","设置未保存：{0}":"Configuración no guardada: {0}","该文件夹正在处理，请稍后再试。":"La carpeta se está procesando. Vuelve a intentarlo más tarde.","该文件正在处理，请稍后再试。":"El archivo se está procesando, inténtalo de nuevo más tarde.","请使用库内相对路径，例如 日记/2026；不能包含 .. 或特殊字符。":"Utilice una ruta relativa dentro de la biblioteca, como diary/2026; no puede contener... ni caracteres especiales.","请先在Mobile Home设置中点击“初始化导航页”。":"Primero haga clic en \"Inicializar página de navegación\" en la configuración de Mobile Home.","请先在设置 → 核心插件中启用“文件列表”。":"Primero habilite la \"Lista de archivos\" en Configuración → Complementos principales.","请先输入速记内容。":"Primero ingrese el contenido abreviado.","请先选择文件或文件夹。":"Primero seleccione un archivo o carpeta.","请在导航页维护设置中管理自动生成的导航页。":"Administre la página de navegación generada automáticamente en la configuración de mantenimiento de la página de navegación.","请填写有效的筛选文件夹名称":"Por favor, introduzca un nombre de carpeta de filtro válido","请输入名称。":"Por favor ingrese un nombre.","请输入库内文件夹路径。":"Ingrese la ruta a la carpeta en la biblioteca.","请输入文件夹名称。":"Por favor ingrese un nombre de carpeta.","请输入有效的属性名。":"Introduzca un nombre de atributo válido.","请选择包含 view: filtered 和 filter 条件的筛选 MD":"Seleccione un MD filtrado que contenga vista: filtrado y condiciones de filtro","读取文件夹失败：{0}":"No se pudo leer la carpeta: {0}","调试":"depurar","调试日志":"registro de depuración","跟随 Obsidian":"Seguir obsidiana","跟随主题色":"Sigue el color del tema.","轻盈圆角":"Esquinas ligeramente redondeadas","输入{0}名称":"Introduzca {0} nombre","输入名称或路径搜索…":"Ingrese el nombre o la ruta para buscar...","输入或选择状态":"Ingrese o seleccione el estado","输入标签，空格或逗号分隔":"Introduzca etiquetas separadas por espacios o comas","返回上级：[[{0}]]":"Volver al nivel anterior: [[{0}]]","返回首页":"Volver a la página de inicio","还没有收藏的文件夹":"Aún no hay carpetas favoritas","这一天没有记录到文件修改。":"No se registraron modificaciones de archivos en este día.","这个命令当前不可用。":"Este comando no está disponible actualmente.","这个文件已不存在，请刷新首页。":"Este archivo ya no existe, actualice la página de inicio.","这个目录还没有笔记":"Aún no hay notas en este directorio.","选择{0}":"Seleccione {0}","选择创建位置":"Seleccionar ubicación de creación","选择喜欢的风格，图标和列表视图均生效。所有样式使用相同尺寸，预览与导航页同步。红黄蓝标记颜色仍优先显示。":"Elija su estilo favorito, tanto la vista de ícono como la de lista tendrán efecto. Todos los estilos utilizan las mismas dimensiones y las vistas previas se sincronizan con la página de navegación. Los colores de los marcadores rojo, amarillo y azul todavía se muestran primero.","选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。":"Seleccione un ícono, lista o tarjeta con la primera imagen y texto, o cámbielo en el menú \"Pantalla\" en la página de navegación.","选择圆角、方格、纸页或无框画廊等排版，与上方颜色风格自由组合。只影响插件的导航页面。":"Elija diseños como esquinas redondeadas, cuadrados, páginas de papel o galerías sin marco, y combínelos libremente con los estilos de color anteriores. Solo afecta a la página de navegación del complemento.","选择已有模板":"Seleccione una plantilla existente","选择已有筛选页面的路径":"Seleccione la ruta a una página de filtro existente","选择收藏、日记或最近；收藏集中展示置顶笔记与常用目录。":"Seleccione Colección, Diario o Reciente; La colección muestra notas fijadas y directorios de uso frecuente en un solo lugar.","选择文件夹":"Seleccionar carpeta","选择日期":"Seleccionar fecha","选择的项目中有同名的“{0}”，请分批操作。":"El proyecto seleccionado contiene \"{0}\" con el mismo nombre; opere en lotes.","选择的项目已不存在，请重新选择。":"El elemento seleccionado ya no existe, selecciónelo nuevamente.","选择首页显示的模块并调整顺序；各模块内容在自己的入口配置。":"Seleccione los módulos que se muestran en la página de inicio y ajuste el orden; el contenido de cada módulo se configura en su propia entrada.","通常小、中、大显示约 6、10、14 行正文；方格资料柜采用单列条目，分别约 2、3、5 行。其余皮肤手机小／中为双列、大为单列；无框画廊的文字封面按比例裁切。":"Por lo general, los tamaños pequeños, medianos y grandes muestran alrededor de 6, 10 y 14 líneas de texto; Los gabinetes de datos de cuadrícula utilizan entradas de una sola columna, aproximadamente 2, 3 y 5 líneas respectivamente. El resto de las máscaras son de doble columna para teléfonos pequeños/medianos y de una sola columna para teléfonos grandes; la portada de texto de la galería sin marco se recorta proporcionalmente.","速记":"Nota rápida","速记 {0} {1}":"Taquigrafía {0} {1}","速记保存文件夹":"carpeta para guardar taquigrafía","速记按日期和时间自动命名。":"Las taquigrafías se nombran automáticamente por fecha y hora.","配置":"Configuración","重名文件过多，请换一个标题。":"Hay demasiados archivos con el mismo nombre, cambie el título.","重名文件过多，请稍后重试。":"Hay demasiados archivos con el mismo nombre, inténtalo de nuevo más tarde.","重命名":"Rebautizar","重命名文件夹":"Cambiar nombre de carpeta","重命名文件夹…":"Cambiar nombre de carpeta…","重建当前导航页":"Reconstruir la página de navegación actual","重新初始化":"Reinicializar","重新初始化会用当前目录页模板覆盖所有插件托管的导航页，包括用户可编辑区域。未由插件托管的同名笔记仍不会被直接覆盖。是否继续？":"La reinicialización sobrescribirá todas las páginas de navegación alojadas en complementos, incluidas las áreas editables por el usuario, con la plantilla de página del directorio actual. Las notas con el mismo nombre que no estén alojadas en el complemento no se sobrescribirán directamente. ¿Continuar?","重新生成会用当前模板替换所有托管导航页，包括你在目录说明中写的内容。仅更新目录链接时，请使用“更新导航页”。":"La regeneración reemplazará todas las páginas de navegación alojadas con la plantilla actual, incluido lo que escribió en la descripción del catálogo. Cuando actualice solo enlaces de directorio, utilice Actualizar página de navegación.","重新生成全部导航页":"Regenerar todas las páginas de navegación.","重置":"reiniciar","铺满":"Cubierto","链接已有筛选 MD（可选）":"El enlace ya tiene MD filtrado (opcional)","闪电":"iluminación","随机回顾":"revisión aleatoria","隐藏 webviews 文件夹":"Ocultar carpeta de vistas web","隐藏文件夹":"Carpeta oculta","隐藏附件文件夹":"Ocultar carpeta de archivos adjuntos","雾绿":"niebla verde","雾蓝":"niebla azul","项目大小":"Tamaño de los elementos","颜色标记":"Marcado de color","颜色标记保存失败：{0}":"Error al guardar la marca de color: {0}","颜色筛选":"filtro de color","颜色风格":"estilo de color","首字母":"Nombre","首次初始化会备份已有同名目录页，然后创建由插件托管的导航页。重新初始化会先确认，然后用当前模板覆盖插件托管页的全部内容。":"La primera inicialización hará una copia de seguridad de la página del directorio existente con el mismo nombre y luego creará una página de navegación alojada por el complemento. La reinicialización primero confirmará y luego sobrescribirá todo el contenido de la página de alojamiento del complemento con la plantilla actual.","首次打开会将现有模板保存为 Markdown 页面。":"Al abrirlo por primera vez se guardará la plantilla existente como una página de Markdown.","首页":"Inicio","首页 根目录":"Directorio raíz de la página de inicio","首页使用工作台":"Página de inicio usando el banco de trabajo","首页设置":"Configuración de la página de inicio","首页（库根目录）":"Página de inicio (directorio raíz de la biblioteca)","高级 / 工作区恢复":"Recuperación avanzada/espacio de trabajo","黄色":"amarillo","黄色标记":"marca amarilla","（任一符合）":"(cualquiera coincide)","（全部符合）":"(Todo consistente)","（含子目录）":"(incluidos subdirectorios)","（已不存在）":"(ya no existe)","（所选项目已在此目录，请选择其他目录）":"(El proyecto seleccionado ya está en este directorio, elija otro directorio)","（本层）":"(este piso)","＋ 新建":"+ Nuevo","＋ 添加":"+ Agregar","＋ 添加属性条件":"+ Agregar condiciones de atributos","笔记与模板":"Notas y plantillas","空白笔记":"Nota en blanco","模板不可用，请重新选择：{0}":"Plantilla no disponible. Elige otra: {0}","选择模板":"Elegir plantilla","新建模板":"Nueva plantilla","模板文件夹":"Carpeta de plantillas","新建笔记默认模板":"Plantilla de notas predeterminada","速记默认模板":"Plantilla de notas rápidas predeterminada","新建时显示模板选择":"Mostrar plantillas al crear","记住上次使用的模板":"Recordar la última plantilla","创建成功后，分别更新普通笔记和速记的默认模板。":"Al crear una nota, actualizar por separado la plantilla de notas normales y rápidas.","标题（选填）":"Título (opcional)","可选择库内的 Markdown 文件，支持 {{title}}、{{date}}、{{time}}、{{weekday}}、{{folder}} 和 {{date:YYYY-MM}}。":"Elige un archivo Markdown de la bóveda. Variables disponibles {{title}}, {{date}}, {{time}}, {{weekday}}, {{folder}}, {{date:YYYY-MM}}.","标题 · 位置 · 属性":"Título · Ubicación · Propiedades","标题 · 属性":"Título · Propiedades","模板已更改，请重新选择。":"La plantilla ha cambiado. Vuelve a seleccionarla.","属性值格式无效，请检查：{0}":"Valor de propiedad no válido: {0}","认领模板":"Importar plantilla","已复制到模板文件夹：{0}":"Se copió a la carpeta de plantillas: {0}","目录及子目录中的 Markdown 文件自动可用。认领模板会复制所选笔记，保留原文件。":"Los archivos Markdown de esta carpeta y sus subcarpetas están disponibles como plantillas. Al importar una nota se crea una copia y se conserva el original.","一键速记":"Nota rápida con un toque","跳过表单，按默认模板在速记文件夹中创建并打开笔记。":"Omitir el formulario y abrir una nota nueva en la carpeta de notas rápidas con la plantilla predeterminada."},"pt":{"## 今日回顾":"## Revisão de hoje","## 今日计划":"## Plano de hoje","## 今日记录":"## Registro de hoje","## 自动导航":"## Navegação automática","## 说明":"## Descrição","### 上级":"### Superior","### 子目录":"### Subdiretório","### 笔记":"### Notas","(库根目录)":"(diretório raiz da biblioteca)","1 秒":"1 segundo","100 毫秒":"100 milissegundos","10月3日 · 12 项":"3 de outubro · 12 itens","250 毫秒":"250 milissegundos","500 毫秒":"500 milissegundos","> 此区域由Mobile Home自动维护，请不要手动修改本节内容。":"> Esta área é mantida automaticamente pelo Mobile Home, por favor não modifique o conteúdo desta seção manualmente.","Canvas · 无法读取画布，点击打开查看":"Canvas · Não é possível ler a tela, clique para abrir e visualizar","Canvas · 画布较大，点击打开查看":"Tela · A tela é maior, clique para abrir para visualizar","Canvas · 画布预览加载中":"Tela · Carregamento de visualização da tela","Canvas 文件":"Arquivo de tela","Home":"Início","Home 所在目录":"Diretório inicial","Home 文件名":"Nome do arquivo inicial","MD 文件":"Arquivo MD","MD 笔记":"Notas médicas","Mobile Home":"Mobile Home","Mobile Home 设置":"Configurações do navegador móvel","Mobile Home尚未初始化，请先运行“初始化当前库”。":"O Mobile Home ainda não foi inicializado, execute primeiro \"Inicializar biblioteca atual\".","PDF · {0} 页":"PDF · {0} páginas","PDF · 文件较大，点击打开阅读":"PDF · O arquivo é grande, clique para abrir e ler","PDF · 暂时无法生成预览，点击打开阅读":"PDF · Temporariamente não é possível gerar visualização, clique para abrir e ler","PDF · 需要密码，点击打开阅读":"PDF · Senha necessária, clique para abrir e ler","PDF 文件":"Arquivo PDF","PDF 文档":"Documento PDF","UI 风格":"Estilo da IU","[navigator-cards] 保存日历活动失败":"[navigator-cards] Falha ao salvar o evento da agenda","[navigator-cards] 保存阅读位置失败":"[navigator-cards] Falha ao salvar a posição de leitura","[navigator-cards] 保存阅读记录失败":"[navigator-cards] Falha ao salvar o histórico de leitura","[navigator-cards] 工作台路径更新失败":"[navigator-cards] Falha na atualização do caminho do Workbench","_node 子目录名":"_node nome do subdiretório","_node 子目录（新建笔记自动归集）":"_node subdiretório (novas notas são coletadas automaticamente)","{0} 个文件":"{0} arquivos","{0} 个较大或不可读取文件未计入":"{0} arquivos grandes ou ilegíveis não são contados","{0} 文件":"{0} arquivos","{0} 篇":"{0} artigos","{0} 篇 · {1} 个文件夹":"{0} artigos · {1} pastas","{0} 篇笔记":"{0} notas","{0} 篇笔记中的待办":"Tarefas em {0} notas","{0} 项":"{0} itens","{0} 项 · {1} 文件夹":"{0} itens · {1} pastas","{0} 项{1}":"{0} itens{1}","{0}{1}":"{0} {1}","{0}名称":"{0} nome","{0}年{1}月{2}日 {3}:{4}":"{0} {1} mês {2} dia {3}:{4}","{0}操作":"{0} operação","{0}标记":"Marcador: {0}","{0}筛选":"Filtrar por {0}","{0}，修改 {1} 个文件":"{0}, modificou {1} arquivos","“{0}”已经在目标目录中，请选择其他目录。":"\"{0}\" já está no diretório de destino, selecione outro diretório.","“{0}”是文件，不能作为保存文件夹。":"\"{0}\" é um arquivo e não pode ser usado como pasta de salvamento.","“{0}”正在处理，请稍后再试。":"\"{0}\" está sendo processado. Tente novamente mais tarde.","三种视图共用，默认铺满导航页。拖动滑条或点击按钮调整两侧留白。":"As três visualizações são compartilhadas e a página de navegação é coberta por padrão. Arraste o controle deslizante ou clique no botão para ajustar o espaço em branco em ambos os lados.","上一级":"Nível anterior","上个月":"mês passado","上次位置":"último local","上移":"subir","上级目录":"Diretório pai","下个月":"próximo mês","下移":"descer","不含扩展名，默认 Home。":"Sem extensão, o padrão é Home.","不含点，小写。例：excalidraw 会排除 .excalidraw.md / .excalidraw。":"Sem pontos, letras minúsculas. Exemplo: excalidraw excluirá .excalidraw.md / .excalidraw.","不支持的批量操作。":"Operações em lote não suportadas.","不等于":"não é igual a","不能单独复制或移动自动生成的导航页。":"As páginas de navegação geradas automaticamente não podem ser copiadas ou movidas individualmente.","不能将文件夹复制或移入自身或它的子文件夹。":"Uma pasta não pode ser copiada ou movida para ela mesma ou para suas subpastas.","不能将文件夹移入自身或它的子文件夹。":"Uma pasta não pode ser movida para si mesma ou para suas subpastas.","个 Canvas":"Tela","个 PDF":"PDF","中":"meio","主页":"Início","主页路径保存失败：{0}":"Falha ao salvar o caminho da página inicial: {0}","仅当从普通笔记中通过 [[xxx]] 创建新笔记时，才会将新笔记移动到当前目录的 _node。从导航页或文件浏览器创建的笔记保持在原目录，便于作为一级笔记使用。":"Somente ao criar uma nova nota via [[xxx]] a partir de uma nota normal a nova nota será movida para o _node do diretório atual. As notas criadas a partir da página de navegação ou do navegador de arquivos permanecem no diretório original para facilitar o uso como notas de primeiro nível.","仅配置{0}。":"Configure apenas {0}.","今天":"hoje","从这里或左侧首页图标进入文件夹卡片。":"Insira o cartão da pasta aqui ou no ícone da página inicial à esquerda.","任一标签":"Qualquer tag","任一符合":"Qualquer condição","任务":"Tarefa","任务已在其他地方修改，请刷新后再试。":"A tarefa foi modificada em outro lugar. Atualize e tente novamente.","任务来源已不存在。":"A fonte da missão não existe mais.","任务来源已不存在或被隐藏。":"A fonte da missão não existe mais ou está oculta.","任意层级的目录名匹配，大小写不敏感。":"Os nomes de diretório em qualquer nível são correspondidos e não diferenciam maiúsculas de minúsculas.","位置 · 属性":"Localização·Propriedade","位置：{0}":"Localização: {0}","使用导航页作为默认主页":"Use a página de navegação como página inicial padrão","例如：进行中的项目":"Por exemplo: projetos em andamento","侧边栏 Home 图标":"Ícone inicial da barra lateral","保存":"Salvar","保存位置与导航页冲突，请更换文件夹。":"O local de salvamento está em conflito com a página de navegação. Altere a pasta.","保存位置已有同名文件夹。":"O local de salvamento já possui uma pasta com o mesmo nome.","保存修改":"Salvar alterações","保存失败：{0}":"Falha ao salvar: {0}","保存工作区快照":"Salvar um instantâneo do espaço de trabalho","保存并查看":"Salvar e visualizar","保存文件类型失败：{0}":"Falha ao salvar o tipo de arquivo: {0}","保存标签、状态等筛选条件，像文件夹一样打开":"Salve filtros como tags e status e abra-os como uma pasta","修改文件数":"Número de arquivos modificados","修改时间":"Data de modificação","倒序 / 新到旧":"Ordem inversa/do mais novo para o mais antigo","入口名称（选填）":"Nome da entrada (opcional)","入口图标":"ícone de entrada","全不选":"Selecione nenhum","全选":"Selecionar tudo","全部可见文件":"Todos os arquivos visíveis","全部文件":"Todos os arquivos","全部标签":"Todas as tags","全部符合":"Todas as condições","全量重建导航页":"Reconstrua totalmente a página de navegação","共 {0} 项，显示前 80 项；继续输入可缩小范围。":"{0} itens no total, mostrando os primeiros 80 itens; continue digitando para restringir o intervalo.","关闭":"Fechar","关闭后隐藏没有可浏览文件的目录；包含子目录中的文件，按当前文件类型和隐藏规则计数。":"Oculta diretórios sem arquivos navegáveis ​​quando fechados; inclui arquivos em subdiretórios, contados pelo tipo de arquivo atual e regras de ocultação.","关闭搜索":"Fechar pesquisa","写日记":"manter um diário","分类导航":"Navegação por categoria","列表":"Lista","列表视图":"Visualização em lista","创建":"criar","创建位置":"Criar local","创建时间":"Data de criação","初始化":"inicialização","初始化后，当目录里没有同名导航页时，自动创建插件托管的导航页。":"Após a inicialização, quando não houver nenhuma página de navegação com o mesmo nome no diretório, a página de navegação hospedada pelo plug-in é criada automaticamente.","初始化当前库":"Inicialize a biblioteca atual","删除":"Excluir","删除…":"excluir…","删除全部导航页":"Exclua todas as páginas de navegação","删除全部导航页…":"Excluir todas as páginas de navegação…","删除全部导航页（移至回收站）":"Exclua todas as páginas de navegação (mover para a lixeira)","删除属性":"Excluir atributos","删除文件":"Excluir arquivos","删除筛选文件夹":"Excluir pasta de filtro","刷新":"atualizar","勾选并点亮的类型会显示，未选中的类型隐藏。默认仅显示 Markdown、Canvas 和 PDF。":"Os tipos marcados e acesos serão exibidos e os tipos desmarcados serão ocultados. Apenas Markdown, Canvas e PDF são exibidos por padrão.","包含":"Incluir","包含 Home 和孤立导航页。移至 .trash 后暂停自动生成，不删除普通笔记。":"Contém páginas de navegação inicial e órfãs. Pausa a geração automática após passar para .trash e não exclui notas normais.","包含子目录":"Contém subdiretórios","匹配文件名（不含扩展），大小写不敏感。":"Corresponde aos nomes dos arquivos (sem extensão), sem distinção entre maiúsculas e minúsculas.","匹配方式":"Método de correspondência","卡片":"Cartões","卡片与文件列表":"Listas de cartões e arquivos","卡片视图":"Visualização em cartões","卡片视图大小":"tamanho de visualização do cartão","历史记录来自已有编辑记录及文件最后修改日期；此后每天的修改会持续记录。同一天同一文件只计一次。":"Os registros históricos vêm de registros de edição existentes e da data da última modificação do arquivo; as modificações diárias subsequentes continuarão a ser registradas. O mesmo arquivo no mesmo dia só é contado uma vez.","双色":"Duas cores","取消":"Cancelar","取消置顶笔记":"Cancelar nota fixada","取消置顶该目录":"Liberar este diretório","取消颜色筛选":"Cancelar filtro de cores","叠层":"Empilhado","可以在这里写目录说明、项目背景、常用链接。插件不会修改本节内容。":"Você pode escrever a descrição do diretório, o histórico do projeto e links comuns aqui. Os plug-ins não modificarão o conteúdo desta seção.","名称":"nome","名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。":"O nome não pode conter / \\ : * ? \" < > |, ou seja . ou .. ou termine com um ponto final.","名称不能包含路径或特殊字符。":"O nome não pode conter caminhos ou caracteres especiais.","启动 Obsidian 和点击加号新建标签页时，打开导航首页。默认开启。":"Quando você inicia o Obsidian e clica no sinal de mais para criar uma nova guia, a página inicial de navegação é aberta. Habilitado por padrão.","启用 _node 自动归集":"Habilitar coleta automática de _node","固定展示继续阅读、待办、标签和笔记库统计，自动适配窄屏和宽屏。关闭后恢复文件夹首页。":"Exibição corrigida de estatísticas de continuação de leitura, tarefas, tags e biblioteca de notas, adaptada automaticamente para telas estreitas e largas. Restaure a página inicial da pasta após fechar.","固定工作台":"Painel fixo","图标":"Ícones","图标视图":"Visualização em ícones","图标视图大小":"Tamanho da visualização do ícone","图标颜色":"cor do ícone","图标颜色保存失败：{0}":"Falha ao salvar a cor do ícone: {0}","圆润":"maduro","在 console 打印 [moc-nav] 日志。":"Imprima logs [moc-nav] no console.","在 ribbon 显示 Home 按钮，点击新标签页打开 Home.md。":"Exiba o botão Home na faixa de opções e clique na nova guia para abrir Home.md.","在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。":"Coloque um botão vertical de três pontos no canto superior direito do ícone ou miniatura de visualização e clique nele para abrir o menu de ação. Recomenda-se ativar esta opção para iOS e iPad para evitar a inconveniência de operações de toque longo.","在左侧工具栏显示首页入口，点击在当前标签页打开导航首页。":"A entrada da página inicial é exibida na barra de ferramentas esquerda e clique para abrir a página inicial de navegação na guia atual.","在文件列表中显示各文件夹的导航页；关闭则隐藏，包括主页导航文件。":"Exibe a página de navegação de cada pasta na lista de arquivos; desligue-o para ocultá-lo, incluindo o arquivo de navegação da página inicial.","在新标签页后台打开":"Abrir em segundo plano em uma nova guia","在每个目录下用于归集新笔记的子目录名。留空则使用 _node。改名前会保留旧目录。":"O nome do subdiretório em cada diretório usado para coletar novas notas. Deixe em branco para usar _node. O diretório antigo será mantido antes de renomeá-lo.","在笔记中添加 #标签，让想法有迹可循。":"Adicione #tags às suas anotações para manter suas ideias sob controle.","复制":"cópia","复制到":"Copiar para","复制已完成，但颜色标记保存失败：{0}":"Cópia concluída, mas falha ao salvar a marca colorida: {0}","多选":"Múltipla escolha","大":"grande","始终显示":"sempre mostrar","始终隐藏":"sempre escondido","完成：{0}":"Concluído: {0}","实时更新等待时间":"Tempo de espera de atualização em tempo real","宽一点":"Mais amplo","宽度未保存：{0}":"Largura não salva: {0}","对应插件未启用或命令已不存在，请重新配置入口。":"O plug-in correspondente não está habilitado ou o comando não existe mais. Por favor, reconfigure a entrada.","导航工具栏":"Barra de ferramentas de navegação","导航搜索":"Pesquisa de navegação","导航显示失败：{0}":"Falha na exibição de navegação: {0}","导航更新失败：{0}":"Falha na atualização da navegação: {0}","导航自动更新":"Navegação atualizada automaticamente","导航设置":"Configurações de navegação","导航页中的自写说明也会一并移入回收站。普通笔记和备份文件不会删除，自动生成会暂停。再次点击“生成导航页”可以重新建立导航。":"Descrições escritas por você mesmo na página de navegação também serão movidas para a lixeira. Notas comuns e arquivos de backup não serão excluídos e a geração automática será pausada. Clique em \"Gerar página de navegação\" novamente para restabelecer a navegação.","导航页名称冲突过多。":"Existem muitos conflitos de nomes de páginas de navegação.","导航页名称冲突过多，请先整理目标目录。":"Existem muitos conflitos nos nomes das páginas de navegação. Por favor, classifique o diretório de destino primeiro.","导航页管理":"Gerenciamento de páginas de navegação","导航页自动维护":"Manutenção automática da página de navegação","导航页重名过多，请调整已有文件名。":"A página de navegação tem muitos nomes duplicados. Ajuste o nome do arquivo existente.","将 {0} 项移入笔记库的 .trash 回收站。所选文件夹及其内容会一起移入。":"Mover {0} itens para a pasta .trash do cofre. As pastas selecionadas serão movidas com seu conteúdo.","将 {0} 移入笔记库的 .trash 回收站。":"Mova {0} para a lixeira .trash da biblioteca de notas.","将 {0} 篇由插件生成的导航页（含 Home）移到 Obsidian 的 .trash 回收站。":"Mova {0} páginas de navegação (incluindo a página inicial) geradas por plug-ins para a lixeira .trash do Obsidian.","将“{0}”移入回收站，只删除筛选页面，匹配到的笔记会保留。":"Mova \"{0}\" para a lixeira, apenas a página filtrada será excluída e as notas correspondentes serão retidas.","将移动到回收站 {count} 个孤立导航页：\n{preview}\n\n是否继续？":"Mover {count} páginas de navegação órfãs para a lixeira:\n{preview}\n\nContinuar?","小":"Pequeno","尚未添加，可通过搜索选择。":"Ainda não adicionado, pode ser selecionado por meio de pesquisa.","展开上级目录":"Expandir o diretório pai","属性值":"valor do atributo","属性名":"nome do atributo","属性名重复，请合并后再创建。":"Os nomes dos atributos estão duplicados, mescle-os e crie-os novamente.","属性用于新日记；当天已有日记时直接打开，保留原有内容和属性。":"As propriedades são usadas para novos diários; se houver um diário do dia, abra-o diretamente e mantenha o conteúdo e as propriedades originais.","工作区快照保存失败，请查看控制台日志。":"O instantâneo do espaço de trabalho não foi salvo. Verifique o log do console.","工作区快照已保存。":"Instantâneo do espaço de trabalho salvo.","工作台":"Painel","已{0}为 {1}，保留文件夹导航页。":"{0} foi convertido em {1}, mantendo a página de navegação da pasta.","已创建，但导航更新失败：{0}":"Criado, mas a atualização da navegação falhou: {0}","已删除 {0} 篇；其余导航页保留。删除失败：{1}":"{0} artigos foram excluídos; as páginas de navegação restantes permanecem. Falha na exclusão: {1}","已取消置顶":"Desafixado","已取消置顶 {count} 个目录页。":"{count} páginas do diretório foram liberadas.","已处理 {mocCount} 个导航页和 Home（新建 {createdCount}，备份 {backupCount}）":"{mocCount} páginas de navegação e Home processadas (novo {createdCount}, backup {backupCount})","已完成 {0}/{1} 项：{2}。请检查目标目录后再处理剩余项目。":"{0}/{1} itens concluídos: {2}. Verifique o diretório de destino antes de processar os itens restantes.","已将 {0} 篇导航页移至 .trash，自动生成已暂停。":"{0} páginas de navegação foram movidas para .trash e a geração automática foi suspensa.","已有同名筛选文件夹，请换一个名称。":"Já existe uma pasta de filtros com o mesmo nome. Altere seu nome.","已有标签":"Já marcado","已有状态":"Já está em estado","已移动到回收站 {count} 个孤立导航页。":"{count} páginas de navegação órfãs foram movidas para a lixeira.","已移动，保留文件夹导航页，笔记命名为 {0}":"Movido, mantendo a página de navegação da pasta, nota chamada {0}","已置顶 {count} 个目录页。":"{count} páginas do diretório foram fixadas.","已置顶到工作台":"Fixado na bancada","已置顶到常用目录":"Fixado no diretório usado com frequência","已设置":"Já definido","已移至回收站 {0}/{1} 项：{2}":"{0} de {1} itens foram movidos para a lixeira: {2}","已选 {0} 项":"{0} itens selecionados","已选择 {0} 个项目":"{0} itens selecionados","布局":"layout","常用目录":"Diretórios comumente usados","平面":"plano","库内相对路径；可选择已有文件夹，也可输入新路径，首次保存时自动创建。留空表示库根目录。":"Caminho relativo dentro da biblioteca; você pode selecionar uma pasta existente ou inserir um novo caminho, que será criado automaticamente ao salvar pela primeira vez. Deixe em branco para indicar o diretório raiz da biblioteca.","库根目录":"Diretório raiz da biblioteca","底栏最后一个按钮":"O último botão na barra inferior","开启后扫描器会跳过名为 _node 的子目录，里面的笔记不会出现在父目录导航页的直接笔记中；关闭则会列出。":"Quando ativado, o scanner irá ignorar o subdiretório denominado _node e as notas nele contidas não aparecerão nas notas diretas na página de navegação do diretório pai; se desligado, ele será listado.","当前文件夹已不存在，或不能移动根目录。":"A pasta atual não existe mais ou o diretório raiz não pode ser movido.","当前文件夹已不存在，或不能重命名根目录。":"A pasta atual não existe mais ou o diretório raiz não pode ser renomeado.","当前文件夹已不存在，请先刷新导航。":"A pasta atual não existe mais. Atualize a navegação primeiro.","当前版本 {0}":"Versão atual {0}","当前目录已存在同名文件或文件夹，请换一个名称。":"Já existe um arquivo ou pasta com o mesmo nome no diretório atual. Por favor, mude o nome.","当前目标文件夹已不存在或已隐藏，请重新选择。":"A pasta de destino atual não existe mais ou está oculta. Selecione novamente.","当前筛选条件":"Filtros atuais","待办清单":"lista de tarefas","待读队列":"Fila de leitura","快捷入口":"Entrada rápida","快捷入口自定义":"Personalização de entrada rápida","快捷筛选":"Filtro rápido","恢复上次工作区":"Restaurar o último espaço de trabalho","恢复文件目录侧栏":"Restaurar barra lateral do diretório de arquivos","恢复默认":"Restaurar padrão","我的笔记 · Reading Notes":"Minhas anotações · Notas de leitura","所有":"todos","所有文件":"Todos os arquivos","所有文件夹":"Todas as pastas","所有颜色标记":"Todos os marcadores de cores","所选日期修改的文件":"Arquivos modificados na data selecionada","所选日期的文件列表":"Lista de arquivos para a data selecionada","手机小／中／大分别每行显示 4／3／2 个项目，也可在导航页的“显示”菜单调整；列表视图不受影响。":"Celulares pequenos/médios/grandes exibem 4/3/2 itens por linha respectivamente, que também podem ser ajustados no menu “Display” da página de navegação; a exibição de lista não é afetada.","打开 Home":"Abra a página inicial","打开 Home 失败。":"Falha ao abrir a página inicial.","打开Mobile Home":"Abra o navegador móvel","打开{0}":"Abra {0}","打开今日日记":"Abra o diário de hoje","打开失败：{0}":"Falha ao abrir: {0}","打开导航":"Abrir navegação","打开导航失败：{0}":"Falha ao abrir a navegação: {0}","打开插件设置":"Abra as configurações do plug-in","打开文件失败：{0}":"Falha ao abrir o arquivo: {0}","打开文件夹：{0}":"Abra a pasta: {0}","打开来源":"código aberto","打开模板页面":"Abrir página de modelo","打开目标文件夹：{0}":"Abra a pasta de destino: {0}","打开笔记或资料后，从这里接着读。":"Após abrir a nota ou informação, continue lendo aqui.","打开笔记：{0}":"Nota aberta: {0}","扫描全库重建所有导航页与 Home。会覆盖现有托管内容。":"Digitalize todo o banco de dados e reconstrua todas as páginas de navegação e Home. O conteúdo hospedado existente será substituído.","批量{0}":"Lote {0}","批量操作":"Operações em lote","找到 {0} 篇笔记":"{0} notas encontradas","把 _node 排除出导航页扫描":"Excluir _node da verificação da página de navegação","把目录页固定在目录最上方":"Fixe a página do índice no topo do índice","拖动滑条或点击刻度，调整名称、日期、预览和工具栏文字。三种视图均生效，默认 100%。":"Arraste o controle deslizante ou clique na escala para ajustar o nome, a data, a visualização e o texto da barra de ferramentas. Todas as três visualizações são válidas, o padrão é 100%.","按已保存的条件查看笔记":"Ver notas por critérios salvos","按当前可浏览的笔记、PDF 和 Canvas 统计":"Estatísticas por notas, PDFs e Canvas atualmente visíveis","排序":"Ordenar","排除扩展名":"Excluir extensão","排除文件名（basename）":"Excluir nome do arquivo (nome base)","排除目录名（任意层级）":"Excluir nomes de diretório (qualquer nível)","排除目录（路径前缀）":"excluir diretórios (prefixo do caminho)","排除规则":"Regras de exclusão","插件快捷入口":"Entrada rápida de plug-in","插件版本":"Versão do plugin","搜索":"Buscar","搜索全部文件":"Pesquisar todos os arquivos","搜索命令":"comando de pesquisa","搜索失败：{0}":"Falha na pesquisa: {0}","搜索已启用插件的命令名称或 ID。禁用或卸载后入口显示为不可用。":"Procure o nome do comando ou ID de um plugin habilitado. O portal parece indisponível após ser desativado ou desinstalado.","搜索已有标签":"Pesquisar tags existentes","搜索已有状态":"Pesquisar status existente","搜索并添加命令":"Pesquise e adicione comandos","搜索并添加目录":"Pesquise e adicione diretórios","搜索并添加笔记":"Pesquise e adicione notas","搜索当前文件夹":"Pesquisar pasta atual","搜索所有可见文件夹":"Pesquise todas as pastas visíveis","搜索日记模板":"Modelos de diário de pesquisa","搜索标签笔记":"Pesquisar notas marcadas","搜索目录":"Catálogo de pesquisa","搜索目标文件夹":"Pasta de destino de pesquisa","搜索笔记":"Notas de pesquisa","搜索笔记名称或路径":"Nome ou caminho da nota de pesquisa","搜索筛选结果":"Resultados do filtro de pesquisa","操作":"operar","操作失败：{0}":"Falha na operação: {0}","支持开发":"Apoiar o desenvolvimento","收藏":"Favoritos","收藏的文件夹":"Pastas favoritas","收起新建菜单":"Fechar o novo menu","整个笔记库":"Biblioteca de notas inteira","文件":"documento","文件修改日历":"Calendário de modificação de arquivo","文件分类":"Classificação de arquivos","文件变化后合并更新。默认 250 毫秒；连续操作会排队，避免同时写入。":"Mesclar atualizações após alterações de arquivo. Padrão 250 milissegundos; operações consecutivas são enfileiradas para evitar gravações simultâneas.","文件变更时自动重建":"Reconstruir automaticamente quando os arquivos são alterados","文件名与目录导航页同名，请更换保存文件夹。":"O nome do arquivo tem o mesmo nome da página de navegação do diretório. Por favor, altere a pasta de salvamento.","文件名为 YYYY-MM-DD.md；当天已有日记直接继续写，否则按模板新建。":"O nome do arquivo é AAAA-MM-DD.md; se já existe um diário do dia, continue escrevendo diretamente, caso contrário crie um novo conforme o modelo.","文件名：{0}.md":"Nome do arquivo: {0}.md","文件夹":"pasta","文件夹名称":"nome da pasta","文件夹图标":"ícone de pasta","文件夹图标样式":"Estilo do ícone da pasta","文件夹图标：{0}":"Ícone de pasta: {0}","文件夹已不存在。":"A pasta não existe mais.","文件夹已经在这个位置。":"A pasta já está neste local.","文件夹路径":"caminho da pasta","文件夹颜色":"Cor da pasta","文件夹：{0}":"Pasta: {0}","文件已不存在，请刷新导航。":"O arquivo não existe mais, atualize a navegação.","文件已不存在，请刷新日历。":"O arquivo não existe mais. Atualize o calendário.","文件已经在这个文件夹中。":"O arquivo já está nesta pasta.","文件或文件夹已不存在。":"O arquivo ou pasta não existe mais.","文件操作":"Operações de arquivo","文件操作已完成，但导航更新失败：{0}":"A operação do arquivo foi concluída, mas a atualização da navegação falhou: {0}","文件类型":"Tipo de arquivo","文件：{0}":"Arquivo: {0}","文字大小":"tamanho do texto","文字大小保存失败：{0}":"Falha ao salvar o tamanho do texto: {0}","文字大小刻度":"escala de tamanho de texto","文字大小实时预览":"Visualização em tempo real do tamanho do texto","文字大小：{0}%":"Tamanho do texto: {0}%","新 → 旧":"novo → antigo","新到旧":"novo para antigo","新建":"Novo","新建{0}":"Novo {0}","新建快捷操作":"Crie uma nova ação de atalho","新建文件夹":"Nova pasta","新建日记":"Nova entrada no diário","新建日记时使用；支持 {{date}}、{{time}}、{{weekday}}。当天文件已存在时只打开，不改写内容。":"Usado ao criar uma entrada no diário. Aceita {{date}}, {{time}} e {{weekday}}. Se a nota de hoje já existir, ela será aberta sem alterações.","新建笔记":"Nova nota","新建筛选文件夹":"Nova pasta de filtro","新建速记":"Nova nota rápida","方格资料柜":"Armário de informações xadrez","无框画廊":"galeria sem moldura","无法创建这种类型。":"Este tipo não pode ser criado.","无法备份同名笔记，已保留原文件：{0}":"Não foi possível fazer backup da nota com o mesmo nome, o arquivo original foi retido: {0}","无法显示确认框，已取消清理。":"Não é possível exibir a caixa de confirmação, limpeza cancelada.","无法显示确认框，已取消重新初始化。":"Não é possível exibir a caixa de confirmação, reinicialização cancelada.","无法读取预览":"Não foi possível ler a visualização","日历":"calendário","日记":"Diário","日记与模板不能使用同一路径，请更换日记目录。":"O diário e o modelo não podem usar o mesmo caminho. Por favor, altere o diretório do diário.","日记与速记":"Diário e notas rápidas","日记保存文件夹":"Pasta para salvar diário","日记模板":"modelo de diário","日记模板已不存在，请在设置中重新选择或打开模板。":"O modelo de diário não existe mais. Selecione novamente ou abra o modelo nas configurações.","旧 → 新":"antigo → novo","显示":"Exibição","显示 0 项文件夹":"Mostrando 0 pastas","显示文件和文件夹操作按钮":"Mostrar botões de ação de arquivos e pastas","显示文件夹导航 Markdown":"Mostrar Markdown de navegação de pasta","显示方式":"Modo de visualização","显示的文件类型":"Tipos de arquivos exibidos","显示设置":"configurações de exibição","显示设置保存失败：{0}":"Falha ao salvar configurações de exibição: {0}","暂无已有标签":"Ainda não há tags existentes","暂无已有状态":"Nenhum status existente","暂无正文":"Nenhum texto ainda","暂时没有未完成的待办，留点时间给自己。":"Não há tarefas inacabadas por enquanto, apenas reserve um tempo para si mesmo.","暖纸":"papel quente","更多条件":"Mais condições","更多选项":"Mais opções","更改后重新启用插件或重启 Obsidian 即可生效。":"Reative o plugin ou reinicie o Obsidian para aplicar a alteração.","更新导航页":"Atualizar página de navegação","最近":"recente","最近一个月":"mês passado","最近一个月没有修改的文件":"Arquivos que não foram modificados no último mês","最近一周":"semana passada","最近三天":"últimos três dias","最近编辑":"Editado recentemente","未发现孤立导航页。":"Nenhuma página de navegação órfã encontrada.","未填写属性，直接创建笔记。":"Caso os atributos não sejam preenchidos, a nota será criada diretamente.","未知导航分类。":"Categoria de navegação desconhecida.","未设置":"não definido","本周新增":"Novidade esta semana","柔光":"luz suave","柔和圆润":"Macio e redondo","柔紫":"Roxo suave","查看全部":"Ver tudo","查看属性预览":"Ver pré-visualização da propriedade","标签":"Tags","标签匹配":"correspondência de tags","标签漫游":"roaming de tags","标签笔记列表":"Lista de notas de tags","标签请使用文字、数字、下划线、短横线或 /，不能只有数字。":"Use texto, números, sublinhados, travessões ou / para rótulos, não apenas números.","标签：#{0}":"Etiqueta: #{0}","标题不能包含路径或特殊字符。":"O título não pode conter caminhos ou caracteres especiais.","标题最多 100 个字符。":"O título pode ter até 100 caracteres.","根目录":"diretório raiz","模板的 YAML 属性格式无效，请修正模板后创建。":"O formato do atributo YAML do modelo é inválido. Corrija o modelo e crie-o.","模板重名过多，请先选择已有模板。":"Existem muitos modelos com o mesmo nome. Selecione primeiro um modelo existente.","正在保存速记，请稍候。":"Salvando taquigrafia, aguarde.","此目录没有可选的子文件夹":"Este diretório não possui subpastas opcionais","每次写完导航页后调用文件浏览器的置顶接口，使其显示在所属目录列表的最上方。关闭则不强制置顶。使用 Obsidian 私有 API，少数版本可能失效。":"Depois que cada página de navegação for escrita, chame a interface superior do navegador de arquivos para exibi-la no topo da lista de diretórios. Se fechado, não será forçado para cima. Usando a API privada Obsidian, algumas versões podem não funcionar.","每行一个相对库根目录的路径，包含子目录。例如 Daily/2024 会排除 Daily/2024 及以下。":"Cada linha contém um caminho relativo ao diretório raiz da biblioteca, incluindo subdiretórios. Por exemplo, Diário/2024 excluirá Diário/2024 e abaixo.","没有匹配的已有标签":"Nenhuma tag existente correspondente","没有匹配的已有状态":"Nenhum estado existente correspondente","没有匹配的文件夹":"Nenhuma pasta correspondente","没有匹配的文件夹或笔记":"Nenhuma pasta ou nota correspondente","没有匹配的笔记。":"Não há notas correspondentes.","没有匹配的结果":"Nenhum resultado correspondente","没有插件托管的导航页可删除。":"As páginas de navegação hospedadas sem plugins podem ser excluídas.","没有符合筛选条件的内容":"Nenhum conteúdo corresponde aos critérios de filtro","浏览与整理你的资料":"Navegue e organize suas informações","浏览区域宽度":"Largura da área de navegação","浏览文件、收藏与已保存的筛选文件夹":"Navegue por arquivos, coleções e pastas de filtros salvas","浏览视图":"Visualização de navegação","浮动（跟随 Obsidian）":"Flutuador (segue Obsidiana)","添加属性":"Adicionar propriedades","清理孤立导航页":"Limpe páginas de navegação órfãs","清除颜色标记":"Marcadores de cores claras","状态":"Status","状态 status":"Status","状态匹配":"correspondência de status","独立选择雾绿、柔紫、暖纸、雾蓝或跟随 Obsidian；自动适配浅色与深色，不改变布局和卡片形状。":"Escolha independentemente verde neblina, roxo suave, papel quente, azul neblina ou siga Obsidian; adapta-se automaticamente a cores claras e escuras sem alterar o layout e o formato do cartão.","玻璃":"Vidro","生成导航页":"Gerar página de navegação","用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。":"Usado para criar páginas de diretório para hospedagem de plugins. Deve conter {{navigator}}; o plugin atualizará apenas a área de navegação automática.","用模板重新生成":"Regenerar com modelo","界面语言":"Idioma da interface","监听库内文件事件，自动重建受影响的导航页。":"Monitore eventos de arquivo na biblioteca e reconstrua automaticamente a página de navegação afetada.","目录":"Índice","目录快捷导航":"Navegação rápida no diretório","目录页模板":"Modelo de página de conteúdo","目录页模板必须包含 {{navigator}}。":"O modelo de página de conteúdo deve conter {{navigator}}.","目标文件夹已不存在。":"A pasta de destino não existe mais.","目标文件夹路径":"Caminho da pasta de destino","目标目录已有“{0}”，请选择其他目录。":"O diretório de destino já possui \"{0}\", escolha outro diretório.","目标目录已有同名文件或文件夹，请选择其他目录。":"O diretório de destino já possui um arquivo ou pasta com o mesmo nome. Selecione outro diretório.","目标目录已有同名文件，无法移动。请先重命名或选择其他目录。":"O diretório de destino já possui um arquivo com o mesmo nome e não pode ser movido. Renomeie ou selecione um diretório diferente primeiro.","相对库根目录，留空表示根目录。":"Em relação ao diretório raiz da biblioteca, deixar em branco para indicar o diretório raiz.","看板":"Kanban","确认":"confirmar","移入回收站":"Mover para a lixeira","移动":"mover","移动到":"mudar para","移动到…":"Mude para…","移动文件":"Mover arquivos","移动文件夹":"Mover pasta","移至回收站":"Mover para a lixeira","移除":"Remover","窄一点":"mais estreito","立体":"tridimensional","立即保存":"salve agora","立即全量重建":"Reconstrua totalmente imediatamente","笔记":"notas","笔记和文件夹在当前标签页打开；进入首页后清空该标签页的浏览历史。":"Notas e pastas são abertas na aba atual; limpe o histórico de navegação dessa guia após entrar na página inicial.","笔记属性":"Propriedades de notas","笔记库统计":"Observe as estatísticas do banco de dados","笔记或目录已不存在。":"A nota ou índice não existe mais.","第 {0} 页":"Página {0}","等于":"igual","筛选":"Filtros","筛选 MD 的 filter JSON 无效，请修正后重试":"O filtro JSON para filtragem de MD é inválido. Corrija-o e tente novamente.","筛选 MD 缺少 filter 条件":"Condição de filtro ausente do MD do filtro","筛选文件夹":"Pastas de filtro","筛选条件格式有误":"O formato do filtro está errado","筛选范围更新失败：{0}":"Falha na atualização do intervalo de filtro: {0}","筛选页面名称冲突过多":"Muitos conflitos de nomes de páginas de filtro","筛选页面已不存在。":"A página de filtro não existe mais.","筛选页面已不存在或格式已变化，未覆盖":"A página de filtro não existe mais ou o formato mudou e não está coberto.","筛选页面格式无效":"O formato da página de filtro é inválido","筛选：{0}":"Filtro: {0}","管理":"gerenciar","篇笔记":"notas","红色":"vermelho","红色标记":"marca vermelha","纸页书架":"estante de papel","线框":"Estrutura de arame","经典布局":"layout clássico","继续阅读":"Continuar lendo","继续阅读：{0}":"Continuar lendo: {0}","编辑筛选":"Editar filtros","编辑筛选 ":"Editar filtros","编辑筛选文件夹":"Editar pasta de filtro","缺少设置项：{0}":"Configuração ausente: {0}","置顶笔记":"Notas fixadas","置顶该目录":"Fixe este diretório no topo","自动保存工作区快照，并在重新打开 Obsidian 时恢复上次关闭前打开的标签页和窗口布局。":"Salve automaticamente um instantâneo do seu espaço de trabalho e restaure o layout das guias e janelas que estavam abertas quando você reabriu o Obsidian.","自动创建缺失的导航页":"Crie automaticamente páginas de navegação ausentes","自动化":"Automação","自动隐藏任意层级的 attachments、Attachments、attachment 和 attenments 文件夹及其中的内容。默认开启。":"Oculte automaticamente anexos, anexos, anexos e pastas de presença e seu conteúdo em qualquer nível. Habilitado por padrão.","自动隐藏任意层级的 webviews 工具数据目录及其中的内容，名称不区分大小写。默认开启。":"Oculte automaticamente o diretório de dados da ferramenta webviews e seu conteúdo em qualquer nível. O nome não diferencia maiúsculas de minúsculas. Habilitado por padrão.","自定义工作台":"Bancada de trabalho personalizada","自定义排除":"exclusões personalizadas","自定义颜色":"Cor personalizada","范围":"escopo","范围 · 属性 · 链接":"escopo · atributo · link","蓝色":"azul","蓝色标记":"marca azul","行为":"Comportamento","记录想法，整理知识，随时回顾。":"Registre ideias, organize conhecimento e revise a qualquer momento.","设置分类":"Categorias de configurações","设置未保存：{0}":"Configurações não salvas: {0}","该文件夹正在处理，请稍后再试。":"A pasta está sendo processada. Tente novamente mais tarde.","该文件正在处理，请稍后再试。":"O arquivo está sendo processado. Tente novamente mais tarde.","请使用库内相对路径，例如 日记/2026；不能包含 .. 或特殊字符。":"Por favor use um caminho relativo dentro da biblioteca, como diário/2026; não pode conter .. ou caracteres especiais.","请先在Mobile Home设置中点击“初始化导航页”。":"Clique primeiro em \"Inicializar página de navegação\" nas configurações do Mobile Home.","请先在设置 → 核心插件中启用“文件列表”。":"Ative primeiro a \"Lista de arquivos\" em Configurações → Plug-ins principais.","请先输入速记内容。":"Insira o conteúdo abreviado primeiro.","请先选择文件或文件夹。":"Selecione um arquivo ou pasta primeiro.","请在导航页维护设置中管理自动生成的导航页。":"Gerencie a página de navegação gerada automaticamente nas configurações de manutenção da página de navegação.","请填写有效的筛选文件夹名称":"Preencha um nome de pasta de filtro válido","请输入名称。":"Por favor insira um nome.","请输入库内文件夹路径。":"Insira o caminho para a pasta na biblioteca.","请输入文件夹名称。":"Insira um nome de pasta.","请输入有效的属性名。":"Insira um nome de atributo válido.","请选择包含 view: filtered 和 filter 条件的筛选 MD":"Selecione um MD filtrado que contenha a visualização: condições filtradas e de filtro","读取文件夹失败：{0}":"Falha ao ler a pasta: {0}","调试":"depurar","调试日志":"registro de depuração","跟随 Obsidian":"Siga Obsidiana","跟随主题色":"Siga a cor do tema","轻盈圆角":"Cantos levemente arredondados","输入{0}名称":"Insira o nome {0}","输入名称或路径搜索…":"Digite o nome ou caminho para pesquisar…","输入或选择状态":"Insira ou selecione o status","输入标签，空格或逗号分隔":"Insira tags separadas por espaços ou vírgulas","返回上级：[[{0}]]":"Retornar ao nível anterior: [[{0}]]","返回首页":"Voltar para a página inicial","还没有收藏的文件夹":"Ainda não há pastas favoritas","这一天没有记录到文件修改。":"Nenhuma modificação de arquivo foi registrada neste dia.","这个命令当前不可用。":"Este comando não está disponível no momento.","这个文件已不存在，请刷新首页。":"Este arquivo não existe mais, atualize a página inicial.","这个目录还没有笔记":"Ainda não há notas neste diretório","选择{0}":"Selecione {0}","选择创建位置":"Selecione o local de criação","选择喜欢的风格，图标和列表视图均生效。所有样式使用相同尺寸，预览与导航页同步。红黄蓝标记颜色仍优先显示。":"Escolha seu estilo favorito, tanto o ícone quanto a visualização de lista entrarão em vigor. Todos os estilos usam as mesmas dimensões e as visualizações são sincronizadas com a página de navegação. As cores dos marcadores vermelho, amarelo e azul ainda são exibidas primeiro.","选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。":"Selecione um ícone, lista ou cartão com a primeira imagem e texto ou alterne-o no menu \"Exibir\" na página de navegação.","选择圆角、方格、纸页或无框画廊等排版，与上方颜色风格自由组合。只影响插件的导航页面。":"Escolha layouts como cantos arredondados, quadrados, páginas de papel ou galerias sem moldura e combine-os livremente com os estilos de cores acima. Afeta apenas a página de navegação do plugin.","选择已有模板":"Selecione um modelo existente","选择已有筛选页面的路径":"Selecione o caminho para uma página de filtro existente","选择收藏、日记或最近；收藏集中展示置顶笔记与常用目录。":"Selecione Coleção, Diário ou Recente; A coleção exibe notas fixadas e diretórios usados ​​com frequência em um só lugar.","选择文件夹":"Selecione a pasta","选择日期":"Selecione a data","选择的项目中有同名的“{0}”，请分批操作。":"O projeto selecionado contém \"{0}\" com o mesmo nome, opere em lotes.","选择的项目已不存在，请重新选择。":"O item selecionado não existe mais, selecione novamente.","选择首页显示的模块并调整顺序；各模块内容在自己的入口配置。":"Selecione os módulos exibidos na página inicial e ajuste a ordem; o conteúdo de cada módulo é configurado em sua própria entrada.","通常小、中、大显示约 6、10、14 行正文；方格资料柜采用单列条目，分别约 2、3、5 行。其余皮肤手机小／中为双列、大为单列；无框画廊的文字封面按比例裁切。":"Geralmente pequenas, médias e grandes exibem cerca de 6, 10 e 14 linhas de texto; gabinetes de dados de grade usam entradas de coluna única, com cerca de 2, 3 e 5 linhas, respectivamente. O restante dos skins são de coluna dupla para telefones pequenos/médios e de coluna única para telefones grandes; a capa do texto da galeria sem moldura é cortada proporcionalmente.","速记":"Nota rápida","速记 {0} {1}":"Abreviação {0} {1}","速记保存文件夹":"pasta de salvamento abreviada","速记按日期和时间自动命名。":"As abreviações são nomeadas automaticamente por data e hora.","配置":"Configuração","重名文件过多，请换一个标题。":"Existem muitos arquivos com o mesmo nome, altere o título.","重名文件过多，请稍后重试。":"Existem muitos arquivos com o mesmo nome. Tente novamente mais tarde.","重命名":"Renomear","重命名文件夹":"Renomear pasta","重命名文件夹…":"Renomear pasta…","重建当前导航页":"Reconstruir a página de navegação atual","重新初始化":"Reinicializar","重新初始化会用当前目录页模板覆盖所有插件托管的导航页，包括用户可编辑区域。未由插件托管的同名笔记仍不会被直接覆盖。是否继续？":"A reinicialização substituirá todas as páginas de navegação hospedadas pelo plugin, incluindo áreas editáveis ​​pelo usuário, pelo modelo de página de diretório atual. Notas com o mesmo nome que não sejam hospedadas pelo plugin ainda não serão substituídas diretamente. Continuar?","重新生成会用当前模板替换所有托管导航页，包括你在目录说明中写的内容。仅更新目录链接时，请使用“更新导航页”。":"A regeneração substituirá todas as páginas de navegação hospedadas pelo modelo atual, incluindo o que você escreveu na descrição do catálogo. Ao atualizar apenas links de diretório, use Atualizar página de navegação.","重新生成全部导航页":"Gerar novamente todas as páginas de navegação","重置":"reiniciar","铺满":"Abordado","链接已有筛选 MD（可选）":"O link já possui MD filtrado (opcional)","闪电":"raio","随机回顾":"revisão aleatória","隐藏 webviews 文件夹":"Ocultar pasta webviews","隐藏文件夹":"Pasta oculta","隐藏附件文件夹":"Ocultar pasta de anexos","雾绿":"verde neblina","雾蓝":"névoa azul","项目大小":"Tamanho dos itens","颜色标记":"Marcação de cores","颜色标记保存失败：{0}":"Falha ao salvar a marca colorida: {0}","颜色筛选":"filtro de cores","颜色风格":"estilo de cor","首字母":"Nome","首次初始化会备份已有同名目录页，然后创建由插件托管的导航页。重新初始化会先确认，然后用当前模板覆盖插件托管页的全部内容。":"A primeira inicialização fará backup da página de diretório existente com o mesmo nome e, em seguida, criará uma página de navegação hospedada pelo plug-in. A reinicialização primeiro confirmará e depois substituirá todo o conteúdo da página de hospedagem do plug-in pelo modelo atual.","首次打开会将现有模板保存为 Markdown 页面。":"Abri-lo pela primeira vez salvará o modelo existente como uma página Markdown.","首页":"Início","首页 根目录":"Diretório raiz da página inicial","首页使用工作台":"Página inicial usando o ambiente de trabalho","首页设置":"Configurações da página inicial","首页（库根目录）":"Página inicial (diretório raiz da biblioteca)","高级 / 工作区恢复":"Recuperação avançada/de espaço de trabalho","黄色":"amarelo","黄色标记":"marca amarela","（任一符合）":"(qualquer um corresponde)","（全部符合）":"(Tudo consistente)","（含子目录）":"(incluindo subdiretórios)","（已不存在）":"(não existe mais)","（所选项目已在此目录，请选择其他目录）":"(O projeto selecionado já está neste diretório, escolha outro diretório)","（本层）":"(este andar)","＋ 新建":"+ Novo","＋ 添加":"+ Adicionar","＋ 添加属性条件":"+ Adicionar condições de atributos","笔记与模板":"Notas e modelos","空白笔记":"Nota em branco","模板不可用，请重新选择：{0}":"Modelo indisponível. Escolha outro: {0}","选择模板":"Escolher modelo","新建模板":"Novo modelo","模板文件夹":"Pasta de modelos","新建笔记默认模板":"Modelo padrão de notas","速记默认模板":"Modelo padrão de notas rápidas","新建时显示模板选择":"Mostrar modelos ao criar","记住上次使用的模板":"Lembrar o último modelo","创建成功后，分别更新普通笔记和速记的默认模板。":"Após a criação, atualizar os modelos padrão de notas e notas rápidas separadamente.","标题（选填）":"Título (opcional)","可选择库内的 Markdown 文件，支持 {{title}}、{{date}}、{{time}}、{{weekday}}、{{folder}} 和 {{date:YYYY-MM}}。":"Escolha um arquivo Markdown do cofre. Variáveis disponíveis {{title}}, {{date}}, {{time}}, {{weekday}}, {{folder}}, {{date:YYYY-MM}}.","标题 · 位置 · 属性":"Título · Local · Propriedades","标题 · 属性":"Título · Propriedades","模板已更改，请重新选择。":"O modelo foi alterado. Selecione-o novamente.","属性值格式无效，请检查：{0}":"Valor de propriedade inválido: {0}","认领模板":"Importar modelo","已复制到模板文件夹：{0}":"Copiado para a pasta de modelos: {0}","目录及子目录中的 Markdown 文件自动可用。认领模板会复制所选笔记，保留原文件。":"Os arquivos Markdown desta pasta e de suas subpastas ficam disponíveis como modelos. A importação copia a nota e mantém o original.","一键速记":"Nota rápida com um toque","跳过表单，按默认模板在速记文件夹中创建并打开笔记。":"Pular o formulário e abrir uma nova nota na pasta de notas rápidas com o modelo padrão."},"uk":{"## 今日回顾":"## Підсумки дня","## 今日计划":"## План на сьогодні","## 今日记录":"## Записи за сьогодні","## 自动导航":"## Автоматична навігація","## 说明":"## Опис","### 上级":"### Рівнем вище","### 子目录":"### Вкладені папки","### 笔记":"### Нотатки","(库根目录)":"(корінь сховища)","1 秒":"1 с","100 毫秒":"100 мс","10月3日 · 12 项":"3 жовтня · 12 елементів","250 毫秒":"250 мс","500 毫秒":"500 мс","> 此区域由Mobile Home自动维护，请不要手动修改本节内容。":"> Mobile Home автоматично оновлює цей розділ. Не редагуйте його вручну.","Canvas · 无法读取画布，点击打开查看":"Canvas · Не вдалося прочитати полотно. Торкніться, щоб відкрити","Canvas · 画布较大，点击打开查看":"Canvas · Велике полотно. Торкніться, щоб відкрити","Canvas · 画布预览加载中":"Canvas · Завантаження ескізу…","Canvas 文件":"Файли Canvas","Home":"Home","Home 所在目录":"Папка для Home","Home 文件名":"Ім’я файлу Home","MD 文件":"Файли MD","MD 笔记":"Нотатки MD","Mobile Home":"Mobile Home","Mobile Home 设置":"Налаштування Mobile Home","Mobile Home尚未初始化，请先运行“初始化当前库”。":"Спочатку виконайте команду «Ініціалізувати поточне сховище» в Mobile Home.","PDF · {0} 页":"PDF · Сторінок: {0}","PDF · 文件较大，点击打开阅读":"PDF · Великий файл. Торкніться, щоб прочитати","PDF · 暂时无法生成预览，点击打开阅读":"PDF · Попередній перегляд недоступний. Торкніться, щоб прочитати","PDF · 需要密码，点击打开阅读":"PDF · Потрібен пароль. Торкніться, щоб відкрити","PDF 文件":"Файли PDF","PDF 文档":"Документи PDF","UI 风格":"Стиль інтерфейсу","[navigator-cards] 保存日历活动失败":"[navigator-cards] Не вдалося зберегти активність у календарі","[navigator-cards] 保存阅读位置失败":"[navigator-cards] Не вдалося зберегти місце читання","[navigator-cards] 保存阅读记录失败":"[navigator-cards] Не вдалося зберегти історію читання","[navigator-cards] 工作台路径更新失败":"[navigator-cards] Не вдалося оновити шляхи робочої панелі","_node 子目录名":"Назва вкладеної папки _node","_node 子目录（新建笔记自动归集）":"Вкладена папка _node для нових нотаток","{0} 个文件":"Файлів: {0}","{0} 个较大或不可读取文件未计入":"Пропущено великих або недоступних файлів: {0}","{0} 文件":"Файл {0}","{0} 篇":"Нотаток: {0}","{0} 篇 · {1} 个文件夹":"Нотаток: {0} · Папок: {1}","{0} 篇笔记":"Нотаток: {0}","{0} 篇笔记中的待办":"Завдання з нотаток ({0})","{0} 项":"Елементів: {0}","{0} 项 · {1} 文件夹":"Елементів: {0} · Папок: {1}","{0} 项{1}":"Елементів: {0}{1}","{0}{1}":"{0}{1}","{0}名称":"Назва ({0})","{0}年{1}月{2}日 {3}:{4}":"{2}.{1}.{0} о {3}:{4}","{0}操作":"Дії ({0})","{0}标记":"Позначка: {0}","{0}筛选":"Фільтр: {0}","{0}，修改 {1} 个文件":"{0}, змінено файлів: {1}","“{0}”已经在目标目录中，请选择其他目录。":"«{0}» уже в цільовій папці. Виберіть іншу папку.","“{0}”是文件，不能作为保存文件夹。":"«{0}» — файл. Виберіть папку для збереження.","“{0}”正在处理，请稍后再试。":"Триває обробка «{0}». Спробуйте пізніше.","三种视图共用，默认铺满导航页。拖动滑条或点击按钮调整两侧留白。":"Спільна ширина для трьох подань. Типово на всю сторінку. Змінюйте поля повзунком або кнопками.","上一级":"На рівень вище","上个月":"Попередній місяць","上次位置":"Останнє місце","上移":"Перемістити вгору","上级目录":"Батьківська папка","下个月":"Наступний місяць","下移":"Перемістити вниз","不含扩展名，默认 Home。":"Без розширення. Типова назва — Home.","不含点，小写。例：excalidraw 会排除 .excalidraw.md / .excalidraw。":"Малими літерами без крапки. Наприклад, excalidraw виключає .excalidraw.md та .excalidraw.","不支持的批量操作。":"Ця групова дія не підтримується.","不等于":"Не дорівнює","不能单独复制或移动自动生成的导航页。":"Автоматично створені сторінки навігації не можна копіювати або переміщувати окремо.","不能将文件夹复制或移入自身或它的子文件夹。":"Не можна копіювати або переміщувати папку в неї саму чи її вкладені папки.","不能将文件夹移入自身或它的子文件夹。":"Не можна перемістити папку в неї саму чи її вкладені папки.","个 Canvas":" полотен Canvas","个 PDF":" файлів PDF","中":"Середній","主页":"Головна","主页路径保存失败：{0}":"Не вдалося зберегти шлях до головної сторінки: {0}","仅当从普通笔记中通过 [[xxx]] 创建新笔记时，才会将新笔记移动到当前目录的 _node。从导航页或文件浏览器创建的笔记保持在原目录，便于作为一级笔记使用。":"Лише нотатки, створені за посиланнями [[xxx]] зі звичайних нотаток, переходять у _node поточної папки. Нотатки зі сторінки навігації або оглядача файлів залишаються на початковому рівні.","仅配置{0}。":"Налаштувати лише «{0}».","今天":"Сьогодні","从这里或左侧首页图标进入文件夹卡片。":"Відкривайте картки папок тут або значком ліворуч.","任一标签":"Будь-який тег","任一符合":"Будь-яка умова","任务":"Завдання","任务已在其他地方修改，请刷新后再试。":"Завдання змінено в іншому місці. Оновіть сторінку й повторіть спробу.","任务来源已不存在。":"Джерела завдання більше немає.","任务来源已不存在或被隐藏。":"Джерело завдання відсутнє або приховане.","任意层级的目录名匹配，大小写不敏感。":"Назви папок на всіх рівнях без урахування регістру.","位置 · 属性":"Розташування · Властивості","位置：{0}":"Розташування: {0}","使用导航页作为默认主页":"Зробити навігацію головною сторінкою","例如：进行中的项目":"Наприклад, поточні проєкти","侧边栏 Home 图标":"Значок Home на бічній панелі","保存":"Зберегти","保存位置与导航页冲突，请更换文件夹。":"Цей шлях зайнятий сторінкою навігації. Виберіть іншу папку.","保存位置已有同名文件夹。":"Тут уже є папка з такою назвою.","保存修改":"Зберегти зміни","保存失败：{0}":"Не вдалося зберегти: {0}","保存工作区快照":"Зберегти знімок робочого простору","保存并查看":"Зберегти й переглянути","保存文件类型失败：{0}":"Не вдалося зберегти типи файлів: {0}","保存标签、状态等筛选条件，像文件夹一样打开":"Збережіть фільтри за тегами, станом та іншими умовами й відкривайте їх як папки","修改文件数":"Кількість змінених файлів","修改时间":"Дата зміни","倒序 / 新到旧":"У зворотному порядку / спочатку нові","入口名称（选填）":"Назва ярлика (необов’язково)","入口图标":"Значок ярлика","全不选":"Зняти вибір","全选":"Вибрати все","全部可见文件":"Усі видимі файли","全部文件":"Усі файли","全部标签":"Усі теги","全部符合":"Усі умови","全量重建导航页":"Перебудувати всі сторінки навігації","共 {0} 项，显示前 80 项；继续输入可缩小范围。":"Усього: {0}. Показано перші 80. Уточніть пошук.","关闭":"Закрити","关闭后隐藏没有可浏览文件的目录；包含子目录中的文件，按当前文件类型和隐藏规则计数。":"Вимкніть, щоб приховати папки без видимих файлів. Враховуються вкладені папки, вибрані типи файлів і правила приховування.","关闭搜索":"Закрити пошук","写日记":"Запис у щоденнику","分类导航":"Навігація категоріями","列表":"Список","列表视图":"Подання списком","创建":"Створити","创建位置":"Місце створення","创建时间":"Дата створення","初始化":"Ініціалізація","初始化后，当目录里没有同名导航页时，自动创建插件托管的导航页。":"Після ініціалізації автоматично створювати сторінки навігації в папках, де ще немає однойменної сторінки.","初始化当前库":"Ініціалізувати поточне сховище","删除":"Видалити","删除…":"Видалити…","删除全部导航页":"Видалити всі сторінки навігації","删除全部导航页…":"Видалити всі сторінки навігації…","删除全部导航页（移至回收站）":"Видалити всі сторінки навігації (у кошик)","删除属性":"Видалити властивість","删除文件":"Видалити файл","删除筛选文件夹":"Видалити папку фільтра","刷新":"Оновити","勾选并点亮的类型会显示，未选中的类型隐藏。默认仅显示 Markdown、Canvas 和 PDF。":"Видно лише вибрані типи. Типово показано Markdown, Canvas і PDF.","包含":"Містить","包含 Home 和孤立导航页。移至 .trash 后暂停自动生成，不删除普通笔记。":"Зокрема Home і сторінки без папки. Після переміщення в .trash автоматичне створення призупиниться. Звичайні нотатки збережуться.","包含子目录":"Включати вкладені папки","匹配文件名（不含扩展），大小写不敏感。":"Зіставляти імена файлів без розширення й без урахування регістру.","匹配方式":"Спосіб зіставлення","卡片":"Картки","卡片与文件列表":"Картки та список файлів","卡片视图":"Подання картками","卡片视图大小":"Розмір карток","历史记录来自已有编辑记录及文件最后修改日期；此后每天的修改会持续记录。同一天同一文件只计一次。":"Історія враховує наявні записи редагування та дати останніх змін. Надалі зміни фіксуватимуться щодня лише раз для кожного файлу.","双色":"Двоколірний","取消":"Скасувати","取消置顶笔记":"Відкріпити нотатку","取消置顶该目录":"Відкріпити папку","取消颜色筛选":"Скинути фільтр за кольором","叠层":"Шари","可以在这里写目录说明、项目背景、常用链接。插件不会修改本节内容。":"Тут можна додати опис папки, відомості про проєкт і корисні посилання. Плагін збереже цей розділ без змін.","名称":"Назва","名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。":"Назва не може містити / \\ : * ? \" < > |, складатися з однієї чи двох крапок або закінчуватися крапкою.","名称不能包含路径或特殊字符。":"Назва не може містити шлях або спеціальні символи.","启动 Obsidian 和点击加号新建标签页时，打开导航首页。默认开启。":"Відкривати навігацію під час запуску Obsidian і створення вкладки кнопкою «+». Типово ввімкнено.","启用 _node 自动归集":"Автоматично збирати нотатки в _node","固定展示继续阅读、待办、标签和笔记库统计，自动适配窄屏和宽屏。关闭后恢复文件夹首页。":"Показувати читання, завдання, теги й статистику з урахуванням ширини екрана. Вимкніть, щоб повернутися до папок.","固定工作台":"Закріплена робоча панель","图标":"Значки","图标视图":"Подання значками","图标视图大小":"Розмір значків","图标颜色":"Колір значків","图标颜色保存失败：{0}":"Не вдалося зберегти колір значка: {0}","圆润":"Заокруглений","在 console 打印 [moc-nav] 日志。":"Виводити повідомлення [moc-nav] у консоль.","在 ribbon 显示 Home 按钮，点击新标签页打开 Home.md。":"Показувати на стрічці кнопку Home, яка відкриває Home.md у новій вкладці.","在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。":"Показувати кнопку ⋮ у правому верхньому куті значка чи ескізу. Зручно на iOS та iPad для доступу до дій без довгого натискання.","在左侧工具栏显示首页入口，点击在当前标签页打开导航首页。":"Показувати кнопку на панелі ліворуч для відкриття навігації в поточній вкладці.","在文件列表中显示各文件夹的导航页；关闭则隐藏，包括主页导航文件。":"Показувати в списку файлів сторінки навігації папок. Вимкніть, щоб приховати їх разом із головною сторінкою.","在新标签页后台打开":"Відкрити у фоновій вкладці","在每个目录下用于归集新笔记的子目录名。留空则使用 _node。改名前会保留旧目录。":"Назва вкладеної папки для нових нотаток. Залиште порожньою для _node. Стара папка збережеться.","在笔记中添加 #标签，让想法有迹可循。":"Додавайте #теги до нотаток, щоб знаходити свої ідеї.","复制":"Копіювати","复制到":"Копіювати до","复制已完成，但颜色标记保存失败：{0}":"Скопійовано, але не вдалося зберегти кольорові позначки: {0}","多选":"Вибрати кілька","大":"Великий","始终显示":"Завжди показувати","始终隐藏":"Завжди приховувати","完成：{0}":"Готово: {0}","实时更新等待时间":"Затримка оновлення","宽一点":"Ширше","宽度未保存：{0}":"Не вдалося зберегти ширину: {0}","对应插件未启用或命令已不存在，请重新配置入口。":"Відповідний плагін вимкнено або команда зникла. Налаштуйте ярлик знову.","导航工具栏":"Панель навігації","导航搜索":"Пошук у навігації","导航显示失败：{0}":"Не вдалося показати навігацію: {0}","导航更新失败：{0}":"Не вдалося оновити навігацію: {0}","导航自动更新":"Автоматичне оновлення навігації","导航设置":"Налаштування навігації","导航页中的自写说明也会一并移入回收站。普通笔记和备份文件不会删除，自动生成会暂停。再次点击“生成导航页”可以重新建立导航。":"Власні описи на сторінках навігації також потраплять у кошик. Звичайні нотатки й резервні копії збережуться. Автоматичне створення призупиниться. Натисніть «Створити сторінки навігації», щоб відновити їх.","导航页名称冲突过多。":"Забагато конфліктів назв сторінок навігації.","导航页名称冲突过多，请先整理目标目录。":"Забагато конфліктів назв сторінок навігації. Упорядкуйте цільову папку.","导航页管理":"Керування сторінками навігації","导航页自动维护":"Автоматичне обслуговування навігації","导航页重名过多，请调整已有文件名。":"Забагато однакових назв сторінок навігації. Змініть наявні імена файлів.","将 {0} 项移入笔记库的 .trash 回收站。所选文件夹及其内容会一起移入。":"Перемістити в .trash у сховищі стільки елементів: {0}. Папки перемістяться разом із вмістом.","将 {0} 移入笔记库的 .trash 回收站。":"Перемістити {0} у кошик .trash у сховищі.","将 {0} 篇由插件生成的导航页（含 Home）移到 Obsidian 的 .trash 回收站。":"Перемістити створені плагіном сторінки навігації (включно з Home) у кошик .trash в Obsidian? Кількість: {0}.","将“{0}”移入回收站，只删除筛选页面，匹配到的笔记会保留。":"Перемістити «{0}» у кошик? Буде видалено лише сторінку фільтра. Відповідні нотатки збережуться.","将移动到回收站 {count} 个孤立导航页：\n{preview}\n\n是否继续？":"У кошик буде переміщено сторінки без папки ({count}):\n{preview}\n\nПродовжити?","小":"Малий","尚未添加，可通过搜索选择。":"Поки нічого не додано. Виберіть за допомогою пошуку.","展开上级目录":"Розгорнути батьківські папки","属性值":"Значення властивості","属性名":"Назва властивості","属性名重复，请合并后再创建。":"Назва властивості повторюється. Об’єднайте значення перед створенням.","属性用于新日记；当天已有日记时直接打开，保留原有内容和属性。":"Властивості застосовуються до нового запису. Наявний запис за сьогодні відкриється без змін.","工作区快照保存失败，请查看控制台日志。":"Не вдалося зберегти знімок робочого простору. Перегляньте консоль.","工作区快照已保存。":"Знімок робочого простору збережено.","工作台":"Робоча панель","已{0}为 {1}，保留文件夹导航页。":"{0} як {1}. Сторінки навігації папок збережено.","已创建，但导航更新失败：{0}":"Створено, але не вдалося оновити навігацію: {0}","已删除 {0} 篇；其余导航页保留。删除失败：{1}":"Видалено сторінок: {0}. Решту збережено. Помилка видалення: {1}","已取消置顶":"Відкріплено","已取消置顶 {count} 个目录页。":"Відкріплено сторінок папок: {count}.","已处理 {mocCount} 个导航页和 Home（新建 {createdCount}，备份 {backupCount}）":"Оброблено сторінок навігації: {mocCount}, а також Home (створено: {createdCount}, резервних копій: {backupCount})","已完成 {0}/{1} 项：{2}。请检查目标目录后再处理剩余项目。":"Виконано {0} з {1} дій: {2}. Перевірте цільову папку перед продовженням.","已将 {0} 篇导航页移至 .trash，自动生成已暂停。":"Переміщено сторінок навігації в .trash: {0}. Автоматичне створення призупинено.","已有同名筛选文件夹，请换一个名称。":"Папка фільтра з такою назвою вже існує. Введіть іншу назву.","已有标签":"Наявні теги","已有状态":"Наявні стани","已移动到回收站 {count} 个孤立导航页。":"Переміщено в кошик сторінок навігації без папки: {count}.","已移动，保留文件夹导航页，笔记命名为 {0}":"Переміщено зі збереженням сторінки навігації. Нова назва нотатки: {0}","已置顶 {count} 个目录页。":"Закріплено сторінок папок: {count}.","已置顶到工作台":"Закріплено на робочій панелі","已置顶到常用目录":"Закріплено в частих папках","已设置":"Задано","已移至回收站 {0}/{1} 项：{2}":"Переміщено в кошик {0} з {1} елементів: {2}","已选 {0} 项":"Вибрано: {0}","已选择 {0} 个项目":"Вибрано елементів: {0}","布局":"Макет","常用目录":"Часті папки","平面":"Плаский","库内相对路径；可选择已有文件夹，也可输入新路径，首次保存时自动创建。留空表示库根目录。":"Шлях від кореня сховища. Виберіть папку або введіть новий шлях. Папку буде створено під час першого збереження. Залиште порожнім для кореня сховища.","库根目录":"Корінь сховища","底栏最后一个按钮":"Остання кнопка нижньої панелі","开启后扫描器会跳过名为 _node 的子目录，里面的笔记不会出现在父目录导航页的直接笔记中；关闭则会列出。":"Пропускати папки _node під час сканування. Їхні нотатки не відображатимуться в списку нотаток батьківської папки.","当前文件夹已不存在，或不能移动根目录。":"Папки більше немає або ви намагаєтеся перемістити корінь сховища.","当前文件夹已不存在，或不能重命名根目录。":"Папки більше немає або ви намагаєтеся перейменувати корінь сховища.","当前文件夹已不存在，请先刷新导航。":"Папки більше немає. Оновіть навігацію.","当前版本 {0}":"Поточна версія: {0}","当前目录已存在同名文件或文件夹，请换一个名称。":"У цій папці вже є файл або папка з такою назвою. Введіть іншу.","当前目标文件夹已不存在或已隐藏，请重新选择。":"Цільову папку видалено або приховано. Виберіть іншу.","当前筛选条件":"Поточні умови фільтра","待办清单":"Список завдань","待读队列":"Черга читання","快捷入口":"Ярлики","快捷入口自定义":"Налаштувати ярлики","快捷筛选":"Швидкий фільтр","恢复上次工作区":"Відновити останній робочий простір","恢复文件目录侧栏":"Відновити бічну панель файлів","恢复默认":"Відновити типові налаштування","我的笔记 · Reading Notes":"Мої нотатки · Читання","所有":"Усе","所有文件":"Усі файли","所有文件夹":"Усі папки","所有颜色标记":"Усі кольорові позначки","所选日期修改的文件":"Файли, змінені у вибраний день","所选日期的文件列表":"Список файлів за вибраний день","手机小／中／大分别每行显示 4／3／2 个项目，也可在导航页的“显示”菜单调整；列表视图不受影响。":"На телефоні малий, середній і великий розміри дають 4, 3 або 2 елементи в рядку. Змініть розмір у меню «Вигляд». На список це не впливає.","打开 Home":"Відкрити Home","打开 Home 失败。":"Не вдалося відкрити Home.","打开Mobile Home":"Відкрити Mobile Home","打开{0}":"Відкрити «{0}»","打开今日日记":"Відкрити сьогоднішній запис","打开失败：{0}":"Не вдалося відкрити: {0}","打开导航":"Відкрити навігацію","打开导航失败：{0}":"Не вдалося відкрити навігацію: {0}","打开插件设置":"Відкрити налаштування плагіна","打开文件失败：{0}":"Не вдалося відкрити файл: {0}","打开文件夹：{0}":"Відкрити папку «{0}»","打开来源":"Відкрити джерело","打开模板页面":"Відкрити шаблон","打开目标文件夹：{0}":"Відкрити цільову папку «{0}»","打开笔记或资料后，从这里接着读。":"Відкрийте нотатку або матеріали, щоб потім продовжити читання тут.","打开笔记：{0}":"Відкрити нотатку «{0}»","扫描全库重建所有导航页与 Home。会覆盖现有托管内容。":"Просканувати все сховище й перебудувати всі сторінки навігації та Home. Керований плагіном вміст буде перезаписано.","批量{0}":"Групова дія «{0}»","批量操作":"Групові дії","找到 {0} 篇笔记":"Знайдено нотаток: {0}","把 _node 排除出导航页扫描":"Виключити _node зі сканування навігації","把目录页固定在目录最上方":"Закріплювати сторінку папки вгорі списку","拖动滑条或点击刻度，调整名称、日期、预览和工具栏文字。三种视图均生效，默认 100%。":"Перетягніть повзунок або торкніться поділки, щоб змінити розмір назв, дат, тексту ескізів і панелі інструментів у всіх поданнях. Типово 100%.","按已保存的条件查看笔记":"Перегляд нотаток за збереженими умовами","按当前可浏览的笔记、PDF 和 Canvas 统计":"За видимими нотатками, PDF і Canvas","排序":"Сортування","排除扩展名":"Виключити розширення","排除文件名（basename）":"Виключити імена файлів без розширення","排除目录名（任意层级）":"Виключити назви папок на всіх рівнях","排除目录（路径前缀）":"Виключити папки за початком шляху","排除规则":"Правила виключення","插件快捷入口":"Ярлики плагінів","插件版本":"Версія плагіна","搜索":"Пошук","搜索全部文件":"Пошук в усіх файлах","搜索命令":"Знайти команду","搜索失败：{0}":"Помилка пошуку: {0}","搜索已启用插件的命令名称或 ID。禁用或卸载后入口显示为不可用。":"Пошук за назвою або ID команди ввімкненого плагіна. Після вимкнення або видалення плагіна ярлик стане недоступним.","搜索已有标签":"Пошук серед тегів","搜索已有状态":"Пошук серед станів","搜索并添加命令":"Знайти й додати команду","搜索并添加目录":"Знайти й додати папку","搜索并添加笔记":"Знайти й додати нотатку","搜索当前文件夹":"Пошук у поточній папці","搜索所有可见文件夹":"Пошук в усіх видимих папках","搜索日记模板":"Пошук шаблону щоденника","搜索标签笔记":"Пошук нотаток із тегом","搜索目录":"Пошук папок","搜索目标文件夹":"Пошук цільової папки","搜索笔记":"Пошук нотаток","搜索笔记名称或路径":"Пошук за назвою чи шляхом нотатки","搜索筛选结果":"Пошук у результатах фільтра","操作":"Дії","操作失败：{0}":"Не вдалося виконати дію: {0}","支持开发":"Підтримати розробку","收藏":"Обране","收藏的文件夹":"Обрані папки","收起新建菜单":"Згорнути меню створення","整个笔记库":"Усе сховище","文件":"Файл","文件修改日历":"Календар змін файлів","文件分类":"Категорії файлів","文件变化后合并更新。默认 250 毫秒；连续操作会排队，避免同时写入。":"Об’єднувати оновлення після змін файлів. Типова затримка 250 мс. Послідовні дії стають у чергу, щоб уникнути одночасного запису.","文件变更时自动重建":"Автоматично перебудовувати після змін файлів","文件名与目录导航页同名，请更换保存文件夹。":"Ім’я файлу збігається з назвою сторінки навігації. Виберіть іншу папку.","文件名为 YYYY-MM-DD.md；当天已有日记直接继续写，否则按模板新建。":"Файл YYYY-MM-DD.md. Наявний запис за сьогодні відкриється для редагування, а новий буде створено за шаблоном.","文件名：{0}.md":"Ім’я файлу: {0}.md","文件夹":"Папка","文件夹名称":"Назва папки","文件夹图标":"Значок папки","文件夹图标样式":"Стиль значка папки","文件夹图标：{0}":"Значок папки: {0}","文件夹已不存在。":"Папки більше немає.","文件夹已经在这个位置。":"Папка вже тут.","文件夹路径":"Шлях до папки","文件夹颜色":"Колір папки","文件夹：{0}":"Папка: {0}","文件已不存在，请刷新导航。":"Файлу більше немає. Оновіть навігацію.","文件已不存在，请刷新日历。":"Файлу більше немає. Оновіть календар.","文件已经在这个文件夹中。":"Файл уже в цій папці.","文件或文件夹已不存在。":"Файлу або папки більше немає.","文件操作":"Дії з файлом","文件操作已完成，但导航更新失败：{0}":"Дію з файлом виконано, але навігацію не оновлено: {0}","文件类型":"Типи файлів","文件：{0}":"Файл: {0}","文字大小":"Розмір тексту","文字大小保存失败：{0}":"Не вдалося зберегти розмір тексту: {0}","文字大小刻度":"Шкала розміру тексту","文字大小实时预览":"Попередній перегляд розміру тексту","文字大小：{0}%":"Розмір тексту: {0}%","新 → 旧":"Нові → Старі","新到旧":"Спочатку нові","新建":"Створити","新建{0}":"Створити · {0}","新建快捷操作":"Швидке створення","新建文件夹":"Нова папка","新建日记":"Новий запис у щоденнику","新建日记时使用；支持 {{date}}、{{time}}、{{weekday}}。当天文件已存在时只打开，不改写内容。":"Для нових записів підтримуються {{date}}, {{time}}, {{weekday}}. Наявний запис за сьогодні відкриється без змін.","新建笔记":"Нова нотатка","新建筛选文件夹":"Нова папка фільтра","新建速记":"Нова швидка нотатка","方格资料柜":"Сітка папок","无框画廊":"Галерея без рамок","无法创建这种类型。":"Неможливо створити елемент цього типу.","无法备份同名笔记，已保留原文件：{0}":"Не вдалося створити резервну копію однойменної нотатки. Початковий файл збережено: {0}","无法显示确认框，已取消清理。":"Не вдалося показати підтвердження. Очищення скасовано.","无法显示确认框，已取消重新初始化。":"Не вдалося показати підтвердження. Повторну ініціалізацію скасовано.","无法读取预览":"Попередній перегляд недоступний","日历":"Календар","日记":"Щоденник","日记与模板不能使用同一路径，请更换日记目录。":"Виберіть іншу папку для щоденника. Запис і шаблон мають бути в різних файлах.","日记与速记":"Щоденник і швидкі нотатки","日记保存文件夹":"Папка щоденника","日记模板":"Шаблон щоденника","日记模板已不存在，请在设置中重新选择或打开模板。":"Шаблон щоденника відсутній. Виберіть або відкрийте шаблон у налаштуваннях.","旧 → 新":"Старі → Нові","显示":"Вигляд","显示 0 项文件夹":"Показувати порожні папки","显示文件和文件夹操作按钮":"Показувати кнопки дій для файлів і папок","显示文件夹导航 Markdown":"Показувати файли навігації Markdown","显示方式":"Спосіб відображення","显示的文件类型":"Видимі типи файлів","显示设置":"Налаштування вигляду","显示设置保存失败：{0}":"Не вдалося зберегти налаштування вигляду: {0}","暂无已有标签":"Ще немає тегів","暂无已有状态":"Ще немає станів","暂无正文":"Без тексту","暂时没有未完成的待办，留点时间给自己。":"Немає незавершених завдань. Час відпочити.","暖纸":"Теплий папір","更多条件":"Додаткові умови","更多选项":"Додаткові параметри","更改后重新启用插件或重启 Obsidian 即可生效。":"Зміна набуде чинності після повторного ввімкнення плагіна або перезапуску Obsidian.","更新导航页":"Оновити сторінки навігації","最近":"Недавні","最近一个月":"Останній місяць","最近一个月没有修改的文件":"За останній місяць файли не змінювалися","最近一周":"Останній тиждень","最近三天":"Останні три дні","最近编辑":"Нещодавно змінені","未发现孤立导航页。":"Сторінок навігації без папки немає.","未填写属性，直接创建笔记。":"Властивості не задано. Нотатку можна створити одразу.","未知导航分类。":"Невідома категорія навігації.","未设置":"Не задано","本周新增":"Нові цього тижня","柔光":"М’яке світло","柔和圆润":"М’які контури","柔紫":"Ніжно-фіолетовий","查看全部":"Переглянути все","查看属性预览":"Переглянути властивості","标签":"Теги","标签匹配":"Зіставлення тегів","标签漫游":"Огляд тегів","标签笔记列表":"Нотатки з тегом","标签请使用文字、数字、下划线、短横线或 /，不能只有数字。":"Використовуйте в тегах літери, цифри, підкреслення, дефіс та /. Тег не може складатися лише з цифр.","标签：#{0}":"Тег: #{0}","标题不能包含路径或特殊字符。":"Заголовок не може містити шлях або спеціальні символи.","标题最多 100 个字符。":"Заголовок може містити до 100 символів.","根目录":"Корінь сховища","模板的 YAML 属性格式无效，请修正模板后创建。":"Помилка у властивостях YAML шаблону. Виправте шаблон перед створенням.","模板重名过多，请先选择已有模板。":"Забагато шаблонів з однаковою назвою. Виберіть наявний шаблон.","正在保存速记，请稍候。":"Зачекайте, швидка нотатка зберігається.","此目录没有可选的子文件夹":"Немає доступних вкладених папок","每次写完导航页后调用文件浏览器的置顶接口，使其显示在所属目录列表的最上方。关闭则不强制置顶。使用 Obsidian 私有 API，少数版本可能失效。":"Після запису сторінки навігації закріплювати її вгорі списку оглядача файлів. Використовується приватний API Obsidian, який може не працювати в деяких версіях.","每行一个相对库根目录的路径，包含子目录。例如 Daily/2024 会排除 Daily/2024 及以下。":"По одному шляху від кореня сховища в рядку. Наприклад, Daily/2024 виключає цю папку й усі вкладені.","没有匹配的已有标签":"Немає відповідних тегів","没有匹配的已有状态":"Немає відповідних станів","没有匹配的文件夹":"Немає відповідних папок","没有匹配的文件夹或笔记":"Немає відповідних папок чи нотаток","没有匹配的笔记。":"Немає відповідних нотаток.","没有匹配的结果":"Збігів немає","没有插件托管的导航页可删除。":"Немає керованих плагіном сторінок навігації для видалення.","没有符合筛选条件的内容":"Нічого не відповідає умовам фільтра","浏览与整理你的资料":"Переглядайте й упорядковуйте матеріали","浏览区域宽度":"Ширина області перегляду","浏览文件、收藏与已保存的筛选文件夹":"Перегляд файлів, обраного та збережених папок фільтрів","浏览视图":"Подання","浮动（跟随 Obsidian）":"Плаваюча панель (як в Obsidian)","添加属性":"Додати властивість","清理孤立导航页":"Очистити сторінки навігації без папки","清除颜色标记":"Прибрати кольорову позначку","状态":"Стан","状态 status":"Стан (status)","状态匹配":"Зіставлення станів","独立选择雾绿、柔紫、暖纸、雾蓝或跟随 Obsidian；自动适配浅色与深色，不改变布局和卡片形状。":"Виберіть туманно-зелений, ніжно-фіолетовий, теплий папір, туманно-блакитний або тему Obsidian. Підтримує світлу й темну теми, зберігає макет і форму карток.","玻璃":"Скло","生成导航页":"Створити сторінки навігації","用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。":"Шаблон сторінок папок, якими керує плагін. Обов’язковий маркер {{navigator}}. Оновлюється лише розділ автоматичної навігації.","用模板重新生成":"Створити заново за шаблоном","界面语言":"Мова інтерфейсу","监听库内文件事件，自动重建受影响的导航页。":"Відстежувати зміни файлів у сховищі й автоматично перебудовувати відповідні сторінки навігації.","目录":"Папка","目录快捷导航":"Швидкий перехід між папками","目录页模板":"Шаблон сторінки папки","目录页模板必须包含 {{navigator}}。":"Шаблон сторінки папки має містити {{navigator}}.","目标文件夹已不存在。":"Цільової папки більше немає.","目标文件夹路径":"Шлях до цільової папки","目标目录已有“{0}”，请选择其他目录。":"У цільовій папці вже є «{0}». Виберіть іншу папку.","目标目录已有同名文件或文件夹，请选择其他目录。":"У цільовій папці вже є файл або папка з такою назвою. Виберіть іншу папку.","目标目录已有同名文件，无法移动。请先重命名或选择其他目录。":"Файл із таким ім’ям уже існує. Перейменуйте файл або виберіть іншу папку.","相对库根目录，留空表示根目录。":"Шлях від кореня сховища. Для кореня залиште порожнім.","看板":"Дошка","确认":"Підтвердити","移入回收站":"Перемістити в кошик","移动":"Перемістити","移动到":"Перемістити до","移动到…":"Перемістити до…","移动文件":"Перемістити файл","移动文件夹":"Перемістити папку","移至回收站":"До кошика","移除":"Вилучити","窄一点":"Вужче","立体":"Об’ємний","立即保存":"Зберегти зараз","立即全量重建":"Перебудувати все зараз","笔记":"Нотатка","笔记和文件夹在当前标签页打开；进入首页后清空该标签页的浏览历史。":"Нотатки й папки відкриваються в поточній вкладці. Повернення на головну очищує історію переходів вкладки.","笔记属性":"Властивості нотатки","笔记库统计":"Статистика сховища","笔记或目录已不存在。":"Нотатки або папки більше немає.","第 {0} 页":"Сторінка {0}","等于":"Дорівнює","筛选":"Фільтри","筛选 MD 的 filter JSON 无效，请修正后重试":"Некоректний JSON у полі filter файлу MD. Виправте й повторіть спробу","筛选 MD 缺少 filter 条件":"У файлі MD бракує умови filter","筛选文件夹":"Папки фільтрів","筛选条件格式有误":"Хибний формат умов фільтра","筛选范围更新失败：{0}":"Не вдалося оновити область фільтра: {0}","筛选页面名称冲突过多":"Забагато конфліктів назв сторінок фільтрів","筛选页面已不存在。":"Сторінки фільтра більше немає.","筛选页面已不存在或格式已变化，未覆盖":"Сторінка фільтра відсутня або її формат змінився. Дані не перезаписано","筛选页面格式无效":"Хибний формат сторінки фільтра","筛选：{0}":"Фільтр: {0}","管理":"Керувати","篇笔记":" нотаток","红色":"Червоний","红色标记":"Червона позначка","纸页书架":"Книжкова полиця","线框":"Контур","经典布局":"Класичний макет","继续阅读":"Продовжити читання","继续阅读：{0}":"Продовжити читання: {0}","编辑筛选":"Редагувати фільтр","编辑筛选 ":"Редагувати фільтр ","编辑筛选文件夹":"Редагувати папку фільтра","缺少设置项：{0}":"Бракує налаштування: {0}","置顶笔记":"Закріпити нотатку","置顶该目录":"Закріпити папку","自动保存工作区快照，并在重新打开 Obsidian 时恢复上次关闭前打开的标签页和窗口布局。":"Автоматично зберігати знімок робочого простору й відновлювати вкладки та розташування вікон після перезапуску Obsidian.","自动创建缺失的导航页":"Створювати відсутні сторінки навігації","自动化":"Автоматизація","自动隐藏任意层级的 attachments、Attachments、attachment 和 attenments 文件夹及其中的内容。默认开启。":"Приховувати папки attachments, Attachments, attachment і attenments та їхній вміст на всіх рівнях. Типово ввімкнено.","自动隐藏任意层级的 webviews 工具数据目录及其中的内容，名称不区分大小写。默认开启。":"Приховувати службові папки webviews та їхній вміст на всіх рівнях без урахування регістру. Типово ввімкнено.","自定义工作台":"Налаштувати робочу панель","自定义排除":"Власні виключення","自定义颜色":"Власний колір","范围":"Область","范围 · 属性 · 链接":"Область · Властивості · Посилання","蓝色":"Синій","蓝色标记":"Синя позначка","行为":"Поведінка","记录想法，整理知识，随时回顾。":"Записуйте ідеї, упорядковуйте знання та повертайтеся до них у зручний час.","设置分类":"Категорії налаштувань","设置未保存：{0}":"Налаштування не збережено: {0}","该文件夹正在处理，请稍后再试。":"Триває обробка папки. Спробуйте пізніше.","该文件正在处理，请稍后再试。":"Триває обробка файлу. Спробуйте пізніше.","请使用库内相对路径，例如 日记/2026；不能包含 .. 或特殊字符。":"Укажіть шлях у сховищі, наприклад Щоденник/2026. Уникайте .. та спеціальних символів.","请先在Mobile Home设置中点击“初始化导航页”。":"Спочатку ініціалізуйте сторінки навігації в налаштуваннях Mobile Home.","请先在设置 → 核心插件中启用“文件列表”。":"Увімкніть «Файли» в розділі «Налаштування → Основні плагіни».","请先输入速记内容。":"Введіть текст швидкої нотатки.","请先选择文件或文件夹。":"Виберіть файл або папку.","请在导航页维护设置中管理自动生成的导航页。":"Керуйте автоматично створеними сторінками в налаштуваннях навігації.","请填写有效的筛选文件夹名称":"Введіть коректну назву папки фільтра","请输入名称。":"Введіть назву.","请输入库内文件夹路径。":"Введіть шлях до папки в сховищі.","请输入文件夹名称。":"Введіть назву папки.","请输入有效的属性名。":"Введіть коректну назву властивості.","请选择包含 view: filtered 和 filter 条件的筛选 MD":"Виберіть файл MD з умовами view: filtered і filter","读取文件夹失败：{0}":"Не вдалося прочитати папку: {0}","调试":"Налагодження","调试日志":"Журнал налагодження","跟随 Obsidian":"Як в Obsidian","跟随主题色":"Колір теми","轻盈圆角":"Легкі заокруглення","输入{0}名称":"Введіть назву ({0})","输入名称或路径搜索…":"Пошук за назвою або шляхом…","输入或选择状态":"Введіть або виберіть стан","输入标签，空格或逗号分隔":"Розділяйте теги пробілами або комами","返回上级：[[{0}]]":"На рівень вище: [[{0}]]","返回首页":"На головну","还没有收藏的文件夹":"Ще немає обраних папок","这一天没有记录到文件修改。":"Цього дня змін файлів не зафіксовано.","这个命令当前不可用。":"Ця команда наразі недоступна.","这个文件已不存在，请刷新首页。":"Файлу більше немає. Оновіть головну сторінку.","这个目录还没有笔记":"У цій папці ще немає нотаток","选择{0}":"Вибрати «{0}»","选择创建位置":"Вибрати місце створення","选择喜欢的风格，图标和列表视图均生效。所有样式使用相同尺寸，预览与导航页同步。红黄蓝标记颜色仍优先显示。":"Виберіть стиль значків і списку. Розміри однакові, а попередній перегляд відповідає навігації. Червоні, жовті та сині позначки мають пріоритет.","选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。":"Виберіть значки, список або картки з першою ілюстрацією й текстом. Подання також можна змінити в меню «Вигляд».","选择圆角、方格、纸页或无框画廊等排版，与上方颜色风格自由组合。只影响插件的导航页面。":"Поєднуйте заокруглення, сітку, книжкову полицю або галерею без рамок із вибраними кольорами. Зміни стосуються лише сторінок навігації.","选择已有模板":"Вибрати наявний шаблон","选择已有筛选页面的路径":"Виберіть шлях до наявної сторінки фільтра","选择收藏、日记或最近；收藏集中展示置顶笔记与常用目录。":"Виберіть обране, щоденник або недавні файли. Обране містить закріплені нотатки й часті папки.","选择文件夹":"Вибрати папку","选择日期":"Вибрати дату","选择的项目中有同名的“{0}”，请分批操作。":"Кілька вибраних елементів мають назву «{0}». Обробіть їх окремо.","选择的项目已不存在，请重新选择。":"Вибраних елементів більше немає. Виберіть знову.","选择首页显示的模块并调整顺序；各模块内容在自己的入口配置。":"Виберіть модулі головної сторінки та їхній порядок. Налаштовуйте вміст кожного модуля окремо.","通常小、中、大显示约 6、10、14 行正文；方格资料柜采用单列条目，分别约 2、3、5 行。其余皮肤手机小／中为双列、大为单列；无框画廊的文字封面按比例裁切。":"Малі, середні й великі картки містять приблизно 6, 10 і 14 рядків. У сітці папок — 2, 3 і 5 рядків в одному стовпці. В інших стилях на телефоні малі й середні картки займають два стовпці, великі — один. У галереї текстові обкладинки обрізаються пропорційно.","速记":"Швидка нотатка","速记 {0} {1}":"Швидка нотатка {0} {1}","速记保存文件夹":"Папка швидких нотаток","速记按日期和时间自动命名。":"Назва швидкої нотатки містить дату й час.","配置":"Налаштувати","重名文件过多，请换一个标题。":"Забагато файлів з однаковим ім’ям. Змініть заголовок.","重名文件过多，请稍后重试。":"Забагато файлів з однаковим ім’ям. Спробуйте пізніше.","重命名":"Перейменувати","重命名文件夹":"Перейменувати папку","重命名文件夹…":"Перейменувати папку…","重建当前导航页":"Перебудувати поточну сторінку навігації","重新初始化":"Повторна ініціалізація","重新初始化会用当前目录页模板覆盖所有插件托管的导航页，包括用户可编辑区域。未由插件托管的同名笔记仍不会被直接覆盖。是否继续？":"Поточний шаблон замінить усі керовані плагіном сторінки навігації включно з розділами користувача. Однойменні звичайні нотатки не буде перезаписано безпосередньо. Продовжити?","重新生成会用当前模板替换所有托管导航页，包括你在目录说明中写的内容。仅更新目录链接时，请使用“更新导航页”。":"Поточний шаблон замінить усі керовані сторінки навігації включно з вашими описами папок. Щоб оновити лише посилання, виберіть «Оновити сторінки навігації».","重新生成全部导航页":"Створити всі сторінки навігації заново","重置":"Скинути","铺满":"На всю ширину","链接已有筛选 MD（可选）":"Посилання на наявний MD фільтра (необов’язково)","闪电":"Блискавка","随机回顾":"Випадкова нотатка","隐藏 webviews 文件夹":"Приховувати папки webviews","隐藏文件夹":"Приховувати папки","隐藏附件文件夹":"Приховувати папки вкладень","雾绿":"Туманно-зелений","雾蓝":"Туманно-блакитний","项目大小":"Розмір елементів","颜色标记":"Кольорові позначки","颜色标记保存失败：{0}":"Не вдалося зберегти кольорову позначку: {0}","颜色筛选":"Фільтр за кольором","颜色风格":"Стиль кольорів","首字母":"Ініціали","首次初始化会备份已有同名目录页，然后创建由插件托管的导航页。重新初始化会先确认，然后用当前模板覆盖插件托管页的全部内容。":"Перша ініціалізація створить резервні копії однойменних сторінок папок і нові сторінки навігації. Повторна ініціалізація після підтвердження замінить увесь вміст керованих сторінок поточним шаблоном.","首次打开会将现有模板保存为 Markdown 页面。":"Під час першого відкриття поточний шаблон буде збережено як файл Markdown.","首页":"Головна","首页 根目录":"Головна · Корінь","首页使用工作台":"Робоча панель на головній","首页设置":"Налаштування головної сторінки","首页（库根目录）":"Головна (корінь сховища)","高级 / 工作区恢复":"Додатково / Відновлення робочого простору","黄色":"Жовтий","黄色标记":"Жовта позначка","（任一符合）":"(будь-яка умова)","（全部符合）":"(усі умови)","（含子目录）":"(з вкладеними папками)","（已不存在）":"(більше немає)","（所选项目已在此目录，请选择其他目录）":"(вибрані елементи вже тут, виберіть іншу папку)","（本层）":"(цей рівень)","＋ 新建":"＋ Створити","＋ 添加":"＋ Додати","＋ 添加属性条件":"＋ Додати умову для властивості","笔记与模板":"Нотатки й шаблони","空白笔记":"Порожня нотатка","模板不可用，请重新选择：{0}":"Шаблон недоступний. Виберіть інший: {0}","选择模板":"Вибрати шаблон","新建模板":"Новий шаблон","模板文件夹":"Папка шаблонів","新建笔记默认模板":"Типовий шаблон нотатки","速记默认模板":"Типовий шаблон швидкої нотатки","新建时显示模板选择":"Вибір шаблону під час створення","记住上次使用的模板":"Запам’ятовувати останній шаблон","创建成功后，分别更新普通笔记和速记的默认模板。":"Після створення оновлювати типовий шаблон окремо для звичайних і швидких нотаток.","标题（选填）":"Заголовок (необов’язково)","可选择库内的 Markdown 文件，支持 {{title}}、{{date}}、{{time}}、{{weekday}}、{{folder}} 和 {{date:YYYY-MM}}。":"Виберіть файл Markdown у сховищі. Доступні змінні {{title}}, {{date}}, {{time}}, {{weekday}}, {{folder}}, {{date:YYYY-MM}}.","标题 · 位置 · 属性":"Заголовок · Місце · Властивості","标题 · 属性":"Заголовок · Властивості","模板已更改，请重新选择。":"Шаблон змінено. Виберіть його ще раз.","属性值格式无效，请检查：{0}":"Неприпустиме значення властивості: {0}","认领模板":"Імпортувати шаблон","已复制到模板文件夹：{0}":"Скопійовано до папки шаблонів: {0}","目录及子目录中的 Markdown 文件自动可用。认领模板会复制所选笔记，保留原文件。":"Файли Markdown у цій папці й підпапках доступні як шаблони. Імпорт створює копію нотатки й зберігає оригінал.","一键速记":"Швидка нотатка одним дотиком","跳过表单，按默认模板在速记文件夹中创建并打开笔记。":"Оминути форму, створити й відкрити нотатку в папці швидких нотаток за типовим шаблоном."}};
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

return module.exports;
})();

navigatorLocalization.initializeLanguage(require("obsidian"));

"use strict";
const { tr, languages, language, applyLanguagePreference, resolveLanguage, formatText, navigatorHeadings } = navigatorLocalization;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => AutoMocNavigatorPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian5 = require("obsidian");

// src/settings.ts
var import_obsidian = require("obsidian");

// src/utils.ts
function normalizePath(p) {
  if (!p)
    return "";
  let s = p.replace(/\\/g, "/");
  if (s.startsWith("/"))
    s = s.substring(1);
  if (s.endsWith("/"))
    s = s.substring(0, s.length - 1);
  return s;
}
function getExt(name) {
  const i = name.lastIndexOf(".");
  if (i <= 0)
    return "";
  return name.substring(i + 1).toLowerCase();
}
function getBaseName(name) {
  const i = name.lastIndexOf(".");
  return i > 0 ? name.substring(0, i) : name;
}
function isPathExcluded(absFolderPath, excludedFolders) {
  const target = normalizePath(absFolderPath);
  for (const raw of excludedFolders) {
    const ex = normalizePath(raw);
    if (!ex)
      continue;
    if (target === ex || target.startsWith(ex + "/"))
      return true;
  }
  return false;
}
function isFolderNameExcluded(folderName, excludedFolderNames) {
  const n = folderName.toLowerCase();
  for (const raw of excludedFolderNames) {
    if (raw && raw.toLowerCase() === n)
      return true;
  }
  return false;
}
function isFileNameExcluded(fileName, excludedFileNames) {
  const base = getBaseName(fileName).toLowerCase();
  for (const raw of excludedFileNames) {
    if (raw && raw.toLowerCase() === base)
      return true;
  }
  return false;
}
function isExtensionExcluded(fileName, excludedExtensions) {
  const ext = getExt(fileName);
  for (const raw of excludedExtensions) {
    if (raw && raw.toLowerCase() === ext)
      return true;
  }
  return false;
}
function isFileExcluded(file, settings, parentFolderPath) {
  const name = file.name;
  if (name.startsWith("_"))
    return true;
  if (isPathExcluded(parentFolderPath, settings.excludedFolders))
    return true;
  const segs = normalizePath(parentFolderPath).split("/");
  if (settings.hideWebviewsFolders && segs.some((s) => /^webviews$/i.test(s)))
    return true;
  if (settings.hideAttachmentFolders && segs.some((s) => /^(?:attachments?|attenments)$/i.test(s)))
    return true;
  if (segs.some((s) => isFolderNameExcluded(s, settings.excludedFolderNames)))
    return true;
  if (isFileNameExcluded(name, settings.excludedFileNames))
    return true;
  if (Array.isArray(settings.visibleExtensions)) {
    const extension = /\.excalidraw\.md$/i.test(name) ? "excalidraw" : getExt(name);
    if (!settings.visibleExtensions.includes(extension)) return true;
  } else if (isExtensionExcluded(name, settings.excludedExtensions)) return true;
  return false;
}
function isFolderExcluded(folder, settings) {
  const abs = folder.path;
  if (isPathExcluded(abs, settings.excludedFolders))
    return true;
  if (settings.nodeFolder?.enabled && settings.nodeFolder.excludeFromMoc && folder.name === settings.nodeFolder.name) {
    return true;
  }
  const segs = normalizePath(abs).split("/").filter(Boolean);
  if (settings.hideWebviewsFolders && segs.some((s) => /^webviews$/i.test(s)))
    return true;
  if (settings.hideAttachmentFolders && segs.some((s) => /^(?:attachments?|attenments)$/i.test(s)))
    return true;
  if (segs.some((s) => isFolderNameExcluded(s, settings.excludedFolderNames)))
    return true;
  return false;
}
function parseListInput(input) {
  if (!input)
    return [];
  return Array.from(
    new Set(
      input.split(/\r?\n/).map((s) => s.replace(/^\uFEFF/, "").trim()).filter(Boolean)
    )
  );
}

// src/settings.ts
var MANAGED_PAGE_FLAG = "autoNavigatorPages";
var MANAGED_PAGE_VERSION = "autoNavigatorVersion";
var NAVIGATOR_TEXT = {
  en: {
    navigatorHeading: "## Auto Navigator",
    navigatorNotice: "> This section is maintained automatically by Mobile Home. Please do not edit this section manually.",
    templateHeading: "## Description",
    templateDescription: "Write folder notes, project background, or useful links here. The plugin will not edit this section.",
    parentHeading: "### Parent",
    childFoldersHeading: "### Child folders",
    notesHeading: "### Notes",
    settingsTitle: "Mobile Home",
    sectionHome: "Home",
    homePathName: "Home folder",
    homePathDesc: "Relative to the vault root. Leave empty to use the vault root.",
    homePathPlaceholder: "(vault root)",
    homeFileName: "Home file name",
    homeFileDesc: "Without extension. Default: Home.",
    sectionExcludes: "Exclude Rules",
    excludedFoldersName: "Excluded folders (path prefixes)",
    excludedFoldersDesc: "One vault-relative folder path per line. Subfolders are included. For example, Daily/2024 excludes Daily/2024 and everything below it.",
    excludedFolderNamesName: "Excluded folder names (any level)",
    excludedFolderNamesDesc: "Match folder names at any level. Case-insensitive.",
    excludedFileNamesName: "Excluded file names (basename)",
    excludedFileNamesDesc: "Match file names without extension. Case-insensitive.",
    excludedExtensionsName: "Excluded extensions",
    excludedExtensionsDesc: "Without dot, lowercase. Example: excalidraw excludes .excalidraw.md and .excalidraw.",
    resetDefault: "Reset to default",
    sectionInitialize: "Initialize",
    initializeName: "Initialize current vault",
    initializeDesc: "First initialization backs up existing same-name navigator pages, then creates plugin-managed navigator pages. Re-initialization asks for confirmation, then overwrites all plugin-managed pages with the current template.",
    reinitializeButton: "Re-initialize",
    initializeButton: "Initialize current vault",
    sectionActions: "Actions",
    rebuildAllName: "Rebuild all now",
    rebuildAllDesc: "Scan the vault and rebuild all navigator pages and Home. Existing managed content will be overwritten.",
    rebuildAllButton: "Rebuild all",
    sectionBehavior: "Behavior",
    autoRebuildName: "Auto rebuild on file changes",
    autoRebuildDesc: "Listen to vault file events and rebuild affected navigator pages automatically.",
    ribbonIconName: "Home ribbon icon",
    ribbonIconDesc: "Show a Home button in the ribbon. Click it to open Home.md in a new tab.",
    sectionMaintenance: "Navigator Page Maintenance",
    createMissingMocName: "Create missing navigator pages automatically",
    createMissingMocDesc: "After initialization, automatically create plugin-managed navigator pages when a folder has no same-name navigator page.",
    pinMocName: "Pin navigator pages to the top of their folders",
    pinMocDesc: "After writing navigator pages, call the file explorer pin API so they appear at the top of their folder lists. Disable this to avoid forced pinning. Uses an internal Obsidian API, so some versions may require compatibility updates.",
    templateName: "Navigator page template",
    templateDesc: "Used to create plugin-managed navigator pages. Must contain {{navigator}}. The plugin only updates the generated navigator section.",
    templateMissingNotice: "Navigator page template must contain {{navigator}}.",
    sectionNode: "_node subfolder (new note collection)",
    nodeEnabledName: "Enable _node auto collection",
    nodeEnabledDesc: "Only when a new note is created from an ordinary note through [[wiki links]], move that new note into the current folder's _node subfolder. Notes created from navigator pages or the file explorer stay in their original folder so they can be used as first-level notes.",
    nodeNameName: "_node subfolder name",
    nodeNameDesc: "Subfolder name used under each folder for collected new notes. Empty values fall back to _node. Renaming this keeps old folders untouched.",
    nodeExcludeName: "Exclude _node from navigator scans",
    nodeExcludeDesc: "When enabled, the scanner skips subfolders named _node, so notes inside them do not appear in the parent navigator page's direct notes. Disable to include them.",
    sectionAdvanced: "Advanced / Workspace Restore",
    workspaceSnapshotName: "Restore previous workspace",
    workspaceSnapshotDesc: "Automatically save workspace snapshots and restore the tabs and window layout that were open when Obsidian was last closed.",
    saveWorkspaceName: "Save workspace snapshot",
    saveWorkspaceButton: "Save now",
    sectionDebug: "Debug",
    debugLogName: "Debug logs",
    debugLogDesc: "Print [moc-nav] logs to the console.",
    commandInitialize: "Initialize current vault",
    commandOpenHome: "Open Home",
    commandRebuildCurrent: "Rebuild current navigator page",
    commandRebuildAll: "Rebuild all navigator pages",
    commandCleanOrphans: "Clean orphan navigator pages",
    commandSaveWorkspace: "Save workspace snapshot",
    ribbonOpenHome: "Open Home",
    workspaceSaved: "Workspace snapshot saved.",
    workspaceSaveFailed: "Failed to save workspace snapshot. Check the console logs.",
    reinitializeConfirm: "Re-initialization will overwrite all plugin-managed navigator pages with the current navigator page template, including user-editable areas. Same-name notes not managed by the plugin will still not be overwritten directly. Continue?",
    confirmUnavailableReinitialize: "Cannot show the confirmation dialog. Re-initialization canceled.",
    notInitialized: "Mobile Home has not been initialized. Run \"Initialize current vault\" first.",
    rebuildSummary: "Processed {mocCount} navigator pages and Home (created {createdCount}, backed up {backupCount}).",
    noOrphans: "No orphan navigator pages found.",
    confirmUnavailableClean: "Cannot show the confirmation dialog. Cleanup canceled.",
    cleanOrphansConfirm: "Move {count} orphan navigator pages to the system trash:\n{preview}\n\nContinue?",
    cleanedOrphans: "Moved {count} orphan navigator pages to the system trash.",
    pinnedMocs: "Pinned {count} navigator pages.",
    unpinnedMocs: "Unpinned {count} navigator pages.",
    openHomeFailed: "Failed to open Home."
  },
  zh: {
    navigatorHeading: "## 自动导航",
    navigatorNotice: "> 此区域由Mobile Home自动维护，请不要手动修改本节内容。",
    templateHeading: "## 说明",
    templateDescription: "可以在这里写目录说明、项目背景、常用链接。插件不会修改本节内容。",
    parentHeading: "### 上级",
    childFoldersHeading: "### 子目录",
    notesHeading: "### 笔记",
    settingsTitle: "Mobile Home",
    sectionHome: "Home",
    homePathName: "Home 所在目录",
    homePathDesc: "相对库根目录，留空表示根目录。",
    homePathPlaceholder: "(库根目录)",
    homeFileName: "Home 文件名",
    homeFileDesc: "不含扩展名，默认 Home。",
    sectionExcludes: "排除规则",
    excludedFoldersName: "排除目录（路径前缀）",
    excludedFoldersDesc: "每行一个相对库根目录的路径，包含子目录。例如 Daily/2024 会排除 Daily/2024 及以下。",
    excludedFolderNamesName: "排除目录名（任意层级）",
    excludedFolderNamesDesc: "任意层级的目录名匹配，大小写不敏感。",
    excludedFileNamesName: "排除文件名（basename）",
    excludedFileNamesDesc: "匹配文件名（不含扩展），大小写不敏感。",
    excludedExtensionsName: "排除扩展名",
    excludedExtensionsDesc: "不含点，小写。例：excalidraw 会排除 .excalidraw.md / .excalidraw。",
    resetDefault: "恢复默认",
    sectionInitialize: "初始化",
    initializeName: "初始化当前库",
    initializeDesc: "首次初始化会备份已有同名目录页，然后创建由插件托管的导航页。重新初始化会先确认，然后用当前模板覆盖插件托管页的全部内容。",
    reinitializeButton: "重新初始化",
    initializeButton: "初始化当前库",
    sectionActions: "操作",
    rebuildAllName: "立即全量重建",
    rebuildAllDesc: "扫描全库重建所有导航页与 Home。会覆盖现有托管内容。",
    rebuildAllButton: "立即全量重建",
    sectionBehavior: "行为",
    autoRebuildName: "文件变更时自动重建",
    autoRebuildDesc: "监听库内文件事件，自动重建受影响的导航页。",
    ribbonIconName: "侧边栏 Home 图标",
    ribbonIconDesc: "在 ribbon 显示 Home 按钮，点击新标签页打开 Home.md。",
    sectionMaintenance: "导航页自动维护",
    createMissingMocName: "自动创建缺失的导航页",
    createMissingMocDesc: "初始化后，当目录里没有同名导航页时，自动创建插件托管的导航页。",
    pinMocName: "把目录页固定在目录最上方",
    pinMocDesc: "每次写完导航页后调用文件浏览器的置顶接口，使其显示在所属目录列表的最上方。关闭则不强制置顶。使用 Obsidian 私有 API，少数版本可能失效。",
    templateName: "目录页模板",
    templateDesc: "用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。",
    templateMissingNotice: "目录页模板必须包含 {{navigator}}。",
    sectionNode: "_node 子目录（新建笔记自动归集）",
    nodeEnabledName: "启用 _node 自动归集",
    nodeEnabledDesc: "仅当从普通笔记中通过 [[xxx]] 创建新笔记时，才会将新笔记移动到当前目录的 _node。从导航页或文件浏览器创建的笔记保持在原目录，便于作为一级笔记使用。",
    nodeNameName: "_node 子目录名",
    nodeNameDesc: "在每个目录下用于归集新笔记的子目录名。留空则使用 _node。改名前会保留旧目录。",
    nodeExcludeName: "把 _node 排除出导航页扫描",
    nodeExcludeDesc: "开启后扫描器会跳过名为 _node 的子目录，里面的笔记不会出现在父目录导航页的直接笔记中；关闭则会列出。",
    sectionAdvanced: "高级 / 工作区恢复",
    workspaceSnapshotName: "恢复上次工作区",
    workspaceSnapshotDesc: "自动保存工作区快照，并在重新打开 Obsidian 时恢复上次关闭前打开的标签页和窗口布局。",
    saveWorkspaceName: "保存工作区快照",
    saveWorkspaceButton: "立即保存",
    sectionDebug: "调试",
    debugLogName: "调试日志",
    debugLogDesc: "在 console 打印 [moc-nav] 日志。",
    commandInitialize: "初始化当前库",
    commandOpenHome: "打开 Home",
    commandRebuildCurrent: "重建当前导航页",
    commandRebuildAll: "全量重建导航页",
    commandCleanOrphans: "清理孤立导航页",
    commandSaveWorkspace: "保存工作区快照",
    ribbonOpenHome: "打开 Home",
    workspaceSaved: "工作区快照已保存。",
    workspaceSaveFailed: "工作区快照保存失败，请查看控制台日志。",
    reinitializeConfirm: "重新初始化会用当前目录页模板覆盖所有插件托管的导航页，包括用户可编辑区域。未由插件托管的同名笔记仍不会被直接覆盖。是否继续？",
    confirmUnavailableReinitialize: "无法显示确认框，已取消重新初始化。",
    notInitialized: "Mobile Home尚未初始化，请先运行“初始化当前库”。",
    rebuildSummary: "已处理 {mocCount} 个导航页和 Home（新建 {createdCount}，备份 {backupCount}）",
    noOrphans: "未发现孤立导航页。",
    confirmUnavailableClean: "无法显示确认框，已取消清理。",
    cleanOrphansConfirm: "将移动到回收站 {count} 个孤立导航页：\n{preview}\n\n是否继续？",
    cleanedOrphans: "已移动到回收站 {count} 个孤立导航页。",
    pinnedMocs: "已置顶 {count} 个目录页。",
    unpinnedMocs: "已取消置顶 {count} 个目录页。",
    openHomeFailed: "打开 Home 失败。"
  }
};
function normalizeNavigatorLanguage(language) {
  return resolveLanguage(language);
}
function navigatorText(language, key, vars = {}) {
  const lang = normalizeNavigatorLanguage(language);
  const fallback = NAVIGATOR_TEXT.en[key] ?? key;
  const source = NAVIGATOR_TEXT.zh[key];
  if (!source || lang === "en") return formatText(fallback, vars);
  return tr(source, vars, lang);
}
function getDefaultNavigatorPageTemplate(language) {
  return [
    navigatorText(language, "templateHeading"),
    "",
    navigatorText(language, "templateDescription"),
    "",
    "{{navigator}}"
  ].join("\n");
}
var DEFAULT_NAVIGATOR_TEMPLATES = new Set(languages.map(getDefaultNavigatorPageTemplate));
var DEFAULT_NAVIGATOR_INTROS = languages.map(lang => ({
  heading: navigatorText(lang, "templateHeading"),
  description: navigatorText(lang, "templateDescription")
}));
var DEFAULT_NAVIGATOR_PAGE_TEMPLATE = getDefaultNavigatorPageTemplate(language());
var DEFAULT_SETTINGS = {
  homePath: "",
  homeFileName: "Home",
  excludedFolders: [],
  excludedFolderNames: ["templates"],
  excludedFileNames: ["README"],
  excludedExtensions: ["excalidraw", "canvas"],
  autoRebuild: true,
  workspaceSnapshot: false,
  ribbonIcon: true,
  createMissingMoc: true,
  backupExistingMoc: false,
  pinMocToTop: true,
  warningText: "\u8BF7\u52FF\u4FEE\u6539\u76EE\u5F55\u9875\uFF0C\u81EA\u884C\u5199\u5165\u7684\u5185\u5BB9\u4F1A\u88AB\u5220\u9664\uFF01",
  initialized: false,
  navigatorPageTemplate: DEFAULT_NAVIGATOR_PAGE_TEMPLATE,
  nodeFolder: {
    enabled: false,
    name: "_node",
    excludeFromMoc: true
  },
  debugLog: false
};
var MOCNavigatorSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    const lang = this.plugin.getLanguage();
    const tr = (key, vars) => navigatorText(lang, key, vars);
    const defaultTemplate = getDefaultNavigatorPageTemplate(lang);
    containerEl.empty();
    containerEl.createEl("h2", { text: tr("settingsTitle") });
    containerEl.createEl("h3", { text: tr("sectionHome") });
    new import_obsidian.Setting(containerEl).setName(tr("homePathName")).setDesc(tr("homePathDesc")).addText(
      (text) => text.setPlaceholder(tr("homePathPlaceholder")).setValue(this.plugin.settings.homePath).onChange(async (v) => {
        this.plugin.settings.homePath = v.trim();
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.ncSetting = "homePath";
    new import_obsidian.Setting(containerEl).setName(tr("homeFileName")).setDesc(tr("homeFileDesc")).addText(
      (text) => text.setPlaceholder("Home").setValue(this.plugin.settings.homeFileName).onChange(async (v) => {
        this.plugin.settings.homeFileName = (v.trim() || "Home").replace(/\.md$/i, "");
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.ncSetting = "homeFileName";
    containerEl.createEl("h3", { text: tr("sectionExcludes") });
    const addListSetting = (name, desc, key, placeholder, resetValue) => {
      const setting = new import_obsidian.Setting(containerEl).setName(name).setDesc(desc);
      setting.settingEl.dataset.ncSetting = key;
      setting.settingEl.addClass("auto-navigator-pages-list-setting");
      setting.settingEl.style.display = "block";
      if (setting.controlEl)
        setting.controlEl.style.display = "none";
      const editor = setting.settingEl.createDiv({ cls: "auto-navigator-pages-list-editor" });
      editor.style.marginTop = "8px";
      const ta = editor.createEl("textarea", {
        attr: { rows: "4", placeholder }
      });
      ta.style.width = "100%";
      ta.style.boxSizing = "border-box";
      ta.style.fontFamily = "monospace";
      ta.value = this.plugin.settings[key].join("\n");
      ta.addEventListener("change", async () => {
        this.plugin.settings[key] = parseListInput(ta.value);
        await this.plugin.saveSettings();
      });
      const btnRow = editor.createDiv({ attr: { style: "margin:8px 0 0 0;display:flex;justify-content:flex-end;" } });
      new import_obsidian.Setting(btnRow).addButton(
        (b) => b.setButtonText(tr("resetDefault")).onClick(async () => {
          this.plugin.settings[key] = [...resetValue];
          ta.value = resetValue.join("\n");
          await this.plugin.saveSettings();
        })
      );
    };
    addListSetting(
      tr("excludedFoldersName"),
      tr("excludedFoldersDesc"),
      "excludedFolders",
      "Daily/2024\nArchive",
      []
    );
    addListSetting(
      tr("excludedFolderNamesName"),
      tr("excludedFolderNamesDesc"),
      "excludedFolderNames",
      "templates",
      ["templates"]
    );
    addListSetting(
      tr("excludedFileNamesName"),
      tr("excludedFileNamesDesc"),
      "excludedFileNames",
      "README",
      ["README"]
    );
    if (typeof this.plugin.renderFileTypeSettings === "function") {
      this.plugin.renderFileTypeSettings(containerEl);
    } else addListSetting(
      tr("excludedExtensionsName"),
      tr("excludedExtensionsDesc"),
      "excludedExtensions",
      "excalidraw\ncanvas",
      ["excalidraw", "canvas"]
    );
    containerEl.createEl("h3", { text: tr("sectionInitialize") });
    new import_obsidian.Setting(containerEl).setName(tr("initializeName")).setDesc(tr("initializeDesc")).addButton(
      (b) => b.setButtonText(this.plugin.settings.initialized ? tr("reinitializeButton") : tr("initializeButton")).setCta().onClick(async () => {
        const reinitialize = !!this.plugin.settings.initialized;
        await this.plugin.initializeVault({ forceTemplate: reinitialize, confirm: reinitialize });
      })
    ).settingEl.dataset.ncSetting = "initialize";
    containerEl.createEl("h3", { text: tr("sectionActions") });
    new import_obsidian.Setting(containerEl).setName(tr("rebuildAllName")).setDesc(tr("rebuildAllDesc")).addButton(
      (b) => b.setButtonText(tr("rebuildAllButton")).setWarning().onClick(async () => {
        await this.plugin.rebuildAll();
      })
    ).settingEl.dataset.ncSetting = "rebuildAll";
    containerEl.createEl("h3", { text: tr("sectionBehavior") });
    new import_obsidian.Setting(containerEl).setName(tr("autoRebuildName")).setDesc(tr("autoRebuildDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.autoRebuild).onChange(async (v) => {
        this.plugin.settings.autoRebuild = v;
        await this.plugin.saveSettings();
        this.plugin.refreshEventBindings();
      })
    ).settingEl.dataset.ncSetting = "autoRebuild";
    new import_obsidian.Setting(containerEl).setName(tr("ribbonIconName")).setDesc(tr("ribbonIconDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.ribbonIcon).onChange(async (v) => {
        this.plugin.settings.ribbonIcon = v;
        await this.plugin.saveSettings();
        this.plugin.refreshRibbonIcon();
      })
    ).settingEl.dataset.ncSetting = "ribbonIcon";
    containerEl.createEl("h3", { text: tr("sectionMaintenance") });
    new import_obsidian.Setting(containerEl).setName(tr("createMissingMocName")).setDesc(tr("createMissingMocDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.createMissingMoc).onChange(async (v) => {
        this.plugin.settings.createMissingMoc = v;
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.ncSetting = "createMissingMoc";
    new import_obsidian.Setting(containerEl).setName(tr("pinMocName")).setDesc(tr("pinMocDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.pinMocToTop).onChange(async (v) => {
        this.plugin.settings.pinMocToTop = v;
        await this.plugin.saveSettings();
        if (v) {
          await this.plugin.pinAllMocs();
        } else {
          await this.plugin.unpinAllMocs();
        }
      })
    ).settingEl.dataset.ncSetting = "pinMocToTop";
    new import_obsidian.Setting(containerEl).setName(tr("templateName")).setDesc(tr("templateDesc")).settingEl.dataset.ncSetting = "navigatorPageTemplate";
    const templateInputWrapper = containerEl.createDiv({ cls: "auto-navigator-pages-template-editor" });
    templateInputWrapper.style.marginTop = "8px";
    templateInputWrapper.style.marginBottom = "16px";
    const templateText = new import_obsidian.TextAreaComponent(templateInputWrapper);
    templateText.inputEl.rows = 18;
    templateText.inputEl.style.width = "100%";
    templateText.inputEl.style.minHeight = "320px";
    templateText.inputEl.style.fontFamily = "var(--font-monospace)";
    templateText.inputEl.style.resize = "vertical";
    templateText.setPlaceholder(defaultTemplate).setValue(this.plugin.settings.navigatorPageTemplate).onChange(async (v) => {
        if (!v.includes("{{navigator}}")) {
          new import_obsidian.Notice(tr("templateMissingNotice"));
          return;
        }
        this.plugin.settings.navigatorPageTemplate = v;
        await this.plugin.saveSettings();
    });
    const templateActions = templateInputWrapper.createDiv({ cls: "auto-navigator-pages-template-actions" });
    templateActions.style.marginTop = "8px";
    templateActions.style.display = "flex";
    templateActions.style.justifyContent = "flex-end";
    new import_obsidian.Setting(templateActions).addButton(
      (b) => b.setButtonText(tr("resetDefault")).onClick(async () => {
        this.plugin.settings.navigatorPageTemplate = defaultTemplate;
        templateText.setValue(defaultTemplate);
        await this.plugin.saveSettings();
      })
    );
    containerEl.createEl("h3", { text: tr("sectionNode") });
    new import_obsidian.Setting(containerEl).setName(tr("nodeEnabledName")).setDesc(tr("nodeEnabledDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.nodeFolder.enabled).onChange(async (v) => {
        this.plugin.settings.nodeFolder.enabled = v;
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.ncSetting = "nodeEnabled";
    new import_obsidian.Setting(containerEl).setName(tr("nodeNameName")).setDesc(tr("nodeNameDesc")).addText(
      (text) => text.setPlaceholder("_node").setValue(this.plugin.settings.nodeFolder.name).onChange(async (v) => {
        this.plugin.settings.nodeFolder.name = (v.trim() || "_node").replace(/[\/\\]/g, "");
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.ncSetting = "nodeName";
    new import_obsidian.Setting(containerEl).setName(tr("nodeExcludeName")).setDesc(tr("nodeExcludeDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.nodeFolder.excludeFromMoc).onChange(async (v) => {
        this.plugin.settings.nodeFolder.excludeFromMoc = v;
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.ncSetting = "nodeExclude";
    containerEl.createEl("h3", { text: tr("sectionDebug") });
    new import_obsidian.Setting(containerEl).setName(tr("debugLogName")).setDesc(tr("debugLogDesc")).addToggle(
      (t) => t.setValue(this.plugin.settings.debugLog).onChange(async (v) => {
        this.plugin.settings.debugLog = v;
        await this.plugin.saveSettings();
      })
    ).settingEl.dataset.ncSetting = "debugLog";
  }
};

// src/scanner.ts
var import_obsidian2 = require("obsidian");
function scanVault(vault, settings, metadataCache, managedPaths) {
  const rootFolder = vault.getRoot();
  return {
    root: scanFolder(rootFolder, vault, settings, true, metadataCache, managedPaths),
    rootNotes: collectRootNotes(vault, settings, metadataCache, managedPaths)
  };
}
function scanFolder(folder, vault, settings, isRoot = false, metadataCache, managedPaths) {
  const absPath = normalizePath(folder.path);
  const name = folder.name || (isRoot ? "" : absPath.split("/").pop() || "");
  const node = {
    name: isRoot ? "" : name,
    absPath: isRoot ? "" : absPath,
    isRoot,
    hasMoc: false,
    mocPath: void 0,
    directNotes: [],
    childFolders: []
  };
  if (!isRoot) {
    const prefix=absPath ? absPath+"/" : "", preferred=prefix+name+"-mobile navigator.md";
    const candidates=[vault.getAbstractFileByPath(preferred),vault.getAbstractFileByPath(prefix+name+".md"),...folder.children.filter(file=>file instanceof import_obsidian2.TFile && /-mobile navigator(?:-\d+)?\.md$/i.test(file.name))];
    const managed=candidates.find(file=>file instanceof import_obsidian2.TFile && isManagedNavigatorFile(file,metadataCache,managedPaths));
    if(managed){node.hasMoc=true;node.mocPath=managed.path;}
    else {let path=preferred,index=1;while(vault.getAbstractFileByPath(path))path=prefix+name+"-mobile navigator-"+(index++)+".md";node.navigatorDefaultPath=path;}
  }
  for (const child of folder.children) {
    if (child instanceof import_obsidian2.TFolder) {
      if (isFolderExcluded(child, settings))
        continue;
      const scanned=scanFolder(child,vault,settings,false,metadataCache,managedPaths);
      scanned.parentNavigatorPath=isRoot?undefined:mocPathForNode(node);node.childFolders.push(scanned);
    } else if (child instanceof import_obsidian2.TFile) {
      if (isManagedNavigatorFile(child, metadataCache, managedPaths))
        continue;
      if (isFileExcluded(child, settings, absPath))
        continue;
      node.directNotes.push(child);
    }
  }
  node.directNotes.sort((a, b) => a.name.localeCompare(b.name));
  node.childFolders.sort((a, b) => a.name.localeCompare(b.name));
  return node;
}
function collectRootNotes(vault, settings, metadataCache, managedPaths) {
  const root = vault.getRoot();
  const out = [];
  for (const child of root.children) {
    if (child instanceof import_obsidian2.TFile) {
      if (isManagedNavigatorFile(child, metadataCache, managedPaths))
        continue;
      if (isFileExcluded(child, settings, ""))
        continue;
      out.push(child);
    }
  }
  out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}
function isManagedNavigatorFile(file, metadataCache, managedPaths) {
  if (!file) return false;
  if (managedPaths?.has?.(file.path))
    return true;
  const frontmatter = metadataCache?.getFileCache?.(file)?.frontmatter;
  return frontmatter?.[MANAGED_PAGE_FLAG] === true || frontmatter?.[MANAGED_PAGE_FLAG] === "true";
}
function collectManagedNavigatorFiles(vault, metadataCache, managedPaths) {
  const files = typeof vault.getFiles === "function" ? vault.getFiles() : collectMarkdownFilesFromFolder(vault.getRoot());
  return files.filter((file) => file instanceof import_obsidian2.TFile && file.extension === "md" && isManagedNavigatorFile(file, metadataCache, managedPaths));
}
async function collectManagedNavigatorPathSet(vault, metadataCache) {
  const files = typeof vault.getFiles === "function" ? vault.getFiles() : collectMarkdownFilesFromFolder(vault.getRoot());
  const paths = /* @__PURE__ */ new Set();
  for (const file of files) {
    if (!(file instanceof import_obsidian2.TFile) || file.extension !== "md")
      continue;
    if (isManagedNavigatorFile(file, metadataCache)) {
      paths.add(file.path);
      continue;
    }
    if (typeof vault.cachedRead !== "function")
      continue;
    try {
      const content = await vault.cachedRead(file);
      if (isManagedNavigatorPageContent(content))
        paths.add(file.path);
    } catch {
    }
  }
  return paths;
}
function collectMarkdownFilesFromFolder(folder) {
  const out = [];
  for (const child of folder.children ?? []) {
    if (child instanceof import_obsidian2.TFile) {
      out.push(child);
    } else if (child instanceof import_obsidian2.TFolder) {
      out.push(...collectMarkdownFilesFromFolder(child));
    }
  }
  return out;
}
function computeHomePath(settings) {
  const base = settings.homeFileName.replace(/\.md$/i, "") + ".md";
  if (!settings.homePath)
    return base;
  return normalizePath(settings.homePath) + "/" + base;
}
function collectAllMocPaths(result, homePath) {
  const set = /* @__PURE__ */ new Set();
  walk(result.root, (node) => {
    if (node.mocPath)
      set.add(node.mocPath);
  });
  set.add(homePath);
  return Array.from(set);
}
function walk(node, fn) {
  fn(node);
  for (const c of node.childFolders)
    walk(c, fn);
}
function mocPathForNode(node) {
  if (!node || node.isRoot)
    return null;
  return node.mocPath ?? node.navigatorDefaultPath ?? (node.absPath ? `${node.absPath}/${node.name}-mobile navigator.md` : `${node.name}-mobile navigator.md`);
}
function isDefaultUntitledName(name) {
  return /^(未命名|Untitled)(?: \d+)?$/i.test((name ?? "").trim());
}
function shouldCreateMissingNavigatorForNode(node) {
  return !!node && !node.isRoot && !isDefaultUntitledName(node.name);
}
function collectAffectedMocs(absPath, scan, homePath, settings) {
  const result = /* @__PURE__ */ new Set();
  const norm = normalizePath(absPath);
  const folderChain = [];
  if (norm) {
    const segs = norm.split("/");
    let acc = "";
    for (const seg of segs) {
      acc = acc ? acc + "/" + seg : seg;
      folderChain.push(acc);
    }
  }
  for (const folderPath of folderChain) {
    const node = findFolderByPath(scan.root, folderPath);
    const mocPath = node?.mocPath ?? (settings.createMissingMoc && shouldCreateMissingNavigatorForNode(node) ? mocPathForNode(node) : null);
    if (mocPath)
      result.add(mocPath);
  }
  result.add(homePath);
  return Array.from(result);
}
function findFolderByPath(root, absPath) {
  if (root.isRoot && !absPath)
    return root;
  if (normalizePath(root.absPath) === normalizePath(absPath))
    return root;
  for (const c of root.childFolders) {
    const hit = findFolderByPath(c, absPath);
    if (hit)
      return hit;
  }
  return null;
}
function getMocPathForFolder(scan, folderAbsPath) {
  const node = findFolderByPath(scan.root, folderAbsPath);
  return node?.mocPath ?? null;
}

// src/generator.ts
var DIVIDER = "---";
function bulletLink(name) {
  return `- [[${name}]]`;
}
function bulletPathLink(path, alias) {
  const target = path.replace(/\.md$/i, "");
  return alias ? `- [[${target}|${alias}]]` : `- [[${target}]]`;
}
function relativeNavigatorLink(path, basePath) {
  const normalized = path.replace(/\.md$/i, "");
  if (basePath && normalized.startsWith(basePath + "/"))
    return normalized.substring(basePath.length + 1);
  return normalized;
}
function isManagedNavigatorPageContent(content) {
  if (!content)
    return false;
  const match = content.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/);
  if (!match)
    return false;
  return new RegExp(`^${MANAGED_PAGE_FLAG}:\\s*true\\s*$`, "mi").test(match[1]);
}
function ensureManagedFrontmatter(content) {
  const body = (content ?? "").replace(/^\s+/, "");
  const frontmatter = `---\n${MANAGED_PAGE_FLAG}: true\n${MANAGED_PAGE_VERSION}: 1\n---`;
  if (!body.startsWith("---\n"))
    return `${frontmatter}\n\n${body}`.trimEnd() + "\n";
  const end = body.indexOf("\n---", 4);
  if (end < 0)
    return `${frontmatter}\n\n${body}`.trimEnd() + "\n";
  const fmEnd = body.indexOf("\n", end + 4);
  const header = body.substring(4, end);
  const rest = fmEnd >= 0 ? body.substring(fmEnd + 1) : "";
  const lines = header.split(/\r?\n/).filter((line) => !new RegExp(`^${MANAGED_PAGE_FLAG}:`, "i").test(line) && !new RegExp(`^${MANAGED_PAGE_VERSION}:`, "i").test(line));
  lines.push(`${MANAGED_PAGE_FLAG}: true`);
  lines.push(`${MANAGED_PAGE_VERSION}: 1`);
  return `---\n${lines.join("\n")}\n---\n${rest}`.trimEnd() + "\n";
}
function buildNavigatorSection(node, parentMocName, language = "zh") {
  const out = [];
  out.push(DIVIDER);
  out.push("");
  out.push(navigatorText(language, "navigatorHeading"));
  out.push("");
  out.push("```navigator-cards");
  out.push("```");
  out.push("");
  out.push(navigatorText(language, "navigatorNotice"));
  if (parentMocName) {
    out.push("");
    out.push(navigatorText(language, "parentHeading"));
    out.push("");
    if (typeof parentMocName === "object" && parentMocName.path) {
      out.push(bulletPathLink(parentMocName.path, parentMocName.alias));
    } else if (typeof parentMocName === "string" && node?.absPath?.includes("/")) {
      const parts = node.absPath.split("/");
      parts.pop();
      const alias = parts[parts.length - 1];
      out.push(bulletPathLink(`${parts.join("/")}/${alias}.md`, alias));
    } else {
      out.push(bulletLink(parentMocName));
    }
  }
  const folderLinks = node.childFolders.map((c) => bulletPathLink(mocPathForNode(c), c.name));
  if (folderLinks.length > 0) {
    out.push("");
    out.push(navigatorText(language, "childFoldersHeading"));
    out.push("");
    out.push(...folderLinks);
  }
  const noteLinks = node.directNotes.map((f) => bulletPathLink(f.path, f.basename));
  if (noteLinks.length > 0) {
    out.push("");
    out.push(navigatorText(language, "notesHeading"));
    out.push("");
    out.push(...noteLinks);
  }
  out.push("");
  out.push(DIVIDER);
  return out.join("\n");
}
function findManagedNavigatorHeading(source) {
  for (const match of source.matchAll(/^## [^\r\n]+/gm)) {
    const heading = match[0].trimEnd();
    if (navigatorHeadings.has(heading)) return { index: match.index, heading };
  }
  return null;
}
function replaceManagedNavigatorSection(content, navigatorSection) {
  const source = ensureManagedFrontmatter(content ?? "");
  const headingMatch = findManagedNavigatorHeading(source);
  if (!headingMatch)
    return `${source.trimEnd()}\n\n${navigatorSection.trimEnd()}\n`;
  const headingIndex = headingMatch.index;
  const beforeDivider = source.lastIndexOf(`\n${DIVIDER}\n`, headingIndex);
  const start = beforeDivider >= 0 ? beforeDivider + 1 : headingIndex;
  const afterHeading = headingIndex + headingMatch.heading.length;
  const endDivider = source.indexOf(`\n${DIVIDER}`, afterHeading);
  const end = endDivider >= 0 ? source.indexOf("\n", endDivider + 1) : -1;
  const tail = end >= 0 ? source.substring(end + 1).replace(/^\n+/, "") : "";
  return `${source.substring(0, start).trimEnd()}\n\n${navigatorSection.trimEnd()}\n${tail ? "\n" + tail.trimStart() : ""}`.trimEnd() + "\n";
}
function renderNavigatorPageContent(node, parentMocName, settings, existingContent, options = {}) {
  const language = normalizeNavigatorLanguage(settings.language);
  const defaultTemplate = getDefaultNavigatorPageTemplate(language);
  const template = (settings.navigatorPageTemplate || defaultTemplate).includes("{{navigator}}") ? settings.navigatorPageTemplate || defaultTemplate : defaultTemplate;
  const navigator = buildNavigatorSection(node, parentMocName, language);
  const body = template.replace("{{navigator}}", navigator).trimEnd() + "\n";
  if (!options.forceTemplate && existingContent && isManagedNavigatorPageContent(existingContent))
    return replaceManagedNavigatorSection(existingContent, navigator);
  return ensureManagedFrontmatter(body);
}
function generateMocContent(node, parentMocName, options) {
  if (options.settings)
    return renderNavigatorPageContent(node, parentNavigatorForNode(node, options.settings) ?? parentMocName, options.settings, options.existingContent, options);
  const warning = options.warningText?.trim() ?? "";
  const section1 = parentMocName ? [tr("返回上级：[[{0}]]", [parentMocName])] : [""];
  const section2 = node.childFolders.map((c) => bulletLink(c.name));
  const section3 = node.directNotes.map((f) => bulletLink(f.basename));
  const sections = [section1, section2, section3];
  const out = [];
  out.push("");
  const nonEmpty = [];
  for (const sec of sections) {
    if (sec.length > 0)
      nonEmpty.push(sec);
  }
  for (let i = 0; i < nonEmpty.length; i++) {
    if (i > 0) {
      out.push("");
      out.push(DIVIDER);
    }
    out.push(...nonEmpty[i]);
  }
  if (warning) {
    out.push("");
    out.push(DIVIDER);
    out.push(`**${warning}**`);
  }
  return out.join("\n") + "\n";
}
function generateHomeContent(scan, homeFileName, options) {
  if (options.settings) {
    const node = {
      name: homeFileName,
      absPath: "",
      childFolders: scan.root.childFolders,
      directNotes: scan.rootNotes.filter((f) => f.basename !== homeFileName)
    };
    return renderNavigatorPageContent(node, void 0, options.settings, options.existingContent, options);
  }
  const warning = options.warningText?.trim() ?? "";
  const section1 = scan.root.childFolders.filter((c) => c.mocPath).map((c) => bulletLink(c.name));
  const section2 = scan.rootNotes.filter((f) => f.basename !== homeFileName).map((f) => bulletLink(f.basename));
  const sections = [section1, section2];
  const out = [];
  out.push("");
  const nonEmpty = [];
  for (const sec of sections) {
    if (sec.length > 0)
      nonEmpty.push(sec);
  }
  for (let i = 0; i < nonEmpty.length; i++) {
    if (i > 0) {
      out.push("");
      out.push(DIVIDER);
    }
    out.push(...nonEmpty[i]);
  }
  if (warning) {
    out.push("");
    out.push(DIVIDER);
    out.push(`**${warning}**`);
  }
  return out.join("\n") + "\n";
}
function parentMocNameFor(node, homeFileName) {
  if (node.isRoot)
    return void 0;
  if (node.absPath.includes("/")) {
    const parts = node.absPath.split("/");
    parts.pop();
    return parts[parts.length - 1];
  }
  return homeFileName;
}
function parentNavigatorForNode(node, settings) {
  if (!node || node.isRoot)
    return void 0;
  if (node.absPath.includes("/")) {
    const parts = node.absPath.split("/");
    parts.pop();
    const alias = parts[parts.length - 1];
    return {
      path: node.parentNavigatorPath || `${parts.join("/")}/${alias}-mobile navigator.md`,
      alias
    };
  }
  return {
    path: computeHomePath(settings),
    alias: settings.homeFileName
  };
}

// src/writer.ts
var import_obsidian3 = require("obsidian");
var MOCWriter = class {
  constructor(app, debug) {
    this.app = app;
    this.debug = debug;
    /** 本次运行写入过的文件路径集合，避免重复写 */
    this.written = /* @__PURE__ */ new Set();
    /** 当前正在写入的路径，用于回调去重 */
    this.writing = /* @__PURE__ */ new Set();
    /** 已生成的备份路径，避免时间戳碰撞 */
    this.backups = /* @__PURE__ */ new Set();
  }
  reset() {
    this.written.clear();
    this.writing.clear();
    this.backups.clear();
  }
  /**
   * 如果内容相同则跳过；否则按 options 写入或「备份+重建」。
   * 返回是否真的写入了。
   */
  async writeIfChanged(absPath, content, options = { backupExisting: false }) {
    if (this.writing.has(absPath))
      return false;
    if (this.written.has(absPath))
      return false;
    const existing = this.app.vault.getAbstractFileByPath(absPath);
    if (existing instanceof import_obsidian3.TFile) {
      const oldContent = await this.app.vault.cachedRead(existing);
      if (oldContent === content) {
        this.debug(`[moc-nav] skip (unchanged): ${absPath}`);
        this.written.add(absPath);
        return false;
      }
      this.writing.add(absPath);
      try {
        if (options.backupExisting) {
          const backupPath = await this.backupFile(existing);
          if (backupPath) {
            await this.app.vault.create(absPath, content);
            this.debug(`[moc-nav] backup+create: ${existing.path} \u2192 ${backupPath}; new ${absPath}`);
          } else {
            throw new Error(tr("无法备份同名笔记，已保留原文件：{0}", [absPath]));
          }
        } else {
          await this.app.vault.modify(existing, content);
          this.debug(`[moc-nav] modify: ${absPath}`);
        }
      } finally {
        this.writing.delete(absPath);
      }
    } else if (!existing) {
      this.writing.add(absPath);
      try {
        await this.app.vault.create(absPath, content);
        this.debug(`[moc-nav] create: ${absPath}`);
      } finally {
        this.writing.delete(absPath);
      }
    } else {
      this.debug(`[moc-nav] skip (not a file): ${absPath}`);
      this.written.add(absPath);
      return false;
    }
    this.written.add(absPath);
    return true;
  }
  /**
   * 把文件备份为 `<basename>_backup_YYYYMMDDHHmmss[_N].md`，返回新路径（失败返回 null）。
   */
  async backupFile(file) {
    const dir = file.path.includes("/") ? file.path.substring(0, file.path.lastIndexOf("/")) : "";
    const dot = file.name.lastIndexOf(".");
    const base = dot > 0 ? file.name.substring(0, dot) : file.name;
    const ext = dot > 0 ? file.name.substring(dot) : ".md";
    const stamp = this.timestamp();
    let candidate = `${dir ? dir + "/" : ""}${base}_backup_${stamp}${ext}`;
    let n = 1;
    while (this.backups.has(candidate) || this.app.vault.getAbstractFileByPath(candidate)) {
      candidate = `${dir ? dir + "/" : ""}${base}_backup_${stamp}_${n}${ext}`;
      n++;
      if (n > 99)
        break;
    }
    this.backups.add(candidate);
    try {
      await this.app.fileManager.renameFile(file, candidate);
      return candidate;
    } catch (e) {
      this.debug(`[moc-nav] backup rename failed: ${e.message}`);
      return null;
    }
  }
  timestamp() {
    const d = /* @__PURE__ */ new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return d.getFullYear().toString() + pad(d.getMonth() + 1) + pad(d.getDate()) + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());
  }
  /** 是否正在写入某个文件（给事件回调用于自我跳过） */
  isWriting(absPath) {
    return this.writing.has(absPath);
  }
  /** 已处理（写过或跳过）的文件数，给上层用于统计 */
  getWrittenCount() {
    return this.written.size;
  }
  /** 安全创建中间目录（如果缺） */
  async ensureFolder(absPath) {
    if (!absPath)
      return;
    const parts = absPath.split("/");
    let acc = "";
    for (const p of parts) {
      acc = acc ? acc + "/" + p : p;
      const f = this.app.vault.getAbstractFileByPath(acc);
      if (!f) {
        try {
          await this.app.vault.createFolder(acc);
        } catch (e) {
        }
      }
    }
  }
};

// src/workspace.ts
var SNAPSHOT_KEY = "workspace-snapshot";
var SNAPSHOT_VERSION = 1;
var WorkspaceManager = class {
  constructor(app, debug) {
    this.app = app;
    this.debug = debug;
    this.saveDebounceTimer = null;
  }
  /**
   * 立即保存当前工作区布局到 plugin data
   */
  async saveSnapshotNow(plugin) {
    try {
      const layout = this.app.workspace.getLayout();
      const snapshot = {
        version: SNAPSHOT_VERSION,
        savedAt: Date.now(),
        layout
      };
      const existing = await plugin.loadData();
      const next = { ...existing || {}, [SNAPSHOT_KEY]: snapshot };
      await plugin.saveData(next);
      this.debug(`[moc-nav] workspace snapshot saved`);
      return true;
    } catch (e) {
      this.debug(`[moc-nav] save snapshot failed: ${e?.message ?? e}`);
      return false;
    }
  }
  /**
   * debounce 保存（挂在 layout-change 上）
   */
  scheduleSave(plugin, delay = 1e3) {
    if (this.saveDebounceTimer !== null) {
      window.clearTimeout(this.saveDebounceTimer);
    }
    this.saveDebounceTimer = window.setTimeout(() => {
      this.saveDebounceTimer = null;
      this.saveSnapshotNow(plugin);
    }, delay);
  }
  cancelPending() {
    if (this.saveDebounceTimer !== null) {
      window.clearTimeout(this.saveDebounceTimer);
      this.saveDebounceTimer = null;
    }
  }
  async loadSnapshot(plugin) {
    try {
      const data = await plugin.loadData();
      if (!data || !data[SNAPSHOT_KEY])
        return null;
      const s = data[SNAPSHOT_KEY];
      if (s.version !== SNAPSHOT_VERSION) {
        this.debug(`[moc-nav] snapshot version mismatch, skip restore`);
        return null;
      }
      return s;
    } catch (e) {
      this.debug(`[moc-nav] load snapshot failed: ${e.message}`);
      return null;
    }
  }
  restoreSnapshot(snapshot) {
    if (!snapshot || !snapshot.layout)
      return;
    try {
      const ws = this.app.workspace;
      if (typeof ws.setLayout === "function") {
        ws.setLayout(snapshot.layout);
        this.debug(`[moc-nav] workspace snapshot restored`);
      } else {
        this.debug(`[moc-nav] setLayout unavailable in this Obsidian version`);
      }
    } catch (e) {
      this.debug(`[moc-nav] setLayout failed: ${e.message}`);
    }
  }
};

// src/filepin.ts
var FilePin = class {
  constructor(app, debug) {
    this.app = app;
    this.debug = debug;
  }
  /** 获取所有 file explorer view（含 multiple workspaces 兜底） */
  getViews() {
    const out = [];
    try {
      const leaves = this.app.workspace.getLeavesOfType("file-explorer");
      for (const leaf of leaves) {
        const v = leaf.view;
        if (v)
          out.push(v);
      }
    } catch (e) {
      this.debug(`[moc-nav] getLeavesOfType failed: ${e.message}`);
    }
    const appAny = this.app;
    if (appAny.fileExplorer && !out.includes(appAny.fileExplorer)) {
      out.push(appAny.fileExplorer);
    }
    return out;
  }
  getItem(ex, file) {
    const items = ex.fileItems;
    if (!items)
      return null;
    const key = file.path;
    if (typeof items.get === "function") {
      return items.get(key) ?? null;
    }
    return items[key] ?? null;
  }
  tryPin(ex, file, pinned) {
    let ok = false;
    if (typeof ex.pinFile === "function") {
      try {
        const r = ex.pinFile.call(ex, file, pinned);
        ok = true;
        this.debug(`[moc-nav] pin via pinFile(file,${pinned}): ${file.path}`);
      } catch (e1) {
        this.debug(`[moc-nav] pinFile(file,${pinned}) failed: ${e1.message}`);
        try {
          ex.pinFile.call(ex, file);
          ok = true;
          this.debug(`[moc-nav] pin via pinFile(file): ${file.path}`);
        } catch (e2) {
          this.debug(`[moc-nav] pinFile(file) failed: ${e2.message}`);
        }
      }
    }
    const item = this.getItem(ex, file);
    if (item) {
      try {
        if (item.info && typeof item.info === "object") {
          item.info.pinned = pinned;
          this.debug(`[moc-nav] pin via fileItems[path].info.pinned=${pinned}: ${file.path}`);
          ok = true;
        }
      } catch (e) {
        this.debug(`[moc-nav] fileItems[path].info.pinned failed: ${e.message}`);
      }
      if (!ok) {
        try {
          item.pinned = pinned;
          this.debug(`[moc-nav] pin via fileItems[path].pinned=${pinned}: ${file.path}`);
          ok = true;
        } catch (e) {
          this.debug(`[moc-nav] fileItems[path].pinned failed: ${e.message}`);
        }
      }
    }
    if (ok && typeof ex.requestSort === "function") {
      try {
        ex.requestSort();
      } catch (e) {
        this.debug(`[moc-nav] requestSort failed: ${e.message}`);
      }
    }
    return ok;
  }
  async pinFile(file) {
    const views = this.getViews();
    if (views.length === 0) {
      this.debug(`[moc-nav] pin: no file explorer view found`);
      return false;
    }
    let anyOk = false;
    for (const v of views) {
      if (this.tryPin(v, file, true))
        anyOk = true;
    }
    return anyOk;
  }
  async unpinFile(file) {
    const views = this.getViews();
    if (views.length === 0)
      return false;
    let anyOk = false;
    for (const v of views) {
      if (this.tryPin(v, file, false))
        anyOk = true;
    }
    return anyOk;
  }
};

// node_modules/monkey-around/dist/index.mjs
function around(obj, factories) {
  const removers = Object.keys(factories).map((key) => around1(obj, key, factories[key]));
  return removers.length === 1 ? removers[0] : function() {
    removers.forEach((r) => r());
  };
}
function around1(obj, method, createWrapper) {
  const inherited = obj[method], hadOwn = obj.hasOwnProperty(method), original = hadOwn ? inherited : function() {
    return Object.getPrototypeOf(obj)[method].apply(this, arguments);
  };
  let current = createWrapper(original);
  if (inherited)
    Object.setPrototypeOf(current, inherited);
  Object.setPrototypeOf(wrapper, current);
  obj[method] = wrapper;
  return remove;
  function wrapper(...args) {
    if (current === original && obj[method] === wrapper)
      remove();
    return current.apply(this, args);
  }
  function remove() {
    if (obj[method] === wrapper) {
      if (hadOwn)
        obj[method] = original;
      else
        delete obj[method];
    }
    if (current === original)
      return;
    current = original;
    Object.setPrototypeOf(wrapper, inherited || Function);
  }
}

// src/sort-patcher.ts
function isFolderSortItem(item) {
  return Array.isArray(item?.file?.children);
}
function isMarkdownFileSortItem(item) {
  return !isFolderSortItem(item) && (item?.file?.extension ?? "").toLowerCase() === "md";
}
function isUnderscorePrefixedSortItem(item) {
  return (item?.file?.name ?? "").startsWith("_");
}
function appendUnderscoreLastByKind(target, items) {
  const normalFolders = [];
  const underscoreFolders = [];
  const normalFiles = [];
  const underscoreFiles = [];
  for (const item of items) {
    const isUnderscore = isUnderscorePrefixedSortItem(item);
    if (isFolderSortItem(item)) {
      (isUnderscore ? underscoreFolders : normalFolders).push(item);
    } else {
      (isUnderscore ? underscoreFiles : normalFiles).push(item);
    }
  }
  target.push(...normalFolders, ...underscoreFolders, ...normalFiles, ...underscoreFiles);
  return target;
}
function reorderWithMocs(items, folder) {
  if (!items || items.length === 0)
    return items;
  const folderName = folder?.name;
  const moc = [];
  const rest = [];
  for (const item of items) {
    const base = item?.file?.basename ?? (item?.file?.name ?? "").replace(/\.md$/i, "");
    if (folderName && isMarkdownFileSortItem(item) && base === folderName) {
      moc.push(item);
    } else {
      rest.push(item);
    }
  }
  moc.sort((a, b) => a.file.path.localeCompare(b.file.path));
  return appendUnderscoreLastByKind(moc, rest);
}
async function installSortPatch(plugin) {
  const leaf = plugin.app.workspace.getLeavesOfType("file-explorer")[0];
  if (!leaf)
    return null;
  const leafAny = leaf;
  if (leafAny.isDeferred && typeof leafAny.loadIfDeferred === "function") {
    try {
      await leafAny.loadIfDeferred();
    } catch {
    }
  }
  const view = leaf.view;
  if (!view || typeof view.getSortedFolderItems !== "function")
    return null;
  const proto = Object.getPrototypeOf(view);
  const uninstaller = around(proto, {
    getSortedFolderItems(original) {
      return function(folder) {
        const result = original.call(this, folder);
        return reorderWithMocs(result, folder);
      };
    }
  });
  return uninstaller;
}

// src/node-folder.ts
var import_obsidian4 = require("obsidian");
function configFromSettings(settings) {
  return {
    enabled: settings.nodeFolder.enabled,
    name: settings.nodeFolder.name || "_node",
    excludeFromMoc: settings.nodeFolder.excludeFromMoc
  };
}
async function ensureNodeFolder(app, parent, config, writer) {
  const nodeName = config.name;
  const path = parent.path ? `${parent.path}/${nodeName}` : nodeName;
  const existing = app.vault.getAbstractFileByPath(path);
  if (existing instanceof import_obsidian4.TFolder)
    return existing;
  await writer.ensureFolder(path);
  const created = app.vault.getAbstractFileByPath(path);
  if (created instanceof import_obsidian4.TFolder)
    return created;
  throw new Error(`[moc-nav] Failed to create ${nodeName} folder at ${path}`);
}
function isTaken(app, path) {
  return !!app.vault.getAbstractFileByPath(path);
}
function uniqueName(app, folder, base, ext) {
  const join = (n) => folder.path ? `${folder.path}/${n}` : n;
  let candidate = `${base}${ext}`;
  if (!isTaken(app, join(candidate)))
    return candidate;
  for (let n = 1; n <= 999; n++) {
    candidate = `${base} ${n}${ext}`;
    if (!isTaken(app, join(candidate)))
      return candidate;
  }
  return `${base} ${Date.now()}${ext}`;
}
function hasWikiLinkToFile(content, file) {
  if (!content)
    return false;
  const target = file.basename;
  const re = /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g;
  let match;
  while ((match = re.exec(content)) !== null) {
    const raw = match[1].trim();
    const normalized = raw.replace(/\.md$/i, "");
    const last = normalized.includes("/") ? normalized.substring(normalized.lastIndexOf("/") + 1) : normalized;
    if (normalized === target || last === target)
      return true;
  }
  return false;
}
function shouldAutoRouteNewFileToNodeFolder(context) {
  return !!context.sourceFile && !context.sourceIsManagedNavigator && !!context.sourceLinksToNewFile;
}
async function autoRouteNewFileToNodeFolder(app, file, config, settings, writer, sourceFile = null) {
  if (!settings.initialized)
    return null;
  if (!config.enabled)
    return null;
  if (file.extension !== "md")
    return null;
  const parent = file.parent;
  if (!parent || parent.isRoot())
    return null;
  let p = parent;
  while (p && !p.isRoot()) {
    if (p.name === config.name)
      return null;
    p = p.parent;
  }
  if (isPathExcluded(parent.path, settings.excludedFolders))
    return null;
  if (isFolderNameExcluded(parent.name, settings.excludedFolderNames))
    return null;
  if (file.extension === "md" && file.basename === parent.name) {
    return null;
  }
  const homePath = computeHomePath(settings);
  if (file.path === homePath) {
    return null;
  }
  let sourceIsManagedNavigator = false;
  let sourceLinksToNewFile = false;
  if (sourceFile && sourceFile.path !== file.path) {
    try {
      const sourceContent = await app.vault.cachedRead(sourceFile);
      sourceIsManagedNavigator = isManagedNavigatorPageContent(sourceContent);
      sourceLinksToNewFile = hasWikiLinkToFile(sourceContent, file);
    } catch {
      sourceIsManagedNavigator = false;
      sourceLinksToNewFile = false;
    }
  }
  if (!shouldAutoRouteNewFileToNodeFolder({ sourceFile, sourceIsManagedNavigator, sourceLinksToNewFile })) {
    return null;
  }
  let content = "";
  try {
    content = await app.vault.cachedRead(file);
  } catch {
    return null;
  }
  if (content.length > 0) {
    return null;
  }
  const ctime = file.stat?.ctime;
  if (typeof ctime === "number") {
    const ageMs = Date.now() - ctime;
    if (ageMs > 5e3) {
      return null;
    }
  } else {
    return null;
  }
  const nodeFolder = await ensureNodeFolder(app, parent, config, writer);
  const ext = file.extension ? `.${file.extension}` : ".md";
  const newName = uniqueName(app, nodeFolder, file.basename, ext);
  const newPath = nodeFolder.path ? `${nodeFolder.path}/${newName}` : newName;
  if (file.path === newPath)
    return null;
  await app.fileManager.renameFile(file, newPath);
  const moved = app.vault.getAbstractFileByPath(newPath);
  return moved instanceof import_obsidian4.TFile ? moved : null;
}

// main.ts
var AutoMocNavigatorPlugin = class extends import_obsidian5.Plugin {
  constructor() {
    super(...arguments);
    this.settings = DEFAULT_SETTINGS;
    // 事件去抖
    this.eventDebounceTimer = null;
    this.pendingPaths = /* @__PURE__ */ new Set();
    // ribbon
    this.ribbonEl = null;
    // 事件回调引用（用于卸载）
    this.createHandler = null;
    this.deleteHandler = null;
    this.renameHandler = null;
    this.vaultEventRefs = [];
    this.layoutChangeRef = null;
    // ===== Sort Patch =====
    this.sortPatchUninstaller = null;
    this.sortPatchRetryRef = null;
    // ===== Scan Cache =====
    this.lastScan = null;
  }
  async onload() {
    await this.loadSettings();
    this.writer = new MOCWriter(this.app, (msg) => this.debug(msg));
    this.workspaceMgr = new WorkspaceManager(this.app, (msg) => this.debug(msg));
    this.pinMgr = new FilePin(this.app, (msg) => this.debug(msg));
    this.addSettingTab(new MOCNavigatorSettingTab(this.app, this));
    this.refreshRibbonIcon();
    this.addCommand({
      id: "auto-navigator-pages:initialize",
      name: this.t("commandInitialize"),
      callback: () => this.initializeVault()
    });
    this.addCommand({
      id: "moc-nav:open-home",
      name: this.t("commandOpenHome"),
      callback: () => this.openHome()
    });
    this.addCommand({
      id: "moc-nav:rebuild-current",
      name: this.t("commandRebuildCurrent"),
      checkCallback: (checking) => {
        const view = this.app.workspace.getActiveViewOfType(import_obsidian5.MarkdownView);
        const file = view?.file;
        if (!file)
          return false;
        const folder = file.parent?.path ?? "";
        const mocPath = getMocPathForFolder(this.quickScanForLookup(), folder);
        if (!mocPath)
          return false;
        if (!checking)
          this.rebuildOne(mocPath);
        return true;
      }
    });
    this.addCommand({
      id: "moc-nav:rebuild-all",
      name: this.t("commandRebuildAll"),
      callback: () => this.rebuildAll()
    });
    this.addCommand({
      id: "moc-nav:clean-orphans",
      name: this.t("commandCleanOrphans"),
      callback: () => this.cleanOrphans()
    });
    this.refreshEventBindings();
    this.registerEvent(
      this.app.vault.on("create", (f) => {
        if (!this.settings.initialized || this.bulkDeleting || this.cardsUnloaded)
          return;
        if (!(f instanceof import_obsidian5.TFile))
          return;
        // A note explicitly created from the navigator stays in that directory.
        if (this.navigatorCreatedPaths?.has(f.path))
          return;
        if (this.writer.isWriting(f.path))
          return;
        const config = configFromSettings(this.settings);
        if (!config.enabled)
          return;
        const sourceFile = this.app.workspace.getActiveViewOfType(import_obsidian5.MarkdownView)?.file ?? null;
        window.setTimeout(() => {
          if (!this.settings.initialized || this.bulkDeleting || this.cardsUnloaded)
            return;
          if (!(f instanceof import_obsidian5.TFile))
            return;
          if (!this.app.vault.getAbstractFileByPath(f.path))
            return;
          autoRouteNewFileToNodeFolder(
            this.app,
            f,
            config,
            this.settings,
            this.writer,
            sourceFile
          ).then((moved) => {
            if (moved) {
              this.debug(
                `[moc-nav] auto-routed: ${f.path} \u2192 ${moved.path}`
              );
            }
          }).catch(
            (e) => this.debug(
              `[moc-nav] auto-route failed: ${e.message}`
            )
          );
        }, 0);
      })
    );
    this.installSortPatchWithRetry();
    this.app.workspace.onLayoutReady(() => {
      window.setTimeout(() => {
        if (!this.cardsUnloaded && this.settings.initialized && this.settings.autoRebuild) {
          this.rebuildAll().catch((e) => this.debug(`[moc-nav] initial rebuild failed: ${e}`));
        }
      }, 1500);
    });
  }
  onunload() {
    this.detachEvents();
    this.workspaceMgr.cancelPending();
    if (this.ribbonEl) {
      this.ribbonEl.remove();
      this.ribbonEl = null;
    }
    if (this.sortPatchUninstaller) {
      try {
        this.sortPatchUninstaller();
      } catch (e) {
        this.debug(`[moc-nav] sort patch uninstall failed: ${e.message}`);
      }
      this.sortPatchUninstaller = null;
    }
    if (this.sortPatchRetryRef) {
      this.app.workspace.offref(this.sortPatchRetryRef);
      this.sortPatchRetryRef = null;
    }
  }
  /**
   * 安装 sort patch；如果 file explorer 还没加载（deferred view），
   * 则在 layout-change 时重试。
   */
  installSortPatchWithRetry() {
    const tryInstall = () => {
      installSortPatch(this).then((uninstaller) => {
        if (uninstaller) {
          this.sortPatchUninstaller = uninstaller;
          this.debug(`[moc-nav] sort patch installed`);
          this.stopSortPatchRetry();
        } else {
          this.scheduleSortPatchRetry();
        }
      }).catch((e) => {
        this.debug(`[moc-nav] installSortPatch failed: ${e.message}`);
        this.scheduleSortPatchRetry();
      });
    };
    this.app.workspace.onLayoutReady(() => tryInstall());
  }
  scheduleSortPatchRetry() {
    if (this.sortPatchRetryRef)
      return;
    this.sortPatchRetryRef = this.app.workspace.on(
      "layout-change",
      () => {
        if (!this.sortPatchUninstaller) {
          installSortPatch(this).then((u) => {
            if (u) {
              this.sortPatchUninstaller = u;
              this.debug(`[moc-nav] sort patch installed (retry)`);
              this.stopSortPatchRetry();
            }
          }).catch(() => {
          });
        }
      },
      void 0
    );
    this.registerEvent(this.sortPatchRetryRef);
  }
  stopSortPatchRetry() {
    if (this.sortPatchRetryRef) {
      this.app.workspace.offref(this.sortPatchRetryRef);
      this.sortPatchRetryRef = null;
    }
  }
  async loadSettings() {
    const data = await this.loadData();
    const loadedSettings = data?.settings ?? {};
    const hasSavedTemplate = typeof loadedSettings.navigatorPageTemplate === "string";
    this.settings = Object.assign({}, DEFAULT_SETTINGS, loadedSettings, {
      nodeFolder: Object.assign({}, DEFAULT_SETTINGS.nodeFolder, loadedSettings.nodeFolder ?? {})
    });
    this.settings.interfaceLanguage = applyLanguagePreference(this.settings.interfaceLanguage);
    this.settings.language = this.getLanguage();
    if (!hasSavedTemplate || !this.settings.navigatorPageTemplate.includes("{{navigator}}")
        || DEFAULT_NAVIGATOR_TEMPLATES.has(this.settings.navigatorPageTemplate)) {
      this.settings.navigatorPageTemplate = getDefaultNavigatorPageTemplate(this.settings.language);
    }
  }
  async saveSettings() {
    await this.saveData({ settings: this.settings });
  }
  getLanguage() {
    return language();
  }
  refreshLanguage() {
    this.settings.language = this.getLanguage();
  }
  t(key, vars = {}) {
    return navigatorText(this.getLanguage(), key, vars);
  }
  debug(msg) {
    if (this.settings.debugLog)
      console.log(msg);
  }
  // ===== Ribbon =====
  refreshRibbonIcon() {
    if (this.ribbonEl) {
      this.ribbonEl.remove();
      this.ribbonEl = null;
    }
    if (!this.settings.ribbonIcon)
      return;
    this.ribbonEl = this.addRibbonIcon("home", this.t("ribbonOpenHome"), () => this.openHome());
  }
  // ===== Event Bindings =====
  refreshEventBindings() {
    this.detachEvents();
    if (!this.settings.initialized || !this.settings.autoRebuild)
      return;
    this.createHandler = (f) => {
      if (this.writer.isWriting(f.path))
        return;
      this.queueRebuildForPath(f.path);
    };
    this.deleteHandler = (f) => {
      const parent = f.path.includes("/") ? f.path.substring(0, f.path.lastIndexOf("/")) : "";
      this.queueRebuildForPath(parent || "");
    };
    this.renameHandler = (f, oldPath) => {
      if (this.writer.isWriting(oldPath) || this.writer.isWriting(f.path))
        return;
      const oldParent = oldPath.includes("/") ? oldPath.substring(0, oldPath.lastIndexOf("/")) : "";
      this.queueRebuildForPath(oldParent || "");
      this.queueRebuildForPath(f.path);
    };
    const createRef = this.app.vault.on("create", this.createHandler);
    const deleteRef = this.app.vault.on("delete", this.deleteHandler);
    const renameRef = this.app.vault.on("rename", this.renameHandler);
    this.vaultEventRefs.push(createRef, deleteRef, renameRef);
    this.registerEvent(createRef);
    this.registerEvent(deleteRef);
    this.registerEvent(renameRef);
  }
  detachEvents() {
    for (const ref of this.vaultEventRefs) {
      try {
        this.app.vault.offref(ref);
      } catch (e) {
        this.debug(`[moc-nav] vault event detach failed: ${e.message}`);
      }
    }
    this.vaultEventRefs = [];
    this.createHandler = null;
    this.deleteHandler = null;
    this.renameHandler = null;
  }
  queueRebuildForPath(absPath) {
    this.pendingPaths.add(absPath);
    if (this.eventDebounceTimer !== null) {
      window.clearTimeout(this.eventDebounceTimer);
    }
    this.eventDebounceTimer = window.setTimeout(() => {
      this.eventDebounceTimer = null;
      const paths = Array.from(this.pendingPaths);
      this.pendingPaths.clear();
      this.rebuildByPaths(paths).catch((e) => this.debug(`[moc-nav] event rebuild failed: ${e}`));
    }, 500);
  }
  // ===== Workspace Bindings =====
  refreshWorkspaceBindings() {
    if (this.layoutChangeRef) {
      this.app.workspace.off("layout-change", this.layoutChangeRef);
      this.layoutChangeRef = null;
    }
    if (!this.settings.workspaceSnapshot)
      return;
    this.layoutChangeRef = () => this.workspaceMgr.scheduleSave(this);
    this.app.workspace.on("layout-change", this.layoutChangeRef);
  }
  restoreWorkspaceOnReady() {
    if (!this.settings.workspaceSnapshot)
      return;
    this.workspaceMgr.loadSnapshot(this).then((snap) => {
      this.workspaceMgr.restoreSnapshot(snap);
    });
  }
  async saveWorkspaceSnapshotNow() {
    const saved = await this.workspaceMgr.saveSnapshotNow(this);
    new import_obsidian5.Notice(saved ? this.t("workspaceSaved") : this.t("workspaceSaveFailed"));
  }
  quickScanForLookup() {
    return scanVault(this.app.vault, this.settings, this.app.metadataCache);
  }
  async scanVaultWithManagedFallback() {
    const managedPaths = await collectManagedNavigatorPathSet(this.app.vault, this.app.metadataCache);
    return scanVault(this.app.vault, this.settings, this.app.metadataCache, managedPaths);
  }
  async readFileContent(path) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof import_obsidian5.TFile))
      return null;
    try {
      return await this.app.vault.cachedRead(file);
    } catch {
      return null;
    }
  }
  async writeManagedNavigatorPage(path, contentFactory, options = {}) {
    const existing = this.app.vault.getAbstractFileByPath(path);
    const existingContent = existing instanceof import_obsidian5.TFile ? await this.readFileContent(path) : null;
    const isManaged = existingContent !== null && isManagedNavigatorPageContent(existingContent);
    if (existing instanceof import_obsidian5.TFile && !isManaged && !options.initializing) {
      this.debug(`[moc-nav] skip unmanaged navigator page: ${path}`);
      return { changed: false, skippedUnmanaged: true };
    }
    const content = contentFactory(existingContent);
    const before = this.writer.getWrittenCount();
    await this.writer.writeIfChanged(path, content, {
      backupExisting: existing instanceof import_obsidian5.TFile && !isManaged && !!options.initializing
    });
    return {
      changed: this.writer.getWrittenCount() > before,
      skippedUnmanaged: false
    };
  }
  async initializeVault(options = {}) {
    this.refreshLanguage();
    const wasInitialized = !!this.settings.initialized;
    const forceTemplate = options.forceTemplate ?? wasInitialized;
    const needsConfirmation = options.confirm ?? forceTemplate;
    if (needsConfirmation) {
      const message = this.t("reinitializeConfirm");
      const confirmFn = typeof globalThis !== "undefined" && typeof globalThis.confirm === "function" ? globalThis.confirm.bind(globalThis) : null;
      if (!confirmFn) {
        new import_obsidian5.Notice(this.t("confirmUnavailableReinitialize"));
        return;
      }
      if (!confirmFn(message))
        return;
    }
    this.settings.initialized = true;
    await this.saveSettings();
    await this.rebuildAll({ initializing: true, forceTemplate });
    this.refreshEventBindings();
  }
  // ===== Rebuild =====
  async rebuildAll(options = {}) {
    this.refreshLanguage();
    if (!this.settings.initialized && !options.initializing) {
      new import_obsidian5.Notice(this.t("notInitialized"));
      return;
    }
    this.writer.reset();
    const scan = await this.scanVaultWithManagedFallback();
    this.lastScan = scan;
    const homePath = computeHomePath(this.settings);
    const homeDir = this.settings.homePath;
    if (homeDir)
      await this.writer.ensureFolder(normalizePath(homeDir));
    const folderMocs = [];
    const collect = (node) => {
      folderMocs.push(node);
      for (const c of node.childFolders)
        collect(c);
    };
    collect(scan.root);
    let createdCount = 0;
    let backupCount = 0;
    for (let i = folderMocs.length - 1; i >= 0; i--) {
      const node = folderMocs[i];
      if (node.isRoot)
        continue;
      if (!node.hasMoc && (!this.settings.createMissingMoc || !shouldCreateMissingNavigatorForNode(node)))
        continue;
      const parentName = parentMocNameFor(node, this.settings.homeFileName);
      const mocPath = mocPathForNode(node);
      const isAutoCreate = !node.hasMoc;
      const result = await this.writeManagedNavigatorPage(mocPath, (existingContent) => generateMocContent(node, parentName, {
        settings: this.settings,
        existingContent,
        forceTemplate: !!options.forceTemplate
      }), {
        initializing: !!options.initializing
      });
      if (result.changed) {
        if (isAutoCreate)
          createdCount++;
        else if (options.initializing)
          backupCount++;
        const file = this.app.vault.getAbstractFileByPath(mocPath);
        if (file instanceof import_obsidian5.TFile && this.settings.pinMocToTop) {
          await this.pinMgr.pinFile(file);
        }
      }
    }
    const homeResult = await this.writeManagedNavigatorPage(homePath, (existingContent) => generateHomeContent(scan, this.settings.homeFileName, {
      settings: this.settings,
      existingContent,
      forceTemplate: !!options.forceTemplate
    }), {
      initializing: !!options.initializing
    });
    const homeChanged = homeResult.changed;
    const homeBackedUp = homeChanged && !!options.initializing;
    if (homeChanged) {
      const homeFile = this.app.vault.getAbstractFileByPath(homePath);
      if (homeFile instanceof import_obsidian5.TFile && this.settings.pinMocToTop) {
        await this.pinMgr.pinFile(homeFile);
      }
    }
    const mocCount = folderMocs.filter((n) => n.hasMoc).length + createdCount;
    const summary = this.t("rebuildSummary", {
      mocCount,
      createdCount,
      backupCount: backupCount + (homeBackedUp ? 1 : 0)
    });
    new import_obsidian5.Notice(summary);
    this.debug(`[moc-nav] ${summary}`);
  }
  async rebuildOne(mocPath) {
    this.refreshLanguage();
    if (!this.settings.initialized) {
      new import_obsidian5.Notice(this.t("notInitialized"));
      return;
    }
    const scan = await this.scanVaultWithManagedFallback();
    this.lastScan = scan;
    const homePath = computeHomePath(this.settings);
    if (mocPath === homePath) {
      const result = await this.writeManagedNavigatorPage(homePath, (existingContent) => generateHomeContent(scan, this.settings.homeFileName, {
        settings: this.settings,
        existingContent
      }));
      if (result.changed && this.settings.pinMocToTop) {
        const f = this.app.vault.getAbstractFileByPath(homePath);
        if (f instanceof import_obsidian5.TFile)
          await this.pinMgr.pinFile(f);
      }
      return;
    }
    const node = findNodeByMocPath(scan.root, mocPath);
    if (!node) {
      this.debug(`[moc-nav] rebuildOne: node not found for ${mocPath}`);
      return;
    }
    const parentName = parentMocNameFor(node, this.settings.homeFileName);
    const result = await this.writeManagedNavigatorPage(mocPath, (existingContent) => generateMocContent(node, parentName, {
      settings: this.settings,
      existingContent
    }));
    if (result.changed && this.settings.pinMocToTop) {
      const f = this.app.vault.getAbstractFileByPath(mocPath);
      if (f instanceof import_obsidian5.TFile)
        await this.pinMgr.pinFile(f);
    }
  }
  async rebuildByPaths(absPaths) {
    this.refreshLanguage();
    if (!this.settings.initialized)
      return;
    this.writer.reset();
    const scan = await this.scanVaultWithManagedFallback();
    this.lastScan = scan;
    const homePath = computeHomePath(this.settings);
    const affected = /* @__PURE__ */ new Set();
    for (const p of absPaths) {
      for (const m of collectAffectedMocs(p, scan, homePath, this.settings)) {
        affected.add(m);
      }
    }
    if (affected.has(homePath)) {
      const result = await this.writeManagedNavigatorPage(homePath, (existingContent) => generateHomeContent(scan, this.settings.homeFileName, {
        settings: this.settings,
        existingContent
      }));
      if (result.changed && this.settings.pinMocToTop) {
        const f = this.app.vault.getAbstractFileByPath(homePath);
        if (f instanceof import_obsidian5.TFile)
          await this.pinMgr.pinFile(f);
      }
      affected.delete(homePath);
    }
    for (const m of affected) {
      const node = findNodeByMocPath(scan.root, m);
      if (!node)
        continue;
      const parentName = parentMocNameFor(node, this.settings.homeFileName);
      const result = await this.writeManagedNavigatorPage(m, (existingContent) => generateMocContent(node, parentName, {
        settings: this.settings,
        existingContent
      }));
      if (result.changed && this.settings.pinMocToTop) {
        const f = this.app.vault.getAbstractFileByPath(m);
        if (f instanceof import_obsidian5.TFile)
          await this.pinMgr.pinFile(f);
      }
    }
  }
  async cleanOrphans() {
    this.refreshLanguage();
    const managedPaths = await collectManagedNavigatorPathSet(this.app.vault, this.app.metadataCache);
    const scan = scanVault(this.app.vault, this.settings, this.app.metadataCache, managedPaths);
    this.lastScan = scan;
    const homePath = computeHomePath(this.settings);
    const validMocs = new Set(collectAllMocPaths(scan, homePath));
    const managedFiles = collectManagedNavigatorFiles(this.app.vault, this.app.metadataCache, managedPaths);
    const orphans = [];
    for (const file of managedFiles) {
      const m = file.path;
      if ((this.settings.savedFilterPaths||[]).includes(m) || m.startsWith("_Mobile Navigator/筛选文件夹/")) continue;
      if (m === homePath || validMocs.has(m))
        continue;
      const af = this.app.vault.getAbstractFileByPath(m);
      if (!(af instanceof import_obsidian5.TFile))
        continue;
      orphans.push(m);
    }
    if (orphans.length === 0) {
      new import_obsidian5.Notice(this.t("noOrphans"));
      return;
    }
    const preview = orphans.join("\n");
    const confirmFn = typeof globalThis !== "undefined" && typeof globalThis.confirm === "function" ? globalThis.confirm.bind(globalThis) : null;
    if (!confirmFn) {
      new import_obsidian5.Notice(this.t("confirmUnavailableClean"));
      return;
    }
    const ok = confirmFn(
      this.t("cleanOrphansConfirm", { count: orphans.length, preview })
    );
    if (!ok)
      return;
    for (const o of orphans) {
      const f = this.app.vault.getAbstractFileByPath(o);
      if (f instanceof import_obsidian5.TFile) {
        await this.pinMgr.unpinFile(f);
        try {
          await this.app.fileManager.trashFile(f);
        } catch (e) {
          this.debug(`[moc-nav] trash failed for ${o}: ${e.message}`);
        }
      }
    }
    new import_obsidian5.Notice(this.t("cleanedOrphans", { count: orphans.length }));
  }
  /**
   * 把当前库内所有导航页和 Home 全部置顶一遍（设置项开启时由设置面板触发）。
   */
  async pinAllMocs() {
    this.refreshLanguage();
    const scan = await this.scanVaultWithManagedFallback();
    const homePath = computeHomePath(this.settings);
    const paths = /* @__PURE__ */ new Set();
    walkFolders(scan.root, (node) => {
      if (node.mocPath)
        paths.add(node.mocPath);
    });
    paths.add(homePath);
    let pinned = 0;
    for (const p of paths) {
      const f = this.app.vault.getAbstractFileByPath(p);
      if (f instanceof import_obsidian5.TFile && await this.pinMgr.pinFile(f))
        pinned++;
    }
    new import_obsidian5.Notice(this.t("pinnedMocs", { count: pinned }));
  }
  /**
   * 取消所有导航页和 Home 的置顶（设置项关闭时由设置面板触发）。
   */
  async unpinAllMocs() {
    this.refreshLanguage();
    const scan = await this.scanVaultWithManagedFallback();
    const homePath = computeHomePath(this.settings);
    const paths = /* @__PURE__ */ new Set();
    walkFolders(scan.root, (node) => {
      if (node.mocPath)
        paths.add(node.mocPath);
    });
    paths.add(homePath);
    let unpinned = 0;
    for (const p of paths) {
      const f = this.app.vault.getAbstractFileByPath(p);
      if (f instanceof import_obsidian5.TFile && await this.pinMgr.unpinFile(f))
        unpinned++;
    }
    new import_obsidian5.Notice(this.t("unpinnedMocs", { count: unpinned }));
  }
  async openHome() {
    this.refreshLanguage();
    const homePath = computeHomePath(this.settings);
    const dir = this.settings.homePath;
    if (dir)
      await this.writer.ensureFolder(normalizePath(dir));
    let file = this.app.vault.getAbstractFileByPath(homePath);
    if (!file) {
      if (!this.settings.initialized) {
        new import_obsidian5.Notice(this.t("notInitialized"));
        return;
      }
      const scan = await this.scanVaultWithManagedFallback();
      this.lastScan = scan;
      await this.writeManagedNavigatorPage(homePath, (existingContent) => generateHomeContent(scan, this.settings.homeFileName, {
        settings: this.settings,
        existingContent
      }));
      file = this.app.vault.getAbstractFileByPath(homePath);
    }
    if (!(file instanceof import_obsidian5.TFile)) {
      new import_obsidian5.Notice(this.t("openHomeFailed"));
      return;
    }
    if (this.settings.pinMocToTop) {
      await this.pinMgr.pinFile(file);
    }
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.openFile(file);
  }
};
function findNodeByMocPath(root, mocPath) {
  if (root.mocPath === mocPath || mocPathForNode(root) === mocPath)
    return root;
  for (const c of root.childFolders) {
    const hit = findNodeByMocPath(c, mocPath);
    if (hit)
      return hit;
  }
  return null;
}
function folderPathForMoc(mocPath) {
  const i = mocPath.lastIndexOf("/");
  return i < 0 ? "" : mocPath.substring(0, i);
}
function walkFolders(node, fn) {
  fn(node);
  for (const c of node.childFolders)
    walkFolders(c, fn);
}

/* nosourcemap */


const navigatorHomeWidgets = (() => {
const module = { exports: {} };
const exports = module.exports;
"use strict";
const { tr } = navigatorLocalization;
const { Modal, Notice, TFile, setIcon } = require("obsidian");
const node = (parent, tag, className, value) => {
  const child = parent.ownerDocument.createElement(tag);
  if (className) child.className = className;
  if (value !== undefined) child.textContent = value;
  parent.appendChild(child); return child;
};
function button(parent, label, icon, callback, className = "") {
  const el = node(parent, "button", "nc-fixed-button " + className);
  el.type = "button"; el.setAttribute("aria-label", label);
  if (icon) setIcon(node(el, "span", "nc-fixed-icon"), icon);
  node(el, "span", "", label);
  el.addEventListener("click", event => {
    event.preventDefault(); event.stopPropagation();
    Promise.resolve().then(() => callback?.(event, el)).catch(error => new Notice(error.message));
  });
  return el;
}
const dayKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
function readingExcerpt(body) {
  const paragraphs=[];let fenced=false;
  for(const line of body.split(/\r?\n/)) {
    if(/^\s*(```|~~~)/.test(line)){fenced=!fenced;continue;}
    if(fenced||/^\s*(?:#+\s|[-*+]\s+\[[ xX]\])/.test(line))continue;
    const clean=text(line).replace(/(?:^|\s)#[\p{L}\p{N}_/-]+/gu,'').trim();
    if(clean)paragraphs.push(clean);
    if(paragraphs.length===3)break;
  }
  return paragraphs.join(' ').slice(0,500);
}
const text=v=>String(v??"").replace(/!\[\[[^\]]*\]\]/g,"").replace(/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g,(_,a,b)=>b||a).replace(/!\[[^\]]*\]\([^)]*\)/g,"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/^\s*#+\s*/gm,"").replace(/[*_`]/g,"").trim();
function parse(file,content,cache){
 const lines=content.split(/\r?\n/),header=content.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[0]||"",front={};
 for(const line of header.split(/\r?\n/)){const m=line.match(/^([\w-]+):\s*(.+)$/);if(m)front[m[1]]=m[2].trim().replace(/^["']|["']$/g,"");}Object.assign(front,cache?.frontmatter||{});
 const body=content.slice(header.length),tags=new Set((cache?.tags||[]).map(x=>String(x.tag||"").replace(/^#/,"")));
 for(const m of body.matchAll(/(?:^|\s)#([\p{L}\p{N}_/-]+)/gu))tags.add(m[1]);
 if(front.tags){const values=Array.isArray(front.tags)?front.tags:String(front.tags).replace(/[\[\]"']/g,"").split(/[,\s]+/);for(const v of values)if(v)tags.add(String(v).replace(/^#/,""));}
 const tasks=[];let fenced=false,frontEnd=header?header.split(/\r?\n/).length-1:0;
 lines.forEach((line,index)=>{if(index<frontEnd)return;if(/^\s*(```|~~~)/.test(line)){fenced=!fenced;return;}if(fenced)return;const m=line.match(/^(\s*(?:[-*+]|\d+\.)\s+\[)([ xX])(\]\s*)(.+)$/);if(m&&m[4].trim())tasks.push({path:file.path,line:index,original:line,label:text(m[4]),done:m[2]!==' '});});
 return {file,front,tags:[...tags],tasks,excerpt:readingExcerpt(body)};
}

class HomeWidgetsService {
  constructor(plugin, workbench) {
    this.plugin=plugin; this.workbench=workbench; this.app=plugin.app;
    this.parsed=new Map(); this.readingLeaves=new WeakSet(); this.allowed=new Set(); this.roots=new Set();
  }
  normalize() {
    const s=this.plugin.settings, seen=new Set();
    s.homeReadingHistory=(Array.isArray(s.homeReadingHistory)?s.homeReadingHistory:[])
      .filter(record=>record&&typeof record.path==='string'&&!seen.has(record.path)&&seen.add(record.path)).slice(0,20)
      .map(record=>({path:record.path,state:Object.fromEntries(Object.entries(record.state||{}).filter(([key,value])=>['mode','scroll','line','page','subpath'].includes(key)&&(typeof value==='string'||Number.isFinite(value)))),scrollTop:Math.max(0,Number(record.scrollTop)||0),updated:Number(record.updated)||0}));
    // Leave advanced edition preferences on disk so switching editions is reversible.
  }
  recordActivity(file) { if (file instanceof TFile) this.parsed.delete(file.path); }
 start(){this.currentDay=dayKey();this.dayTimer=window.setInterval(()=>{const today=dayKey();if(today!==this.currentDay){this.currentDay=today;this.plugin.scheduleViewRefresh();}},60000);this.plugin.register?.(()=>window.clearInterval(this.dayTimer));this.app.workspace.getLeavesOfType('markdown').forEach(leaf=>this.watchReading(leaf));}
 watchReading(leaf){if(!leaf||this.readingLeaves.has(leaf))return;this.readingLeaves.add(leaf);const capture=()=>{if(!this.plugin.cardsUnloaded)this.captureReading(leaf);};this.plugin.registerEvent?.(leaf.on('history-change',()=>{this.watchReading(leaf);capture();}));const host=leaf.containerEl;host?.addEventListener('scroll',capture,true);this.plugin.register?.(()=>host?.removeEventListener('scroll',capture,true));}
 captureReading(leaf){const f=leaf?.view?.file;if(!(f instanceof TFile)||this.workbench.core.isManagedNavigatorFile(f,this.app.metadataCache,this.plugin.managedPaths)||!this.allowed.has(f.path))return;const source=leaf.getViewState?.()?.state||leaf.view.getState?.()||{},state={};for(const key of ['mode','scroll','line','page','subpath'])if(typeof source[key]==='number'||typeof source[key]==='string')state[key]=source[key];const host=leaf.view.containerEl?.querySelector('.cm-scroller')||leaf.view.previewMode?.containerEl;const record={path:f.path,state,scrollTop:Math.max(0,host?.scrollTop||0),updated:Date.now()};this.plugin.settings.homeReading=record;this.plugin.settings.homeReadingHistory=[record,...(this.plugin.settings.homeReadingHistory||[]).filter(x=>x.path!==f.path)].slice(0,20);this.persistSoon();}
 persistSoon(){if(this.persistTimer)window.clearTimeout(this.persistTimer);this.persistTimer=window.setTimeout(()=>{this.persistTimer=null;this.plugin.saveSettings().catch(e=>console.error(tr("[navigator-cards] 保存阅读记录失败"),e));},500);}
 async prepare(notes){this.allowed=new Set(notes.map(f=>f.path));const md=notes.filter(f=>f.extension==='md');const parsed=new Array(md.length);let cursor=0,skipped=0;await Promise.all(Array.from({length:Math.min(8,md.length)},async()=>{while(cursor<md.length){const index=cursor++,file=md[index],signature=`${file.stat?.mtime}:${file.stat?.size}`;if(file.stat?.size>2*1024*1024){skipped++;continue;}let cached=this.parsed.get(file.path);if(cached?.signature===signature){parsed[index]=cached.value;continue;}try{const content=await this.app.vault.cachedRead(file);const value=parse(file,content,this.app.metadataCache.getFileCache(file));this.parsed.set(file.path,{signature,value});parsed[index]=value;}catch{skipped++;}}}));for(const path of this.parsed.keys())if(!this.allowed.has(path))this.parsed.delete(path);const entries=parsed.filter(Boolean),byPath=new Map(entries.map(e=>[e.file.path,e])),tags=new Map();for(const e of entries)for(const tag of e.tags)tags.set(tag,(tags.get(tag)||0)+1);return {notes,entries,byPath,tags,skipped};}
 async toggleTask(task,done){return this.workbench.run(async()=>{const file=this.app.vault.getAbstractFileByPath(task.path);if(!(file instanceof TFile)||!this.allowed.has(file.path))throw new Error(tr("任务来源已不存在或被隐藏。"));const transform=content=>{const lines=content.split(/(\r?\n)/),position=task.line*2;if(lines[position]!==task.original)throw new Error(tr("任务已在其他地方修改，请刷新后再试。"));lines[position]=lines[position].replace(/^(\s*(?:[-*+]|\d+\.)\s+\[)[ xX](\])/,(_,a,b)=>a+(done?'x':' ')+b);return lines.join('');};if(typeof this.app.vault.process==='function')await this.app.vault.process(file,transform);else await this.app.vault.modify(file,transform(await this.app.vault.read(file)));this.parsed.delete(file.path);this.plugin.scheduleViewRefresh();});}
 async openReading(file,leaf,saved){await this.plugin.openOrdinaryFile(file,saved?.state?.mode||null,false,leaf,saved?.path===file.path?saved.state:null);if(saved?.path!==file.path||!saved.scrollTop)return;const win=leaf.view.containerEl?.ownerDocument.defaultView||window;win.requestAnimationFrame(()=>win.requestAnimationFrame(()=>{if(leaf.view.file?.path!==file.path)return;const host=leaf.view.containerEl?.querySelector('.cm-scroller')||leaf.view.previewMode?.containerEl;if(host)host.scrollTop=saved.scrollTop;}));}
  section(root, id, title, subtitle, count) {
    const section=node(root,"section","nc-fixed-section nc-fixed-"+id);
    section.dataset.section=id; section.setAttribute("aria-label",title);
    const head=node(section,"div","nc-fixed-section-head"), copy=node(head,"div");
    node(copy,"span","nc-fixed-eyebrow",subtitle);
    const heading=node(copy,"h2","nc-fixed-heading",title);
    if (count !== undefined) node(heading,"span","nc-fixed-count",String(count));
    return {section,head};
  }
  scroll(parent, label, className="") {
    const list=node(parent,"div","nc-fixed-scroll "+className);
    list.tabIndex=0; list.setAttribute("role","region"); list.setAttribute("aria-label",label);
    return list;
  }
  empty(parent, message, icon) {
    const empty=node(parent,"div","nc-fixed-empty");
    if (icon) setIcon(node(empty,"span","nc-fixed-icon"),icon);
    node(empty,"p","",message);
  }
  readingCandidates(model,limit=4) {
    const byPath=new Map(model.notes.map(file=>[file.path,file])), seen=new Set(), result=[];
    const add=(path,saved)=>{const file=byPath.get(path);if (!file||seen.has(path)) return;seen.add(path);result.push({file,saved});};
    const current=this.plugin.settings.homeReading; if(current)add(current.path,current);
    for(const record of this.plugin.settings.homeReadingHistory||[]) add(record.path,record);
    add(this.plugin.settings.lastOpenedNote,null);
    for(const file of [...model.notes].sort((a,b)=>(b.stat?.mtime||0)-(a.stat?.mtime||0)))add(file.path,null);
    return result.slice(0,limit);
  }
  renderStatistics(root, model) {
    const {section}=this.section(root,"stats",tr("笔记库统计"),"YOUR LIBRARY");
    const monday=new Date();monday.setHours(0,0,0,0);monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
    const weekly=model.notes.filter(f=>f.stat?.ctime>=monday.getTime()).length;
    const metrics=node(section,"div","nc-fixed-metrics");
    for(const [value,label] of [[model.notes.length,tr("全部文件")],[weekly,tr("本周新增")],[model.tags.size,tr("标签")]]){const metric=node(metrics,"div","nc-fixed-metric");node(metric,"strong","",value.toLocaleString());node(metric,"span","",label);}
    const caption=node(section,"p","nc-fixed-library-caption",["md","pdf","canvas"].map(type=>model.notes.filter(file=>file.extension===type).length+" "+({md:tr("篇笔记"),pdf:tr("个 PDF"),canvas:tr("个 Canvas")})[type]).join(" · "));
    caption.title=tr("按当前可浏览的笔记、PDF 和 Canvas 统计");
    return section;
  }
  renderReading(root, model, leaf, full=false) {
    const candidates=this.readingCandidates(model,full?20:2), {section,head}=this.section(root,"reading",tr("继续阅读"),"",undefined);
    if(!full)button(head,tr("查看全部"),"arrow-up-right",()=>this.workbench.openView("reading",leaf),"nc-fixed-text-action");
    const list=node(section,"div","nc-fixed-reading-list");
    if(!candidates.length){this.empty(list,tr("打开笔记或资料后，从这里接着读。"),"book-open");return;}
    for(const {file,saved} of candidates){
      const row=node(list,"article","nc-fixed-reading-row");row.dataset.path=file.path;
      const mark=node(row,"div","nc-fixed-file-mark");setIcon(node(mark,"span","nc-fixed-icon"),file.extension==='pdf'?'file-text':file.extension==='canvas'?'layout-dashboard':'book-open');node(mark,"small","",file.extension.toUpperCase());
      const copy=node(row,"div","nc-fixed-reading-copy");
      const link=node(copy,"h3","nc-fixed-reading-link",file.basename);link.title=file.path;
      let excerpt=model.byPath.get(file.path)?.excerpt?.replace(/\s+/g,' ').trim();
      if(excerpt?.startsWith(file.basename))excerpt=excerpt.slice(file.basename.length).trim();
      if(full&&excerpt)node(copy,"p","nc-fixed-reading-excerpt",excerpt.slice(0,180));
      const path=node(copy,"p","nc-fixed-path",file.path);path.title=file.path;
      const position=Number(saved?.state?.page)>0?tr("第 {0} 页", [saved.state.page]):saved?.scrollTop>0?tr("上次位置"):tr("继续阅读");
      const open=button(row,position,"arrow-up-right",()=>saved?this.openReading(file,leaf,saved):this.plugin.openOrdinaryFile(file,null,false,leaf),"nc-fixed-reading-open");open.setAttribute("aria-label",tr("继续阅读：{0}", [file.basename]));
    }
  }
  renderTasks(root, model, leaf, full=false) {
    const tasks=model.entries.flatMap(entry=>entry.tasks).filter(task=>!task.done);
    const {section,head}=this.section(root,"tasks",tr("待办清单"),"ONE THING AT A TIME",tasks.length);
    const list=node(section,"div","nc-fixed-task-list");
    if(!tasks.length)this.empty(list,tr("暂时没有未完成的待办，留点时间给自己。"),"check-check");
    for(const task of (full?tasks:tasks.slice(0,3))){
      const row=node(list,"div","nc-fixed-task-row"), checkLabel=node(row,"label","nc-fixed-task-check"),check=node(checkLabel,"input");check.type="checkbox";check.setAttribute("aria-label",tr("完成：{0}", [task.label]));
      const copy=node(row,"div","nc-fixed-task-copy");
      const link=node(copy,"p","nc-fixed-task-link",task.label);link.title=task.label;
      const path=node(copy,"small","nc-fixed-path",task.path);path.title=task.path;
      if(full)button(row,tr("打开来源"),"arrow-up-right",()=>{const file=this.app.vault.getAbstractFileByPath(task.path);if(file instanceof TFile)return this.plugin.openOrdinaryFile(file,null,false,leaf);throw new Error(tr("任务来源已不存在。"));},"nc-fixed-task-source");
      check.addEventListener("change",async()=>{check.disabled=true;try{await this.toggleTask(task,check.checked);}catch(error){check.checked=false;new Notice(error.message);}finally{check.disabled=false;}});
    }
    if(full)node(section,"p","nc-fixed-footnote",tr("{0} 篇笔记中的待办", [new Set(tasks.map(task=>task.path)).size])+(model.skipped?" · "+tr("{0} 个较大或不可读取文件未计入", [model.skipped]):""));
    else button(section,tr("查看全部"),"arrow-up-right",()=>this.workbench.openView("tasks",leaf),"nc-fixed-section-more");
  }
  renderTags(root, model, leaf, full=false) {
    const {section}=this.section(root,"tags",tr("标签漫游"),"FOLLOW YOUR CURIOSITY",model.tags.size);
    const list=node(section,"div","nc-fixed-tags-list");
    const tags=[...model.tags].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
    if(!tags.length)this.empty(list,tr("在笔记中添加 #标签，让想法有迹可循。"),"hash");
    for(const [tag,count] of (full?tags:tags.slice(0,5))){
      const files=model.entries.filter(entry=>entry.tags.includes(tag)).map(entry=>entry.file);
      const link=button(list,"#"+tag,null,()=>this.showFiles(tr("标签：#{0}", [tag]),files,leaf),"nc-fixed-tag");
      link.setAttribute("aria-label","#"+tag+" · "+count);link.title=tag+" · "+tr("{0} 篇笔记", [count]);
      node(link,"small","",count);
    }
    if(!full)button(section,tr("查看全部"),"arrow-up-right",()=>this.workbench.openView("tags",leaf),"nc-fixed-section-more");
  }
  async render(block, parent, model) {
    block.homeWidgetsCleanup?.();
    if(this.plugin.cardsUnloaded||block.cardLifecycleActive===false||!parent.isConnected)return;
    const root=node(parent,"div","nc-fixed-workbench");root.setAttribute("aria-label",tr("固定工作台"));this.roots.add(root);
    const leaf=this.plugin.leafForElement(block.contentEl);this.watchReading(leaf);
    const layout=node(root,"div","nc-fixed-layout");
    const stats=this.renderStatistics(layout,model), page=parent.closest('.nc-page');
    const header=page?.querySelector(':scope > .nc-floating-header');
    if(header)stats.prepend(header);
    this.renderReading(layout,model,leaf);this.renderTasks(layout,model,leaf);this.renderTags(layout,model,leaf);
    block.homeWidgetsCleanup=(restoreHeader=true)=>{
      // Keep the shared controls alive when data refreshes replace the body.
      if(restoreHeader&&header?.parentElement===stats)page.insertBefore(header,page.firstChild);
      this.roots.delete(root);block.homeWidgetsCleanup=null;
    };
    block.notifySizeChange();
  }
  renderCollection(block,parent,model,id) {
    const root=node(parent,"div","nc-fixed-workbench nc-fixed-collection");
    const leaf=this.plugin.leafForElement(block.contentEl);
    if(id==='tasks')this.renderTasks(root,model,leaf,true);
    else if(id==='tags')this.renderTags(root,model,leaf,true);
    else this.renderReading(root,model,leaf,true);
    block.notifySizeChange();
  }
  showFiles(title,files,leaf) {
    const modal=new Modal(this.app);modal.titleEl.textContent=title;modal.modalEl.classList.add("nc-workbench-modal","nc-fixed-tags-modal","nc-sheet");this.plugin.applyAppearance(modal.modalEl);modal.modalEl.setAttribute("role","dialog");modal.modalEl.setAttribute("aria-label",title);
    const tools=node(modal.contentEl,"div","nc-fixed-tag-tools");
    const searchRow=node(modal.contentEl,"div","nc-fixed-tag-search-row");searchRow.hidden=true;
    const input=node(searchRow,"input","nc-create-input");input.type="search";input.placeholder=tr("搜索笔记名称或路径");input.setAttribute("aria-label",tr("搜索标签笔记"));
    const list=this.scroll(modal.contentEl,tr("标签笔记列表"),"nc-fixed-tag-files");
    const draw=()=>{list.replaceChildren();const query=input.value.trim().toLocaleLowerCase(),matches=files.filter(file=>file.path.toLocaleLowerCase().includes(query));
      for(const file of matches){const row=button(list,file.basename,"file-text",()=>{modal.close();return this.plugin.openOrdinaryFile(file,null,false,leaf);},"nc-fixed-tag-file");node(row,"small","nc-fixed-path",file.path);}
      if(!matches.length)this.empty(list,tr("没有匹配的笔记。"));
    };
    const toggle=button(tools,tr("搜索"),"search",()=>{searchRow.hidden=false;toggle.setAttribute('aria-expanded','true');input.focus({preventScroll:true});},"nc-fixed-tag-search-toggle");
    toggle.setAttribute('aria-expanded','false');
    const closeSearch=()=>{input.blur();input.value='';searchRow.hidden=true;toggle.setAttribute('aria-expanded','false');draw();toggle.focus({preventScroll:true});};
    button(searchRow,tr("关闭搜索"),"x",closeSearch,"nc-fixed-tag-search-close");
    input.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();closeSearch();}});
    input.addEventListener("input",draw);draw();button(modal.contentEl,tr("关闭"),null,()=>modal.close(),"nc-fixed-modal-close");
    modal.onOpen=()=>{modal.modalEl.tabIndex=-1;modal.modalEl.focus({preventScroll:true});};modal.onClose=()=>modal.contentEl.replaceChildren();modal.open();
  }
  migrate(oldPath,newPath) {
    const match=path=>typeof path==='string'&&(path===oldPath||path.startsWith(oldPath+'/'));let changed=false;
    const reading=this.plugin.settings.homeReading;if(reading&&match(reading.path)){this.plugin.settings.homeReading=newPath===null?null:{...reading,path:newPath+reading.path.slice(oldPath.length)};changed=true;}
    this.plugin.settings.homeReadingHistory=(this.plugin.settings.homeReadingHistory||[]).flatMap(record=>{if(!match(record.path))return [record];changed=true;return newPath===null?[]:[{...record,path:newPath+record.path.slice(oldPath.length)}];});
    this.parsed.clear();return changed;
  }
  dispose() {
    window.clearInterval(this.dayTimer);
    if(this.persistTimer){window.clearTimeout(this.persistTimer);this.persistTimer=null;this.plugin.saveSettings().catch(error=>console.error('[navigator-cards]',error));}
    this.roots.clear();this.parsed.clear();
  }
}
module.exports={HomeWidgetsService,parse};

return module.exports;
})();

const navigatorActivityCalendar = (() => {
const module = { exports: {} };
const exports = module.exports;
"use strict";
const { tr, language, dateLabel: formatDate } = navigatorLocalization;
const { TFile, Notice, setIcon } = require("obsidian");
const dayKey = date => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
const validDay = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && dayKey(new Date(value+"T12:00:00")) === value;
const levelFor = count => count === 0 ? 0 : count === 1 ? 1 : count < 4 ? 2 : count < 8 ? 3 : 4;
// January 1, 2024 was a Monday, matching the first column of the grid.
const calendarWeekdays = () => Array.from({length:7}, (_, index) =>
  formatDate(new Date(2024,0,index+1), {weekday:language().startsWith("zh")?"narrow":"short"})
);
const create = (parent, tag, cls, value) => {
  const el = parent.ownerDocument.createElement(tag);
  if (cls) el.className = cls;
  if (value !== undefined) el.textContent = value;
  parent.appendChild(el); return el;
};
function action(parent, label, icon, callback, cls="") {
  const el = create(parent,"button","nc-calendar-button "+cls);
  el.type="button"; el.setAttribute("aria-label",label);
  if(icon) setIcon(create(el,"span","nc-calendar-icon"),icon);
  create(el,"span","",label);
  el.addEventListener("click",event=>{
    event.preventDefault();event.stopPropagation();
    Promise.resolve().then(()=>callback(event)).catch(error=>new Notice(error.message));
  });
  return el;
}
class ActivityCalendarService {
  constructor(plugin,workbench) {
    this.plugin=plugin;this.workbench=workbench;this.app=plugin.app;
    this.states=new WeakMap();this.saveTimer=null;
  }
  normalize() {
    const next=Object.create(null);
    for(const [day,records] of Object.entries(this.plugin.settings.calendarFileActivity||{})) {
      if(!validDay(day)||!records||typeof records!=="object"||Array.isArray(records))continue;
      const entries=Object.entries(records).filter(([path,time])=>typeof path==='string'&&path&&Number.isFinite(time)&&time>=0);
      if(entries.length)next[day]=Object.fromEntries(entries);
    }
    // Older editions recorded distinct paths per day without modification times.
    for(const [day,paths] of Object.entries(this.plugin.settings.homeWidgetActivity||{})) {
      if(!validDay(day)||!Array.isArray(paths))continue;
      for(const path of paths)if(typeof path==='string'&&path) {
        const records=next[day]||=(Object.create(null));
        if(!Object.hasOwn(records,path))records[path]=0;
      }
    }
    this.plugin.settings.calendarFileActivity=next;
  }
  eligible(file) {
    if(!(file instanceof TFile)||file.path===this.plugin.settings.diaryTemplatePath)return false;
    const extension=/\.excalidraw\.md$/i.test(file.name)?'excalidraw':file.extension.toLowerCase();
    if(!this.plugin.settings.visibleExtensions?.includes(extension))return false;
    if(this.workbench.core.isManagedNavigatorFile(file,this.app.metadataCache,this.plugin.managedPaths)||this.plugin.navigatorCreatedPaths?.has(file.path))return false;
    for(let folder=file.parent;folder?.path;folder=folder.parent)if(this.workbench.core.isFolderExcluded(folder,this.plugin.settings))return false;
    const names=this.plugin.settings.excludedFileNames||[];
    if(names.some(name=>name===file.name||name===file.basename))return false;
    return true;
  }
  remember(file) {
    if(!this.eligible(file))return false;
    const time=Number(file.stat?.mtime);
    if(!Number.isFinite(time)||time<=0||time>Date.now())return false;
    const day=dayKey(new Date(time)),activity=this.plugin.settings.calendarFileActivity;
    const records=activity[day]||=(Object.create(null));
    if(records[file.path]>=time)return false;
    records[file.path]=time;return true;
  }
  record(file) {if(this.remember(file))this.persistSoon();}
  seed(files) {let changed=false;for(const file of files)changed=this.remember(file)||changed;if(changed)this.persistSoon();}
  persistSoon() {
    if(this.saveTimer)window.clearTimeout(this.saveTimer);
    this.saveTimer=window.setTimeout(()=>{
      this.saveTimer=null;
      this.plugin.saveSettings().catch(error=>console.error(tr("[navigator-cards] 保存日历活动失败"),error));
    },500);
  }
  migrate(oldPath,newPath) {
    let changed=false;
    for(const records of Object.values(this.plugin.settings.calendarFileActivity||{})) {
      for(const [path,time] of Object.entries(records)) {
        if(path!==oldPath&&!path.startsWith(oldPath+"/"))continue;
        delete records[path];changed=true;
        if(newPath!==null){const next=newPath+path.slice(oldPath.length);records[next]=Math.max(records[next]||0,time);}
      }
    }
    return changed;
  }
  entries(files) {
    const byPath=new Map(files.map(file=>[file.path,file])),days=new Map();
    for(const [day,records] of Object.entries(this.plugin.settings.calendarFileActivity)) {
      const entries=Object.entries(records).flatMap(([path,time])=>{
        const file=byPath.get(path);return file?[{file,time}]:[];
      }).sort((a,b)=>b.time-a.time||a.file.path.localeCompare(b.file.path));
      if(entries.length)days.set(day,entries);
    }
    return days;
  }
  render(block,parent,files) {
    this.seed(files);
    const days=this.entries(files),today=dayKey(new Date()),leaf=this.plugin.leafForElement(block.contentEl);
    let state=this.states.get(leaf);
    if(!state){const date=new Date(today+"T12:00:00");state={day:today,year:date.getFullYear(),month:date.getMonth()};this.states.set(leaf,state);}
    const root=create(parent,"section","nc-activity-calendar");root.setAttribute("aria-label",tr("文件修改日历"));
    const month=create(root,"div","nc-calendar-month"),head=create(month,"div","nc-calendar-head");
    action(head,tr("上个月"),"chevron-left",()=>changeMonth(-1),"nc-calendar-arrow");
    const title=create(head,"h2","nc-calendar-title");
    action(head,tr("下个月"),"chevron-right",()=>changeMonth(1),"nc-calendar-arrow");
    action(head,tr("今天"),null,()=>{const now=new Date();state.year=now.getFullYear();state.month=now.getMonth();state.day=dayKey(now);draw();},"nc-calendar-today");
    const grid=create(month,"div","nc-calendar-grid");grid.setAttribute("role","group");grid.setAttribute("aria-label",tr("选择日期"));
    const legend=create(month,"div","nc-calendar-legend");create(legend,"span","",tr("修改文件数"));
    for(const [level,label] of [[0,"0"],[1,"1"],[2,"2–3"],[3,"4–7"],[4,"8+"]]){
      const item=create(legend,"span","nc-calendar-legend-item");item.dataset.level=level;
      create(item,"span","nc-calendar-swatch");create(item,"span","",label);
    }
    const details=create(root,"section","nc-calendar-details");details.setAttribute("aria-label",tr("所选日期修改的文件"));
    const heading=create(details,"div","nc-calendar-details-head"),dateLabel=create(heading,"h2","nc-calendar-selected-date"),countLabel=create(heading,"span","nc-calendar-selected-count");
    countLabel.setAttribute("aria-live","polite");
    const list=create(details,"div","nc-calendar-files");
    list.tabIndex=0;list.setAttribute("role","region");list.setAttribute("aria-label",tr("所选日期的文件列表"));
    create(root,"p","nc-calendar-history-note",tr("历史记录来自已有编辑记录及文件最后修改日期；此后每天的修改会持续记录。同一天同一文件只计一次。"));
    const drawFiles=()=>{
      const entries=days.get(state.day)||[],date=new Date(state.day+"T12:00:00");
      dateLabel.textContent=formatDate(date,{month:"long",day:"numeric",weekday:"long"});
      countLabel.textContent=tr("{0} 个文件", [entries.length]);list.replaceChildren();
      if(!entries.length){create(list,"p","nc-calendar-empty",tr("这一天没有记录到文件修改。"));return;}
      for(const {file,time} of entries){
        const row=action(list,file.basename,file.extension==='canvas'?'layout-dashboard':'file-text',()=>{
          const current=this.app.vault.getAbstractFileByPath(file.path);
          if(!(current instanceof TFile))throw new Error(tr("文件已不存在，请刷新日历。"));
          return this.plugin.openOrdinaryFile(current,null,false,leaf);
        },"nc-calendar-file");row.dataset.path=file.path;
        create(row,"small","nc-calendar-file-path",file.path);
        create(row,"small","nc-calendar-file-time",file.extension.toUpperCase()+(time?" · "+formatDate(new Date(time), {hour:"2-digit",minute:"2-digit",hour12:false}):""));
      }
    };
    const select=day=>{
      state.day=day;
      for(const cell of grid.querySelectorAll("[data-day]")){const selected=cell.dataset.day===day;cell.setAttribute("aria-pressed",String(selected));}
      drawFiles();block.notifySizeChange();
    };
    const draw=()=>{
      title.textContent=formatDate(new Date(state.year,state.month,1),{year:"numeric",month:"long"});
      grid.replaceChildren();
      for(const label of calendarWeekdays())create(grid,"span","nc-calendar-weekday",label);
      const offset=(new Date(state.year,state.month,1).getDay()+6)%7;
      for(let i=0;i<offset;i++){const spacer=create(grid,"span","nc-calendar-spacer");spacer.setAttribute("aria-hidden","true");}
      for(let day=1;day<=new Date(state.year,state.month+1,0).getDate();day++){
        const key=dayKey(new Date(state.year,state.month,day,12)),count=(days.get(key)||[]).length;
        const cell=action(grid,String(day),null,()=>select(key),"nc-calendar-day");
        cell.dataset.day=key;cell.dataset.level=levelFor(count);cell.dataset.count=count;
        cell.setAttribute("aria-label",tr("{0}，修改 {1} 个文件", [key, count]));cell.setAttribute("aria-pressed",String(key===state.day));
        if(key===today){cell.classList.add("is-today");cell.setAttribute("aria-current","date");}
        create(cell,"small","nc-calendar-day-count",count||"\u00a0");
        cell.addEventListener("keydown",event=>{
          const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[event.key];if(!delta)return;
          event.preventDefault();const next=new Date(key+"T12:00:00");next.setDate(next.getDate()+delta);
          state.day=dayKey(next);state.year=next.getFullYear();state.month=next.getMonth();draw();
          grid.querySelector(`[data-day="${state.day}"]`)?.focus({preventScroll:true});
        });
      }
      drawFiles();block.notifySizeChange();
    };
    const changeMonth=delta=>{
      const date=new Date(state.year,state.month+delta,1,12);state.year=date.getFullYear();state.month=date.getMonth();
      state.day=state.year===new Date().getFullYear()&&state.month===new Date().getMonth()?today:dayKey(date);draw();
    };
    draw();
  }
  dispose() {
    if(this.saveTimer){window.clearTimeout(this.saveTimer);this.saveTimer=null;this.plugin.saveSettings().catch(error=>console.error("[navigator-cards]",error));}
  }
}
module.exports={ActivityCalendarService,dayKey,validDay,levelFor};

return module.exports;
})();

const navigatorTemplates = (() => {
const module = { exports: {} };
const exports = module.exports;
"use strict";

const { tr, language } = navigatorLocalization;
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

return module.exports;
})();

const navigatorWorkbench = (() => {
const module = { exports: {} };
const exports = module.exports;
"use strict";
const { tr, languages, language, dateLabel } = navigatorLocalization;
const { Modal, Notice, Setting, TFile, TFolder, setIcon } = require("obsidian");
const defaultDiaryTemplate = (locale) => [
  "---\ntype: daily\ndate: {{date}}\n---\n# {{date}} {{weekday}}",
  tr("## 今日计划", {}, locale), "- [ ] ", tr("## 今日记录", {}, locale), tr("## 今日回顾", {}, locale), ""
].join("\n\n");
const defaultDiaryTemplates = new Set(languages.map(defaultDiaryTemplate));
const MODULES = [["shortcuts", "快捷入口"], ["plugins", "插件快捷入口"]];
const VIEWS = { folders: "所有文件夹", notes: "笔记", calendar: "日历", reading: "继续阅读", tasks: "待办清单", tags: "标签漫游", search: "搜索", favorites: "收藏", all: "文件", recent: "最近", md: "MD 笔记", pdf: "PDF 文档", canvas: "Canvas", tagged: "颜色标记", red: "红色标记", yellow: "黄色标记", blue: "蓝色标记" };
const ICONS = ["calendar-days", "check-square", "columns-3", "layout-dashboard", "file-text", "folder", "star", "zap"];
const SHORTCUTS = [["tagged", "颜色标记"], ["random", "随机回顾"]];
const CONFIG = { modules: ["自定义工作台", "workbenchModules"], shortcuts: ["快捷入口自定义", "workbenchFolders"], folders: ["常用目录", "workbenchFolders"], pinned: ["置顶笔记", "workbenchPinned"], plugins: ["插件快捷入口", "workbenchCommands"] };
const LANDSCAPE_MODULES = [["tasks","待办清单","list-checks"],["reading","继续阅读","book-open"],["folders","常用目录","folder"],["recent","最近编辑","history"],["queue","待读队列","bookmark"]];
const DEFAULTS = { homeLandscapeReadingCount: 4, homeLayoutMode: "auto", homeLandscapeModules: ["tasks","reading","folders","recent"], workbenchEnabled: true, bottomNavLast: "favorites", diaryTemplatePath: "", workbenchModules: MODULES.map(([id]) => id), workbenchShortcuts: SHORTCUTS.map(([id]) => id), workbenchPinned: [], workbenchFolders: [], workbenchCommands: [], lastOpenedNote: "", workbenchViewPaths: {} };
const WRITING_FOLDERS = { diaryFolder: ["日记", "Diary"], quickNoteFolder: ["速记", "Quick Notes"] };
const usesChinesePaths = () => language() === "zh" || language() === "zh-TW";
const defaultWritingFolder = key => WRITING_FOLDERS[key][usesChinesePaths() ? 0 : 1];
function el(parent, tag, cls, text) {
  const node = parent.ownerDocument.createElement(tag); if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text; parent.appendChild(node); return node;
}
function action(parent, label, icon, callback, cls = "") {
  const b = el(parent, "button", `nc-button ${cls}`); b.type = "button";
  if (icon) setIcon(el(b, "span", "nc-wb-icon"), icon);
  el(b, "span", "", label);
  b.addEventListener("click", () => Promise.resolve().then(callback).catch(error => new Notice(error.message)));
  return b;
}
function folderPath(value) {
  if (typeof value !== "string") throw new Error(tr("请输入库内文件夹路径。"));
  const path = value.trim().replace(/\/$/, "");
  if (!path) return "";
  if (path.startsWith("/") || path.split("/").some(part => !part || part === "." || part === ".." || /[\\:*?"<>|\u0000-\u001f]/.test(part) || part.endsWith("."))) throw new Error(tr("请使用库内相对路径，例如 日记/2026；不能包含 .. 或特殊字符。"));
  return path;
}
function stamp(date) {
  const pad = n => String(n).padStart(2, "0");
  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  return { date: day, time: `${pad(date.getHours())}:${pad(date.getMinutes())}`, filenameTime: `${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`, weekday: dateLabel(date,{weekday:"long"}) };
}
function modalLayout(modal, title) {
  modal.modalEl.classList.add("nc-sheet");const close=modal.modalEl.querySelector(".modal-close-button")||action(modal.modalEl,"","x",()=>modal.close(),"nc-sheet-close");close.setAttribute("aria-label",tr("关闭"));el(modal.modalEl,"div","nc-sheet-handle");
  modal.titleEl.textContent = title;
  modal.modalEl.classList.add("nc-workbench-modal","nc-sheet"); modal.contentEl.classList.add("nc-wb-modal-content");
  modal.modalEl.setAttribute("role", "dialog"); modal.modalEl.setAttribute("aria-label", title);
}
class SearchPicker extends Modal {
  constructor(service, title, items, choose) { super(service.app); this.pickerTitle = title; this.items = items; this.choose = choose; }
  onOpen() {
    modalLayout(this, this.pickerTitle);
    this.modalEl.classList.add("nc-search-sheet");
    const win = this.modalEl.ownerDocument.defaultView;
    const viewport = win.visualViewport;
    const resize = () => {
      const height = viewport?.height || win.innerHeight;
      const bottom = Math.max(0, win.innerHeight - height - (viewport?.offsetTop || 0));
      this.modalEl.style.setProperty("--nc-visible-height", height + "px");
      this.modalEl.style.setProperty("--nc-keyboard-bottom", bottom + "px");
    };
    resize();
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    win.addEventListener("resize", resize);
    this.cleanupViewport = () => {
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
      win.removeEventListener("resize", resize);
    };
    const label = el(this.contentEl, "div", "nc-wb-field");
    this.input = el(label, "input"); this.input.type = "search"; this.input.setAttribute("aria-label", this.pickerTitle); this.input.placeholder = tr("输入名称或路径搜索…");
    this.results = el(this.contentEl, "div", "nc-wb-search-results");
    this.results.setAttribute("aria-live", "polite");
    this.input.addEventListener("input", () => this.renderResults());
    this.input.addEventListener("keydown", event => { if (event.key === "Enter" && !event.isComposing) { event.preventDefault(); this.results.querySelector("button")?.click(); } });
    action(this.contentEl, tr("取消"), null, () => this.close()); this.renderResults(); this.input.focus({ preventScroll: true });
  }
  renderResults() {
    const tokens = this.input.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const matches = this.items.filter(item => tokens.every(token => `${item.name} ${item.id}`.toLocaleLowerCase().includes(token)));
    this.results.replaceChildren(); this.results.scrollTop = 0;
    if (!matches.length) el(this.results, "p", "nc-wb-empty", tr("没有匹配的结果"));
    for (const item of matches.slice(0, 80)) {
      const b = action(this.results, item.name, null, async () => {
        if (this.choosing) return; this.choosing = true; b.disabled = true;
        try { await this.choose(item); this.close(); } finally { this.choosing = false; b.disabled = false; }
      }, "nc-wb-search-result");
      if (item.id && item.id !== item.name) el(b, "small", "", item.id);
    }
    if (matches.length > 80) el(this.results, "p", "setting-item-description", tr("共 {0} 项，显示前 80 项；继续输入可缩小范围。", [matches.length]));
  }
  onClose() { this.cleanupViewport?.(); this.contentEl.replaceChildren(); }
}
class CustomizeModal extends Modal {
  constructor(service, scope = "modules") { super(service.app); this.service = service; this.customizationScope = scope; }
  onOpen() {
    const settings = this.service.plugin.settings, [title, key] = CONFIG[this.customizationScope];
    this.key = key; modalLayout(this, tr(title));
    if (this.customizationScope === "modules") {
      this.enabled = new Set(settings.workbenchModules);
      this.order = [...settings.workbenchModules, ...MODULES.map(([id]) => id).filter(id => !this.enabled.has(id))];
      el(this.contentEl, "p", "setting-item-description", tr("选择首页显示的模块并调整顺序；各模块内容在自己的入口配置。"));
      this.list = el(this.contentEl, "div", "nc-wb-config-list"); this.renderModules();
    } else {
      this.items = settings[key].map(item => typeof item === "string" ? item : { ...item });
      if (this.customizationScope === "shortcuts") {
        this.shortcuts = new Set(settings.workbenchShortcuts);
        for (const [id, name] of SHORTCUTS) {
          const label = el(this.contentEl, "label", "nc-wb-config-row"); const input = el(label, "input"); input.type = "checkbox"; input.checked = this.shortcuts.has(id); el(label, "span", "", tr(name));
          input.addEventListener("change", () => input.checked ? this.shortcuts.add(id) : this.shortcuts.delete(id));
        }
        el(this.contentEl, "h3", "", tr("常用目录"));
      }
      this.list = el(this.contentEl, "div", "nc-wb-config-list"); this.renderItems();
      if (this.customizationScope === "plugins") {
        el(this.contentEl, "p", "setting-item-description", tr("搜索已启用插件的命令名称或 ID。禁用或卸载后入口显示为不可用。"));
        const name = el(this.contentEl, "label", "nc-wb-field", tr("入口名称（选填）")); this.commandName = el(name, "input"); this.commandName.maxLength = 60;
        const icon = el(this.contentEl, "label", "nc-wb-field", tr("入口图标")); this.commandIcon = el(icon, "select");
        for (const [index, label] of [tr("日历"), tr("任务"), tr("看板"), tr("工作台"), tr("笔记"), tr("文件夹"), tr("收藏"), tr("闪电")].entries()) el(this.commandIcon, "option", "", label).value = ICONS[index];
      }
      const kind = this.customizationScope === "plugins" ? "commands" : this.customizationScope === "pinned" ? "notes" : "folders";
      action(this.contentEl, kind === "commands" ? tr("搜索并添加命令") : kind === "notes" ? tr("搜索并添加笔记") : tr("搜索并添加目录"), "search", async () => {
        const candidates = await this.service.candidates(kind);
        new SearchPicker(this.service, kind === "commands" ? tr("搜索命令") : kind === "notes" ? tr("搜索笔记") : tr("搜索目录"), candidates.filter(item => !this.items.some(value => (typeof value === "string" ? value : value.id) === item.id)), item => {
          this.items.push(kind === "commands" ? { id: item.id, name: this.commandName.value.trim() || item.name, icon: this.commandIcon.value } : item.id);
          if (this.commandName) this.commandName.value = "";
          this.renderItems();
        }).open();
      });
    }
    this.error = el(this.contentEl, "p", "nc-create-error"); this.error.setAttribute("role", "alert");
    const buttons = el(this.contentEl, "div", "nc-modal-actions");
    this.cancel = action(buttons, tr("取消"), null, () => this.close());
    this.save = action(buttons, tr("保存"), "check", () => this.submit(), "mod-cta");
  }
  moveButtons(row, index, values, render) {
    for (const [step, label, icon] of [[-1, tr("上移"), "arrow-up"], [1, tr("下移"), "arrow-down"]]) {
      const b = action(row, label, icon, () => { const target = index + step; [values[index], values[target]] = [values[target], values[index]]; render.call(this); });
      const item = this.customizationScope === "modules"
        ? tr(MODULES.find(([id]) => id === values[index])[1])
        : typeof values[index] === "string" ? values[index] : values[index].name;
      b.setAttribute("aria-label", tr("{0}{1}", [label, item]));
      b.disabled = index + step < 0 || index + step >= values.length;
    }
  }
  renderModules() {
    this.list.replaceChildren();
    this.order.forEach((id, index) => {
      const row = el(this.list, "div", "nc-wb-config-row"), label = el(row, "label"), input = el(label, "input"); input.type = "checkbox"; input.checked = this.enabled.has(id);
      el(label, "span", "", tr(MODULES.find(([key]) => key === id)[1]));
      input.addEventListener("change", () => input.checked ? this.enabled.add(id) : this.enabled.delete(id));
      this.moveButtons(row, index, this.order, this.renderModules);
    });
  }
  renderItems() {
    this.list.replaceChildren();
    if (!this.items.length) el(this.list, "p", "nc-wb-empty", tr("尚未添加，可通过搜索选择。"));
    this.items.forEach((item, index) => {
      const row = el(this.list, "div", "nc-wb-config-row"), text = el(row, "span", "", typeof item === "string" ? item : item.name);
      if (typeof item === "string" && !this.service.app.vault.getAbstractFileByPath(item)) el(text, "small", "", tr("（已不存在）"));
      this.moveButtons(row, index, this.items, this.renderItems);
      action(row, tr("移除"), "x", () => { this.items.splice(index, 1); this.renderItems(); });
    });
  }
  async submit() {
    if (this.saving) return; this.saving = true; this.save.disabled = this.cancel.disabled = true;
    const values = { [this.key]: this.customizationScope === "modules" ? this.order.filter(id => this.enabled.has(id)) : this.items };
    if (this.customizationScope === "shortcuts") values.workbenchShortcuts = SHORTCUTS.map(([id]) => id).filter(id => this.shortcuts.has(id));
    try { await this.service.update(values); this.close(); }
    catch (error) { this.error.textContent = error.message; }
    finally { this.saving = false; this.save.disabled = this.cancel.disabled = false; }
  }
  onClose() { this.contentEl.replaceChildren(); }
}

class WorkbenchService {
  constructor(plugin, core) { this.plugin = plugin; this.app = plugin.app; this.core = core; this.queue = Promise.resolve(); this.widgets = new core.HomeWidgetsService(plugin, this); this.calendar = new core.ActivityCalendarService(plugin, this); }
  normalize() {
    const s = this.plugin.settings;
    if (JSON.stringify(s.workbenchModules) === JSON.stringify(["browse", "shortcuts", "recent", "pinned", "plugins", "inbox"]) && !s.workbenchLayoutRevision) s.workbenchModules = MODULES.map(([id]) => id);
    s.workbenchLayoutRevision = 2;
    for (const [key, value] of Object.entries(DEFAULTS)) if (s[key] === undefined || s[key] === null) s[key] = Array.isArray(value) ? [...value] : value;
    if (typeof s.workbenchEnabled !== "boolean") s.workbenchEnabled = true;
    s.customWritingFolders = Object.fromEntries(Object.keys(WRITING_FOLDERS).filter(key => s.customWritingFolders?.[key] === true).map(key => [key, true]));
    for (const [key, defaults] of Object.entries(WRITING_FOLDERS)) {
      try {
        s[key] = folderPath(s[key]);
        if (!s.customWritingFolders[key] && defaults.includes(s[key])) s[key] = defaultWritingFolder(key);
      } catch {
        delete s.customWritingFolders[key];
        s[key] = defaultWritingFolder(key);
      }
    }
    if (typeof s.diaryTemplate !== "string" || !s.diaryTemplate.trim() || defaultDiaryTemplates.has(s.diaryTemplate)) s.diaryTemplate = defaultDiaryTemplate();
    if (typeof s.diaryTemplatePath !== "string") s.diaryTemplatePath = "";
    s.workbenchShortcuts = Array.isArray(s.workbenchShortcuts) ? [...new Set(s.workbenchShortcuts.filter(id => SHORTCUTS.some(([key]) => key === id)))] : [...DEFAULTS.workbenchShortcuts];
    for (const key of ["workbenchPinned", "workbenchFolders"]) s[key] = Array.isArray(s[key]) ? [...new Set(s[key].filter(x => typeof x === "string" && x.trim()).map(x => x.trim()))] : [];
    s.workbenchModules = Array.isArray(s.workbenchModules) ? [...new Set(s.workbenchModules.filter(id => MODULES.some(([key]) => key === id)))] : [...DEFAULTS.workbenchModules];
    s.workbenchCommands = Array.isArray(s.workbenchCommands) ? s.workbenchCommands.filter(x => x && typeof x.id === "string" && typeof x.name === "string").map(x => ({ id: x.id, name: x.name.slice(0, 60), icon: ICONS.includes(x.icon) ? x.icon : "star" })) : [];
    if (typeof s.lastOpenedNote !== "string") s.lastOpenedNote = "";
    if (!["favorites","diary","recent"].includes(s.bottomNavLast)) s.bottomNavLast = "favorites";
    s.workbenchViewPaths = Object.fromEntries(Object.entries(s.workbenchViewPaths || {}).filter(([id, path]) => VIEWS[id] && typeof path === "string"));
    s.homeLandscapeReadingCount = [2,4,6].includes(Number(s.homeLandscapeReadingCount)) ? Number(s.homeLandscapeReadingCount) : 4;
    if (!["auto","mobile","landscape"].includes(s.homeLayoutMode)) s.homeLayoutMode = "auto";
    s.homeLandscapeModules = Array.isArray(s.homeLandscapeModules) ? [...new Set(s.homeLandscapeModules.filter(id => LANDSCAPE_MODULES.some(([key]) => key === id)))] : [...DEFAULTS.homeLandscapeModules];
    this.plugin.templates.normalize();
    this.widgets.normalize();
    this.calendar.normalize();
  }
  run(task) { const result = this.queue.then(task); this.queue = result.catch(() => {}); return result; }
  async cleanLegacyWritingFolders() {
    if (usesChinesePaths()) return;
    const vault = this.app.vault;
    const s = this.plugin.settings;
    const configuredPaths = [s.homePath, s.diaryFolder, s.quickNoteFolder, s.diaryTemplatePath, s.templateFolder, s.noteTemplatePath, s.quickTemplatePath, ...s.workbenchFolders];
    for (const [path] of Object.values(WRITING_FOLDERS)) {
      const folder = vault.getAbstractFileByPath(path);
      if (!(folder instanceof TFolder) || folder.children.length
        || configuredPaths.some(configured => configured === path || configured?.startsWith(path + "/"))) continue;
      // The vault index omits hidden files. Check the adapter before moving the folder.
      const entries = await vault.adapter.list(path).catch(() => null);
      if (!entries || entries.files.length || entries.folders.length || folder.children.length
        || vault.getAbstractFileByPath(path) !== folder || this.plugin.cardsUnloaded) continue;
      await vault.trash(folder, false);
    }
  }
  async ensureFolder(path) {
    let current = "";
    for (const part of path.split("/").filter(Boolean)) {
      current = current ? `${current}/${part}` : part;
      let item = this.app.vault.getAbstractFileByPath(current);
      if (!item) {
        try { await this.app.vault.createFolder(current); } catch (error) { if (!(this.app.vault.getAbstractFileByPath(current) instanceof TFolder)) throw error; }
        item = this.app.vault.getAbstractFileByPath(current);
      }
      if (!(item instanceof TFolder)) throw new Error(tr("“{0}”是文件，不能作为保存文件夹。", [current]));
    }
  }
  assertDestination(path) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (path === this.core.computeHomePath(this.plugin.settings) || this.core.isManagedNavigatorFile(file, this.app.metadataCache, this.plugin.managedPaths)) throw new Error(tr("保存位置与导航页冲突，请更换文件夹。"));
    const parts = path.split("/"); if (parts.length > 1 && parts.at(-1).replace(/\.md$/, "") === parts.at(-2)) throw new Error(tr("文件名与目录导航页同名，请更换保存文件夹。"));
    if (file && !(file instanceof TFile)) throw new Error(tr("保存位置已有同名文件夹。"));
    return file;
  }
  async create(path, content) {
    this.plugin.navigatorCreatedPaths.add(path);
    try { return await this.app.vault.create(path, content); }
    finally { this.plugin.navigatorCreatedPaths.delete(path); }
  }
  async openView(id, leaf) {
    if (!VIEWS[id]) throw new Error(tr("未知导航分类。"));
    const file = await this.run(async () => {
      const valid = async file => file instanceof TFile && file.extension === "md" && this.core.isManagedNavigatorPageContent(await this.app.vault.cachedRead(file)) && new RegExp("^view: " + id + "\\s*$", "m").test(await this.app.vault.cachedRead(file));
      const saved = this.app.vault.getAbstractFileByPath(this.plugin.settings.workbenchViewPaths[id]);
      if (await valid(saved)) return saved;
      const base = VIEWS[id] + "导航";
      for (let index = 1; index <= 1000; index++) {
        const path = base + (index === 1 ? "" : "-" + index) + ".md";
        const existing = this.app.vault.getAbstractFileByPath(path);
        if (await valid(existing)) { this.plugin.settings.workbenchViewPaths[id] = path; await this.plugin.saveSettings(); return existing; }
        if (existing || path === this.core.computeHomePath(this.plugin.settings)) continue;
        const heading = tr("## 自动导航");
        const file = await this.create(path, "---\nnavigatorCards: true\nautoNavigatorPages: true\n---\n" + heading + "\n\n```navigator-cards\nview: " + id + "\n```\n\n---\n");
        this.plugin.managedPaths.add(path); this.plugin.settings.workbenchViewPaths[id] = path;
        await this.plugin.saveSettings(); return file;
      }
      throw new Error(tr("导航页重名过多，请调整已有文件名。"));
    });
    return this.plugin.openNavigatorNote(file.path, leaf);
  }
  async diary(now = new Date(), leaf = null, options = {}) {
    const info = stamp(now), folder = folderPath(options.folder ?? this.plugin.settings.diaryFolder), path = `${folder ? folder + "/" : ""}${info.date}.md`;
    const file = await this.run(async () => {
      const existing = this.assertDestination(path); if (existing) return existing;
      let template = this.plugin.settings.diaryTemplate || defaultDiaryTemplate();
      if (this.plugin.settings.diaryTemplatePath) {
        const source = this.app.vault.getAbstractFileByPath(this.plugin.settings.diaryTemplatePath);
        if (!(source instanceof TFile) || source.extension !== "md") throw new Error(tr("日记模板已不存在，请在设置中重新选择或打开模板。"));
        if (source.path === path) throw new Error(tr("日记与模板不能使用同一路径，请更换日记目录。"));
        template = await this.app.vault.read(source);
      }
      await this.ensureFolder(folder);
      const again = this.assertDestination(path); if (again) return again;
      const body = this.plugin.templates.body(template, path, now, info, options.properties, options.form);
      try { return await this.create(path, body); }
      catch (error) { const found = this.assertDestination(path); if (found) return found; throw error; }
    });
    this.plugin.scheduleViewRefresh(); await this.plugin.openOrdinaryFile(file, "source", false, leaf); return file;
  }
  async capture(title, content, now = new Date()) {
    if (this.captureBusy) throw new Error(tr("正在保存速记，请稍候。"));
    if (typeof content !== "string" || !content.trim()) throw new Error(tr("请先输入速记内容。"));
    const name = typeof title === "string" ? title.trim() : ""; if (name.length > 100) throw new Error(tr("标题最多 100 个字符。")); if (name && (name === "." || name === ".." || /[/\\:*?"<>|\u0000-\u001f]/.test(name) || name.endsWith("."))) throw new Error(tr("标题不能包含路径或特殊字符。"));
    const folder = folderPath(this.plugin.settings.quickNoteFolder), info = stamp(now);
    this.captureBusy = true;
    try {
      return await this.run(async () => {
        await this.ensureFolder(folder);
        const label = name || tr("速记 {0} {1}", [info.date, info.filenameTime]);
        for (let index = 1; index <= 10000; index++) {
          const path = `${folder ? folder + "/" : ""}${label}${index === 1 ? "" : "-" + index}.md`;
          if (this.app.vault.getAbstractFileByPath(path)) continue;
          this.assertDestination(path);
          try {
            const file = await this.create(path, `# ${name || tr("速记")}\n\n${info.date} ${info.time}\n\n${content.trim()}\n`);
            this.plugin.scheduleViewRefresh(); return file;
          } catch (error) { if (!this.app.vault.getAbstractFileByPath(path)) throw error; }
        }
        throw new Error(tr("重名文件过多，请换一个标题。"));
      });
    } finally { this.captureBusy = false; }
  }
  quickNote(leaf, now = new Date(), options = {}) {
    if (this.quickOpening) return this.quickOpening;
    this.quickOpening = this.run(async () => {
      const folder = folderPath(options.folder ?? this.plugin.settings.quickNoteFolder), info = stamp(now);
      const title = (options.title || "").trim().replace(/\.md$/i, "").trim();
      if (title && (title === "." || title === ".." || /[/\\:*?"<>|\u0000-\u001f]/.test(title) || title.endsWith("."))) throw new Error(tr("名称不能包含路径或特殊字符。"));
      const autoTitle = options.regular ? tr("笔记") + " " + info.date + " " + info.filenameTime : tr("速记 {0} {1}", [info.date, info.filenameTime]);
      const template = await this.plugin.templates.read(options.templatePath ?? this.plugin.templates.defaultPath(options.regular ? "note" : "quick"));
      await this.ensureFolder(folder);
      for (let index = 1; index <= 10000; index++) {
        const path = `${folder ? folder + "/" : ""}${title || autoTitle}${index === 1 ? "" : "-" + index}.md`;
        if (this.app.vault.getAbstractFileByPath(path)) continue;
        this.assertDestination(path);
        const body = this.plugin.templates.body(template, path, now, info, options.properties, options.form);
        try { return await this.create(path, body); }
        catch (error) { if (!this.app.vault.getAbstractFileByPath(path)) throw error; }
      }
      throw new Error(tr("重名文件过多，请稍后重试。"));
    }).then(async file => { this.plugin.scheduleViewRefresh(); await this.plugin.openOrdinaryFile(file, "source", false, leaf); return file; }).finally(() => { this.quickOpening = null; });
    return this.quickOpening;
  }
  customize(scope = "modules") { new CustomizeModal(this, CONFIG[scope] ? scope : "modules").open(); }
  async candidates(kind) {
    if (kind === "commands") return this.commands();
    if (kind === "templates") return this.app.vault.getMarkdownFiles().filter(file => !this.core.isManagedNavigatorFile(file, this.app.metadataCache, this.plugin.managedPaths)).map(file => ({ id: file.path, name: file.basename })).sort((a, b) => a.id.localeCompare(b.id));
    const visible = this.visible(await this.plugin.scanVaultWithManagedFallback());
    return (kind === "folders" ? visible.folders.map(folder => ({ id: folder.absPath, name: folder.name || folder.absPath.split("/").pop() })) : visible.notes.map(file => ({ id: file.path, name: file.basename }))).sort((a, b) => a.id.localeCompare(b.id));
  }
  update(values) {
    return this.run(async () => {
      const before = Object.fromEntries(Object.keys(values).map(key => [key, this.plugin.settings[key]]));
      Object.assign(this.plugin.settings, values);
      try { await this.plugin.saveSettings(); }
      catch (error) { Object.assign(this.plugin.settings, before); throw error; }
      this.plugin.scheduleViewRefresh();
    });
  }
  togglePin(item) {
    return this.run(async () => {
      const current = this.app.vault.getAbstractFileByPath(item.path);
      if (current !== item || (!(item instanceof TFolder) && !(item instanceof TFile))) throw new Error(tr("笔记或目录已不存在。"));
      const key = item instanceof TFolder ? "workbenchFolders" : "workbenchPinned", before = this.plugin.settings[key], pinned = before.includes(item.path);
      this.plugin.settings[key] = pinned ? before.filter(path => path !== item.path) : [...before, item.path];
      try { await this.plugin.saveSettings(); }
      catch (error) { this.plugin.settings[key] = before; throw error; }
      this.plugin.scheduleViewRefresh(); new Notice(pinned ? tr("已取消置顶") : item instanceof TFolder ? tr("已置顶到常用目录") : tr("已置顶到工作台"));
    });
  }
  async editDiaryTemplate(leaf = null) {
    const file = await this.run(async () => {
      const saved = this.app.vault.getAbstractFileByPath(this.plugin.settings.diaryTemplatePath);
      if (saved instanceof TFile && saved.extension === "md") return saved;
      const folder = this.plugin.settings.templateFolder;
      const basename = usesChinesePaths() ? "日记模板" : "Diary Template";
      await this.ensureFolder(folder);
      for (let index = 1; index <= 1000; index++) {
        const path = `${folder}/${basename}${index === 1 ? "" : "-" + index}.md`;
        if (this.app.vault.getAbstractFileByPath(path)) continue;
        this.assertDestination(path);
        const file = await this.create(path, this.plugin.settings.diaryTemplate || defaultDiaryTemplate());
        const before = this.plugin.settings.diaryTemplatePath; this.plugin.settings.diaryTemplatePath = path;
        try { await this.plugin.saveSettings(); } catch (error) { this.plugin.settings.diaryTemplatePath = before; throw error; }
        this.plugin.scheduleViewRefresh(); return file;
      }
      throw new Error(tr("模板重名过多，请先选择已有模板。"));
    });
    this.app.setting?.close(); await this.plugin.openOrdinaryFile(file, "source", false, leaf); return file;
  }
  async pickTemplate(choose) {
    new SearchPicker(this, tr("选择模板"), await this.plugin.templates.choices(), item => choose(item.id)).open();
  }
  async saveTemplateCopy(name, content) {
    const folder = folderPath(this.plugin.settings.templateFolder);
    if (!folder) throw new Error(tr("请输入文件夹名称。"));
    await this.ensureFolder(folder);
    for (let i = 1; i <= 1000; i++) {
      const basename = name + (i === 1 ? "" : "-" + i);
      const path = folder + "/" + basename + ".md";
      if (basename === folder.split("/").pop() || path === this.core.computeHomePath(this.plugin.settings)) continue;
      if (this.app.vault.getAbstractFileByPath(path) || await this.app.vault.adapter.exists(path)) continue;
      return this.create(path, content);
    }
    throw new Error(tr("模板重名过多，请先选择已有模板。"));
  }
  async createTemplate(closeSettings) {
    const example = '---\ntags: []\nlabel: ""\nstatus: ""\n---\n# {{title}}\n\n{{date}} · {{time}}\n\n';
    const file = await this.run(() => this.saveTemplateCopy(tr("新建模板"), example));
    if (closeSettings) closeSettings();
    else this.app.setting?.close();
    return this.plugin.openOrdinaryFile(file, "source");
  }
  async claimTemplate(path) {
    return this.run(async () => {
      const content = await this.plugin.templates.read(path, { importing: true });
      if (this.plugin.templates.contains(path)) return this.app.vault.getAbstractFileByPath(path);
      return this.saveTemplateCopy(path.split("/").pop().slice(0, -3), content);
    });
  }
  async chooseImport() {
    const items = (await this.candidates("templates")).filter(item => !this.plugin.templates.contains(item.id));
    new SearchPicker(this, tr("认领模板"), items, async item => {
      const copy = await this.claimTemplate(item.id);
      new Notice(tr("已复制到模板文件夹：{0}", [copy.path]));
    }).open();
  }
  renderTemplateSettings(parent, closeSettings) {
    const s = this.plugin.settings;
    const folder = new Setting(parent).setName(tr("模板文件夹")).setDesc(tr("目录及子目录中的 Markdown 文件自动可用。认领模板会复制所选笔记，保留原文件。"));
    folder.settingEl.classList.add("nc-wb-template-setting","nc-template-folder");
    const rows = new Map();
    folder.addDropdown(d => {
      const paths = new Set([s.templateFolder, ...this.plugin.allVaultFolders().map(f => f.path).filter(path => path && path !== "/")]);
      for (const path of paths) d.addOption(path, path);
      d.setValue(s.templateFolder).onChange(async value => {
        try {
          const next = { templateFolder: value };
          for (const key of rows.keys()) if (!this.plugin.templates.contains(s[key], value)) next[key] = "";
          await this.update(next);
          for (const [key,row] of rows) row.setDesc(s[key] || tr("空白笔记"));
        } catch (error) { d.setValue(s.templateFolder); new Notice(error.message); }
      });
    });
    action(folder.controlEl, tr("新建模板"), "file-plus", () => this.createTemplate(closeSettings));
    action(folder.controlEl, tr("认领模板"), "copy", () => this.chooseImport());
    for (const [key, name] of [["noteTemplatePath", "新建笔记默认模板"], ["quickTemplatePath", "速记默认模板"]]) {
      const row = new Setting(parent).setName(tr(name)).setDesc(this.plugin.templates.contains(s[key]) ? s[key] : tr("空白笔记"));
      rows.set(key, row);
      row.settingEl.classList.add("nc-wb-template-setting", "nc-template-default");
      action(row.controlEl, tr("选择模板"), "file-text", () => this.pickTemplate(async path => {
        await this.update({ [key]: path });
        row.setDesc(path || tr("空白笔记"));
      }));
    }
    new Setting(parent).setName(tr("一键速记")).setDesc(tr("跳过表单，按默认模板在速记文件夹中创建并打开笔记。"))
      .addToggle(t => t.setValue(s.instantQuickNote).onChange(v => this.set("instantQuickNote", v)));
    new Setting(parent).setName(tr("新建时显示模板选择"))
      .addToggle(t => t.setValue(s.showTemplatePicker).onChange(v => this.set("showTemplatePicker", v)));
    new Setting(parent).setName(tr("记住上次使用的模板")).setDesc(tr("创建成功后，分别更新普通笔记和速记的默认模板。"))
      .addToggle(t => t.setValue(s.rememberTemplate).onChange(v => this.set("rememberTemplate", v)));
  }
  async chooseDiaryTemplate() {
    new SearchPicker(this, tr("搜索日记模板"), await this.candidates("templates"), async item => {
      await this.update({ diaryTemplatePath: item.id }); this.plugin.cardsSettings?.display();
    }).open();
  }
  commands() {
    const commands = this.app.commands;
    const list = commands?.listCommands?.() || Object.values(commands?.commands || {});
    return list.filter(item => item?.id && item.name && !/navigator-cards:(?:delete|rebuild|initialize)/.test(item.id)).sort((a, b) => a.name.localeCompare(b.name));
  }
  async execute(id) {
    if (!this.commands().some(command => command.id === id)) throw new Error(tr("对应插件未启用或命令已不存在，请重新配置入口。"));
    if (this.app.commands.executeCommandById(id) === false) throw new Error(tr("这个命令当前不可用。"));
  }
  async set(key, value) {
    const s = this.plugin.settings;
    const before = s[key], previousFolders = s.customWritingFolders;
    try {
      if (Object.hasOwn(WRITING_FOLDERS, key)) {
        value = folderPath(value);
        s.customWritingFolders = { ...previousFolders, [key]: true };
      }
      s[key] = value;
      await this.plugin.saveSettings();
      this.plugin.scheduleViewRefresh();
    } catch (error) {
      s[key] = before;
      s.customWritingFolders = previousFolders;
      new Notice(tr("设置未保存：{0}", [error.message]));
    }
  }
  renderSettings(home, writing, closeSettings) {
    new Setting(home).setName(tr("首页使用工作台")).setDesc(tr("固定展示继续阅读、待办、标签和笔记库统计，自动适配窄屏和宽屏。关闭后恢复文件夹首页。")).addToggle(t => t.setValue(this.plugin.settings.workbenchEnabled).onChange(v => this.set("workbenchEnabled", v)));
    new Setting(home).setName(tr("底栏最后一个按钮")).setDesc(tr("选择收藏、日记或最近；收藏集中展示置顶笔记与常用目录。")).addDropdown(d => { for (const [id,name] of [["favorites",tr("收藏")],["diary",tr("日记")],["recent",tr("最近")]]) d.addOption(id,name); d.setValue(this.plugin.settings.bottomNavLast).onChange(v => this.set("bottomNavLast",v)); });
    for (const [scope, label] of [["pinned", tr("置顶笔记")], ["folders", tr("常用目录")]]) new Setting(home).setName(label).setDesc(tr("仅配置{0}。", [label])).addButton(b => b.setButtonText(tr("配置")).onClick(() => this.customize(scope)));
    for (const [key, name] of [["diaryFolder", tr("日记保存文件夹")], ["quickNoteFolder", tr("速记保存文件夹")]]) {
      new Setting(writing).setName(name).setDesc(tr("库内相对路径；可选择已有文件夹，也可输入新路径，首次保存时自动创建。留空表示库根目录。"))
        .addText(t => t.setValue(this.plugin.settings[key]).setPlaceholder(defaultWritingFolder(key)).onChange(v => this.set(key, v)))
        .addDropdown(d => {
          d.addOption("", tr("库根目录"));
          const paths = new Set(this.plugin.allVaultFolders().map(f => f.path).filter(Boolean)); if (this.plugin.settings[key]) paths.add(this.plugin.settings[key]);
          for (const path of [...paths].sort()) d.addOption(path, path);
          d.setValue(this.plugin.settings[key]).onChange(async v => { await this.set(key, v); this.plugin.cardsSettings?.display(); });
        });
    }
    this.renderTemplateSettings(writing, closeSettings);
    const row = new Setting(writing).setName(tr("日记模板")).setDesc(tr("新建日记时使用；支持 {{date}}、{{time}}、{{weekday}}。当天文件已存在时只打开，不改写内容。"));
    row.settingEl.classList.add("nc-wb-template-setting");
    el(row.infoEl, "div", "setting-item-description", this.plugin.settings.diaryTemplatePath || tr("首次打开会将现有模板保存为 Markdown 页面。"));
    action(row.controlEl, tr("打开模板页面"), "file-pen-line", () => this.editDiaryTemplate());
    action(row.controlEl, tr("选择已有模板"), "search", () => this.chooseDiaryTemplate());
    new Setting(writing).setName(tr("打开今日日记")).setDesc(tr("文件名为 YYYY-MM-DD.md；当天已有日记直接继续写，否则按模板新建。")).addButton(b => b.setButtonText(tr("写日记")).onClick(() => this.plugin.showCreation("diary")));
  }
  visible(scan) {
    const folders = [], notes = [...scan.rootNotes];
    const visit = node => { for (const child of node.childFolders) { folders.push(child); notes.push(...child.directNotes); visit(child); } }; visit(scan.root);
    return { folders, notes: notes.filter(file => file.path !== this.plugin.settings.diaryTemplatePath && !this.core.isManagedNavigatorFile(file, this.app.metadataCache, this.plugin.managedPaths)) };
  }
  moduleFiles(id, notes, visibleNotes) {
    const s = this.plugin.settings;
    if (id === "recent") return [...notes].filter(f => f.stat?.mtime && Date.now() - f.stat.mtime <= 30 * 86400000).sort((a, b) => b.stat.mtime - a.stat.mtime).slice(0, 3);
    if (id === "pinned") return s.workbenchPinned.map(path => visibleNotes.get(path)).filter(Boolean);
    if (id === "inbox") return notes.filter(f => f.extension.toLowerCase() === "md" && (s.quickNoteFolder ? f.path.startsWith(s.quickNoteFolder + "/") : !f.path.includes("/"))).sort((a, b) => b.stat.mtime - a.stat.mtime).slice(0, 3);
    return [];
  }
  async prepare(scan) {
    const visible = this.visible(scan);
    this.calendar.seed(visible.notes);
    return { ...visible, widgets: await this.widgets.prepare(visible.notes) };
  }

  migrate(oldPath, newPath) {
    const s = this.plugin.settings, match = path => path === oldPath || path.startsWith(oldPath + "/");
    let changed = this.widgets.migrate(oldPath, newPath);
    changed = this.calendar.migrate(oldPath, newPath) || changed;
    for (const [id, path] of Object.entries(s.workbenchViewPaths)) if (match(path)) { changed = true; if (newPath === null) delete s.workbenchViewPaths[id]; else s.workbenchViewPaths[id] = newPath + path.slice(oldPath.length); }
    for (const key of ["workbenchPinned", "workbenchFolders"]) {
      if (!s[key].some(match)) continue; changed = true;
      s[key] = s[key].flatMap(path => match(path) ? newPath === null ? [] : [newPath + path.slice(oldPath.length)] : [path]);
    }
    for (const key of ["lastOpenedNote", "diaryFolder", "quickNoteFolder", "diaryTemplatePath", "noteTemplatePath", "quickTemplatePath", "templateFolder"]) {
      if (!s[key] || !match(s[key])) continue;
      if (newPath === null && !["lastOpenedNote", "templateFolder", "noteTemplatePath", "quickTemplatePath"].includes(key)) continue;
      changed = true; s[key] = newPath === null ? (key === "templateFolder" ? (usesChinesePaths() ? "模板" : "Templates") : "") : newPath + s[key].slice(oldPath.length);
    }
    if (changed) this.plugin.saveSettings().catch(error => console.error(tr("[navigator-cards] 工作台路径更新失败"), error));
  }
  async renderFavorites(block, parent, scan, query, version) {
    const visible = this.visible(scan), match = value => !query || value.toLocaleLowerCase().includes(query);
    const folders = visible.folders.filter(f => this.plugin.settings.workbenchFolders.includes(f.absPath) && match(f.absPath));
    const byPath = new Map(visible.notes.map(f => [f.path,f]));
    const notes = this.plugin.settings.workbenchPinned.map(p => byPath.get(p)).filter(f => f && match(f.path));
    await this.plugin.prepareNotePreviews(notes);
    if (!parent.isConnected || block.filterVersion !== version) return;
    for (const [label,scope,items,isFolder] of [[tr("置顶笔记"),"pinned",notes,false],[tr("常用目录"),"folders",folders,true]]) {
      const section=el(parent,"section","nc-favorites-section"); const head=el(section,"div","nc-wb-heading");el(head,"h2","",label);
      action(head,tr("管理"),null,()=>this.customize(scope),"nc-wb-customize");
      block.renderItems(section,{...scan.root,childFolders:isFolder?items:[],directNotes:isFolder?[]:items},"",this.plugin.settings.folderLayout);
    }
  }
  async render(block, parent, scan, openFilter, model) {
    return this.widgets.render(block, parent, model.widgets);
  }
}
module.exports = { WorkbenchService, folderPath, stamp };

return module.exports;
})();

const navigatorFilePreviews = (() => {
const module = { exports: {} };
const exports = module.exports;
"use strict";
const { tr } = navigatorLocalization;
const { loadPdfJs } = require("obsidian");
const escapeSvg = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
const cleanText = value => String(value ?? "").replace(/!\[\[[^\]]*\]\]/g, "").replace(/^\s*>\s?/gm, "").replace(/[#*_`]/g, "").replace(/\s+/g," ").trim();
const PALETTE = {1:"#f5c5c5",2:"#f6d3b0",3:"#f4e5ad",4:"#c9e2c9",5:"#c4deef",6:"#dbceee"};
function canvasPreview(content) {
 const data=JSON.parse(content);if(!data||typeof data!=="object"||Array.isArray(data))throw new Error("Invalid Canvas");
 const all=Array.isArray(data.nodes)?data.nodes:[], edges=Array.isArray(data.edges)?data.edges:[];
 const nodes=all.filter(n=>n&&[n.x,n.y,n.width,n.height].every(Number.isFinite)&&n.width>0&&n.height>0).slice(0,200);
 const labels=all.slice(0,200).map(n=>cleanText(n?.text||n?.label||n?.file?.split('/').pop()||n?.url)).filter(Boolean);
 const text=labels.length?labels.join("\n").slice(0,1100):"Canvas";
 if(!nodes.length)return {thumbnail:"",text};
 const x=Math.min(...nodes.map(n=>n.x))-20,y=Math.min(...nodes.map(n=>n.y))-20;
 const w=Math.max(...nodes.map(n=>n.x+n.width))-x+20,h=Math.max(...nodes.map(n=>n.y+n.height))-y+20;
 const map=new Map(nodes.map(n=>[n.id,n]));const point=(n,side)=>side==='left'?[n.x,n.y+n.height/2]:side==='right'?[n.x+n.width,n.y+n.height/2]:side==='top'?[n.x+n.width/2,n.y]:[n.x+n.width/2,n.y+n.height];
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="640" height="480"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f4f6f5"/>`;
 for(const e of edges.slice(0,400)){const a=map.get(e?.fromNode),b=map.get(e?.toNode);if(!a||!b)continue;const [ax,ay]=point(a,e.fromSide),[bx,by]=point(b,e.toSide);svg+=`<path d="M${ax} ${ay} L${bx} ${by}" fill="none" stroke="#8c9d94" stroke-width="3"/>`;}
 for(const n of nodes){const label=cleanText(n.text||n.label||n.file?.split('/').pop()||n.url||""),color=PALETTE[n.color]||(/^#[a-fA-F0-9]{6}$/.test(n.color||"")?n.color:"#ffffff");const font=Math.min(22,Math.max(12,n.width/18)),chars=Math.max(2,Math.floor((n.width-24)/font));svg+=`<rect x="${n.x}" y="${n.y}" width="${n.width}" height="${n.height}" rx="8" fill="${color}" fill-opacity="${n.type==='group'?'.35':'1'}" stroke="#84958b" stroke-width="2"/>`;for(let line=0;line<Math.min(4,Math.floor((n.height-16)/(font*1.4)));line++){const part=Array.from(label).slice(line*chars,(line+1)*chars).join('');if(!part)break;svg+=`<text x="${n.x+12}" y="${n.y+font+12+line*font*1.4}" font-family="sans-serif" font-size="${font}" fill="#28382f">${escapeSvg(part)}</text>`;}}
 return {thumbnail:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg+'</svg>'),text};
}
class FilePreviewService {
 constructor(plugin){this.plugin=plugin;this.cache=new Map();this.queue=[];this.active=0;this.library=null;}
 entry(file){const signature=`${file.stat?.mtime}:${file.stat?.size}`,cached=this.cache.get(file.path);if(cached?.signature===signature){this.cache.delete(file.path);this.cache.set(file.path,cached);return cached;}const entry={signature,text:file.extension==='pdf'?'PDF':tr("Canvas · 画布预览加载中"),thumbnail:'',ready:false};this.cache.set(file.path,entry);this.trimCache();return entry;}
 load(file,doc){const entry=this.entry(file);if(entry.pending)return entry.pending;if(entry.ready)return Promise.resolve(entry);entry.pending=new Promise(resolve=>{this.queue.push({file,doc,entry,resolve});this.pump();});return entry.pending;}
 pump(){while(this.active<2&&this.queue.length){const job=this.queue.shift();this.active++;this.generate(job.file,job.doc).then(result=>Object.assign(job.entry,result)).catch(error=>{job.entry.thumbnail='';job.entry.text=job.file.extension==='pdf'?(error?.name==='PasswordException'?tr("PDF · 需要密码，点击打开阅读"):tr("PDF · 暂时无法生成预览，点击打开阅读")):tr("Canvas · 无法读取画布，点击打开查看");}).finally(()=>{job.entry.ready=true;job.resolve(job.entry);this.active--;this.trimCache();this.pump();});}}
 async generate(file,doc){if(this.plugin.cardsUnloaded)throw new Error('Unloaded');if(file.extension==='canvas'){if(file.stat?.size>4*1024*1024)return {thumbnail:'',text:tr("Canvas · 画布较大，点击打开查看")};return canvasPreview(await this.plugin.app.vault.cachedRead(file));}
  if(file.stat?.size>64*1024*1024)return {thumbnail:'',text:tr("PDF · 文件较大，点击打开阅读")};
  if(!this.library)this.library=(typeof loadPdfJs==='function'?loadPdfJs():Promise.resolve(doc.defaultView.pdfjsLib)).catch(error=>{this.library=null;throw error;});
  const library=await this.library;if(!library?.getDocument)throw new Error('PDF renderer unavailable');
  const bytes=new Uint8Array(await this.plugin.app.vault.readBinary(file));let task,pdf;
  try{task=library.getDocument({data:bytes,isEvalSupported:false});task.onPassword=()=>{task.passwordRequired=true;task.destroy();};pdf=await task.promise;if(this.plugin.cardsUnloaded)throw new Error('Unloaded');const page=await pdf.getPage(1),original=page.getViewport({scale:1}),scale=Math.min(640/original.width,900/original.height),viewport=page.getViewport({scale});const canvas=doc.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);const context=canvas.getContext('2d');await page.render({canvasContext:context,viewport,background:'#ffffff'}).promise;const thumbnail=canvas.toDataURL('image/png');canvas.width=canvas.height=0;return {thumbnail,text:tr("PDF · {0} 页", [pdf.numPages])};}
  catch(error){if(task?.passwordRequired)error.name='PasswordException';throw error;}
  finally{if(pdf)await pdf.destroy();else if(task)await task.destroy();}
 }
 trimCache(){for(const [path,value] of this.cache){if(this.cache.size<=48)break;if(value.ready)this.cache.delete(path);}}
 clear(){this.cache.clear();}
}
module.exports={FilePreviewService,canvasPreview};

return module.exports;
})();

const navigatorFilterService = (() => {
const module = { exports: {} };
const exports = module.exports;
"use strict";
const { tr } = navigatorLocalization;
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

return module.exports;
})();

const navigatorSavedFilters = (() => {
const module = { exports: {} };
const exports = module.exports;
'use strict';
const { tr } = navigatorLocalization;
const {Modal,Notice,TFile,setIcon}=require('obsidian');
const FOLDER='_Mobile Navigator/筛选文件夹';
const el=(p,t,c,text)=>{const n=p.createEl(t,{cls:c||'',...(text===undefined?{}:{text})});return n;};
const button=(p,text,run,c='')=>{
 const b=el(p,'button',c,text),motion=/^nc-home-(main-entry|type-entry|folder-entry|filter-link)$/.test(c),reduced=()=>b.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches;let timer=null,busy=false,origin=null;
 if(motion){const release=()=>{origin=null;b.classList.remove('nc-home-is-pressed');};b.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;origin={x:e.clientX,y:e.clientY};if(!reduced())b.classList.add('nc-home-is-pressed');});b.addEventListener('pointermove',e=>{if(origin&&Math.hypot(e.clientX-origin.x,e.clientY-origin.y)>8)release();});b.addEventListener('pointercancel',release);b.addEventListener('pointerleave',release);b.addEventListener('pointerup',()=>{origin=null;clearTimeout(timer);timer=setTimeout(release,120);});b.addEventListener('blur',release);}
 b.addEventListener('click',e=>{if(!motion||reduced()){run(e);return;}if(busy)return;busy=true;b.classList.add('nc-home-is-pressed');clearTimeout(timer);timer=setTimeout(()=>{b.classList.remove('nc-home-is-pressed');busy=false;if(b.isConnected)run(e);},120);});return b;
};
class FilterSheet extends Modal {
 constructor(service,block,page=null){super(service.plugin.app);this.service=service;this.block=block;this.page=page;this.draft=service.filter.normalizeFilter(page?.filter);this.rows=[];this.busy=false;this.selectedTags=new Set(this.draft.tags);this.selectedStatuses=new Set(this.draft.statuses);this.choiceRefresh=[];}
 onClose(){}
 onOpen(){
  this.modalEl.classList.add('nc-sheet','nc-filter-sheet');this.modalEl.setAttribute('role','dialog');this.modalEl.setAttribute('aria-label',this.page?tr("编辑筛选文件夹"):tr("新建筛选文件夹"));this.titleEl.textContent=this.page?tr("编辑筛选文件夹"):tr("新建筛选文件夹");
  el(this.modalEl,'div','nc-sheet-handle');const close=this.modalEl.querySelector('.modal-close-button')||button(this.modalEl,'',()=>this.close(),'nc-sheet-close');close.setAttribute('aria-label',tr("关闭"));setIcon(close,'x');
  let fieldParent=this.contentEl;
  const field=(label,tag='input')=>{const row=el(fieldParent,'label','nc-filter-field');el(row,'span','',label);const input=el(row,tag);input.setAttribute('aria-label',label);return input;};
  const choose=(input,choices,value)=>{for(const [id,label]of choices){const o=el(input,'option','',label);o.value=id;}input.value=value;};
  this.tags=field(tr("标签"));this.tags.placeholder=tr("搜索已有标签");
  this.match=field(tr("标签匹配"),'select');choose(this.match,[['all',tr("全部符合")],['any',tr("任一符合")]],this.draft.match);
  this.status=field(tr("状态 status"));this.status.placeholder=tr("搜索已有状态");
  this.statusMatch=field(tr("状态匹配"),'select');choose(this.statusMatch,[['all',tr("全部符合")],['any',tr("任一符合")]],this.draft.statusMatch);
  this.advanced=el(this.contentEl,'details','nc-filter-advanced');const summary=el(this.advanced,'summary','');el(summary,'span','',tr("更多条件"));el(summary,'span','nc-filter-advanced-hint',tr("范围 · 属性 · 链接"));const advancedBody=el(this.advanced,'div','nc-filter-advanced-body');fieldParent=advancedBody;this.advanced.open=!!(this.draft.folder||!this.draft.includeSubfolders||this.draft.properties.length);
  this.folderInput=field(tr("范围"),'select');choose(this.folderInput,[['',tr("整个笔记库")],...this.service.folders().map(f=>[f.absPath,f.absPath])],this.draft.folder);
  this.recursive=field(tr("包含子目录"),'input');this.recursive.type='checkbox';this.recursive.checked=this.draft.includeSubfolders;
  const candidates=this.service.candidates();
  this.chooseExisting(this.tags,candidates.tags,'tags');this.chooseExisting(this.status,[...(candidates.properties.get('status')?.values()||[])],'status');
  this.extra=el(advancedBody,'div','nc-filter-properties');for(const row of this.draft.properties)this.addProperty(row);
  button(advancedBody,tr("＋ 添加属性条件"),()=>{this.addProperty({key:'',op:'equals',value:''});this.preview();},'nc-filter-more');
  this.link=field(tr("链接已有筛选 MD（可选）"));this.link.placeholder=tr("选择已有筛选页面的路径");this.link.disabled=!!this.page;
  fieldParent=this.contentEl;
  this.name=field(tr("名称"));this.name.value=this.page?.name||'';this.name.placeholder=tr("例如：进行中的项目");
  this.name.closest('.nc-filter-field').classList.add('nc-filter-name-field');
  this.groupChoices(this.tags,this.match,tr("标签"));this.groupChoices(this.status,this.statusMatch,tr("状态"));
  this.count=el(this.contentEl,'p','nc-filter-count');this.error=el(this.contentEl,'p','nc-filter-error');this.error.setAttribute('role','alert');
  const actions=el(this.contentEl,'div','nc-sheet-actions');actions.classList.add('nc-filter-footer');actions.append(this.count);button(advancedBody,tr("重置"),()=>{this.tags.value='';this.status.value='';this.selectedTags.clear();this.selectedStatuses.clear();this.statusMatch.value='any';this.choiceRefresh.forEach(run=>run());this.folderInput.value='';this.match.value='all';this.recursive.checked=true;this.extra.replaceChildren();this.rows=[];this.preview();},'nc-filter-reset');
  this.save=button(actions,this.page?tr("保存修改"):tr("保存并查看"),()=>this.submit(),'mod-cta');if(this.page){const remove=button(actions,tr("删除"),()=>this.service.confirmRemove(this.block,this.page,this),'nc-filter-delete');remove.setAttribute('aria-label',tr("删除筛选文件夹"));this.save.before(remove);}
  this.contentEl.addEventListener('input',()=>this.preview());this.contentEl.addEventListener('change',()=>this.preview());this.preview();
 }
 groupChoices(input,match,title){
  const row=input.closest('.nc-filter-field'),list=row.nextElementSibling,matchRow=match.closest('.nc-filter-field');const group=el(this.contentEl,'section','nc-filter-choice-group');row.before(group);const heading=el(group,'div','nc-filter-group-heading');el(heading,'h3','',title);heading.append(match);match.classList.add('nc-filter-inline-match');group.append(row,list);matchRow.remove();row.querySelector('span').hidden=true;
 }
 chooseExisting(input,values,key){
  const row=input.closest('.nc-filter-field');row.classList.add('nc-filter-choice-field');
  const list=el(this.contentEl,'div','nc-filter-choice-row');row.after(list);list.setAttribute('role','group');list.setAttribute('aria-label',key==='tags'?tr("已有标签"):tr("已有状态"));
  const refresh=()=>{list.replaceChildren();const query=input.value.trim().replace(key==='tags'?/^#+/:/$^/,'').toLocaleLowerCase();const matches=values.filter(value=>String(value).toLocaleLowerCase().includes(query));
   for(const value of matches){const selected=key==='tags'?this.selectedTags.has(value):this.selectedStatuses.has(value);const item=button(list,(key==='tags'?'#':'')+String(value),()=>{if(key==='tags'){if(this.selectedTags.has(value))this.selectedTags.delete(value);else this.selectedTags.add(value);}else {if(this.selectedStatuses.has(value))this.selectedStatuses.delete(value);else this.selectedStatuses.add(value);}input.value='';refresh();this.preview();},'nc-filter-choice');item.setAttribute('aria-pressed',String(selected));}
   if(!matches.length){
    const empty = key==='tags'
      ? (query ? tr("没有匹配的已有标签") : tr("暂无已有标签"))
      : (query ? tr("没有匹配的已有状态") : tr("暂无已有状态"));
    el(list,'span','nc-filter-choice-empty',empty);
   }
  };input.addEventListener('input',refresh);this.choiceRefresh.push(refresh);refresh();
 }
 addProperty(value){const row=el(this.extra,'div','nc-filter-property');const key=el(row,'input');key.setAttribute('aria-label',tr("属性名"));key.placeholder=tr("属性名");key.value=value.key;const op=el(row,'select');op.setAttribute('aria-label',tr("匹配方式"));for(const [v,label]of [['equals',tr("等于")],['contains',tr("包含")],['not-equals',tr("不等于")],['set',tr("已设置")],['unset',tr("未设置")]]){const o=el(op,'option','',label);o.value=v;}op.value=value.op;const input=el(row,'input');input.setAttribute('aria-label',tr("属性值"));input.placeholder=tr("属性值");input.value=String(value.value??'');const entry={key,op,input};this.rows.push(entry);button(row,'×',()=>{row.remove();this.rows=this.rows.filter(v=>v!==entry);this.preview();},'nc-filter-remove');}
 get(){const f=this.service.filter;return f.normalizeFilter({tags:[...this.selectedTags],match:this.match.value,statuses:[...this.selectedStatuses],status:this.selectedStatuses.size===1?[...this.selectedStatuses][0]:'',statusMatch:this.statusMatch.value,folder:this.folderInput.value,includeSubfolders:this.recursive.checked,properties:this.rows.filter(r=>r.key.value.trim()).map(r=>({key:r.key.value,op:r.op.value,value:f.typedValue(r.input.value,[...(this.service.candidates().properties.get(r.key.value)?.values()||[])])}))});}
 preview(){if(this.count)this.count.textContent=tr("找到 {0} 篇笔记", [this.service.matching(this.service.plugin.lastFilterScan,this.get()).length]);}
 async submit(){if(this.busy)return;this.busy=true;this.save.disabled=true;this.error.textContent='';try{let file;if(this.link.value.trim()){file=await this.service.link(this.link.value.trim());}else{file=await this.service.save(this.name.value,this.get(),this.page);}this.close();await this.service.plugin.openNavigatorNote(file.path,this.block?.navigationLeaf);}catch(e){this.error.textContent=e.message;}finally{this.busy=false;this.save.disabled=false;}}
}
class SavedFilters {
 constructor(plugin,filter){this.plugin=plugin;this.filter=filter;this.saving=Promise.resolve();}
 folders(){return this.plugin.lastFilterScan?this.plugin.workbench.visible(this.plugin.lastFilterScan).folders.filter(f=>f.absPath!== '_Mobile Navigator'&&!f.absPath.startsWith('_Mobile Navigator/')):[];}
 candidates(){return this.filter.candidates(this.plugin.app.vault.getMarkdownFiles().filter(f=>!this.plugin.managedPaths.has(f.path)),this.plugin.app.metadataCache);}
 matching(scan,filter){if(!scan)return [];return this.plugin.workbench.visible(scan).notes.filter(file=>file.extension==='md'&&this.filter.matches(file,this.plugin.app.metadataCache.getFileCache(file),filter));}
 parse(text,path){const block=text.match(/```navigator-cards\s*\n([\s\S]*?)\n```/);if(!block||!/^view: filtered\s*$/m.test(block[1]))return null;const raw=block[1].match(/^filter: (.+)$/m);if(!raw)throw new Error(tr("筛选 MD 缺少 filter 条件"));let value;try{value=JSON.parse(raw[1]);}catch{throw new Error(tr("筛选 MD 的 filter JSON 无效，请修正后重试"));}return {path,name:path.split('/').pop().replace(/\.md$/i,''),filter:this.filter.normalizeFilter(value)};}
 async read(path){const file=this.plugin.app.vault.getAbstractFileByPath(path);return file instanceof TFile?this.parse(await this.plugin.app.vault.cachedRead(file),path):null;}
 async pages(){const paths=new Set(this.plugin.settings.savedFilterPaths||[]);for(const f of this.plugin.app.vault.getMarkdownFiles())if(f.path.startsWith(FOLDER+'/'))paths.add(f.path);const pages=[];for(const path of paths){try{const p=await this.read(path);if(p){this.plugin.managedPaths.add(path);pages.push(p);}}catch{pages.push({path,name:path.split('/').pop().replace(/\.md$/i,''),invalid:true});}}return pages.sort((a,b)=>a.name.localeCompare(b.name));}
 async remember(path){this.plugin.settings.savedFilterPaths=[...new Set([...(this.plugin.settings.savedFilterPaths||[]),path])];await this.plugin.saveSettings();this.plugin.managedPaths.add(path);this.plugin.scheduleViewRefresh();}
 async link(path){const page=await this.read(path);if(!page)throw new Error(tr("请选择包含 view: filtered 和 filter 条件的筛选 MD"));await this.remember(path);return this.plugin.app.vault.getAbstractFileByPath(path);}
 save(name,filter,page){const task=this.saving.then(async()=>{name=name.trim();if(!name||/[\\/:*?"<>|\u0000-\u001f]/.test(name)||name==='.'||name==='..')throw new Error(tr("请填写有效的筛选文件夹名称"));const app=this.plugin.app;let file;
 if(page){file=app.vault.getAbstractFileByPath(page.path);const current=await this.read(page.path);if(!file||!current)throw new Error(tr("筛选页面已不存在或格式已变化，未覆盖"));const oldPath=file.path,newPath=oldPath.slice(0,oldPath.lastIndexOf('/')+1)+name+'.md';if(newPath!==oldPath){if(app.vault.getAbstractFileByPath(newPath)||await app.vault.adapter.exists(newPath))throw new Error(tr("已有同名筛选文件夹，请换一个名称。"));await app.fileManager.renameFile(file,newPath);this.plugin.settings.savedFilterPaths=(this.plugin.settings.savedFilterPaths||[]).map(v=>v===oldPath?newPath:v);this.plugin.managedPaths.delete(oldPath);this.plugin.managedPaths.add(newPath);}const text=await app.vault.cachedRead(file);await app.vault.modify(file,text.replace(/^filter: .+$/m,()=> 'filter: '+JSON.stringify(this.filter.normalizeFilter(filter))));}
 else {await this.plugin.workbench.ensureFolder(FOLDER);for(let i=1;i<=1000;i++){const path=FOLDER+'/'+name+(i===1?'':'-'+i)+'.md';if(app.vault.getAbstractFileByPath(path))continue;file=await this.plugin.workbench.create(path,'---\nnavigatorCards: true\nautoNavigatorPages: true\n---\n'+tr("## 自动导航")+'\n\n```navigator-cards\nview: filtered\nfilter: '+JSON.stringify(this.filter.normalizeFilter(filter))+'\n```\n\n---\n');break;}if(!file)throw new Error(tr("筛选页面名称冲突过多"));}
 await this.remember(file.path);return file;});this.saving=task.catch(()=>{});return task;}
 open(block,page=null){new FilterSheet(this,block,page).open();}
 confirmRemove(block,page,editor=null){const modal=new Modal(this.plugin.app);modal.onOpen=()=>{};modal.onClose=()=>{};modal.modalEl.classList.add('nc-sheet');modal.titleEl.textContent=tr("删除筛选文件夹");modal.modalEl.setAttribute('role','dialog');modal.modalEl.setAttribute('aria-label',tr("删除筛选文件夹"));el(modal.contentEl,'p','',tr("将“{0}”移入回收站，只删除筛选页面，匹配到的笔记会保留。", [page.name]));const error=el(modal.contentEl,'p','nc-filter-error'),actions=el(modal.contentEl,'div','nc-sheet-actions');button(actions,tr("取消"),()=>modal.close());const remove=button(actions,tr("移入回收站"),async()=>{remove.disabled=true;try{await this.remove(page);modal.close();editor?.close();await this.plugin.openCards('',block?.navigationLeaf);}catch(e){error.textContent=e.message;remove.disabled=false;}},'mod-warning');modal.open();}
 remove(page){const task=this.saving.then(async()=>{const known=(await this.pages()).some(p=>p.path===page.path),file=this.plugin.app.vault.getAbstractFileByPath(page.path);if(!known||!(file instanceof TFile))throw new Error(tr("筛选页面已不存在。"));await this.plugin.app.vault.trash(file,false);this.plugin.settings.savedFilterPaths=(this.plugin.settings.savedFilterPaths||[]).filter(v=>v!==page.path);this.plugin.managedPaths.delete(page.path);await this.plugin.saveSettings();this.plugin.scheduleViewRefresh();});this.saving=task.catch(()=>{});return task;}

 async migrate(oldPath,newPath){for(const p of await this.pages()){if(p.invalid)continue;const matches=v=>v===oldPath||v.startsWith(oldPath+'/');if(newPath&&matches(p.filter.folder)){p.filter.folder=newPath+p.filter.folder.slice(oldPath.length);await this.save(p.name,p.filter,p);}}
 this.plugin.settings.savedFilterPaths=(this.plugin.settings.savedFilterPaths||[]).flatMap(p=>p===oldPath||p.startsWith(oldPath+'/')?newPath?[newPath+p.slice(oldPath.length)]:[]:[p]);await this.plugin.saveSettings();}
 async renderHome(block,parent,scan){this.plugin.lastFilterScan=scan;parent.classList.add('nc-folder-home');const leaf=block.navigationLeaf;
 const files=this.plugin.workbench.visible(scan).notes;
 const entries=el(parent,'div','nc-home-entries');
 const entry=(target,view,label,icon,count,cls,description='')=>{const b=button(target,'',()=>this.plugin.workbench.openView(view,leaf),cls);setIcon(el(b,'span','nc-home-folder-icon'),icon);const text=el(b,'span','nc-home-entry-text');el(text,'span','nc-home-entry-name',label);el(text,'small','nc-home-entry-description',description||tr("{0} 项", [count]));el(b,'span','nc-home-entry-count',String(count));setIcon(el(b,'span','nc-home-entry-arrow'),'chevron-right');return b;};
 entry(entries,'notes',tr("所有文件"),'files',files.length,'nc-home-main-entry',tr("{0} 项 · {1} 文件夹", [files.length, this.folders().length]));
 const pinned=this.plugin.settings.workbenchPinned||[],fav=this.plugin.settings.workbenchFolders||[];
 const favoriteFiles=files.filter(f=>pinned.includes(f.path)).length,favoriteFolders=this.folders().filter(f=>fav.includes(f.absPath)).length;
 entry(entries,'favorites',tr("收藏"),'star',favoriteFiles+favoriteFolders,'nc-home-main-entry',tr("{0} 项 · {1} 文件夹", [favoriteFiles, favoriteFolders]));
 const types=el(entries,'div','nc-home-types');
 for(const [type,icon] of [['MD','file-text'],['PDF','file'],['Canvas','layout-dashboard']]){
  const view=type.toLowerCase();
  entry(types,view,type,icon,files.filter(f=>f.extension===view).length,'nc-home-type-entry');
 }
 const section=(name,label,run)=>{const s=el(parent,'section','nc-home-section');const h=el(s,'div','nc-home-section-head');el(h,'h2','',name);button(h,label,run,'nc-home-section-add');return el(s,'div','nc-home-folder-list');};
 const favorites=section(tr("收藏的文件夹"),tr("＋ 添加"),()=>this.plugin.workbench.customize('folders'));
 const folders=this.folders().filter(f=>this.plugin.settings.workbenchFolders.includes(f.absPath));
 for(const f of folders){const b=button(favorites,'',()=>block.goTo(f.absPath),'nc-home-folder-entry');setIcon(el(b,'span','nc-home-folder-icon'),'folder');el(b,'span','nc-home-entry-name',f.name);el(b,'span','nc-home-entry-count',String(f.totalNoteCount??f.directNotes.length));setIcon(el(b,'span','nc-home-entry-arrow'),'chevron-right');}
 if(!folders.length)el(favorites,'p','nc-home-empty',tr("还没有收藏的文件夹"));
 const filters=section(tr("筛选文件夹"),tr("＋ 新建"),()=>this.open(block));
 for(const p of await this.pages()){const row=el(filters,'div','nc-home-filter-entry');const b=button(row,'',()=>this.plugin.openNavigatorNote(p.path,leaf),'nc-home-filter-link');setIcon(el(b,'span','nc-home-folder-icon'),'folder-search');const text=el(b,'span','nc-home-entry-text');el(text,'strong','',p.name);el(text,'small','',p.invalid?tr("筛选条件格式有误"):this.filter.summary(p.filter));el(b,'span','nc-home-entry-count',p.invalid?'!':String(this.matching(scan,p.filter).length));const edit=button(row,'',()=>this.open(block,p),'nc-home-filter-edit');edit.setAttribute('aria-label',tr("编辑筛选 ")+p.name);setIcon(edit,'ellipsis');}
 if(!filters.children.length)el(filters,'p','nc-home-empty',tr("保存标签、状态等筛选条件，像文件夹一样打开"));
 const footer=el(parent,'div','nc-home-footer');const settings=button(footer,tr("导航设置"),()=>this.plugin.openPluginSettings(),'nc-home-footer-settings');setIcon(el(settings,'span','nc-home-footer-icon'),'settings');
 }
}
module.exports={SavedFilters};

return module.exports;
})();

const navigatorCardsExtension = (() => {
const module = { exports: {} };
const exports = module.exports;
"use strict";
const { tr, language, languages, languageNames, dateLabel, navigatorHeadings } = navigatorLocalization;

// Local extension of Auto Navigator Pages 0.1.3. The managed-page marker stays
// compatible so existing navigator pages can be displayed, updated and removed.
const { ItemView, MarkdownRenderChild, Modal, Notice, Setting, TFile, TFolder, setIcon, Platform, parseYaml, stringifyYaml } = require("obsidian");
const VIEW_TYPE = "navigator-cards-view";
const DEFAULTS = { showEmptyFolders: false, hideNavigatorFiles: true, hideAttachmentFolders: true, hideWebviewsFolders: true, visibleExtensions: ["md", "canvas", "pdf"], cardNavigation: true, navigatorAsHomepage: true, openFilesInBackground: false, folderLayout: "horizontal", iconSize: "medium", cardSize: "medium", skin: "soft", navigationWidth: 100, folderIconStyle: "flat", folderIconColorMode: "theme", folderIconColor: "#7e9caf", textSize: 100, mobileChrome: "floating", showItemMenuButton: true, itemColors: {}, colorFilter: "", sortBy: "name", sortDirection: "asc", updateDelay: 250 };
const MOBILE_CHROME_MODES = [["hidden", "始终隐藏"], ["visible", "始终显示"], ["floating", "浮动（跟随 Obsidian）"]];
const SKINS = [["paper", "纸页书架"], ["round", "轻盈圆角"], ["gallery", "无框画廊"], ["cabinet", "方格资料柜"], ["soft", "柔和圆润"], ["theme", "经典布局"]];
const COLOR_STYLES = [["theme", "跟随 Obsidian"], ["sage", "雾绿"], ["lavender", "柔紫"], ["sand", "暖纸"], ["blue", "雾蓝"]];
function normalizeAppearance(settings) {
  if (!SKINS.some(([value]) => value === settings.skin)) settings.skin = DEFAULTS.skin;
  // Legacy skins carried both shape and palette. Migrate only when no separate
  // palette was saved; subsequent shape changes never change the chosen color.
  if (!COLOR_STYLES.some(([value]) => value === settings.colorStyle))
    settings.colorStyle = settings.skin === "soft" ? "lavender" : settings.skin === "theme" ? "theme" : "sage";
}
function applyAppearance(container, settings) {
  container.classList.add("nc-appearance");
  container.dataset.ncSkin = settings.skin;
  container.dataset.ncColor = settings.colorStyle;
}
function deviceProfile(app, doc, platform = Platform || {}, nav = doc.defaultView.navigator) {
  const classes = doc.body.classList;
  const ua = nav.userAgent || "";
  const desktop = platform.isDesktopApp === true;
  const mobile = !desktop && !!(app.isMobile || platform.isMobileApp || platform.isMobile || classes.contains("is-mobile"));
  const ios = mobile && !!(platform.isIosApp || classes.contains("is-ios") || /iPad|iPhone|iPod/i.test(ua) || nav.platform === "MacIntel" && nav.maxTouchPoints > 1);
  const android = mobile && !!(platform.isAndroidApp || classes.contains("is-android") || /Android/i.test(ua));
  // iPadOS may present a Mac UA and use phone layout in Split View. Device
  // identity stays separate from the host's current available-screen layout.
  const ipad = ios && (/iPad/i.test(ua) || nav.platform === "MacIntel" && nav.maxTouchPoints > 1 || platform.isTablet || classes.contains("is-tablet"));
  const tablet = mobile && !!(ipad || platform.isTablet || classes.contains("is-tablet") || android && /Android/i.test(ua) && !/Mobile/i.test(ua));
  const os = ios ? "ios" : android ? "android" : mobile ? "mobile" : platform.isWin ? "windows" : platform.isLinux ? "linux" : platform.isMacOS ? "macos" : "desktop";
  const device = mobile ? ios ? ipad ? "ipad" : "iphone" : android ? tablet ? "android-tablet" : "android-phone" : tablet ? "tablet" : "phone" : "desktop";
  return { device, os, mobile, tablet };
}
function applyDeviceProfile(el, app) {
  const profile = deviceProfile(app, el.ownerDocument);
  el.dataset.ncDevice = profile.device;
  el.dataset.ncOs = profile.os;
  el.dataset.ncForm = profile.tablet ? "tablet" : profile.mobile ? "phone" : "desktop";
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
  container.style.setProperty("--nc-folder-color", settings.folderIconColorMode === "custom" ? settings.folderIconColor : "var(--interactive-accent)");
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
  const svg = add("svg", { viewBox: "0 0 64 64", class: "nc-folder-glyph", "data-style": style, "aria-hidden": "true", focusable: "false", fill: "none" }, parent);
  const draw = (d, attrs = {}) => add("path", { d, ...attrs }, svg);
  const body = "M5 20a7 7 0 0 1 7-7h12a6 6 0 0 1 4.5 2l4 4H52a7 7 0 0 1 7 7v21a7 7 0 0 1-7 7H12a7 7 0 0 1-7-7Z";
  const front = "M5 27a6 6 0 0 1 6-6h42a6 6 0 0 1 6 6v20a7 7 0 0 1-7 7H12a7 7 0 0 1-7-7Z";
  const gradient = stops => {
    const id = `nc-folder-shade-${++folderGlyphSequence}`;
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
function quickFilterChoices() {
  return [["all", tr("所有")], ["recent", tr("最近")], ["md", tr("MD 文件")], ["pdf", tr("PDF 文件")], ["canvas", tr("Canvas 文件")],
    ...Object.entries(COLORS).map(([color, info]) => [color, tr("{0}标记", [tr(info.label)])])];
}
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
  const lines = markdown.slice(0, 12000).replace(/^\uFEFF/, "")
    .replace(/^---\s*\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "")
    .split(/\r?\n/);
  const start = lines.findIndex(line => navigatorHeadings.has(line.trimEnd()));
  const text = (start < 0 ? lines : lines.slice(0, start)).join("\n")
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
  const dot = element(parent, "span", `nc-tag-dot nc-tag-${color}`);
  dot.style.backgroundColor = COLORS[color].value;
  dot.setAttribute("aria-label", tr("{0}标记", [tr(COLORS[color].label)]));
}
function cardColor(card, color) {
  if (!COLORS[color]) return;
  card.dataset.tag = color;
  card.style.setProperty("--nc-item-color", COLORS[color].value);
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
  return dateLabel(new Date(timestamp), { month: "short", day: "numeric" });
}

function element(parent, tag, className, text) {
  const el = parent.ownerDocument.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  parent.appendChild(el);
  return el;
}
function button(parent, label, icon, callback, className = "") {
  const el = element(parent, "button", `nc-button ${className}`.trim());
  el.type = "button";
  // Match native icon-button semantics: tablet text-button padding must not
  // squeeze the empty swatch or SVG inside a compact fixed-width control.
  if (/\bnc-(?:(?:icon|swatch)-button|quick-color)\b/.test(className)) el.classList.add("clickable-icon");
  el.setAttribute("aria-label", label);
  el.title = label;
  if (icon) setIcon(element(el, "span", "nc-button-icon"), icon);
  element(el, "span", "nc-button-label", label);
  el.addEventListener("click", event => {
    try { Promise.resolve(callback(event)).catch(error => new Notice(tr("操作失败：{0}", [error.message]))); }
    catch (error) { new Notice(tr("操作失败：{0}", [error.message])); }
  });
  return el;
}

function selectionRoots(items) {
  return items.filter(item => !items.some(parent => parent instanceof TFolder && parent !== item && item.path.startsWith(parent.path + "/")));
}

// HTML popovers allow a single row of actual color swatches on desktop and mobile.
function sheet(modal) {
  modal.modalEl.classList.add("nc-sheet");
  element(modal.modalEl,"div","nc-sheet-handle");
  const close=modal.modalEl.querySelector(".modal-close-button")||button(modal.modalEl,tr("关闭"),"x",()=>modal.close(),"nc-sheet-close");close.setAttribute("aria-label",tr("关闭"));
  close.querySelector(".nc-button-label")?.remove();
}
class CardsPopover {
  constructor(plugin, anchor, label, event = null) {
    plugin.popover?.close(false);
    this.plugin = plugin; this.anchor = anchor;
    this.doc = anchor?.ownerDocument || event?.target?.ownerDocument || document;
    this.backdrop=element(this.doc.body,"div","nc-sheet-backdrop");
    this.el = element(this.doc.body, "div", "nc-popover nc-sheet-popover");
    element(this.el,"div","nc-sheet-handle");const heading=element(this.el,"div","nc-sheet-heading");element(heading,"strong","",label);button(heading,tr("关闭"),"x",()=>this.close(true),"nc-sheet-close").querySelector(".nc-button-label")?.remove();
    applyAppearance(this.el, plugin.settings);
    applyDeviceProfile(this.el, plugin.app);
    this.el.setAttribute("role", "dialog"); this.el.setAttribute("aria-label", label);
    this.el.style.visibility = "hidden";
    this.event = event; plugin.popover = this;
  }
  pick(callback) { this.close(true); return callback(); }
  addItem(label, icon, selected, callback) {
    const item = button(this.el, label, icon, () => this.pick(callback), "nc-popover-item");
    if (selected !== null) item.setAttribute("aria-pressed", String(selected));
    if (selected) setIcon(element(item, "span", "nc-popover-check"), "check");
    return item;
  }
  separator() { element(this.el, "div", "nc-popover-separator"); }
  colors(selected, filter, callback) {
    const row = element(this.el, "div", "nc-swatch-row");
    row.setAttribute("role", "group"); row.setAttribute("aria-label", filter ? tr("颜色筛选") : tr("颜色标记"));
    for (const [color, info] of Object.entries(COLORS)) {
      const label = filter ? tr("{0}筛选", [tr(info.label)]) : tr("{0}标记", [tr(info.label)]);
      const swatch = button(row, label, null, () => this.pick(() => callback(selected === color ? "" : color)), "nc-swatch-button");
      swatch.removeAttribute("title"); swatch.querySelector(".nc-button-label").remove();
      swatch.setAttribute("aria-pressed", String(selected === color));
      const dot = element(swatch, "span", "nc-swatch");
      dot.style.backgroundColor = info.value;
      dot.setAttribute("aria-hidden", "true");
    }
    if (filter) {
      const all = button(row, tr("所有颜色标记"), null, () => this.pick(() => callback(selected === "all" ? "" : "all")), "nc-swatch-button");
      all.removeAttribute("title"); all.querySelector(".nc-button-label").remove();
      all.setAttribute("aria-pressed", String(selected === "all"));
      const dots = element(all, "span", "nc-swatch-all");
      for (const color of Object.keys(COLORS)) colorDot(dots, color);
    }
    const clear = button(row, filter ? tr("取消颜色筛选") : tr("清除颜色标记"), "x", () => this.pick(() => callback("")), "nc-swatch-button nc-swatch-clear");
    clear.removeAttribute("title"); clear.querySelector(".nc-button-label").remove();
  }
  show() {
    const win = this.doc.defaultView, rect = null;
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
      if(this.el.classList.contains("nc-sheet-popover"))return;
      if (this.el.contains(event.target)) return;
      const previous = scrollPositions.get(event.target), current = event.target === this.doc ? [win.scrollX, win.scrollY] : [event.target.scrollLeft || 0, event.target.scrollTop || 0];
      if (previous && previous[0] === current[0] && previous[1] === current[1]) return;
      this.close(false);
    };
    this.resize = () => {};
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
    this.backdrop?.remove();this.el.remove(); this.anchor?.setAttribute("aria-expanded", "false");
    if (this.plugin.popover === this) this.plugin.popover = null;
    if (restoreFocus && this.anchor?.isConnected) this.anchor.focus({ preventScroll: true });
  }
}

class DeletePagesModal extends Modal {
  constructor(plugin, files, resolve) {
    super(plugin.app); sheet(this);
    this.plugin = plugin;
    this.files = files;
    this.resolve = resolve;
    this.confirmed = false;
  }
  onOpen() {
    this.titleEl.textContent = tr("删除全部导航页");
    element(this.contentEl, "p", "", tr("将 {0} 篇由插件生成的导航页（含 Home）移到 Obsidian 的 .trash 回收站。", [this.files.length]));
    element(this.contentEl, "p", "", tr("导航页中的自写说明也会一并移入回收站。普通笔记和备份文件不会删除，自动生成会暂停。再次点击“生成导航页”可以重新建立导航。"));
    const list = element(this.contentEl, "div", "nc-delete-preview");
    for (const file of this.files) element(list, "div", "", file.path);
    const actions = element(this.contentEl, "div", "nc-modal-actions");
    button(actions, tr("取消"), null, () => this.close());
    button(actions, tr("移至回收站"), "trash-2", () => {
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
  constructor(app, resolve) { super(app); sheet(this); this.resolve = resolve; this.confirmed = false; }
  onOpen() {
    this.titleEl.textContent = tr("重新生成全部导航页");
    element(this.contentEl, "p", "", tr("重新生成会用当前模板替换所有托管导航页，包括你在目录说明中写的内容。仅更新目录链接时，请使用“更新导航页”。"));
    const actions = element(this.contentEl, "div", "nc-modal-actions");
    button(actions, tr("取消"), null, () => this.close());
    button(actions, tr("用模板重新生成"), "refresh-cw", () => { this.confirmed = true; this.close(); }, "mod-warning");
  }
  onClose() { this.contentEl.empty(); this.resolve(this.confirmed); }
}

function propertyText(value) {
  if (value === undefined || value === null) return "";
  return typeof value === "object" ? JSON.stringify(value) : String(value);
}

function editedValue(input, original) {
  if (input === propertyText(original)) return original;
  if (typeof original === "number" && input.trim() && Number.isFinite(Number(input))) return Number(input);
  if (typeof original === "boolean" && /^(true|false)$/.test(input)) return input === "true";
  if (Array.isArray(original) && !input.startsWith("[")) return input.split(/[,，]/).map(x => x.trim()).filter(Boolean);
  if (original && typeof original === "object") {
    try { return JSON.parse(input); }
    catch { throw new Error(tr("属性值格式无效，请检查：{0}", [input])); }
  }
  return input;
}

class CreationProperties {
  constructor(plugin, container, compact = false) {
    this.plugin = plugin;
    this.container = element(container, "div", "nc-creation-properties");
    this.compact=compact;
    if(!compact)element(this.container, "h3", "", tr("笔记属性"));
    this.fields = {};
    this.suggestions = {};
    this.rows = [];
    this.initial = {};
    this.keys = { tags:"tags", status:"status" };
    for (const [key, label] of [["tags", tr("标签")], ["status", tr("状态")]]) {
      const group=compact?element(this.container,"section","nc-creation-choice-group"):this.container;
      const field = element(group, "label", "nc-creation-field", label);
      const input = this.fields[key] = element(field, "input", "nc-create-input");
      input.placeholder = key === "tags" ? tr("输入标签，空格或逗号分隔") : tr("输入或选择状态");
      input.setAttribute("aria-label", label);
      this.suggestions[key] = element(group, "div", "nc-creation-suggestions");
      input.addEventListener("input", () => { this.suggest(key); this.preview(); });
    }
    this.templateFields = element(this.container, "div", "nc-template-fields");
    this.templateFields.hidden = true;
    let extraParent=this.container;
    if(compact){this.advanced=element(this.container,"details","nc-creation-advanced");const summary=element(this.advanced,"summary", "", tr("更多选项"));element(summary,"span","nc-creation-advanced-hint",tr("笔记属性"));extraParent=element(this.advanced,"div","nc-creation-advanced-body");this.extraParent=extraParent;}
    this.custom = element(extraParent, "div", "nc-creation-custom");
    button(extraParent, tr("添加属性"), "plus", () => this.addRow());
    let previewParent=this.container;
    if(compact){const preview=element(extraParent,"details","nc-creation-preview-details");element(preview,"summary","",tr("查看属性预览"));previewParent=preview;}
    this.previewEl = element(previewParent, "pre", "nc-creation-preview");
    this.preview();
    this.load().catch(() => {});
  }
  addRow() {
    const row = element(this.custom, "div", "nc-creation-property-row");
    const key = element(row, "input", "nc-create-input"), value = element(row, "input", "nc-create-input");
    key.placeholder = tr("属性名"); key.setAttribute("aria-label", tr("属性名"));
    value.placeholder = tr("属性值"); value.setAttribute("aria-label", tr("属性值"));
    const entry = { row, key, value }; this.rows.push(entry);
    for (const input of [key, value]) input.addEventListener("input", () => this.preview());
    button(row, tr("删除属性"), "x", () => { this.rows = this.rows.filter(x => x !== entry); row.remove(); this.preview(); });
    key.focus();
  }
  displayValue(key, value) {
    if (key === this.keys.tags && Array.isArray(value)) return value.join(" ");
    return propertyText(value);
  }
  fill(data) {
    this.initial = data;
    this.keys = {
      tags: Object.hasOwn(data,"tag") && !Object.hasOwn(data,"tags") ? "tag" : "tags",
      status: "status"
    };
    for (const [key,input] of Object.entries(this.fields)) {
      const name = this.keys[key];
      input.value = this.displayValue(name, data[name]);
      this.suggest(key);
    }
    this.templateInputs = new Map();
    this.templateFields.replaceChildren();
    const keys = Object.keys(data).filter(k => !Object.values(this.keys).includes(k));
    this.templateFields.hidden = !keys.length;
    for (const key of keys) {
      const field = element(this.templateFields, "div", "nc-creation-field");
      element(field, "span", "", key);
      const text = propertyText(data[key]);
      const input = element(field, text.includes("\n") ? "textarea" : "input", "nc-create-input");
      input.setAttribute("aria-label", key);
      input.value = text;
      input.addEventListener("input", () => this.preview());
      this.templateInputs.set(key, input);
      const remove = button(field, tr("删除属性"), "x", e => {
        e.preventDefault();
        field.remove(); this.templateInputs.delete(key); this.preview();
      }, "nc-template-remove");
      remove.querySelector(".nc-button-label").remove();
      remove.setAttribute("aria-label", tr("删除属性") + " " + key);
    }
    this.preview();
  }
  refreshVariables(data) {
    const inputs = new Map(this.templateInputs);
    for (const [key,input] of Object.entries(this.fields)) inputs.set(this.keys[key], input);
    for (const [key,input] of inputs) {
      if (input.value === this.displayValue(key, this.initial[key])) input.value = this.displayValue(key, data[key]);
    }
    this.initial = data;
    this.preview();
  }
  get() {
    const properties = Object.create(null);
    const tagKey = this.keys.tags;
    const current = this.fields.tags.value;
    if (Object.hasOwn(this.initial, tagKey) && current === this.displayValue(tagKey, this.initial[tagKey])) {
      properties[tagKey] = this.initial[tagKey];
    } else {
      const tags = [...new Set(current.split(/[\s,，]+/).map(x => x.replace(/^#+/, "")).filter(Boolean))];
      if (tags.some(tag => !/^[\p{L}\p{N}_/-]+$/u.test(tag) || /^\d+$/.test(tag))) throw new Error(tr("标签请使用文字、数字、下划线、短横线或 /，不能只有数字。"));
      if (tags.length) properties[tagKey] = tagKey === "tag" && tags.length === 1 && !Array.isArray(this.initial[tagKey]) ? tags[0] : tags;
    }
    const read = (name, input) => {
      const value = input.value;
      if (value === propertyText(this.initial[name]) && Object.hasOwn(this.initial, name)) properties[name] = this.initial[name];
      else if (value.trim()) properties[name] = editedValue(value.trim(), this.initial[name]);
    };
    read("status", this.fields.status);
    for (const [name,input] of this.templateInputs || []) read(name,input);
    for (const { key, value } of this.rows) {
      const name = key.value.trim();
      if (!name && !value.value.trim()) continue;
      if (!name || /[\r\n]/.test(name) || ["__proto__", "constructor", "prototype", "autoNavigatorPages"].includes(name)) throw new Error(tr("请输入有效的属性名。"));
      if (name in properties || ["tags", tagKey, "status"].includes(name)) throw new Error(tr("属性名重复，请合并后再创建。"));
      properties[name] = value.value.trim();
    }
    return properties;
  }
  preview() {
    try { const values = this.get(); this.previewEl.textContent = Object.keys(values).length ? `---\n${stringifyYaml(values).trimEnd()}\n---` : tr("未填写属性，直接创建笔记。"); }
    catch (error) { this.previewEl.textContent = error.message; }
  }
  async load() {
    this.values = { tags: new Map(), status: new Map() };
    const visible = this.plugin.workbench.visible(await this.plugin.scanVaultWithManagedFallback());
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
    const input = this.fields[key];
    const preset = key === "tags" && input.value === this.displayValue(this.keys.tags, this.initial[this.keys.tags]);
    const query = preset ? "" : (key === "tags" ? input.value.split(/[\s,，]+/).pop().replace(/^#/, "") : input.value).toLocaleLowerCase();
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
    super(plugin.app); sheet(this);
    this.plugin = plugin;
    this.kind = kind;
    this.folderPath = folderPath;
    this.leaf = leaf; this.now = now;
    this.creating = false;
  }
  destination() {
    const info = this.plugin.templates.core.stamp(this.now);
    const title = this.titleInput?.value.trim().replace(/\.md$/i,"").trim() || this.input?.value.trim().replace(/\.md$/i,"");
    const name = title || (this.kind === "quick" ? tr("速记") : tr("笔记")) + " " + info.date + " " + info.filenameTime;
    return (this.folderPath ? this.folderPath + "/" : "") + name + ".md";
  }
  refreshVariables() {
    if (this.titleInput && this.kind === "folder-note") {
      this.filenameHint.textContent = tr("文件名：{0}.md", [this.destination().split("/").pop().slice(0, -3)]);
    }
    if (this.loading || !this.source) return;
    try {
      this.properties.refreshVariables(this.plugin.templates.fields(this.source, this.destination(), this.now));
      this.errorEl.textContent = "";
    } catch (error) { this.errorEl.textContent = error.message; }
  }
  async selectTemplate(path) {
    const request = ++this.request;
    this.loading = true;
    this.createButton.disabled = true;
    this.errorEl.textContent = "";
    this.properties.container.inert = true;
    try {
      const source = path ? await this.plugin.templates.read(path) : "";
      if (request !== this.request) return;
      if (path === this.templatePath && source === this.source) return;
      const values = this.plugin.templates.fields(source, this.destination(), this.now);
      this.templatePath = path;
      this.source = source;
      this.properties.fill(values);
      if (this.picker) {
        this.pickerValue.textContent = path ? path.split("/").pop().replace(/\.md$/i,"") : tr("空白笔记");
        this.picker.title = path || this.pickerValue.textContent;
        this.picker.setAttribute("aria-label", tr("选择模板") + " · " + this.picker.title);
      }
    } catch (error) {
      if (request !== this.request) return;
      this.errorEl.textContent = error.message;
      if (this.picker) this.picker.hidden = false;
    } finally {
      if (request === this.request) {
        this.loading = false;
        this.properties.container.inert = false;
        this.createButton.disabled = this.templatePath === undefined;
      }
    }
  }
  onOpen() {
    const label = this.kind === "folder" ? tr("文件夹") : this.kind === "diary" ? tr("日记") : this.kind === "quick" ? tr("速记") : tr("笔记");
    this.titleEl.textContent = ["folder-note","note"].includes(this.kind) ? tr("新建笔记") : tr("新建{0}", [label]);
    this.modalEl.classList.add("nc-creation-modal");
    this.contentEl.classList.add("nc-creation-content");
    const compact = this.kind !== "folder";
    const canPick = ["note","folder-note","quick"].includes(this.kind);
    if (compact) this.modalEl.classList.add("nc-creation-light");
    applyAppearance(this.modalEl, this.plugin.settings);
    if (this.kind === "note" || this.kind === "folder" || this.kind === "folder-note") {
      const input = element(this.contentEl, "input", "nc-create-input nc-note-name");
      input.type = "text";
      input.placeholder = this.kind === "folder-note" ? tr("标题（选填）") : tr("输入{0}名称", [label]);
      input.setAttribute("aria-label", tr("{0}名称", [label]));
      input.addEventListener("keydown", event => {
        if (event.key === "Enter" && !event.isComposing) { event.preventDefault(); this.submit(); }
      });
      input.addEventListener("input", () => this.refreshVariables());
      if (this.kind === "folder-note") this.titleInput = input;
      else this.input = input;
    }
    const location = element(this.contentEl, "div", "nc-creation-location");
    this.location = element(location, "span", "setting-item-description", tr("位置：{0}", [this.folderPath || tr("根目录")]));
    button(location, tr("选择文件夹"), "folder-open", () => this.plugin.chooseCreationFolder(this.folderPath, path => {
      this.folderPath = path;
      this.location.textContent = tr("位置：{0}", [path || tr("根目录")]);
      this.refreshVariables();
    }));
    if (canPick) {
      this.picker = button(this.contentEl, tr("选择模板"), "file-text",
        () => this.plugin.workbench.pickTemplate(path => this.selectTemplate(path)), "nc-template-select");
      this.picker.hidden = !this.plugin.settings.showTemplatePicker;
      this.pickerValue = element(this.picker, "span", "nc-template-value");
      setIcon(element(this.picker, "span", "nc-button-icon"), "chevron-down");
    }
    if (compact) {
      this.properties = new CreationProperties(this.plugin, this.contentEl, true);
      this.filenameHint = element(this.contentEl, "p", "setting-item-description nc-creation-filename");
      if (this.kind === "diary") {
        this.filenameHint.textContent = tr("文件名：{0}.md", [this.plugin.creationDate(this.now)]);
        element(this.properties.extraParent, "p", "setting-item-description", tr("属性用于新日记；当天已有日记时直接打开，保留原有内容和属性。"));
      } else if (this.kind === "quick") {
        this.properties.advanced.querySelector(".nc-creation-advanced-hint").textContent = tr("标题 · 属性");
        const field = element(this.properties.extraParent, "label", "nc-creation-field", tr("标题（选填）"));
        this.titleInput = element(field, "input", "nc-create-input");
        this.titleInput.type = "text";
        this.filenameHint.textContent = tr("速记按日期和时间自动命名。");
        this.titleInput.addEventListener("input", () => {
          this.filenameHint.textContent = this.titleInput.value.trim() ? tr("文件名：{0}.md", [this.destination().split("/").pop().slice(0,-3)]) : tr("速记按日期和时间自动命名。");
          this.refreshVariables();
        });
        this.properties.extraParent.prepend(field);
      } else if (this.kind === "folder-note") {
        this.refreshVariables();
      }
    }
    this.errorEl = element(this.contentEl, "p", "nc-create-error");
    this.errorEl.setAttribute("role", "alert");
    const actions = element(compact ? this.modalEl : this.contentEl, "div", "nc-modal-actions");
    if (compact) actions.classList.add("nc-creation-light-footer");
    if (this.kind === "folder" || this.kind === "note") button(actions, tr("取消"), null, () => this.close());
    else actions.append(this.filenameHint);
    this.createButton = button(actions, tr("创建"), null, () => this.submit(), "mod-cta");
    this.request = 0;
    if (canPick) this.selectTemplate(this.plugin.templates.defaultPath(this.kind));
    this.modalEl.tabIndex = -1;
    this.modalEl.focus({ preventScroll: true });
  }
  async submit() {
    if (this.creating || this.loading || this.createButton.disabled) return;
    this.creating = true;
    this.createButton.disabled = true;
    this.errorEl.textContent = "";
    try {
      const properties = this.properties?.get() || {};
      const form = this.templatePath ? { source: this.source, initial: this.properties.initial } : null;
      if (this.kind === "diary") await this.plugin.workbench.diary(this.now, this.leaf, { folder: this.folderPath, properties });
      else if (this.kind === "quick" || this.kind === "folder-note") {
        await this.plugin.workbench.quickNote(this.leaf, this.now, {
          folder: this.folderPath, properties, title: this.titleInput.value, templatePath: this.templatePath, form, regular: this.kind === "folder-note"
        });
      } else {
        await this.plugin.createItem(this.kind, this.folderPath, this.input.value, properties, this.leaf, this.templatePath, this.now, form);
      }
      if (this.templatePath !== undefined) {
        // A settings failure must never invite a second creation of the same note.
        try { await this.plugin.templates.used(this.kind, this.templatePath); }
        catch (error) { new Notice(tr("设置未保存：{0}", [error.message])); }
      }
      this.close();
    } catch (error) {
      this.errorEl.textContent = error.message;
      if (this.picker && this.templatePath) this.picker.hidden = false;
    } finally {
      this.creating = false;
      this.createButton.disabled = false;
    }
  }
  onClose() { this.request++; this.contentEl.empty(); }
}

class DisplayOptionsModal extends Modal {
  constructor(plugin,sorting=false){super(plugin.app);this.plugin=plugin;this.sorting=sorting;this.draft=sorting?{sortBy:plugin.settings.sortBy,sortDirection:plugin.settings.sortDirection}:{folderLayout:plugin.settings.folderLayout,iconSize:plugin.settings.iconSize,cardSize:plugin.settings.cardSize};sheet(this);}
  onOpen(){
    this.modalEl.classList.add("nc-display-sheet");this.modalEl.setAttribute("role","dialog");this.modalEl.setAttribute("aria-label",this.sorting?tr("排序"):tr("显示方式"));this.titleEl.textContent=this.sorting?tr("排序"):tr("显示方式");this.contentEl.classList.add("nc-display-content");
    const group=(label,choices,key,icons=false)=>{const wrap=element(this.contentEl,"div","nc-display-group");if(!icons)element(wrap,"span","nc-display-caption",label);const options=element(wrap,"div",icons?"nc-display-tiles":"nc-display-segments");options.setAttribute("role","group");options.setAttribute("aria-label",label);const field=()=>typeof key==="function"?key():key;const update=()=>{for(const b of options.children)b.setAttribute("aria-pressed",String(this.draft[field()]===b.dataset.value));options.style.setProperty("--nc-selected-index",Math.max(0,choices.findIndex(([id])=>id===this.draft[field()])));};for(const [id,text,icon]of choices){const b=button(options,text,icons?icon:null,()=>{this.draft[field()]=id;update();if(field()==="folderLayout")this.updateSize();this.apply();});b.dataset.value=id;if(icons){const check=element(b,"span","nc-display-check");check.setAttribute("aria-hidden","true");setIcon(check,"check");}}update();return options;};
    if(!this.sorting){group(tr("布局"),[["horizontal",tr("图标"),"layout-grid"],["vertical",tr("列表"),"list"],["cards",tr("卡片"),"panels-top-left"]],"folderLayout",true);
    this.sizeOptions=group(tr("项目大小"),[["small",tr("小")],["medium",tr("中")],["large",tr("大")]],()=>this.draft.folderLayout==="cards"?"cardSize":"iconSize");}
    if(this.sorting){group(tr("排序"),[["modified",tr("修改时间")],["name",tr("名称")],["created",tr("创建时间")]],"sortBy");
    const row=element(this.contentEl,"label","nc-display-order");element(row,"span","",tr("新到旧"));this.descending=element(row,"input");this.descending.type="checkbox";this.descending.setAttribute("role","switch");this.descending.setAttribute("aria-label",tr("倒序 / 新到旧"));this.descending.checked=this.draft.sortDirection==="desc";this.descending.addEventListener("change",()=>{this.draft.sortDirection=this.descending.checked?"desc":"asc";this.apply();});}
    this.errorEl=element(this.contentEl,"p","nc-create-error");this.errorEl.setAttribute("role","alert");
    if(!this.sorting)this.updateSize();
  }
  apply(){
    Object.assign(this.plugin.settings,this.draft);
    this.plugin.scheduleViewRefresh();
    this.errorEl.textContent="";
    // Keep fast repeated choices in order; closing the sheet does not cancel saving.
    this.saveQueue=(this.saveQueue||Promise.resolve()).then(()=>this.plugin.saveSettings()).catch(error=>{this.errorEl.textContent=tr("保存失败：{0}", [error.message]);new Notice(tr("显示设置保存失败：{0}", [error.message]));});
  }
  updateSize(){const key=this.draft.folderLayout==="cards"?"cardSize":"iconSize";for(const b of this.sizeOptions.children)b.setAttribute("aria-pressed",String(b.dataset.value===this.draft[key]));this.sizeOptions.style.setProperty("--nc-selected-index",Math.max(0,["small","medium","large"].indexOf(this.draft[key])));}
  onClose(){this.contentEl.empty();}
}

function enhance(BasePlugin, core) {
  class RenameFolderModal extends Modal {
    constructor(plugin, folder) { super(plugin.app); sheet(this); this.plugin = plugin; this.folder = folder; this.renaming = false; }
    onOpen() {
      this.titleEl.textContent = tr("重命名文件夹");
      element(this.contentEl, "p", "setting-item-description", this.folder.path);
      this.input = element(this.contentEl, "input", "nc-create-input");
      this.input.type = "text"; this.input.value = this.folder.name;
      this.input.setAttribute("aria-label", tr("文件夹名称"));
      this.errorEl = element(this.contentEl, "p", "nc-create-error"); this.errorEl.setAttribute("role", "alert");
      const actions = element(this.contentEl, "div", "nc-modal-actions");
      button(actions, tr("取消"), null, () => this.close());
      this.renameButton = button(actions, tr("重命名"), "pencil", () => this.submit(), "mod-cta");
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
      super(plugin.app); sheet(this);
      this.plugin = plugin; this.items = Array.isArray(file) ? file : [file]; this.batch = Array.isArray(file);
      this.file = this.items[0]; this.operation = operation; this.block = block; this.targetPath = ""; this.moving = false;
    }
    onOpen() {
      const action = this.operation === "copy" ? tr("复制") : tr("移动");
      this.titleEl.textContent = this.operation === "choose" ? tr("选择创建位置") : this.batch ? tr("批量{0}", [action]) : this.file instanceof TFolder ? tr("移动文件夹") : tr("移动文件");
      this.modalEl.addClass("nc-file-action-modal");
      if (this.operation === "choose") this.modalEl.classList.add("nc-creation-destination");
      applyAppearance(this.modalEl, this.plugin.settings);
      applyFolderColor(this.modalEl, this.plugin.settings);
      if (this.operation !== "choose") element(this.contentEl, "p", "", this.batch ? tr("已选择 {0} 个项目", [this.items.length]) : this.file.path);
      this.search = element(this.contentEl, "input", "nc-create-input");
      this.search.type = "search"; this.search.placeholder = tr("搜索所有可见文件夹");
      this.search.setAttribute("aria-label", tr("搜索目标文件夹"));
      this.navigation = element(this.contentEl, "nav", "nc-picker-navigation");
      this.navigation.setAttribute("aria-label", tr("目标文件夹路径"));
      this.homeButton = button(this.navigation, tr("首页"), "home", () => this.openFolder(""));
      this.upButton = button(this.navigation, tr("上一级"), "arrow-up", () => this.openFolder(this.targetPath.split("/").slice(0, -1).join("/")));
      this.pathEl = element(this.navigation, "span", "nc-picker-path");
      this.list = element(this.contentEl, "div", "nc-folder-picker");
      this.targetEl = element(this.contentEl, "p", "setting-item-description");
      this.targetEl.setAttribute("aria-live", "polite");
      this.errorEl = element(this.contentEl, "p", "nc-create-error"); this.errorEl.setAttribute("role", "alert");
      const actions = element(this.contentEl, "div", "nc-modal-actions");
      this.cancelButton = button(actions, tr("取消"), null, () => this.close());
      this.moveButton = button(actions, tr("确认"), this.operation === "copy" ? "copy" : "folder-input", () => this.submit(), "mod-cta");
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
      this.pathEl.textContent = this.targetPath || tr("首页"); this.pathEl.title = this.targetPath || tr("库根目录");
      this.homeButton.disabled = this.moving;
      this.upButton.disabled = this.moving || !this.targetPath;
      this.search.disabled = this.cancelButton.disabled = this.moving;
      this.moveButton.disabled = this.moving || !valid || sameParent;
      this.targetEl.textContent = !valid ? tr("当前目标文件夹已不存在或已隐藏，请重新选择。")
        : `${this.operation === "choose" ? tr("创建位置") : this.operation === "copy" ? tr("复制到") : tr("移动到")}：${this.targetPath || tr("首页（库根目录）")}${sameParent ? tr("（所选项目已在此目录，请选择其他目录）") : ""}`;
      for (const folder of folders) {
        const path = folder.isRoot() ? "" : folder.path;
        if (!this.validFolder(folder)) continue;
        if (query ? !(path || tr("首页 根目录")).toLocaleLowerCase().includes(query) : folder.isRoot() || folder.parent !== current) continue;
        const label = query ? path || tr("首页（库根目录）") : folder.name;
        const row = button(this.list, label, "folder", () => this.openFolder(path), "nc-picker-folder");
        const icon = row.querySelector(".nc-button-icon"); icon.replaceChildren();
        folderGlyph(icon, this.plugin.settings.folderIconStyle);
        row.setAttribute("aria-label", tr("打开目标文件夹：{0}", [path || tr("根目录")]));
        row.title = path || tr("库根目录");
        setIcon(element(row, "span", "nc-picker-arrow"), "chevron-right");
        row.disabled = this.moving;
      }
      if (!this.list.children.length) element(this.list, "p", "setting-item-description", query ? tr("没有匹配的文件夹") : tr("此目录没有可选的子文件夹"));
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
    constructor(plugin, file, block) {
      super(plugin.app); sheet(this);
      this.plugin = plugin;
      this.file = file;
      this.block = block;
      this.items = block ? selectionRoots([...block.selectedItems]) : [];
      this.deleting = false;
    }
    onOpen() {
      this.titleEl.textContent = this.block ? tr("批量{0}", [tr("删除")]) : tr("删除文件");
      this.descriptionEl = element(this.contentEl, "p");
      this.updateDescription();
      this.errorEl = element(this.contentEl, "p", "nc-create-error"); this.errorEl.setAttribute("role", "alert");
      const actions = element(this.contentEl, "div", "nc-modal-actions");
      button(actions, tr("取消"), null, () => this.close());
      this.deleteButton = button(actions, tr("移至回收站"), "trash-2", () => this.submit(), "mod-warning");
    }
    updateDescription() {
      this.descriptionEl.textContent = this.block
        ? tr("将 {0} 项移入笔记库的 .trash 回收站。所选文件夹及其内容会一起移入。", [this.items.length])
        : tr("将 {0} 移入笔记库的 .trash 回收站。", [this.file.path]);
    }
    async submit() {
      if (this.deleting || this.deleteButton.disabled) return;
      this.deleting = true; this.deleteButton.disabled = true;
      this.errorEl.textContent = "";
      try {
        if (this.block) {
          await this.plugin.deleteSelection(this.items);
          this.block.endSelection();
        } else await this.plugin.deleteFile(this.file);
        this.close();
      } catch (error) {
        this.errorEl.textContent = error.message;
        if (this.block) {
          this.items = this.items.filter(item => this.app.vault.getAbstractFileByPath(item.path) === item);
          this.block.updateSelectionUI();
          this.updateDescription();
        }
      } finally {
        this.deleting = false;
        this.deleteButton.disabled = !!this.block && this.items.length === 0;
      }
    }
    onClose() { this.contentEl.empty(); }
  }

  class CardsSettings extends core.MOCNavigatorSettingTab {
    display() {
      super.display();
      const root = this.containerEl;
      const inherited = new Map([...root.querySelectorAll("[data-nc-setting]")].map(el => [el.dataset.ncSetting, el]));
      const templateEditor = root.querySelector(".auto-navigator-pages-template-editor");
      root.empty(); root.classList.add("nc-settings");
      applyDeviceProfile(root, this.app);
      element(root, "h2", "nc-settings-title", "Mobile Home");
      const tabs = element(root, "div", "nc-settings-tabs");
      tabs.setAttribute("role", "tablist"); tabs.setAttribute("aria-label", tr("设置分类"));
      const categories = [["home", tr("主页"), "home"], ["display", tr("显示"), "layout-grid"], ["filter", tr("筛选"), "filter"], ["automation", tr("自动化"), "refresh-cw"]];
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
        const tab = button(tabs, label, icon, () => select(id), "nc-settings-tab");
        tab.id = `nc-settings-tab-${instance}-${id}`; tab.setAttribute("role", "tab");
        const panel = element(root, "div", "nc-settings-panel");
        panel.id = `nc-settings-panel-${instance}-${id}`; panel.dataset.category = id;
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
        const section = element(panels.get(category), "section", "nc-settings-group");
        element(section, "h3", "nc-settings-group-title", title); return section;
      };
      const take = (key, parent) => {
        const item = inherited.get(key);
        if (!item) throw new Error(tr("缺少设置项：{0}", [key]));
        parent.appendChild(item); inherited.delete(key); return item;
      };
      const version = group("home", tr("插件版本"));
      new Setting(version).setName(tr("当前版本 {0}", [this.plugin.manifest.version]));
      const languageHelp = tr("更改后重新启用插件或重启 Obsidian 即可生效。");
      new Setting(version)
        .setName(tr("界面语言"))
        .setDesc(languageHelp)
        .addDropdown(dropdown => {
          dropdown.addOption("auto", tr("跟随 Obsidian"));
          for (const locale of languages) dropdown.addOption(locale, languageNames[locale]);
          dropdown.setValue(this.plugin.settings.interfaceLanguage).onChange(async value => {
            const previous = this.plugin.settings.interfaceLanguage;
            if (value === previous) return;
            dropdown.setDisabled(true);
            this.plugin.settings.interfaceLanguage = value;
            try {
              await this.plugin.saveSettings();
              new Notice(languageHelp);
            } catch (error) {
              this.plugin.settings.interfaceLanguage = previous;
              dropdown.setValue(previous);
              new Notice(tr("保存失败：{0}", [error.message]));
            } finally {
              dropdown.setDisabled(false);
            }
          });
        });
      const fundingUrl = this.plugin.manifest.fundingUrl;
      if (typeof fundingUrl === "string" && fundingUrl) {
        const support = new Setting(version).setName(tr("支持开发"));
        const link = element(support.controlEl, "a", "external-link nc-support-badge");
        link.href = fundingUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        const icon = element(link, "span", "nc-support-badge-icon");
        icon.setAttribute("aria-hidden", "true");
        setIcon(icon, "coffee");
        element(link, "span", "", "Buy Me a Coffee");
      }
      const home = group("home", tr("首页设置"));
      const initialize = take("initialize", home);
      initialize.querySelector(".setting-item-name").textContent = tr("初始化当前库");
      element(home, "p", "nc-settings-description", tr("笔记和文件夹在当前标签页打开；进入首页后清空该标签页的浏览历史。"));
      new Setting(home).setName(tr("打开Mobile Home")).setDesc(tr("从这里或左侧首页图标进入文件夹卡片。")).addButton(b => b.setButtonText(tr("打开导航")).setCta().onClick(() => this.plugin.openCards()));
      new Setting(home).setName(tr("使用导航页作为默认主页")).setDesc(tr("启动 Obsidian 和点击加号新建标签页时，打开导航首页。默认开启。")).addToggle(t => t.setValue(this.plugin.settings.navigatorAsHomepage).onChange(async value => {
        this.plugin.settings.navigatorAsHomepage = value;
        await this.plugin.saveSettings(); if (value) this.plugin.scheduleEmptyHomepage();
      }));
      take("homePath", home); take("homeFileName", home);
      take("ribbonIcon", home).querySelector(".setting-item-description").textContent = tr("在左侧工具栏显示首页入口，点击在当前标签页打开导航首页。");
      this.plugin.workbench.renderSettings(group("home", tr("工作台")), group("home", tr("笔记与模板")), this.closeSettings);
      const pages = group("home", tr("导航页管理"));
      take("navigatorPageTemplate", pages).querySelector(".setting-item-description").textContent = tr("用于创建插件托管的目录页。必须包含 {{navigator}}；插件只会更新自动导航区域。");
      pages.appendChild(templateEditor);
      const textarea = templateEditor.querySelector("textarea"); textarea.rows = 10; textarea.style.minHeight = "200px";
      take("rebuildAll", pages);
      new Setting(pages).setName(tr("删除全部导航页")).setDesc(tr("包含 Home 和孤立导航页。移至 .trash 后暂停自动生成，不删除普通笔记。")).addButton(b => b.setButtonText(tr("删除全部导航页…")).setWarning().onClick(() => this.plugin.deleteAllNavigatorPages()));
      const display = group("display", tr("卡片与文件列表"));
      new Setting(display).setName(tr("颜色风格")).setDesc(tr("独立选择雾绿、柔紫、暖纸、雾蓝或跟随 Obsidian；自动适配浅色与深色，不改变布局和卡片形状。")).addDropdown(d => {
        for (const [value, label] of COLOR_STYLES) d.addOption(value, tr(label));
        d.setValue(this.plugin.settings.colorStyle).onChange(value => this.plugin.setColorStyle(value));
      });
      new Setting(display).setName(tr("UI 风格")).setDesc(tr("选择圆角、方格、纸页或无框画廊等排版，与上方颜色风格自由组合。只影响插件的导航页面。")).addDropdown(d => {
        for (const [value, label] of SKINS) d.addOption(value, tr(label));
        d.setValue(this.plugin.settings.skin).onChange(value => this.plugin.setSkin(value));
      });
      new Setting(display).setName(tr("浏览视图")).setDesc(tr("选择图标、列表或首图加正文的卡片，也可在导航页的“显示”菜单切换。")).addDropdown(d => {
        for (const [layout, label] of VIEW_LAYOUTS) d.addOption(layout, tr(label));
        d.setValue(this.plugin.settings.folderLayout).onChange(value => this.plugin.setFolderLayout(value));
      });
      new Setting(display).setName(tr("显示文件和文件夹操作按钮")).setDesc(tr("在图标或预览缩略图右上角叠放竖向三点按钮，点击打开操作菜单。建议 iOS 和 iPad 开启此项，避免长按操作不便。")).addToggle(t => t.setValue(this.plugin.settings.showItemMenuButton).onChange(value => this.plugin.setItemMenuButton(value)));
      new Setting(display).setName(tr("图标视图大小")).setDesc(tr("手机小／中／大分别每行显示 4／3／2 个项目，也可在导航页的“显示”菜单调整；列表视图不受影响。")).addDropdown(d => {
        for (const [size, label] of ICON_SIZES) d.addOption(size, tr(label));
        d.setValue(this.plugin.settings.iconSize).onChange(value => this.plugin.setIconSize(value));
      });
      new Setting(display).setName(tr("卡片视图大小")).setDesc(tr("通常小、中、大显示约 6、10、14 行正文；方格资料柜采用单列条目，分别约 2、3、5 行。其余皮肤手机小／中为双列、大为单列；无框画廊的文字封面按比例裁切。")).addDropdown(d => {
        for (const [size, label] of ICON_SIZES) d.addOption(size, tr(label));
        d.setValue(this.plugin.settings.cardSize).onChange(value => this.plugin.setCardSize(value));
      });
      const widthSetting = new Setting(display).setName(tr("浏览区域宽度")).setDesc(tr("三种视图共用，默认铺满导航页。拖动滑条或点击按钮调整两侧留白。"));
      const widthControl = element(widthSetting.controlEl, "div", "nc-width-control");
      const widthSlider = element(widthControl, "input"); widthSlider.type = "range"; widthSlider.min = "60"; widthSlider.max = "100"; widthSlider.step = "5"; widthSlider.setAttribute("aria-label", tr("浏览区域宽度"));
      const widthValue = element(widthControl, "output"); widthValue.setAttribute("aria-live", "polite");
      const widthButtons = element(widthControl, "div", "nc-width-buttons");
      const updateWidth = value => { widthSlider.value = String(value); widthValue.textContent = `${value}%`; widthSlider.setAttribute("aria-valuetext", `${value}%`); };
      const saveWidth = async value => { updateWidth(value); await this.plugin.setNavigationWidth(value); };
      button(widthButtons, tr("窄一点"), null, () => saveWidth(Math.max(60, Number(widthSlider.value) - 5)));
      button(widthButtons, tr("宽一点"), null, () => saveWidth(Math.min(100, Number(widthSlider.value) + 5)));
      button(widthButtons, tr("铺满"), null, () => saveWidth(100)); updateWidth(this.plugin.settings.navigationWidth);
      widthSlider.addEventListener("input", () => saveWidth(Number(widthSlider.value)).catch(error => new Notice(tr("宽度未保存：{0}", [error.message]))));
      const textSetting = new Setting(display).setName(tr("文字大小")).setDesc(tr("拖动滑条或点击刻度，调整名称、日期、预览和工具栏文字。三种视图均生效，默认 100%。"));
      const textControl = element(textSetting.controlEl, "div", "nc-text-size-control");
      const textValue = element(textControl, "output", "nc-text-size-value");
      textValue.setAttribute("aria-live", "polite");
      const slider = element(textControl, "input", "nc-text-size-slider");
      slider.type = "range"; slider.min = "80"; slider.max = "150"; slider.step = "10";
      slider.value = String(this.plugin.settings.textSize); slider.setAttribute("aria-label", tr("文字大小"));
      const ticks = element(textControl, "div", "nc-text-size-ticks");
      ticks.setAttribute("role", "group"); ticks.setAttribute("aria-label", tr("文字大小刻度"));
      const textPreview = element(textControl, "div", "nc-text-size-preview");
      textPreview.setAttribute("aria-label", tr("文字大小实时预览"));
      element(textPreview, "div", "nc-text-preview-title", tr("我的笔记 · Reading Notes"));
      element(textPreview, "div", "nc-text-preview-meta", tr("10月3日 · 12 项"));
      element(textPreview, "div", "nc-text-preview-body", tr("记录想法，整理知识，随时回顾。"));
      const updateTextSize = value => {
        slider.value = String(value); slider.setAttribute("aria-valuetext", `${value}%`);
        textValue.textContent = `${value}%`;
        textPreview.style.setProperty("--nc-text-scale", String(value / 100));
        for (const tick of ticks.children) tick.setAttribute("aria-pressed", String(Number(tick.dataset.size) === value));
      };
      for (let size = 80; size <= 150; size += 10) {
        const tick = button(ticks, String(size), null, () => {
          updateTextSize(size); return this.plugin.setTextSize(size);
        }, "nc-text-size-tick");
        tick.dataset.size = String(size); tick.setAttribute("aria-label", tr("文字大小：{0}%", [size]));
      }
      updateTextSize(this.plugin.settings.textSize);
      slider.addEventListener("input", () => {
        const value = Number(slider.value); updateTextSize(value);
        this.plugin.setTextSize(value).catch(error => new Notice(tr("文字大小保存失败：{0}", [error.message])));
      });
      new Setting(display).setName(tr("显示文件夹导航 Markdown")).setDesc(tr("在文件列表中显示各文件夹的导航页；关闭则隐藏，包括主页导航文件。")).addToggle(t => t.setValue(!this.plugin.settings.hideNavigatorFiles).onChange(async value => {
        this.plugin.settings.hideNavigatorFiles = !value; this.plugin.updateHiddenFileStyles(); await this.plugin.saveSettings();
      }));
      take("pinMocToTop", display);
      const folderIcons = group("display", tr("文件夹图标"));
      folderIcons.classList.add("nc-folder-icon-settings");
      element(folderIcons, "p", "nc-settings-description", tr("选择喜欢的风格，图标和列表视图均生效。所有样式使用相同尺寸，预览与导航页同步。红黄蓝标记颜色仍优先显示。"));
      const palette = new Setting(folderIcons).setName(tr("图标颜色"));
      const gallery = element(folderIcons, "div", "nc-folder-style-gallery");
      gallery.setAttribute("role", "group"); gallery.setAttribute("aria-label", tr("文件夹图标样式"));
      const custom = element(palette.controlEl, "div", "nc-folder-custom-color");
      const colorInput = element(custom, "input", "nc-folder-color-input");
      colorInput.type = "color"; colorInput.setAttribute("aria-label", tr("文件夹颜色"));
      const colorValue = element(custom, "output", "nc-folder-color-value");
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
      palette.addDropdown(d => d.addOption("theme", tr("跟随主题色")).addOption("custom", tr("自定义颜色"))
        .setValue(this.plugin.settings.folderIconColorMode).onChange(mode => changeFolderAppearance({ mode })));
      // Keep the native color picker beside its mode selector in both layouts.
      palette.controlEl.appendChild(custom);
      colorInput.addEventListener("input", () => changeFolderAppearance({ color: colorInput.value }).catch(error => new Notice(tr("图标颜色保存失败：{0}", [error.message]))));
      for (const [style, labelKey] of FOLDER_ICON_STYLES) {
        const label = tr(labelKey);
        const choice = button(gallery, label, null, () => changeFolderAppearance({ style }), "nc-folder-style-choice");
        choice.dataset.style = style; choice.setAttribute("aria-label", tr("文件夹图标：{0}", [label]));
        const preview = element(choice, "span", "nc-folder-style-preview"); folderGlyph(preview, style);
        choice.prepend(preview);
        const check = element(choice, "span", "nc-folder-style-check"); check.setAttribute("aria-hidden", "true"); setIcon(check, "check");
      }
      refreshFolderChoices();
      const types = group("filter", tr("文件类型")); take("visibleExtensions", types);
      const hidden = group("filter", tr("隐藏文件夹"));
      new Setting(hidden).setName(tr("显示 0 项文件夹")).setDesc(tr("关闭后隐藏没有可浏览文件的目录；包含子目录中的文件，按当前文件类型和隐藏规则计数。")).addToggle(t => t.setValue(this.plugin.settings.showEmptyFolders !== false).onChange(async value => {
        this.plugin.settings.showEmptyFolders = value; await this.plugin.saveSettings(); this.plugin.scheduleViewRefresh();
      }));
      new Setting(hidden).setName(tr("隐藏附件文件夹")).setDesc(tr("自动隐藏任意层级的 attachments、Attachments、attachment 和 attenments 文件夹及其中的内容。默认开启。")).addToggle(t => t.setValue(this.plugin.settings.hideAttachmentFolders).onChange(async value => {
        this.plugin.settings.hideAttachmentFolders = value; await this.plugin.saveSettings(); this.plugin.scheduleNavigationSettingsRefresh();
      }));
      new Setting(hidden).setName(tr("隐藏 webviews 文件夹")).setDesc(tr("自动隐藏任意层级的 webviews 工具数据目录及其中的内容，名称不区分大小写。默认开启。")).addToggle(t => t.setValue(this.plugin.settings.hideWebviewsFolders).onChange(async value => {
        this.plugin.settings.hideWebviewsFolders = value; await this.plugin.saveSettings(); this.plugin.scheduleNavigationSettingsRefresh();
      }));
      const excludes = group("filter", tr("自定义排除"));
      for (const key of ["excludedFolders", "excludedFolderNames", "excludedFileNames"]) take(key, excludes);
      const update = group("automation", tr("导航自动更新")); take("autoRebuild", update);
      new Setting(update).setName(tr("实时更新等待时间")).setDesc(tr("文件变化后合并更新。默认 250 毫秒；连续操作会排队，避免同时写入。")).addDropdown(d => d.addOption("100", tr("100 毫秒")).addOption("250", tr("250 毫秒")).addOption("500", tr("500 毫秒")).addOption("1000", tr("1 秒")).setValue(String(this.plugin.settings.updateDelay)).onChange(async value => {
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
        el.classList.remove("nc-fallback-navigation");
      }
      containerEl.classList.add("nc-md-cards");
    }
    get selectionMode() { return this.selectionState.mode; }
    set selectionMode(value) { this.selectionState.mode = value; }
    onload() {
      this.cardLifecycleActive = true;
      this.plugin.cardElements.add(this.contentEl);
      this.plugin.cardBlocks.add(this);
      this.ready = this.render().catch(error => new Notice(tr("导航显示失败：{0}", [error.message])));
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
      this.workbenchMobileCleanup?.();
      // Native Markdown can reuse this section after temporarily unloading it.
      // Leave its greeting in the statistics section while dropping listeners.
      this.homeWidgetsCleanup?.(false);
      this.workbenchClockCleanup?.();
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
    bindWorkbenchMobileLayout(page, header) {
      const preview = this.previewEl, doc = page.ownerDocument, win = doc.defaultView;
      if (!preview) return;
      let host = null;
      const sync = () => {
        if (!page.isConnected) return;
        const profile = deviceProfile(this.app, doc);
        const phone = profile.mobile && !profile.tablet;
        preview.classList.toggle("nc-workbench-phone", phone);
        if (phone && !host) {
          // Keep native reading margins from squeezing the header. The host
          // stays in normal scroll flow and leaves the viewport with the page.
          host = element(preview, "div", "nc-mobile-workbench-header nc-workbench-header-surface");
          preview.insertBefore(host, preview.firstChild);
          host.style.setProperty("--nc-text-scale", String(this.plugin.settings.textSize / 100));
          applyDeviceProfile(host, this.app);
          host.appendChild(header);
        } else if (!phone && host) {
          page.insertBefore(header, page.firstChild); host.remove(); host = null;
        }
      };
      this.mobileWorkbenchHeader = header;
      sync();
      const observer = win.ResizeObserver ? new win.ResizeObserver(sync) : null;
      observer?.observe(preview);
      win.addEventListener("resize", sync);
      win.addEventListener("orientationchange", sync);
      this.workbenchMobileCleanup = () => {
        observer?.disconnect();
        win.removeEventListener("resize", sync);
        win.removeEventListener("orientationchange", sync);
        if (host) { page.insertBefore(header, page.firstChild); host.remove(); }
        preview.classList.remove("nc-workbench-phone");
        this.mobileWorkbenchHeader = null;
        this.workbenchMobileCleanup = null;
      };
    }
    pageTitle() {
      if(this.folderPath)return this.folderPath.split("/").filter(Boolean).at(-1);
      return ({ folders:tr("所有文件夹"),filtered:this.filterPage?.name||tr("筛选文件夹"), notes: tr("所有文件"), calendar: tr("日历"), reading: tr("继续阅读"), tasks: tr("待办清单"), tags: tr("标签漫游"), search: tr("搜索"), favorites: tr("收藏"), all: tr("文件"), recent: tr("最近"), md: tr("MD 笔记"), pdf: tr("PDF 文档"), canvas: "Canvas", tagged: tr("颜色标记"), red: tr("红色标记"), yellow: tr("黄色标记"), blue: tr("蓝色标记") })[this.navigationView] || tr("首页");
    }
    async renderDesktopShell(page,header,quickBar,content,scan,searchRow,actions) {
      page.classList.add('nc-desktop-page');page.style.width='100%';
      const main=element(page,'main','nc-desktop-main');main.append(header,quickBar,this.selectionBar,content);
      header.querySelector('.nc-directory-title')?.remove();header.querySelector('.nc-home-heading')?.remove();
      const title=element(header,'div','nc-desktop-title');element(title,'h1','',this.pageTitle());element(title,'p','',this.folderPath?this.folderPath:this.navigationView==='filtered'?tr("按已保存的条件查看笔记"):this.navigationView?tr("浏览与整理你的资料"):tr("浏览文件、收藏与已保存的筛选文件夹"));header.prepend(title);if(this.folderPath)title.querySelector('p').remove();
      const categories=element(header,'nav','nc-desktop-categories');categories.setAttribute('aria-label',tr("文件分类"));
      for(const [view,label]of [['home',tr("首页")],['notes',tr("所有文件")],['favorites',tr("收藏")],['md','MD'],['pdf','PDF'],['canvas','Canvas']]){const b=button(categories,label,null,()=>view==='home'?this.goTo(''):this.plugin.workbench.openView(view,this.navigationLeaf),'nc-desktop-category');b.setAttribute('aria-current',view==='home'?!this.folderPath&&!this.navigationView?'page':'false':this.navigationView===view?'page':'false');}
      button(categories,tr("导航设置"),'settings',()=>this.plugin.openPluginSettings(),'nc-desktop-preferences');
      const top=header.querySelector('.nc-topbar');header.insertBefore(categories,top);const crumbs=top.querySelector('.nc-breadcrumbs');if(crumbs)header.insertBefore(crumbs,title);
      top.classList.remove('nc-browser-pathbar');top.replaceChildren(searchRow,actions);
      this.searchOpen=true;searchRow.hidden=false;searchRow.querySelector('button')?.remove();
      const input=searchRow.querySelector('input');input.placeholder=this.folderPath?tr("搜索当前文件夹"):this.navigationView==='filtered'?tr("搜索筛选结果"):tr("搜索全部文件");input.setAttribute('aria-label',input.placeholder);setIcon(element(searchRow,'span','nc-desktop-search-icon'),'search');
      actions.querySelector('.nc-search-toggle')?.remove();actions.querySelector('.nc-display-button')?.remove();
      const layouts=element(actions,'div','nc-desktop-views');layouts.setAttribute('role','group');layouts.setAttribute('aria-label',tr("显示方式"));actions.prepend(layouts);
      for(const [id,labelKey,icon]of VIEW_LAYOUTS){const label=tr(labelKey);const b=button(layouts,label,icon,()=>this.plugin.setFolderLayout(id),'nc-desktop-view');b.querySelector('.nc-button-label').remove();b.setAttribute('aria-pressed',String(this.plugin.settings.folderLayout===id));b.title=label;}
      button(actions,tr("显示设置"),'sliders-horizontal',event=>this.plugin.showDisplayMenu(event.currentTarget),'nc-desktop-display-settings');
      const sort=actions.querySelector('.nc-sort-button');sort.hidden=false;element(sort,'span','nc-button-label',tr("排序"));
      const home=!this.folderPath&&!this.navigationView;
      if(!home)button(actions,tr("新建文件夹"),'folder-plus',()=>this.plugin.showCreation('folder',this.folderPath,this.navigationLeaf),'nc-desktop-new-folder');
      else button(actions,tr("新建日记"),'calendar-days',()=>this.plugin.showCreation('diary',null,this.navigationLeaf),'nc-desktop-new-folder');
      if (home) button(actions, tr("新建笔记"), "file-plus", () => this.plugin.showCreation("folder-note","",this.navigationLeaf), "nc-desktop-new-note");
      button(actions,home?tr("新建速记"):tr("新建笔记"),'plus',()=>this.plugin.showCreation(home?'quick':'folder-note',home?null:this.folderPath,this.navigationLeaf),'nc-desktop-create');
      if(this.navigationView==='filtered'&&this.filterPage)button(actions,tr("编辑筛选"),'ellipsis',()=>this.plugin.savedFilters.open(this,this.filterPage),'nc-desktop-edit-filter');
    }
    async renderDesktopHome(content,scan,node,query) {
      // Use the same entries, saved pages and actions as the phone homepage.
      // Only desktop CSS changes their arrangement.
      await this.plugin.savedFilters.renderHome(this,content,scan);
    }
    bindBottomNav(page) {
      const preview=this.previewEl, doc=page.ownerDocument, win=doc.defaultView;
      const profile=deviceProfile(this.app,doc);
      if (!preview || !profile.mobile || profile.tablet) return;
      const leaf=this.plugin.leafForElement(this.contentEl);
      if (!leaf) return;
      // Mount outside Markdown's transformed/scrolling ancestors. The native
      // navbar rectangle is the anchor, including its floating translation.
      const home=!this.folderPath&&!this.navigationView;
      const menu=element(doc.body,"div","nc-creation-menu");menu.hidden=true;
      menu.setAttribute("role","group");menu.setAttribute("aria-label",tr("新建快捷操作"));menu.id=`nc-create-${Math.random().toString(36).slice(2)}`;
      const backdrop=button(doc.body,tr("收起新建菜单"),null,()=>setOpen(false),"nc-creation-menu-backdrop");backdrop.hidden=true;
      const create=button(doc.body,tr("新建"),"plus",()=>setOpen(menu.hidden),"nc-note-fab");
      create.querySelector(".nc-button-label").remove();create.title=tr("新建");create.setAttribute("aria-expanded","false");create.setAttribute("aria-controls",menu.id);
      const setOpen=open=>{menu.hidden=!open;backdrop.hidden=!open;create.classList.toggle("nc-fab-expanded",open);create.setAttribute("aria-expanded",String(open));create.setAttribute("aria-label",open?tr("收起新建菜单"):tr("新建"));create.title=open?tr("收起新建菜单"):tr("新建");if(open)track();};
      const choices=home?[["diary",tr("新建日记"),"calendar-days"],["quick",tr("新建速记"),"notebook-pen"],["folder-note",tr("新建笔记"),"file-plus"]]:[["folder",tr("新建文件夹"),"folder-plus"],["folder-note",tr("新建笔记"),"file-plus"]];
      for(const [kind,label,icon] of choices)button(menu,label,icon,()=>{setOpen(false);this.plugin.showCreation(kind,home?null:this.folderPath,leaf);},"nc-creation-menu-item");
      const escape=event=>{if(event.key==="Escape"&&!menu.hidden){event.preventDefault();setOpen(false);create.focus({preventScroll:true});}};
      doc.addEventListener("keydown",escape);
      const homeTitle=element(doc.body,"h2","nc-native-home-title",this.pageTitle());if(homeTitle)homeTitle.hidden=true;
      let frame=null,until=0,disposed=false,trackedBar=null,gesture=null,swiping=false;
      const hideFloating=()=>{create.hidden=true;setOpen(false);homeTitle.hidden=true;};
      const drawerVisible=()=>[...doc.querySelectorAll('.workspace-drawer')].some(el=>{
        if(el.classList.contains('mod-left')&&this.app.workspace.leftSplit?.collapsed===false||el.classList.contains('mod-right')&&this.app.workspace.rightSplit?.collapsed===false)return true;
        const r=el.getBoundingClientRect(),style=win.getComputedStyle(el);
        return style.display!=="none"&&style.visibility!=="hidden"&&r.width>0&&r.height>0&&r.right>0&&r.left<win.innerWidth;
      });
      const set=(key,value)=>{if(create.style.getPropertyValue(key)!==value)create.style.setProperty(key,value);};
      const sync=()=>{
        const r=preview.getBoundingClientRect();
        create.hidden=!preview.isConnected||r.width===0||r.height===0||win.getComputedStyle(preview).display==="none"||this.app.workspace.activeLeaf!==leaf||swiping||drawerVisible();
        if(create.hidden){setOpen(false);if(homeTitle)homeTitle.hidden=true;return;}
        const height=win.innerHeight, width=win.innerWidth;
        // Reserve space within plugin content only; never style native chrome.
        const nativeHeader=leaf.view.containerEl?.querySelector('.view-header');
        const h=nativeHeader?.getBoundingClientRect();
        const nativeHome=!!homeTitle&&deviceProfile(this.app,doc).mobile&&h?.width>0&&h?.height>0&&win.getComputedStyle(nativeHeader).display!=="none";
        page.classList.toggle("nc-native-home",home&&!!nativeHome);page.classList.toggle("nc-native-folder",!home&&!!nativeHome);
        if(homeTitle){homeTitle.hidden=!nativeHome;homeTitle.style.left=`${h?.left+h?.width/2}px`;homeTitle.style.top=`${h?.top+h?.height/2}px`;}

        // Obsidian's floating header already reserves padding inside the
        // reading view. Only compensate for overlap left at the content start,
        // not at the outer preview edge; keep the calculation scroll-stable.
        const contentTop=page.getBoundingClientRect().top+preview.scrollTop;
        const gap=h&&h.width>0&&h.height>0&&win.getComputedStyle(nativeHeader).display!=='none'?Math.max(0,h.bottom-contentTop):0;
        const topGap=`${Math.min(gap,160)}px`;if(page.style.getPropertyValue("--nc-native-header-gap")!==topGap)page.style.setProperty("--nc-native-header-gap",topGap);
        const bar=[...doc.querySelectorAll(".mobile-navbar")].find(el=>{const b=el.getBoundingClientRect(),c=win.getComputedStyle(el);return b.width>0&&b.height>0&&b.top<height&&b.bottom>0&&c.display!=="none"&&c.visibility!=="hidden"&&Number(c.opacity)>0;});
        const observedBar=bar||doc.querySelector(".mobile-navbar");
        if(observedBar!==trackedBar) {
          if(trackedBar)resize?.unobserve(trackedBar);
          changes.disconnect();changes.observe(doc.body,{attributes:true,attributeFilter:["class","style"]});
          if(observedBar){resize?.observe(observedBar);changes.observe(observedBar,{attributes:true,childList:true,subtree:true,attributeFilter:["class","style"]});}
          if(nativeHeader)changes.observe(nativeHeader,{attributes:true,childList:true,subtree:true,attributeFilter:["class","style"]});
          trackedBar=observedBar;
        }
        const rect=bar?.getBoundingClientRect();
        set("bottom",rect?`${Math.max(12,height-rect.top+12)}px`:"max(16px, env(safe-area-inset-bottom, 0px))");
        set("right",rect?`${Math.max(16,width-rect.right+8)}px`:"max(16px, env(safe-area-inset-right, 0px))");
        const fabRect=create.getBoundingClientRect();menu.style.bottom=`${height-fabRect.top+14}px`;menu.style.right=`${width-fabRect.right}px`;
      };
      const tick=()=>{frame=null;if(disposed)return;sync();if(win.performance.now()<until)frame=win.requestAnimationFrame(tick);};
      const track=()=>{until=win.performance.now()+600;if(frame===null)frame=win.requestAnimationFrame(tick);};
      const resize=win.ResizeObserver?new win.ResizeObserver(track):null;resize?.observe(preview);
      const changes=new win.MutationObserver(track);changes.observe(doc.body,{attributes:true,attributeFilter:["class","style"]});
      // Drawer transforms change on each swipe frame, before layout-change fires.
      // Observe separately so navbar re-anchoring cannot disconnect this guard.
      const drawers=new win.MutationObserver(()=>{sync();track();});
      for(const drawer of doc.querySelectorAll('.workspace-drawer'))drawers.observe(drawer,{attributes:true,attributeFilter:["class","style"]});
      const touchStart=event=>{
        const t=event.touches[0];
        if(event.touches.length!==1||!t||!preview.contains(event.target))return;
        gesture={x:t.clientX,y:t.clientY};swiping=t.clientX<=24||t.clientX>=win.innerWidth-24;
        if(swiping)hideFloating();
      };
      const touchMove=event=>{
        const t=event.touches[0];if(!gesture||!t)return;
        const dx=Math.abs(t.clientX-gesture.x),dy=Math.abs(t.clientY-gesture.y);
        if(dx>8&&dx>dy){swiping=true;hideFloating();}
      };
      const touchEnd=()=>{gesture=null;swiping=false;sync();track();};
      doc.addEventListener("touchstart",touchStart,{capture:true,passive:true});
      doc.addEventListener("touchmove",touchMove,{capture:true,passive:true});
      doc.addEventListener("touchend",touchEnd,true);doc.addEventListener("touchcancel",touchEnd,true);
      const nativeTop=leaf.view.containerEl?.querySelector(".view-header");if(nativeTop){changes.observe(nativeTop,{attributes:true,childList:true,subtree:true,attributeFilter:["class","style"]});resize?.observe(nativeTop);}
      doc.addEventListener("scroll",track,true);win.addEventListener("resize",track);win.visualViewport?.addEventListener("resize",track);
      const layout=this.app.workspace.on("layout-change",track),active=this.app.workspace.on("active-leaf-change",track);
      sync();track();
      this.bottomNavCleanup=()=>{disposed=true;if(frame!==null)win.cancelAnimationFrame(frame);resize?.disconnect();changes.disconnect();drawers.disconnect();doc.removeEventListener("touchstart",touchStart,true);doc.removeEventListener("touchmove",touchMove,true);doc.removeEventListener("touchend",touchEnd,true);doc.removeEventListener("touchcancel",touchEnd,true);doc.removeEventListener("scroll",track,true);win.removeEventListener("resize",track);win.visualViewport?.removeEventListener("resize",track);this.app.workspace.offref(layout);this.app.workspace.offref(active);doc.removeEventListener("keydown",escape);create.remove();menu.remove();backdrop.remove();homeTitle?.remove();page.classList.remove("nc-native-home","nc-native-folder");this.bottomNavCleanup=null;};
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
      const rows = [...this.contentEl.querySelectorAll(".nc-note-row,.nc-folder-shell")];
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
        const anchor = [...this.contentEl.querySelectorAll(".nc-note-row,.nc-folder-shell")].find(row => row.dataset.path === saved.anchorPath);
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
      if (path && path === this.folderPath) return;
      if (!path) { this.homeBrowse = false; this.query = ""; this.quickFilter = "all"; this.plugin.homeStates.delete(this.plugin.leafForElement(this.contentEl)); }
      if (this.plugin.settings.colorFilter) await this.plugin.setColorFilter("");
      const ancestor = !!path && this.folderPath.startsWith(`${path}/`);
      return this.plugin.openCards(path, false, this.plugin.leafForElement(this.contentEl), ancestor);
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
        const group = element(content, "section", "nc-recent-group");
        element(group, "h2", "nc-recent-heading", tr(title));
        this.renderItems(group, { ...node, childFolders: [], directNotes: notes }, query);
        groups++;
      });
      if (!groups) this.renderItems(content, { ...node, childFolders: [], directNotes: [] }, query);
    }
    renderBreadcrumbs(page) {
      this.breadcrumbObserver?.disconnect();
      const parts = this.folderPath.split("/").filter(Boolean);
      if (this.navigationView && !parts.length) {
        const crumbs = element(page, "nav", "nc-breadcrumbs"); crumbs.setAttribute("aria-label", tr("分类导航"));
        button(crumbs, tr("首页"), "chevron-left", () => this.goTo(""), "nc-breadcrumb"); element(crumbs, "span", "nc-breadcrumb-divider", "/");
        element(crumbs, "span", "nc-view-title", this.pageTitle());
        return;
      }
      if (!parts.length) return;
      const breadcrumbs = element(page, "nav", "nc-breadcrumbs");
      breadcrumbs.setAttribute("aria-label", tr("文件夹路径"));
      const home = button(breadcrumbs, tr("返回首页"), null, () => this.goTo(""), "nc-breadcrumb");
      home.querySelector(".nc-button-label").textContent = tr("首页");
      const collapsedDivider = element(breadcrumbs, "span", "nc-breadcrumb-divider", "/");
      let hiddenCount = 0;
      const collapsed = button(breadcrumbs, tr("展开上级目录"), null, event => {
        const menu = new CardsPopover(this.plugin, event.currentTarget, tr("上级目录"));
        parts.slice(0, hiddenCount).forEach((part, index) => {
          const item = menu.addItem(part, "folder", null, () => this.goTo(parts.slice(0, index + 1).join("/")));
          item.title = parts.slice(0, index + 1).join("/");
        });
        menu.show();
      }, "nc-breadcrumb nc-breadcrumb-overflow");
      collapsed.querySelector(".nc-button-label").textContent = "…";
      collapsed.hidden = collapsedDivider.hidden = true;
      const entries = parts.map((part, index) => {
        const divider = element(breadcrumbs, "span", "nc-breadcrumb-divider", "/");
        const path = parts.slice(0, index + 1).join("/");
        const item = button(breadcrumbs, part, null, () => this.goTo(path), "nc-breadcrumb");
        item.dataset.path = path;
        const chars = Array.from(part);
        item.querySelector(".nc-button-label").textContent = chars.length > 12 ? chars.slice(0, 11).join("") + "…" : part;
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
      if (this.navigationPositionCleanup) {
        this.captureNavigationPosition();
        // Refreshing layout or sorting keeps the viewport, rather than following
        // an item that may move to the end of the newly ordered list.
        const host=this.scrollHost();
        if(host)this.navigationState={...this.navigationState,top:host.scrollTop,anchorPath:null,offset:0};
      }
      this.navigationPositionCleanup?.();
      const version = ++this.renderVersion;
      let scan;
      try { scan = await this.plugin.scanVaultWithManagedFallback(); }
      catch (error) {
        if (version !== this.renderVersion) return;
        this.contentEl.empty();
        element(this.contentEl, "p", "", tr("读取文件夹失败：{0}", [error.message]));
        return;
      }
      if (version !== this.renderVersion) return;
      let node = core.findFolderByPath(scan.root, this.folderPath);
      if (!node) { this.folderPath = ""; node = scan.root; }
      if (node.isRoot) node = { ...node, directNotes: scan.rootNotes };
      if (this.lastColorFilter !== this.plugin.settings.colorFilter) {
        this.quickFilter = this.plugin.settings.colorFilter === "all" ? "tagged" : this.plugin.settings.colorFilter || "all";
        this.lastColorFilter = this.plugin.settings.colorFilter;
      }
      const root = this.contentEl;
      const previousSearch = this.mobileWorkbenchHeader?.querySelector(".nc-search") || root.querySelector(".nc-search");
      const restoreFocus = previousSearch && root.ownerDocument.activeElement === previousSearch;
      const selection = restoreFocus ? [previousSearch.selectionStart, previousSearch.selectionEnd] : null;
      this.searchViewportCleanup?.();
      this.bottomNavCleanup?.();
      this.workbenchMobileCleanup?.();
      this.homeWidgetsCleanup?.();
      this.workbenchClockCleanup?.();
      this.previewEl = root.closest(".markdown-preview-view");
      this.previewEl?.classList.add("nc-card-document");
      if (this.previewEl) applyAppearance(this.previewEl, this.plugin.settings);
      this.plugin.updateMobileChrome();
      this.clearItemGestures();
      this.clearFilePreviews();
      root.empty();
      if(this.navigationView === "filtered") this.filterPage=await this.plugin.savedFilters.read(this.sourcePath);
      const isWorkbench = !this.navigationView && this.folderPath === "" && this.plugin.settings.workbenchEnabled;
      const utilityView = ["calendar","reading","tasks","tags"].includes(this.navigationView);
      root.classList.toggle("nc-workbench-shell", isWorkbench);
      this.previewEl?.classList.toggle("nc-workbench-document", isWorkbench);
      const page = element(root, "div", `nc-page nc-size-${this.plugin.settings.iconSize} nc-card-size-${this.plugin.settings.cardSize}${isWorkbench ? " nc-workbench-page" : ""}`);
      const profile = applyDeviceProfile(page, this.app);
      const desktop = !profile.mobile || profile.tablet;
      page.dataset.ncHomeLayout = profile.tablet || !profile.mobile ? "landscape" : "mobile";
      if (isWorkbench) page.classList.add("nc-fixed-home");
      if (utilityView) page.classList.add("nc-utility-page");
      applyAppearance(page, this.plugin.settings);
      applyFolderColor(page, this.plugin.settings);
      page.style.setProperty("--nc-text-scale", String(this.plugin.settings.textSize / 100));
      page.style.width = isWorkbench ? "100%" : `${this.plugin.settings.navigationWidth}%`;
      const header = element(page, "div", "nc-floating-header");
      if(this.folderPath||this.navigationView)element(header,"h2","nc-directory-title",this.pageTitle());
      const top = element(header, "div", "nc-topbar");
      top.setAttribute("role", "toolbar"); top.setAttribute("aria-label", tr("导航工具栏"));
      const heading = element(top, "div", "nc-home-heading");
      if (isWorkbench) element(heading,"h2","nc-compact-home-title",tr("首页"));
      else button(heading, tr("首页"), "chevron-left", () => this.goTo(""), "nc-breadcrumb nc-home-button");
      const actions = element(top, "div", "nc-top-actions");
      const searchToggle = button(actions, tr("搜索"), "search", () => toggleSearch(!this.searchOpen), "nc-icon-button nc-search-toggle");
      const currentView = VIEW_LAYOUTS.find(([id]) => id === this.plugin.settings.folderLayout);
      const display = button(actions, tr("显示方式"), "layout-grid",
        event => this.plugin.showDisplayMenu(event.currentTarget), "nc-icon-button nc-display-button");
      display.querySelector(".nc-button-label").remove();
      display.setAttribute("aria-haspopup", "dialog");
      const order = this.plugin.settings.sortBy === "name"
        ? (this.plugin.settings.sortDirection === "asc" ? "A → Z" : "Z → A")
        : (this.plugin.settings.sortDirection === "desc" ? tr("新 → 旧") : tr("旧 → 新"));
      display.title = tr(currentView[1]);
      const settings = button(actions, tr("排序"), "arrow-down-wide-narrow", event => this.plugin.showDisplayMenu(event.currentTarget,true), "nc-icon-button nc-sort-button");settings.querySelector(".nc-button-label").remove();settings.title=`${tr(SORT_LABELS[this.plugin.settings.sortBy])} · ${order}`;
      settings.setAttribute("aria-haspopup", "dialog");
      this.renderBreadcrumbs(page);
      const breadcrumbs = page.querySelector(":scope > .nc-breadcrumbs");
      if (!isWorkbench && breadcrumbs) {
        top.classList.add("nc-browser-pathbar");
        top.replaceChildren(breadcrumbs, actions);
      }
      if (this.navigationView === "filtered" && this.filterPage) {
        const context = element(header, "div", "nc-filter-context", tr("筛选：{0}", [this.plugin.savedFilters.filter.summary(this.filterPage.filter)]));
        context.setAttribute("aria-label", tr("当前筛选条件"));
      }
      const searchRow = element(header, "div", "nc-search-row");
      searchRow.setAttribute("role", "search"); searchRow.setAttribute("aria-label", tr("导航搜索"));
      searchRow.hidden = !this.searchOpen;
      searchToggle.setAttribute("aria-expanded", String(this.searchOpen));
      const search = element(searchRow, "input", "nc-search");
      search.type = "search";
      search.placeholder = tr("搜索");
      search.setAttribute("aria-label", search.placeholder);
      search.value = this.query;
      button(searchRow, tr("关闭搜索"), "x", () => toggleSearch(false), "nc-icon-button");
      const quickBar = element(page, "div", "nc-quick-filters");
      quickBar.setAttribute("role", "group"); quickBar.setAttribute("aria-label", tr("快捷筛选"));
      const quickButtons = quickFilterChoices().map(([value, label]) => {
        const choice = button(quickBar, label, null, () => chooseFilter(value), `nc-quick-filter${COLORS[value] ? " nc-quick-color" : ""}`);
        choice.dataset.filter = value;
        if (COLORS[value]) {
          choice.querySelector(".nc-button-label").remove();
          const dot = element(choice, "span", "nc-quick-dot");
          dot.style.backgroundColor = COLORS[value].value;
          dot.setAttribute("aria-hidden", "true");
        }
        choice.setAttribute("aria-pressed", String(this.quickFilter === value));
        return choice;
      });
      searchToggle.hidden=true;
      if (isWorkbench) { display.hidden=true;settings.hidden=true; }
      if (utilityView) { searchToggle.hidden=true; display.hidden=true; searchRow.hidden=true; for (const item of actions.querySelectorAll(".nc-create-folder-button,.nc-create-note-button")) item.hidden=true; }
      const countLine=element(header,"div","nc-directory-count");
      const content = element(page, "div", "nc-browser-content");
      this.renderSelectionBar(page, content);
      if(desktop)await this.renderDesktopShell(page,header,quickBar,content,scan,searchRow,actions);
      const refresh = async () => {
        const filterVersion = ++this.filterVersion, now = Date.now();
        if (this.homeState) for (const key of ["query", "quickFilter", "searchOpen", "homeBrowse"]) this.homeState[key] = this[key];
        const query = this.query.trim().toLocaleLowerCase();
        const dashboard = !this.navigationView && this.folderPath === "" && this.plugin.settings.workbenchEnabled && !this.homeBrowse && this.quickFilter === "all" && !query;
        let selected = this.filteredNode(scan, node, now);
        if(desktop&&!this.folderPath&&!this.navigationView)selected={...selected,directNotes:this.plugin.workbench.visible(scan).notes};
        this.plugin.lastFilterScan=scan;
        countLine.hidden=!desktop||dashboard;
        countLine.textContent=tr("{0} 篇 · {1} 个文件夹", [selected.directNotes.length, selected.childFolders.length]);
        if(this.navigationView === "folders")selected={...node,childFolders:node.childFolders.filter(f=>f.absPath!=="_Mobile Navigator"),directNotes:[]};
        if(this.navigationView === "filtered"){if(!this.filterPage)throw new Error(tr("筛选页面格式无效"));selected={...node,childFolders:[],directNotes:this.plugin.savedFilters.matching(scan,this.filterPage.filter)};quickBar.hidden=true;}
        if(this.navigationView === "filtered")countLine.textContent=tr("{0} 篇", [selected.directNotes.length]);
        if(desktop)countLine.textContent=tr("{0} 项 · {1} 文件夹", [selected.directNotes.filter(f=>!query||this.noteTitle(f).toLocaleLowerCase().includes(query)).length, selected.childFolders.filter(f=>!query||f.name.toLocaleLowerCase().includes(query)).length]);
        if (this.plugin.settings.sortBy === "created") {
          await Promise.all(selected.childFolders.map(async folder => { folder.createdTime = await this.plugin.folderCreationTime(folder.absPath); }));
        }
        const dashboardModel = ["reading","tasks","tags"].includes(this.navigationView) ? await this.plugin.workbench.prepare(scan) : null;
        if (!dashboard && !utilityView) await this.plugin.prepareNotePreviews(selected.directNotes.filter(file => !query || this.noteTitle(file).toLocaleLowerCase().includes(query)));
        if (version !== this.renderVersion || filterVersion !== this.filterVersion) return;
        this.clearItemGestures();
      this.clearFilePreviews();
        this.clearCardLayouts();
        this.selectableItems.clear();
        this.homeWidgetsCleanup?.();
        content.replaceChildren();
        if(desktop)content.classList.toggle("nc-folder-home",dashboard);
        quickBar.hidden = true;
        if (utilityView) {
          quickBar.hidden = true;
          if(this.navigationView === "calendar") this.plugin.workbench.calendar.render(this,content,this.plugin.workbench.visible(scan).notes);
          else this.plugin.workbench.widgets.renderCollection(this,content,dashboardModel.widgets,this.navigationView);
        } else if (this.navigationView === "favorites") {
          quickBar.hidden = true; await this.plugin.workbench.renderFavorites(this,content,scan,query,filterVersion);
        } else if (dashboard) {
          this.workbenchCreateNote = () => this.plugin.showCreation("note","",this.plugin.leafForElement(this.contentEl));
          if(desktop)await this.renderDesktopHome(content,scan,node,query);else await this.plugin.savedFilters.renderHome(this,content,scan);
        } else {
          let browser = content;
          if (!desktop && this.plugin.settings.skin === "cabinet") {
            const split = element(content, "div", "nc-cabinet-browser");
            const sidebar = element(split, "nav", "nc-cabinet-sidebar"); sidebar.setAttribute("aria-label", tr("目录快捷导航"));
            element(sidebar, "span", "nc-cabinet-caption", tr("目录"));
            button(sidebar, tr("首页"), "home", () => this.goTo(""), "nc-cabinet-directory");
            if (this.folderPath) {
              const parent = this.folderPath.includes("/") ? this.folderPath.slice(0, this.folderPath.lastIndexOf("/")) : "";
              button(sidebar, tr("上级目录"), "corner-left-up", () => this.goTo(parent), "nc-cabinet-directory");
            }
            for (const folder of node.childFolders.slice(0, 30)) {
              const item = button(sidebar, folder.name, "folder", () => this.goTo(folder.absPath), "nc-cabinet-directory"); item.title = folder.absPath;
            }
            browser = element(split, "div", "nc-cabinet-main");
          }
          this.renderFilteredItems(browser, selected, query, now);
        }
        if (version !== this.renderVersion || filterVersion !== this.filterVersion) return;
        this.updateSelectionUI();
        this.notifySizeChange();
      };
      const toggleSearch = open => {
        this.searchOpen = open; if (this.homeState) this.homeState.searchOpen = open; searchRow.hidden = !open;
        searchToggle.setAttribute("aria-expanded", String(open));
        this.notifySizeChange();
        if (open) search.focus({ preventScroll: true });
        else { search.blur(); this.query = search.value = ""; searchToggle.focus({ preventScroll: true }); return refresh(); }
      };
      const chooseFilter = async value => {
        if (this.navigationView && !["notes","search","favorites"].includes(this.navigationView) && value !== this.navigationView) return this.plugin.workbench.openView(value, this.plugin.leafForElement(this.contentEl));
        this.quickFilter = value;
        for (const choice of quickButtons) choice.setAttribute("aria-pressed", String(choice.dataset.filter === value));
        const color = COLORS[value] ? value : "";
        if (this.plugin.settings.colorFilter !== color) {
          this.plugin.settings.colorFilter = this.lastColorFilter = color;
          await this.plugin.saveSettings();
        }
        await refresh();
      };
      search.addEventListener("input", () => { this.query = search.value; refresh().catch(error => new Notice(tr("搜索失败：{0}", [error.message]))); });
      search.addEventListener("keydown", event => {
        if (event.key === "Escape") { event.preventDefault(); if(desktop){this.query=search.value="";refresh().catch(error=>new Notice(tr("搜索失败：{0}", [error.message])));}else toggleSearch(false).catch(error => new Notice(tr("搜索失败：{0}", [error.message]))); }
      });
      // The fixed home owns its greeting and library summary as one section.
      // Keep its header inside that section on phones as well as wide panes.
      this.bindSearchViewport(search);
      await refresh();
      if (version !== this.renderVersion) return;
      if (restoreFocus && this.searchOpen) {
        search.focus({ preventScroll: true });
        if (selection?.[0] !== null) search.setSelectionRange(...selection);
      }
      if (this.navigationView === "search" && this.searchOpen && !restoreFocus) search.focus({preventScroll:true});
      this.bindBottomNav(page);
      this.notifySizeChange();
      this.bindNavigationPosition();
    }
    renderSelectionBar(page, before) {
      this.selectionBar = element(page, "div", "nc-selection-bar");
      page.insertBefore(this.selectionBar, before);
      this.selectionBar.setAttribute("role", "toolbar"); this.selectionBar.setAttribute("aria-label", tr("批量操作"));
      this.selectionCount = element(this.selectionBar, "span", "nc-selection-count");
      this.selectionCount.setAttribute("aria-live", "polite");
      button(this.selectionBar, tr("全选"), null, () => {
        for (const item of this.selectableItems.values()) this.selectedItems.add(item);
        this.updateSelectionUI();
      });
      this.moveSelection = button(this.selectionBar, tr("移动"), null, () => this.openSelectionTransfer("move"));
      this.copySelection = button(this.selectionBar, tr("复制"), null, () => this.openSelectionTransfer("copy"));
      this.trashSelection = button(this.selectionBar, tr("删除"), null, () => {
        if (this.selectedItems.size) new DeleteFileModal(this.plugin, null, this).open();
      });
      button(this.selectionBar, tr("取消"), null, () => this.endSelection());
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
      card.classList.add("nc-selectable"); card.dataset.path = item.path; card.dataset.selectionLabel = label;
      this.selectableItems.set(item.path, item);
      const mark = element(card, "span", "nc-select-mark"); mark.setAttribute("aria-hidden", "true"); setIcon(mark, "check");
      card.addEventListener("keydown", event => {
        if (this.selectionMode && event.key === " ") { event.preventDefault(); event.stopPropagation(); this.toggleSelection(item); }
      });
    }
    updateSelectionUI() {
      for (const item of this.selectedItems) if (this.app.vault.getAbstractFileByPath(item.path) !== item) this.selectedItems.delete(item);
      if (this.selectionBar) {
        this.selectionBar.hidden = !this.selectionMode;
        this.selectionCount.textContent = tr("已选 {0} 项", [this.selectedItems.size]);
        this.trashSelection.disabled = this.copySelection.disabled = this.moveSelection.disabled = this.selectedItems.size === 0;
      }
      for (const card of this.contentEl.querySelectorAll(".nc-selectable")) {
        const selected = this.selectedItems.has(this.selectableItems.get(card.dataset.path));
        card.classList.toggle("nc-selection-active", this.selectionMode); card.classList.toggle("nc-selected", this.selectionMode && selected);
        if (this.selectionMode) {
          card.setAttribute("role", "checkbox"); card.setAttribute("aria-checked", String(selected));
          card.setAttribute("aria-label", tr("选择{0}", [card.dataset.selectionLabel]));
        } else {
          card.removeAttribute("role"); card.removeAttribute("aria-checked");
          card.setAttribute("aria-label", tr("打开{0}", [card.dataset.selectionLabel]));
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
      parent.classList.add("nc-has-item-menu");
      if (parent.querySelector(".nc-note-preview")) parent.classList.add("nc-item-menu-preview");
      // Keep the control beside the card link so tapping never opens the item
      // or starts the card's long-press gesture.
      const more = button(parent, tr("{0}操作", [label]), "ellipsis-vertical", event => {
        event.preventDefault(); event.stopPropagation();
        openMenu(event, event.currentTarget);
      }, "nc-icon-button nc-item-more");
      more.setAttribute("aria-haspopup", "dialog");
      more.setAttribute("aria-expanded", "false");
      more.addEventListener("pointerdown", event => event.stopPropagation());
      more.addEventListener("contextmenu", event => {
        event.preventDefault(); event.stopPropagation();
      });
    }
    clearFilePreviews() { for (const cleanup of this.filePreviewCleanups || []) cleanup(); this.filePreviewCleanups=[]; }
    bindFilePreview(card,file,iconView,cardView) {
      const cover=element(card,"span",iconView?"nc-note-preview nc-file-preview":cardView?"nc-card-cover nc-file-preview":"nc-list-images nc-file-preview");
      cover.classList.add(`nc-file-${file.extension}`);cover.setAttribute("aria-hidden","true");cover.dataset.count="1";
      if(iconView||cardView)card.insertBefore(cover,card.firstChild);
      const placeholder=element(cover,"span","nc-file-placeholder",file.extension.toUpperCase());
      const image=element(cover,"img",cardView?"nc-card-image":iconView?"nc-file-image":"nc-list-image");image.alt="";image.hidden=true;image.decoding="async";image.draggable=false;
      const summary=card.querySelector('.nc-card-summary,.nc-list-summary') || (iconView && file.extension==='pdf' ? element(card.querySelector('.nc-note-text'),'span','nc-note-meta') : null),initial=this.plugin.filePreviewService.entry(file);
      if(iconView&&summary)card.querySelector('.nc-note-title')?.after(summary);
      if(summary){if(summary.classList.contains('nc-gallery-text-cover')){summary.classList.remove('nc-gallery-text-cover');card.querySelector('.nc-note-title')?.after(summary);}summary.textContent=initial.text;}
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
          const card = row.querySelector(".nc-note-card,.nc-folder-card"), height = card?.getBoundingClientRect().height;
          if (!height) continue;
          const span = `span ${Math.ceil((height + gap) / (unit + gap))}`;
          if (row.style.gridRowEnd !== span) { row.style.gridRowEnd = span; changed = true; }
        }
        if (changed) this.notifySizeChange();
      };
      const schedule = () => { if (!disposed && frame === null) frame = win.requestAnimationFrame(sync); };
      const observer = win.ResizeObserver ? new win.ResizeObserver(schedule) : null;
      observer?.observe(items);
      for (const card of items.querySelectorAll(".nc-note-card,.nc-folder-card")) observer?.observe(card);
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
        ? element(parent, "div", `nc-items nc-folder-grid nc-note-list${iconView ? " nc-note-grid" : ""} nc-layout-${layout}`) : null;
      if (folders.length) {
        folders.forEach(folder => {
          const shell = element(items, "div", "nc-folder-shell");
          shell.dataset.path = folder.absPath;
          const card = element(shell, "a", "nc-folder-card");
          card.title = folder.absPath;
          cardColor(card, this.plugin.itemColor(folder.absPath));
          const path = core.mocPathForNode(folder);
          card.setAttribute("href", path);
          card.dataset.href = path;
          card.setAttribute("aria-label", tr("打开文件夹：{0}", [folder.name]));
          const icon = element(card, "span", "nc-folder-icon");
          folderGlyph(icon, this.plugin.settings.folderIconStyle);
          const info = element(card, "span", "nc-folder-info");
          const title = element(info, "span", "nc-folder-title");
          colorDot(title, this.plugin.itemColor(folder.absPath));
          element(title, "span", "", folder.name);
          if (this.plugin.settings.colorFilter) element(info, "span", "nc-item-path", folder.absPath);
          element(info, "span", "nc-folder-meta", tr("{0} 项{1}", [folder.fileStats.fileCount, folder.fileStats.latestModified ? " · " + monthDay(folder.fileStats.latestModified) : ""]));
          const folderItem = this.app.vault.getAbstractFileByPath(folder.absPath);
          this.bindSelectable(card, folderItem, tr("文件夹：{0}", [folder.name]));
          const openMenu = (event, anchor) => this.plugin.showFileMenu(this.app.vault.getAbstractFileByPath(path), event, anchor, true, folder.absPath, this);
          this.bindItemMenu(card, openMenu);
          this.addItemMenuButton(shell, tr("文件夹：{0}", [folder.name]), openMenu);
          card.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();
            if (this.selectionMode) { this.toggleSelection(folderItem); return; }
            this.goTo(folder.absPath).catch(error => new Notice(tr("打开导航失败：{0}", [error.message])));
          });
        });
      }
      if (notes.length) {
        notes.forEach(file => {
          const row = element(items, "div", "nc-note-row"); row.dataset.path = file.path;if(file.extension === "pdf")row.classList.add("nc-note-pdf");
          const card = element(row, "a", "nc-note-card");
          card.title = file.path;
          cardColor(card, this.plugin.itemColor(file.path));
          card.setAttribute("href", file.path);
          card.dataset.href = file.path;
          if (cardView) card.setAttribute("aria-label", tr("打开笔记：{0}", [this.noteTitle(file)]));
          if (presentation) setIcon(element(card, "span", "nc-wb-note-icon"), presentation === "workbench-pinned" ? "pin" : "file-text");
          if (iconView && file.extension === "md") {
            const preview = element(card, "span", "nc-note-preview");
            preview.setAttribute("aria-hidden", "true");
            element(preview, "span", "nc-preview-text", this.plugin.notePreviews.get(file.path)?.text || tr("暂无正文"));
          } else if (iconView) setIcon(element(card, "span", "nc-note-icon"), "file");
          if (cardView) {
            const target = this.plugin.notePreviews.get(file.path)?.images?.[0];
            const src = target ? imageSource(this.app, file, target) : ["png", "jpg", "jpeg", "webp", "gif", "svg", "avif", "bmp"].includes(file.extension.toLowerCase()) ? this.app.vault.getResourcePath(file) : null;
            if (src) {
              const cover = element(card, "span", "nc-card-cover"); cover.setAttribute("aria-hidden", "true");
              const image = element(cover, "img", "nc-card-image"); image.alt = ""; image.loading = "lazy"; image.decoding = "async"; image.draggable = false;
              image.addEventListener("error", () => {
                cover.remove(); row.classList.add("nc-card-no-image");
                if (this.plugin.settings.skin === "gallery") {
                  const summary = card.querySelector(".nc-card-summary"), title = card.querySelector(".nc-note-title");
                  if (summary && title) { summary.classList.add("nc-gallery-text-cover"); title.parentElement.insertBefore(summary, title); }
                }
                this.notifySizeChange();
              }, { once: true });
              image.src = src;
            } else row.classList.add("nc-card-no-image");
          }
          const text = element(card, "span", "nc-note-text");
          const title = element(text, "span", "nc-note-title");
          colorDot(title, this.plugin.itemColor(file.path));
          element(title, "span", "", this.noteTitle(file));
          if (!iconView && presentation !== "workbench-pinned") {
            const summary = element(text, "span", cardView ? "nc-card-summary" : "nc-list-summary", file.extension === "md" ? (cardView ? cardBodyPreview(this.plugin.notePreviews.get(file.path)?.cardText, this.noteTitle(file)) : this.plugin.notePreviews.get(file.path)?.text) || tr("暂无正文") : tr("{0} 文件", [file.extension.toUpperCase()]));
            if (cardView && this.plugin.settings.skin === "gallery" && !card.querySelector(".nc-card-cover")) {
              summary.classList.add("nc-gallery-text-cover"); text.insertBefore(summary, title);
            }
          }
          if (this.plugin.settings.colorFilter || cardView || file.extension === "pdf") element(text, "span", "nc-item-path", file.path);
          if (presentation === "workbench-recent" && file.stat?.mtime) {
            const meta = element(text, "span", "nc-note-meta"), date = new Date(file.stat.mtime), pad = n => String(n).padStart(2, "0");
            element(meta, "span", "nc-wb-desktop-date", tr("{0}年{1}月{2}日 {3}:{4}", [date.getFullYear(), date.getMonth() + 1, date.getDate(), pad(date.getHours()), pad(date.getMinutes())]));
            element(meta, "span", "nc-wb-mobile-date", monthDay(file.stat.mtime));
          } else if (presentation !== "workbench-pinned" && file.extension !== "pdf") element(text, "span", "nc-note-meta", `${iconView ? file.extension.toUpperCase() : ""}${file.stat?.mtime ? (iconView ? " · " : "") + monthDay(file.stat.mtime) : ""}`);
          if (!iconView && !cardView && presentation !== "workbench-pinned" && file.extension === "md") {
            const sources = [];
            for (const target of this.plugin.notePreviews.get(file.path)?.images || []) {
              const src = imageSource(this.app, file, target);
              if (src) sources.push(src);
              if (sources.length === 3) break;
            }
            if (sources.length) {
              const gallery = element(card, "span", "nc-list-images");
              gallery.dataset.count = String(sources.length); gallery.setAttribute("aria-hidden", "true");
              for (const src of sources) {
                const image = element(gallery, "img", "nc-list-image");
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
            card.querySelector(".nc-note-icon")?.remove();row.classList.remove("nc-card-no-image");this.bindFilePreview(card,file,iconView,cardView);
          }
          if (iconView) setIcon(element(card, "span", "nc-note-arrow"), "chevron-right");
          this.bindSelectable(card, file, tr("文件：{0}", [file.name]));
          const openMenu = (event, anchor) => this.plugin.showFileMenu(file, event, anchor, false, file.path, this);
          this.bindItemMenu(card, openMenu);
          this.addItemMenuButton(row, tr("文件：{0}", [file.name]), openMenu);
          card.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();
            if (this.selectionMode) { this.toggleSelection(file); return; }
            this.captureNavigationPosition(file.path);
            this.plugin.openOrdinaryFile(file, null, false, this.plugin.leafForElement(this.contentEl)).catch(error => new Notice(tr("打开文件失败：{0}", [error.message])));
          });
        });
      }
      if (cardView && items) this.bindCardLayout(items);
      if (!folders.length && !notes.length) {
        const empty = element(parent, "div", "nc-empty");
        setIcon(element(empty, "span", "nc-empty-icon"), query ? "search" : "folder-open");
        element(empty, "p", "", query ? tr("没有匹配的文件夹或笔记") : this.quickFilter === "recent" ? tr("最近一个月没有修改的文件") : this.quickFilter !== "all" ? tr("没有符合筛选条件的内容") : tr("这个目录还没有笔记"));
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
      this.cardElements = new WeakSet();
      this.selectionStates = new WeakMap();
      this.homeStates = new WeakMap();
      this.navigationStates = new WeakMap();
      this.folderCreatedTimes = new Map();
      this.notePreviews = new Map();
      this.settingsSaveQueue = Promise.resolve();
      this.templates = new core.TemplateService(this, core);
      this.workbench = new core.WorkbenchService(this, core);
      this.savedFilters = new core.SavedFilters(this,core.FilterService);
      this.filePreviewService = new core.FilePreviewService(this);
      this.colorStyleEl = null;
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
    }
    t(key, vars = {}) {
      if (key === "ribbonOpenHome" && this.settings.cardNavigation) return tr("打开Mobile Home");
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
      await super.loadSettings();
      this.nameCollator = new Intl.Collator(language() === "zh" ? "zh-CN-u-co-pinyin" : language(), { numeric: true, sensitivity: "base" });
      this.settings.cardNavigation = true;
      this.settings.nodeFolder = { ...this.settings.nodeFolder, enabled: false };
      this.settings = { ...this.settings, ...Object.fromEntries(Object.entries(DEFAULTS).map(([key, fallback]) => [key, this.settings[key] ?? fallback])) };
      this.workbench.normalize();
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
      const setting = new Setting(parent).setName(tr("显示的文件类型")).setDesc(tr("勾选并点亮的类型会显示，未选中的类型隐藏。默认仅显示 Markdown、Canvas 和 PDF。"));
      setting.settingEl.classList.add("nc-file-type-setting");
      setting.settingEl.dataset.ncSetting = "visibleExtensions";
      setting.controlEl.hidden = true;
      const choices = element(setting.settingEl, "div", "nc-file-types");
      choices.setAttribute("role", "group"); choices.setAttribute("aria-label", tr("显示的文件类型"));
      const controls = new Map();
      const sync = () => {
        for (const [extension, { input, label }] of controls) {
          input.checked = this.settings.visibleExtensions.includes(extension);
          label.classList.toggle("is-selected", input.checked);
        }
      };
      for (const [extension, text] of this.availableFileTypes()) {
        const label = element(choices, "label", "nc-file-type");
        const input = element(label, "input"); input.type = "checkbox"; input.value = extension;
        element(label, "span", "", text);
        controls.set(extension, { input, label });
        input.addEventListener("change", () => {
          const selected = new Set(this.settings.visibleExtensions);
          if (input.checked) selected.add(extension); else selected.delete(extension);
          const save = this.setVisibleExtensions([...selected]); sync();
          save.catch(error => new Notice(tr("保存文件类型失败：{0}", [error.message])));
        });
      }
      const actions = element(setting.settingEl, "div", "nc-file-type-actions");
      button(actions, tr("全选"), null, () => { const save = this.setVisibleExtensions([...controls.keys()]); sync(); return save; }, "nc-file-type-action");
      button(actions, tr("全不选"), null, () => { const save = this.setVisibleExtensions([]); sync(); return save; }, "nc-file-type-action");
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
        if (!this.cardsUnloaded && this.settings.initialized) this.rebuildAll().catch(error => console.error("[navigator-cards]", error));
      }, 250);
    }
    async onload() {
      const coldStartup = !this.app.workspace.layoutReady;
      // Migrate saved tabs from version 1.0's custom view into actual MD tabs.
      const plugin = this;
      this.registerView(VIEW_TYPE, leaf => new class extends ItemView {
        getViewType() { return VIEW_TYPE; }
        getDisplayText() { return "Mobile Home"; }
        async setState(state) {
          window.setTimeout(() => {
            if (!plugin.cardsUnloaded) plugin.openCards(state?.folderPath || "", false, leaf);
          }, 0);
        }
      }(leaf));
      await super.onload();
      this.hiddenStyleEl = document.createElement("style");
      this.hiddenStyleEl.dataset.navigatorCards = "hidden-files";
      document.head.appendChild(this.hiddenStyleEl);
      this.register(() => this.hiddenStyleEl?.remove());
      this.colorStyleEl = document.createElement("style");
      this.colorStyleEl.dataset.navigatorCards = "color-labels";
      document.head.appendChild(this.colorStyleEl);
      this.register(() => this.colorStyleEl?.remove());
      this.updateColorStyles();
      this.addCommand({ id: "open-cards", name: tr("打开Mobile Home"), callback: () => this.openCards() });
      this.addCommand({ id: "open-today-diary", name: tr("打开今日日记"), callback: () => this.showCreation("diary") });
      this.addCommand({ id: "quick-note", name: tr("速记"), callback: () => this.showCreation("quick") });
      this.addCommand({ id: "restore-file-explorer", name: tr("恢复文件目录侧栏"), callback: () => this.restoreFileExplorer() });
      this.addCommand({ id: "delete-all-pages", name: tr("删除全部导航页（移至回收站）"), callback: () => this.deleteAllNavigatorPages() });
      this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
        const folder = file instanceof TFolder;
        if ((folder && file.isRoot()) || (!folder && (!(file instanceof TFile) || core.isManagedNavigatorFile(file, this.app.metadataCache, this.managedPaths)))) return;
        const pinned = this.settings[folder ? "workbenchFolders" : "workbenchPinned"].includes(file.path);
        menu.addItem(item => item.setTitle(pinned ? folder ? tr("取消置顶该目录") : tr("取消置顶笔记") : folder ? tr("置顶该目录") : tr("置顶笔记")).setIcon(pinned ? "pin-off" : "pin").onClick(() => this.workbench.togglePin(file).catch(error => new Notice(error.message))));
      }));
      this.registerEvent(this.app.vault.on("create", file => { this.workbench.calendar.record(file); if (!this.writer.isWriting(file.path)) this.scheduleViewRefresh(); }));
      this.registerEvent(this.app.vault.on("modify", file => {
        this.workbench.widgets.recordActivity(file); this.workbench.calendar.record(file); this.notePreviews.delete(file.path); if (!this.writer.isWriting(file.path)) this.scheduleViewRefresh(); }));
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
          this.saveSettings().catch(error => new Notice(tr("主页路径保存失败：{0}", [error.message])));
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
      this.registerMarkdownCodeBlockProcessor("navigator-cards", async (source, el, ctx) => {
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
        const navigationView = source.match(/^view: (all|recent|md|pdf|canvas|tagged|red|yellow|blue|notes|search|favorites|calendar|reading|tasks|tags|filtered|folders)\s*$/m)?.[1] || "";
        const block = new CardsBlock(el, this, ctx.sourcePath, navigationView);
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
        const start = lines.findIndex(line => navigatorHeadings.has(line.trimEnd()));
        if (start < 0) return;
        // Postprocessing can run before the async code processor adds its DOM
        // marker. Identify that section from the source too, so it is never
        // collapsed together with the generated fallback links.
        const cardStart = lines.findIndex((line, index) => index > start && /^```navigator-cards\s*$/.test(line));
        const cardEnd = cardStart < 0 ? -1 : lines.findIndex((line, index) => index > cardStart && /^```\s*$/.test(line));
        if (el.classList.contains("nc-md-cards") || el.querySelector(".nc-md-cards")
            || cardStart >= 0 && info.lineStart <= (cardEnd < 0 ? lines.length : cardEnd)
              && (info.lineEnd ?? info.lineStart) >= cardStart) {
          el.classList.remove("nc-fallback-navigation");
          return;
        }
        if (this.settings.cardNavigation) {
          const intro = lines.slice(0, start).map(line => line.trim()).filter(Boolean);
          const defaultIntro = core.defaultNavigatorIntros.find(({ heading, description }) =>
            intro.at(-3) === heading && intro.at(-2) === description && intro.at(-1) === "---"
          );
          const descriptionStart = defaultIntro ? lines.findIndex(line => line.trim() === defaultIntro.heading) : -1;
          if (descriptionStart >= 0 && info.lineStart >= descriptionStart && info.lineStart < start) {
            el.classList.add("nc-fallback-navigation");
          } else if (info.lineStart === start - 2 && lines[info.lineStart] === "---") {
            el.classList.add("nc-fallback-navigation");
          }
        }
        let end = lines.findIndex((line, index) => index > start && /^---\s*$/.test(line));
        if (end < 0) end = lines.length;
        if (info.lineStart < start || info.lineStart > end) return;
        // Real wikilinks remain in the file for disabled-plugin fallback,
        // backlinks and the graph. Hide only this generated region in card mode.
        if (this.settings.cardNavigation && lines.some(line => line === "```navigator-cards")
            && !el.classList.contains("nc-md-cards") && !el.querySelector(".nc-md-cards")) {
          el.classList.add("nc-fallback-navigation");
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
          action.catch(error => new Notice(tr("打开失败：{0}", [error.message])));
        }, true);
      });
      this.workbench.calendar.seed(this.app.vault.getFiles());
      this.workbench.widgets.start();
      this.registerEvent(this.app.workspace.on("file-open", file => {
        this.workbench.widgets.watchReading(this.app.workspace.activeLeaf);
        if (file instanceof TFile && !core.isManagedNavigatorFile(file, this.app.metadataCache, this.managedPaths) && this.settings.lastOpenedNote !== file.path) {
          this.settings.lastOpenedNote = file.path;
          this.saveSettings().catch(error => console.error(tr("[navigator-cards] 保存阅读位置失败"), error));
        }
        this.updateDocumentStyles();
        this.scheduleMarkdownRecovery();
        for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
          this.watchNavigationHistory(leaf);
          const selection = this.selectionStates.get(leaf);
          if (selection && selection.file !== leaf.view.file) { selection.mode = false; selection.items.clear(); this.selectionStates.delete(leaf); }
        }
      }));
      this.registerEvent(this.app.workspace.on("active-leaf-change", () => { this.updateMobileChrome(); this.scheduleEmptyHomepage(); this.scheduleMarkdownRecovery(); }));
      this.registerEvent(this.app.workspace.on("layout-change", () => { this.updateMobileChrome(); this.scheduleEmptyHomepage(); this.scheduleMarkdownRecovery(); }));
      this.app.workspace.onLayoutReady(() => {
        if (this.cardsUnloaded) return;
        // Repair an empty mobile drawer without replacing the native layout.
        if (this.app.isMobile) this.restoreFileExplorer(false).catch(error => console.error("[navigator-cards]", error));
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
        this.workbench.cleanLegacyWritingFolders().catch(error => console.error("[navigator-cards]", error)).then(() => this.refreshManagedPaths()).then(async () => {
          if (this.cardsUnloaded) return;
          await this.recoverMarkdownViews();
          this.scheduleEmptyHomepage();
        }).catch(error => console.error("[navigator-cards]", error));
      });
    }
    async restoreFileExplorer(show = true) {
      const workspace = this.app.workspace;
      let leaf = workspace.getLeavesOfType("file-explorer")[0];
      if (!leaf) {
        if (!this.app.internalPlugins?.plugins?.["file-explorer"]?.enabled) {
          if (show) new Notice(tr("请先在设置 → 核心插件中启用“文件列表”。"));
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
        this.openNavigatorNote(file.path, leaf).catch(error => console.error("[navigator-cards]", error));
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
      this.startupHomepagePromise = this.openNavigatorNote(file.path, leaf).then(() => true);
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
      const history = leaf.history;
      if (!Array.isArray(history?.backHistory) || !Array.isArray(history?.forwardHistory)) return;
      if (!history.backHistory.length && !history.forwardHistory.length) return;
      history.backHistory.length = 0;
      history.forwardHistory.length = 0;
      leaf.trigger?.("history-change");
      this.app.workspace.requestSaveLayout?.();
    }
    leafForElement(el) {
      // Resolve the originating pane even if another split pane is active.
      // A virtualized Markdown block can render before its DOM is attached.
      // Looking up its pane must not create one during mobile layout restore.
      const leaves = this.app.workspace.getLeavesOfType("markdown");
      return leaves.find(leaf => leaf.view.containerEl?.contains(el))
        || this.app.workspace.activeLeaf || leaves[0] || null;
    }
    async openCards(folderPath = "", newTab = false, originLeaf = null, ancestor = false) {
      const scan = await this.scanVaultWithManagedFallback();
      const node = core.findFolderByPath(scan.root, folderPath);
      if (!node) { new Notice(tr("文件夹已不存在。")); return; }
      const path = folderPath ? core.mocPathForNode(node) : core.computeHomePath(this.settings);
      if (!(this.app.vault.getAbstractFileByPath(path) instanceof TFile)) {
        if (!this.settings.initialized) { new Notice(tr("请先在Mobile Home设置中点击“初始化导航页”。")); return; }
        await this.rebuildAll();
      }
      const leaf = newTab ? this.app.workspace.getLeaf("tab") : originLeaf || this.app.workspace.getLeaf(false);
      if (!folderPath) {
        this.captureLeafNavigation(leaf);
        this.navigationStates.get(leaf)?.delete(this.app.vault.getAbstractFileByPath(path));
        this.homeStates.delete(leaf);
      }
      return this.openNavigatorNote(path, leaf, "preview", ancestor && !newTab);
    }
    async openNavigatorNote(path, leaf = null, mode = "preview", ancestor = false) {
      const file = this.app.vault.getAbstractFileByPath(path);
      if (!(file instanceof TFile)) return;
      leaf = leaf || this.app.workspace.getLeaf(false);
      this.watchNavigationHistory(leaf);
      this.captureLeafNavigation(leaf);
      const history = leaf.history;
      let ancestorHistory = null;
      if (ancestor && Array.isArray(history?.backHistory) && Array.isArray(history?.forwardHistory)) {
        const entryPath = entry => typeof entry === "string" ? entry : entry?.state?.state?.file || entry?.state?.file;
        const index = history.backHistory.findLastIndex(entry => entryPath(entry) === path);
        // Returning up the directory tree removes the departed descendants.
        // When this ancestor was not visited, retain only earlier ancestors.
        ancestorHistory = index >= 0 ? history.backHistory.slice(0, index)
          : history.backHistory.filter(entry => {
            const previous = entryPath(entry);
            const folder = path.slice(0, path.lastIndexOf("/") + 1);
            return previous && !previous.startsWith(folder);
          });
      }
      // openFile records native history. Do not follow it with setViewState,
      // which would replace the navigation state outside the history operation.
      await leaf.openFile(file, { active: true, state: { mode } });
      if (ancestorHistory && leaf.view.file?.path === path) {
        history.backHistory.splice(0, history.backHistory.length, ...ancestorHistory);
        history.forwardHistory.length = 0;
        leaf.trigger?.("history-change");
        this.app.workspace.requestSaveLayout?.();
      }
      this.resetHomeHistory(leaf);
      await this.app.workspace.revealLeaf(leaf);
      return leaf;
    }
    async openOrdinaryFile(file, mode = null, background = false, leaf = null, readingState = null) {
      if (!(file instanceof TFile)) throw new Error(tr("这个文件已不存在，请刷新首页。"));
      if (background) return this.openFileInBackground(file, mode);
      leaf = leaf || this.app.workspace.getLeaf(false);
      this.watchNavigationHistory(leaf);
      this.captureLeafNavigation(leaf);
      await leaf.openFile(file, { active: true, ...(readingState || mode ? { state: { ...readingState, ...(mode ? { mode } : {}) } } : {}) });
      await this.app.workspace.revealLeaf(leaf);
      if (!core.isManagedNavigatorFile(file, this.app.metadataCache, this.managedPaths) && this.settings.lastOpenedNote !== file.path) {
        this.settings.lastOpenedNote = file.path;
        this.saveSettings().catch(error => console.error(tr("[navigator-cards] 保存阅读位置失败"), error));
      }
      return leaf;
    }
    async openFileInBackground(file, mode = null) {
      if (!(file instanceof TFile) || this.app.vault.getAbstractFileByPath(file.path) !== file) throw new Error(tr("文件已不存在，请刷新导航。"));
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
      this.workbench.widgets.captureReading(leaf);
      for (const block of this.cardBlocks) if (block.navigationLeaf === leaf && block.navigationFile === leaf.view.file) {
        block.captureNavigationPosition(); block.leavingNavigation = true;
      }
    }
    showFileMenu(file, event, anchor = null, navigator = false, tagPath = file?.path, block = null) {
      if (!(file instanceof TFile) && !(navigator && this.app.vault.getAbstractFileByPath(tagPath) instanceof TFolder)) { new Notice(tr("文件或文件夹已不存在。")); return; }
      const menu = new CardsPopover(this, anchor, tr("文件操作"), event);
      const pinItem = navigator ? this.app.vault.getAbstractFileByPath(tagPath) : file;
      if ((pinItem instanceof TFolder && !pinItem.isRoot()) || (!navigator && pinItem instanceof TFile)) {
        const folder = pinItem instanceof TFolder, pinned = this.settings[folder ? "workbenchFolders" : "workbenchPinned"].includes(pinItem.path);
        menu.addItem(pinned ? folder ? tr("取消置顶该目录") : tr("取消置顶笔记") : folder ? tr("置顶该目录") : tr("置顶笔记"), pinned ? "pin-off" : "pin", null, () => this.workbench.togglePin(pinItem));
        menu.separator();
      }
      if (block) {
        menu.addItem(tr("多选"), "list-checks", null, () => block.startSelection(navigator ? this.app.vault.getAbstractFileByPath(tagPath) : file));
        menu.separator();
      }
      if (this.settings.folderLayout === "vertical" && file instanceof TFile) {
        menu.addItem(tr("在新标签页后台打开"), "copy-plus", null, () => this.openFileInBackground(file, navigator ? "preview" : null));
        menu.separator();
      }
      menu.colors(this.itemColor(tagPath), false, color => this.setItemColor(tagPath, color));
      if (navigator) {
        const folder = this.app.vault.getAbstractFileByPath(tagPath);
        if (folder instanceof TFolder && !folder.isRoot()) {
          menu.separator();
          menu.addItem(tr("重命名文件夹…"), "pencil", null, () => new RenameFolderModal(this, folder).open());
          menu.addItem(tr("移动到…"), "folder-input", null, () => new MoveItemModal(this, folder).open());
        }
      }
      if (!navigator) {
        menu.separator();
        menu.addItem(tr("移动到…"), "folder-input", null, () => new MoveItemModal(this, file).open());
        menu.addItem(tr("删除…"), "trash-2", null, () => new DeleteFileModal(this, file).open());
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
      if (!this.app.vault.getAbstractFileByPath(path)) throw new Error(tr("文件或文件夹已不存在。"));
      if (color && !Object.hasOwn(COLORS, color)) return;
      if (color) this.settings.itemColors = { ...this.settings.itemColors, [path]: color };
      else delete this.settings.itemColors[path];
      await this.saveSettings(); this.scheduleViewRefresh();
    }
    migrateItemColors(oldPath, newPath) {
      this.workbench.migrate(oldPath, newPath);
      this.savedFilters.migrate(oldPath,newPath).catch(error=>new Notice(tr("筛选范围更新失败：{0}", [error.message])));
      const matches = Object.entries(this.settings.itemColors).filter(([path]) => path === oldPath || path.startsWith(oldPath + "/"));
      if (!matches.length) return;
      for (const [path] of matches) delete this.settings.itemColors[path];
      if (newPath !== null) for (const [path, color] of matches) this.settings.itemColors = { ...this.settings.itemColors, [newPath + path.slice(oldPath.length)]: color };
      this.updateColorStyles();
      this.saveSettings().catch(error => new Notice(tr("颜色标记保存失败：{0}", [error.message])));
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
            } catch { if (this.notePreviews.get(path) === entry) entry.text = tr("无法读取预览"); }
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
      if (!(file instanceof TFile) || this.app.vault.getAbstractFileByPath(file.path) !== file) throw new Error(tr("文件已不存在，请刷新导航。"));
      if (core.isManagedNavigatorFile(file, this.app.metadataCache, this.managedPaths)) throw new Error(tr("请在导航页维护设置中管理自动生成的导航页。"));
      if (this.fileOperations.has(file)) throw new Error(tr("该文件正在处理，请稍后再试。"));
      this.fileOperations.add(file);
      try { return await operation(); }
      finally { this.fileOperations.delete(file); }
    }
    async refreshAfterFileChange(paths) {
      if (this.settings.initialized) {
        try { await this.rebuildByPaths(paths); }
        catch (error) { new Notice(tr("文件操作已完成，但导航更新失败：{0}", [error.message])); }
      }
      this.scheduleViewRefresh();
    }
    async fileTransferDestination(file, target, reserved = new Set()) {
      const prefix=target.isRoot()?"":target.path+"/",path=prefix+file.name;
      const existing=this.app.vault.getAbstractFileByPath(path);
      if(file instanceof TFile && existing instanceof TFile && existing!==file && core.isManagedNavigatorPageContent(await this.app.vault.cachedRead(existing))){
        for(let index=0;index<10000;index++){
          const candidate=prefix+target.name+"-mobile navigator"+(index?"-"+index:"")+".md";
          if(candidate!==path&&!reserved.has(candidate)&&!this.app.vault.getAbstractFileByPath(candidate)&&!await this.app.vault.adapter?.exists?.(candidate)){
            await this.app.fileManager.renameFile(existing,candidate);this.managedPaths.delete(path);this.managedPaths.add(candidate);return path;
          }
        }
        throw new Error(tr("导航页名称冲突过多，请先整理目标目录。"));
      }
      return path;
    }
    async moveFile(file, targetPath) {
      return this.withFileOperation(file, async () => {
        const target = targetPath ? this.app.vault.getAbstractFileByPath(targetPath) : this.app.vault.getRoot();
        if (!(target instanceof TFolder)) throw new Error(tr("目标文件夹已不存在。"));
        if (file.parent === target) throw new Error(tr("文件已经在这个文件夹中。"));
        const oldPath = file.path;
        const destination = await this.fileTransferDestination(file,target);
        if (this.app.vault.getAbstractFileByPath(destination) || await this.app.vault.adapter?.exists?.(destination)) throw new Error(tr("目标目录已有同名文件，无法移动。请先重命名或选择其他目录。"));
        await this.app.fileManager.renameFile(file, destination);
        await this.refreshAfterFileChange([oldPath, destination]);
        if(destination.split("/").pop()!==oldPath.split("/").pop())new Notice(tr("已移动，保留文件夹导航页，笔记命名为 {0}", [file.name]));
      });
    }
    async deleteFile(file) {
      return this.withFileOperation(file, async () => {
        const oldPath = file.path;
        await this.app.vault.trash(file, false);
        await this.refreshAfterFileChange([oldPath]);
      });
    }
    async deleteSelection(items) {
      const vault = this.app.vault;
      for (const item of items) {
        if (vault.getAbstractFileByPath(item.path) !== item || item instanceof TFolder && item.isRoot()) {
          throw new Error(tr("选择的项目已不存在，请重新选择。"));
        }
        if (item instanceof TFile && core.isManagedNavigatorFile(item, this.app.metadataCache, this.managedPaths)) {
          throw new Error(tr("请在导航页维护设置中管理自动生成的导航页。"));
        }
        const busy = [...this.fileOperations].some(active => active === item
          || item instanceof TFolder && active.path.startsWith(item.path + "/")
          || active instanceof TFolder && item.path.startsWith(active.path + "/"));
        if (busy) throw new Error(tr("“{0}”正在处理，请稍后再试。", [item.name]));
      }
      const affected = new Set();
      let deleted = 0;
      const plan = items.map(item => ({ item, path: item.path }));
      for (const { item } of plan) this.fileOperations.add(item);
      try {
        for (const { item, path } of plan) {
          if (vault.getAbstractFileByPath(path) !== item) throw new Error(tr("选择的项目已不存在，请重新选择。"));
          await vault.trash(item, false);
          deleted++;
          affected.add(item instanceof TFolder ? path.split("/").slice(0, -1).join("/") : path);
        }
      } catch (error) {
        throw new Error(tr("已移至回收站 {0}/{1} 项：{2}", [deleted, plan.length, error.message]));
      } finally {
        try {
          if (affected.size) await this.refreshAfterFileChange([...affected]);
        } finally {
          for (const { item } of plan) this.fileOperations.delete(item);
        }
      }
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
      if (!["copy", "move"].includes(operation)) throw new Error(tr("不支持的批量操作。"));
      const affected = new Set(), completed = [];
      try {
        await this.runNavigationTask(async () => {
          const target = targetPath ? this.app.vault.getAbstractFileByPath(targetPath) : this.app.vault.getRoot();
          if (!(target instanceof TFolder)) throw new Error(tr("目标文件夹已不存在。"));
          const unique = [...new Set(items)];
          if (!unique.length) throw new Error(tr("请先选择文件或文件夹。"));
          for (const item of unique) {
            if (!(item instanceof TFile) && !(item instanceof TFolder) || item instanceof TFolder && item.isRoot() || this.app.vault.getAbstractFileByPath(item.path) !== item) throw new Error(tr("选择的项目已不存在，请重新选择。"));
            if (item instanceof TFile && core.isManagedNavigatorFile(item, this.app.metadataCache, this.managedPaths)) throw new Error(tr("不能单独复制或移动自动生成的导航页。"));
          }
          // A selected folder already includes its selected descendants.
          const roots = selectionRoots(unique);
          const destinations = new Set();
          const plan = [];
          for (const item of roots) {
            if (this.fileOperations.has(item)) throw new Error(tr("“{0}”正在处理，请稍后再试。", [item.name]));
            if (item instanceof TFolder && (target === item || target.path.startsWith(item.path + "/"))) throw new Error(tr("不能将文件夹复制或移入自身或它的子文件夹。"));
            if (item.parent === target) throw new Error(tr("“{0}”已经在目标目录中，请选择其他目录。", [item.name]));
            const destination = await this.fileTransferDestination(item,target,destinations);
            if (destinations.has(destination)) throw new Error(tr("选择的项目中有同名的“{0}”，请分批操作。", [item.name]));
            destinations.add(destination);
            if (this.app.vault.getAbstractFileByPath(destination) || await this.app.vault.adapter?.exists?.(destination)) throw new Error(tr("目标目录已有“{0}”，请选择其他目录。", [item.name]));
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
              if(destination.split("/").pop()!==oldPath.split("/").pop())new Notice(tr("已{0}为 {1}，保留文件夹导航页。", [operation==="copy"?tr("复制"):tr("移动"), destination.split("/").pop()]));
              completed.push(item);
            }
          } catch (error) {
            const failure = new Error(tr("已完成 {0}/{1} 项：{2}。请检查目标目录后再处理剩余项目。", [completed.length, plan.length, error.message]));
            failure.completedItems = completed; throw failure;
          } finally { for (const { item } of plan) this.fileOperations.delete(item); }
        });
      } finally {
        if (operation === "copy" && completed.length) {
          this.updateColorStyles();
          await this.saveSettings().catch(error => new Notice(tr("复制已完成，但颜色标记保存失败：{0}", [error.message])));
        }
        if (affected.size) {
          for (const folder of this.allVaultFolders()) if ([...affected].some(path => path && folder.path.startsWith(path + "/"))) affected.add(folder.path);
          await this.refreshAfterFileChange([...affected]);
        }
      }
      return completed;
    }
    async moveFolder(folder, targetPath) {
      if (!(folder instanceof TFolder) || folder.isRoot() || this.app.vault.getAbstractFileByPath(folder.path) !== folder) throw new Error(tr("当前文件夹已不存在，或不能移动根目录。"));
      if (this.fileOperations.has(folder)) throw new Error(tr("该文件夹正在处理，请稍后再试。"));
      const target = targetPath ? this.app.vault.getAbstractFileByPath(targetPath) : this.app.vault.getRoot();
      if (!(target instanceof TFolder)) throw new Error(tr("目标文件夹已不存在。"));
      if (target === folder || target.path.startsWith(folder.path + "/")) throw new Error(tr("不能将文件夹移入自身或它的子文件夹。"));
      if (folder.parent === target) throw new Error(tr("文件夹已经在这个位置。"));
      const oldPath = folder.path, oldParent = folder.parent.isRoot() ? "" : folder.parent.path;
      const destination = (target.isRoot() ? "" : target.path + "/") + folder.name;
      if (this.app.vault.getAbstractFileByPath(destination) || await this.app.vault.adapter?.exists?.(destination)) throw new Error(tr("目标目录已有同名文件或文件夹，请选择其他目录。"));
      this.fileOperations.add(folder);
      try {
        await this.app.fileManager.renameFile(folder, destination);
        const descendants = this.allVaultFolders().filter(child => child.path.startsWith(destination + "/")).map(child => child.path);
        await this.refreshAfterFileChange([oldParent, destination, ...descendants]);
      } finally { this.fileOperations.delete(folder); }
    }
    async renameFolderNavigator(folder, oldName) {
      const candidates=[this.app.vault.getAbstractFileByPath(`${folder.path}/${oldName}.md`),...folder.children.filter(file=>file instanceof TFile&&/-mobile navigator(?:-\d+)?\.md$/i.test(file.name))];
      for(const oldPage of candidates){
        if(!(oldPage instanceof TFile)||!core.isManagedNavigatorPageContent(await this.app.vault.cachedRead(oldPage)))continue;
        for(let index=0;index<10000;index++){
          const newPath=`${folder.path}/${folder.name}-mobile navigator${index?"-"+index:""}.md`;
          if(oldPage.path===newPath)return;
          if(!this.app.vault.getAbstractFileByPath(newPath)&&!await this.app.vault.adapter?.exists?.(newPath)){const oldPath=oldPage.path;await this.app.fileManager.renameFile(oldPage,newPath);this.managedPaths.delete(oldPath);this.managedPaths.add(newPath);return;}
        }
        throw new Error(tr("导航页名称冲突过多。"));
      }
    }
    async renameFolder(folder, input) {
      if (!(folder instanceof TFolder) || folder.isRoot() || this.app.vault.getAbstractFileByPath(folder.path) !== folder) throw new Error(tr("当前文件夹已不存在，或不能重命名根目录。"));
      const name = input.trim();
      if (!name) throw new Error(tr("请输入文件夹名称。"));
      if (name === "." || name === ".." || /[/\\:*?"<>|\u0000-\u001f]/.test(name) || name.endsWith(".")) throw new Error(tr("名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。"));
      if (name === folder.name) return;
      if (this.fileOperations.has(folder)) throw new Error(tr("该文件夹正在处理，请稍后再试。"));
      const oldPath = folder.path, oldName = folder.name;
      const parentPath = folder.parent.isRoot() ? "" : folder.parent.path;
      const destination = (parentPath ? parentPath + "/" : "") + name;
      if (this.app.vault.getAbstractFileByPath(destination) || await this.app.vault.adapter?.exists?.(destination)) throw new Error(tr("当前目录已存在同名文件或文件夹，请换一个名称。"));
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
      const menu = new CardsPopover(this, anchor, tr("导航设置"));
      menu.addItem(tr("刷新"), "refresh-cw", null, () => {
        this.folderCreatedTimes.clear(); this.notePreviews.clear();
        return block.render();
      });
      if(block.navigationView === "filtered")menu.addItem(tr("编辑筛选"),"filter",null,()=>this.savedFilters.open(block,block.filterPage));
      menu.addItem(tr("新建文件夹"),"folder-plus",null,()=>this.showCreation("folder",block.folderPath,block.navigationLeaf));
      menu.addItem(this.settings.initialized ? tr("更新导航页") : tr("生成导航页"), "list-restart", null,
        () => this.settings.initialized ? this.rebuildAll() : this.initializeVault());
      menu.separator();
      menu.addItem(tr("打开插件设置"), "settings", null, () => this.openPluginSettings());
      menu.show();
    }
    async openPluginSettings() {
      const modal=new Modal(this.app);sheet(modal);modal.titleEl.textContent=tr("Mobile Home 设置");modal.modalEl.classList.add("nc-plugin-settings-sheet");modal.modalEl.setAttribute("role","dialog");modal.modalEl.setAttribute("aria-label",tr("Mobile Home 设置"));
      const tab=new CardsSettings(this.app,this);tab.containerEl=modal.contentEl;tab.closeSettings=()=>modal.close();modal.onOpen=()=>tab.display();modal.open();
    }
    showDisplayMenu(anchor,sorting=false) { new DisplayOptionsModal(this,sorting).open(); }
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
      // Native fixed/floating preferences belong to Obsidian.
      document.body.classList.remove("nc-mobile-chrome-hidden","nc-mobile-chrome-visible");
      for(const leaf of this.app.workspace.getLeavesOfType("markdown"))leaf.view.containerEl?.classList.remove("nc-mobile-navigation");
      this.mobileChromeObserver?.disconnect();this.mobileChromeObserver=null;this.mobileChromeView=null;
      this.updateMobileSafeArea(null);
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
            if (container.style.getPropertyValue("--nc-mobile-viewport-top") !== top) container.style.setProperty("--nc-mobile-viewport-top", top);
            // Resolve env(), calc(), rem and unitless zero to an actual length
            // before combining the host inset with the system inset in max().
            const inset = win.getComputedStyle(probe).paddingTop;
            if (container.style.getPropertyValue("--nc-mobile-native-safe-top") !== inset) container.style.setProperty("--nc-mobile-native-safe-top", inset);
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
            container.style.removeProperty("--nc-mobile-viewport-top");
            container.style.removeProperty("--nc-mobile-native-safe-top");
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
      if (kind === "quick" && this.settings.instantQuickNote) {
        return this.workbench.quickNote(leaf || this.app.workspace.getLeaf(false), now, {folder: folder ?? this.settings.quickNoteFolder})
          .catch(error => new Notice(error.message));
      }
      const location = folder ?? (kind === "diary" ? this.settings.diaryFolder : kind === "quick" ? this.settings.quickNoteFolder : "");
      new CreateItemModal(this, kind, location || "", leaf || this.app.workspace.getLeaf(false), now).open();
    }
    withCreationProperties(body, properties = {}) {
      if (!Object.keys(properties).length) return body;
      const header = body.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
      const existing = header ? parseYaml(header[1]) || {} : {};
      if (typeof existing !== "object" || Array.isArray(existing)) throw new Error(tr("模板的 YAML 属性格式无效，请修正模板后创建。"));
      const merged = Object.assign(Object.create(null), existing, properties);
      if (properties.tags) {
        const oldTags = Array.isArray(existing.tags) ? existing.tags : typeof existing.tags === "string" ? existing.tags.split(/[\s,，]+/).filter(Boolean) : [];
        merged.tags = [...new Set([...oldTags, ...properties.tags])];
      }
      return `---\n${stringifyYaml(merged).trimEnd()}\n---\n${header ? body.slice(header[0].length) : body}`;
    }
    async createItem(kind, folderPath, input, properties = {}, leaf = null, templatePath = this.templates.defaultPath("note"), now = new Date(), form = null) {
      if (!["folder", "note"].includes(kind)) throw new Error(tr("无法创建这种类型。"));
      const parent = folderPath ? this.app.vault.getAbstractFileByPath(folderPath) : this.app.vault.getRoot();
      if (!(parent instanceof TFolder)) throw new Error(tr("当前文件夹已不存在，请先刷新导航。"));
      let name = input.trim();
      if (kind === "note") name = name.replace(/\.md$/i, "").trim();
      if (!name) throw new Error(tr("请输入名称。"));
      if (name === "." || name === ".." || /[/\\:*?"<>|\u0000-\u001f]/.test(name) || name.endsWith(".")) throw new Error(tr("名称不能包含 / \\ : * ? \" < > |，也不能是 . 或 .. 或以句点结尾。"));
      const path = (folderPath ? `${folderPath}/` : "") + name + (kind === "note" ? ".md" : "");
      if (this.app.vault.getAbstractFileByPath(path)) throw new Error(tr("当前目录已存在同名文件或文件夹，请换一个名称。"));
      let created;
      if (kind === "folder") {
        created = await this.app.vault.createFolder(path);
      } else {
        // Explicit creation stays in this folder even when _node routing is on.
        const template = await this.templates.read(templatePath);
        const body = this.templates.body(template, path, now, core.stamp(now), properties, form);
        created = await this.workbench.create(path, body);
      }
      if (this.settings.initialized) {
        try { await this.rebuildByPaths([path, folderPath]); }
        catch (error) { new Notice(tr("已创建，但导航更新失败：{0}", [error.message])); }
      }
      this.scheduleViewRefresh();
      if (kind === "note") await this.openOrdinaryFile(created, "source", false, leaf);
      return created;
    }
    updateDocumentStyles() {
      const leaves = new Set(this.app.workspace.getLeavesOfType("markdown"));
      for (const controller of this.cardLayoutControllers) {
        if (this.cardsUnloaded || !leaves.has(controller.leaf) || controller.leaf.view.file?.path !== controller.path || controller.leaf.view.previewMode?.containerEl !== controller.preview) controller.dispose();
      }
      for (const doc of new Set([document, ...this.app.workspace.getLeavesOfType("markdown").map(leaf => leaf.view.containerEl?.ownerDocument).filter(Boolean)])) {
        if (this.cardsUnloaded) {
          delete doc.body.dataset.ncDevice; delete doc.body.dataset.ncOs; delete doc.body.dataset.ncForm;
        } else applyDeviceProfile(doc.body, this.app);
      }
      for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
        const preview = leaf.view.previewMode?.containerEl;
        if (preview) {
          if (!this.cardsUnloaded && this.settings.cardNavigation && this.managedPaths.has(leaf.view.file?.path)) applyAppearance(preview, this.settings);
          else { delete preview.dataset.ncSkin; delete preview.dataset.ncColor; preview.classList.remove("nc-appearance"); }
        }
        leaf.view.previewMode?.containerEl?.classList.toggle("nc-card-document",
          !this.cardsUnloaded && this.settings.cardNavigation && this.managedPaths.has(leaf.view.file?.path));
        leaf.view.previewMode?.containerEl?.classList.toggle("nc-workbench-document", !this.cardsUnloaded && this.settings.cardNavigation && this.settings.workbenchEnabled && leaf.view.file?.path === core.computeHomePath(this.settings) && this.managedPaths.has(leaf.view.file?.path));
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
        this.recoverMarkdownViews().catch(error => console.error("[navigator-cards]", error));
      }, 100);
    }
    async recoverMarkdownViews() {
      if (this.cardsUnloaded || !this.homepageReady) return;
      if (this.markdownRecoveryPromise) { this.markdownRecoveryAgain = true; return this.markdownRecoveryPromise; }
      const recovery = (async () => {
        if (this.startupHomepagePending) {
          await this.ensureManagedNavigator(core.computeHomePath(this.settings));
          if (this.cardsUnloaded) return;
          if (!this.settings.navigatorAsHomepage || await this.openStartupHomepage()) this.startupHomepagePending = false;
        }
        if (!this.settings.cardNavigation) return;
        for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
          const view = leaf.view, file = view.file, preview = view.previewMode;
          const isPreview = () => (view.getMode?.() ?? (preview?.containerEl?.style.display === "none" ? "source" : "preview")) === "preview";
          if (!file || !preview?.containerEl || !isPreview()) continue;
          // Only a live child owns usable handlers. Unloaded cached sections
          // and DOM restored from an older plugin instance need fresh bindings.
          if ([...preview.containerEl.querySelectorAll(".nc-md-cards")].some(el => this.cardElements.has(el))) continue;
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
      const existingFilter=await this.savedFilters.read(path);if(existingFilter)return {changed:false,skippedFilter:true};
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
      const pathsToHide = this.settings.hideNavigatorFiles
        ? [...this.managedPaths] : [];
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
        for (const block of this.cardBlocks) block.render().catch(error => console.error("[navigator-cards]", error));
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
        console.error("[navigator-cards]", error);
        new Notice(tr("导航更新失败：{0}", [error.message]));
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
      if (!files.length) { new Notice(tr("没有插件托管的导航页可删除。")); return; }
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
        new Notice(tr("已将 {0} 篇导航页移至 .trash，自动生成已暂停。", [deleted]));
      } catch (error) {
        // A failed delete remains paused so successfully removed pages stay gone.
        new Notice(tr("已删除 {0} 篇；其余导航页保留。删除失败：{1}", [deleted, error.message]));
        console.error("[navigator-cards] delete failed", error, { wasInitialized });
      } finally {
        this.bulkDeleting = false;
        await this.refreshManagedPaths();
        this.scheduleViewRefresh();
      }
    }
    onunload() {
      this.workbench.widgets.dispose();
      this.workbench.calendar.dispose();
      this.cardsUnloaded = true;
      if (this.markdownRecoveryTimer !== null) window.clearTimeout(this.markdownRecoveryTimer);
      this.markdownRecoveryTimer = null;
      this.markdownRecoveryAgain = false;
      this.navigatorChecks.clear();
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
        for (const el of leaf.view.containerEl.querySelectorAll(".nc-md-cards")) el.empty();
      }
      this.app.workspace.detachLeavesOfType(VIEW_TYPE);
      super.onunload();
    }
  };
}

module.exports = { enhance, VIEW_TYPE, deviceProfile, normalizeAppearance };

return module.exports;
})();

AutoMocNavigatorPlugin = navigatorCardsExtension.enhance(AutoMocNavigatorPlugin, {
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
});
