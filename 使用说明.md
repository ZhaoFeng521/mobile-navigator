# Mobile Navigator

基于笔记浏览器 1.2.0 的 Mobile Navigator 本地测试版本。

- 首页、笔记、收藏移至顶部。
- 右下角加号直接新建笔记，随 Obsidian 原生底部导航栏的位置移动；支持隐藏后重新出现。
- 内置指定私密库的只读更新认证，并保留检查更新、安装备份和失败回滚。

本次安装文件与已提供的 Mobile-Navigator-1.2.0.zip 完全一致。
插件显示名称为 Mobile Navigator，安装目录及插件 ID 保留 navigator-cards。旧 mobile-navigator（1.0.x）需先使用 ZIP 安装本版，之后可从插件内继续更新。

解压 Release 中的安装包，将 navigator-cards 放入笔记库的 .obsidian/plugins/，重启并启用 Mobile Navigator。

更新仓库：https://github.com/ZhaoFeng521/mobile-navigator

开发：node build.cjs；npm test；手机布局检查：NAVIGATOR_TOP_NAV=1 node tests/runtime.cjs。
