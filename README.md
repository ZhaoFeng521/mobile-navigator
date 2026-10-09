# Mobile Navigator

首页改为所有文件夹、收藏的文件夹和筛选文件夹三个入口。

- 所有文件夹从根目录进入，收藏目录可通过“添加”选择。
- 筛选支持标签、status、目录范围、子目录和附加属性，保存到 `_Mobile Navigator/筛选文件夹/`，也可链接已有筛选 Markdown。
- 标签、状态或筛选 Markdown 条件改变时，筛选结果自动更新；重新生成导航时保留筛选页面。
- 插件设置、显示方式和筛选等面板从底部弹出，右上角 × 关闭面板。
- 保留顶部导航、随底部导航栏移动的添加笔记按钮，以及指定私密仓库的 GitHub 更新认证。

验证：筛选匹配、手机首页与底部面板、实时更新、320px 布局、浮动导航栏跟随和更新器检查均通过。

1.2.0 用户可在插件设置中检查更新。手动安装时解压 mobile-navigator.zip，覆盖 navigator-cards 目录内的三个程序文件，保留 data.json 后重启 Obsidian。

更新仓库：https://github.com/ZhaoFeng521/mobile-navigator

开发：`node build.cjs`；`npm test`；`npm run test:ui`。
