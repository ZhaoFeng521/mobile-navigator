# Mobile Home

**简体中文** | [繁體中文](./docs/readme/README.zh-TW.md) | [English](./docs/readme/README.en.md) | [日本語](./docs/readme/README.ja.md) | [한국어](./docs/readme/README.ko.md) | [Deutsch](./docs/readme/README.de.md) | [Français](./docs/readme/README.fr.md) | [Español](./docs/readme/README.es.md) | [Português](./docs/readme/README.pt.md)

Mobile Home 为 Obsidian 提供专为手机设计的首页和文件浏览界面，也适配平板和电脑。

<a href="https://buymeacoffee.com/zhaofeng"><img src="./docs/images/buy-me-a-coffee.png" alt="在 Buy Me a Coffee 支持开发" width="160"></a>

## 功能

- **首页与收藏。** 从首页打开全部文件、收藏及 Markdown、PDF、Canvas 分类，也可以固定常用文件夹。
- **筛选文件夹。** 按标签、状态、属性或文件夹范围筛选笔记，并将条件保存为首页入口。
- **三种浏览视图。** 在图标、列表和卡片视图之间切换，浏览摘要和图片预览。
- **快速记录。** 在首页开启速记或日记，也可以直接在当前文件夹新建笔记。
- **界面语言。** 默认跟随 Obsidian，未设置或不支持时使用英文。在「主页 → 插件版本 → 界面语言」中可单独选择 9 种语言，重新启用插件或重启 Obsidian 后生效。

## 手机界面

| 首页与收藏 | 所有文件 · 图标视图 | 筛选文件夹 |
| --- | --- | --- |
| ![导航首页的文件分类、收藏目录和筛选文件夹](./docs/images/mobile-home.jpg) | ![图标视图中的文件夹和笔记](./docs/images/mobile-file-grid.jpg) | ![用标签、状态和其他条件创建筛选文件夹](./docs/images/mobile-saved-filter.jpg) |

| 列表视图 | 卡片视图 | 显示方式 |
| --- | --- | --- |
| ![含文字摘要和图片预览的笔记列表](./docs/images/mobile-list-view.jpg) | ![含封面和内容摘要的双列笔记卡片](./docs/images/mobile-card-view.jpg) | ![切换图标、列表、卡片视图以及项目大小](./docs/images/mobile-display-options.jpg) |

## 安装

在 [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) 下载 `main.js`、`manifest.json` 和 `styles.css`，放入笔记库的 `.obsidian/plugins/navigator-cards/`。重启 Obsidian，在「设置 → 第三方插件」中启用 Mobile Home。

手动更新时，请保留插件目录里的 `data.json`。

## 开发

构建执行 `npm run build`，测试执行 `npm test`。
