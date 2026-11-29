# Mobile Home

**简体中文** | [繁體中文](./docs/readme/README.zh-TW.md) | [English](./docs/readme/README.en.md) | [日本語](./docs/readme/README.ja.md) | [한국어](./docs/readme/README.ko.md) | [Deutsch](./docs/readme/README.de.md) | [Français](./docs/readme/README.fr.md) | [Español](./docs/readme/README.es.md) | [Português](./docs/readme/README.pt.md)

Mobile Home 为 Obsidian 提供一个跨设备的文件导航首页。你可以从首页打开所有文件、收藏和 Markdown、PDF、Canvas 分类，把常用文件夹放到首页，或把标签和状态等条件保存为筛选文件夹。浏览文件时可以切换图标、列表和卡片三种视图，也可以直接在当前目录新建笔记。手机使用移动布局，电脑和平板使用桌面布局。

<a href="https://buymeacoffee.com/zhaofeng"><img src="./docs/images/buy-me-a-coffee.png" alt="在 Buy Me a Coffee 支持开发" width="160"></a>

## 功能

- **首页与收藏。** 从左侧工具栏打开导航首页。点击「收藏的文件夹」旁的「添加」，把常用目录放到首页。也可以在插件设置中把导航页用作默认主页。
- **筛选文件夹。** 在首页点击「筛选文件夹」旁的「新建」，选择标签或笔记状态。可用「更多条件」按文件夹范围、属性和链接缩小结果。为筛选命名后点击「保存并查看」，下次可以从首页直接打开匹配的笔记。
- **三种浏览视图。** 在目录工具栏打开「显示方式」，选择图标、列表或卡片视图，并调整项目大小。列表和卡片可显示笔记摘要和图片预览，排序可按名称、创建时间或修改时间。
- **快速记录。** 在首页点击新建按钮可以开始速记或写日记，在文件夹中可以直接为该目录创建笔记。
- **界面语言。** 默认跟随 Obsidian 的语言设置。未设置或不支持时使用英文。你也可以在 Mobile Home 设置的「主页 → 插件版本 → 界面语言」里单独选择语言，重新启用插件或重启 Obsidian 后生效。

## 手机界面

| 首页与收藏 | 所有文件 · 图标视图 | 筛选文件夹 |
| --- | --- | --- |
| ![导航首页的文件分类、收藏目录和筛选文件夹](./docs/images/mobile-home.jpg) | ![图标视图中的文件夹和笔记](./docs/images/mobile-file-grid.jpg) | ![用标签、状态和其他条件创建筛选文件夹](./docs/images/mobile-saved-filter.jpg) |

| 列表视图 | 卡片视图 | 显示方式 |
| --- | --- | --- |
| ![含文字摘要和图片预览的笔记列表](./docs/images/mobile-list-view.jpg) | ![含封面和内容摘要的双列笔记卡片](./docs/images/mobile-card-view.jpg) | ![切换图标、列表、卡片视图以及项目大小](./docs/images/mobile-display-options.jpg) |

## 安装

在 [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) 下载 `main.js`、`manifest.json` 和 `styles.css`，放入笔记库的 `.obsidian/plugins/navigator-cards/`。重启 Obsidian，在「设置 → 第三方插件」中启用 Mobile Home。

如果此前安装了 `1.2.5` 等测试版，请手动覆盖上述三个文件并保留同目录的 `data.json`。已上架版本的后续更新通过 Obsidian 的第三方插件界面安装。

## 开发

开发命令为 `npm run build`、`npm test` 和 `npm run test:ui`。
