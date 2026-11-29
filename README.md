# Mobile Navigator

Mobile Navigator 为 Obsidian 提供文件夹卡片、收藏、筛选目录和快速新建笔记。首页可直接打开所有文件，以及 Markdown、PDF 和 Canvas 分类。电脑和平板使用桌面布局，手机使用移动布局。

## 安装

在 [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) 下载 `main.js`、`manifest.json` 和 `styles.css`，放入笔记库的 `.obsidian/plugins/navigator-cards/`。重启 Obsidian，在「设置 → 第三方插件」中启用 Mobile Navigator。

如果此前安装了 `1.2.5` 等测试版，请手动覆盖上述三个文件并保留同目录的 `data.json`。已上架版本的后续更新通过 Obsidian 的第三方插件界面安装。

## 使用

在左侧工具栏打开导航首页。通过首页进入收藏、文件类型分类和筛选目录。在目录中可以切换图标、列表或卡片布局，也可以通过新建按钮在当前目录创建笔记。

开发命令为 `npm run build`、`npm test` 和 `npm run test:ui`。
