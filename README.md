# Mobile Navigator

首页统一为“所有文件”“收藏”两行入口，以及 MD／PDF／Canvas 一行三列分类，下方展示收藏目录和筛选目录。

- 文件类型分类直接展示库内对应类型的全部可见文件。
- 去掉顶部首页／笔记／收藏导航条；目录工具行保留左侧导航与搜索、排列、三个点。
- Obsidian 原生固定／浮动行为由原生设置控制；插件工具行留在内容区，预留顶部操作栏间距。
- 紫色添加按钮跟随原生底栏；打开弹出面板时隐藏。
- 底部显示方式面板支持图标／列表／卡片、大小、排序及顺序，点击完成保存。
- 修复筛选、收藏配置面板覆盖原生弹窗作用域导致关不掉的问题。
- 修复旧仓库认证遮挡内置更新认证，并更新指定私密仓库的内置 Token。

验证：手机与平板布局、深色模式、全库类型入口、弹窗关闭与取消、原生工具栏避让、浮动底栏跟随、筛选实时更新和更新器检查通过。新 Token 已验证可读取 Release 及三个更新文件。

手动安装：解压 mobile-navigator.zip，将 navigator-cards 中的 main.js、manifest.json、styles.css、.update-auth.json 覆盖到 .obsidian/plugins/navigator-cards/，保留 data.json，然后重启 Obsidian。.update-auth.json 为隐藏文件，覆盖它可替换旧更新密钥。

更新仓库：https://github.com/ZhaoFeng521/mobile-navigator

开发：`node build.cjs`；`npm test`；`npm run test:ui`。
