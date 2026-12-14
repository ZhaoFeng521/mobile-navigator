# Mobile Home

**简体中文** | [繁體中文](./docs/readme/README.zh-TW.md) | [English](./docs/readme/README.en.md) | [日本語](./docs/readme/README.ja.md) | [한국어](./docs/readme/README.ko.md) | [Deutsch](./docs/readme/README.de.md) | [Français](./docs/readme/README.fr.md) | [Español](./docs/readme/README.es.md) | [Português](./docs/readme/README.pt.md) | [Українська](./docs/readme/README.uk.md)

Mobile Home 为 Obsidian 提供专为手机设计的首页和文件浏览界面，也适配平板和电脑。

Mobile Home is a mobile-first home screen and file browser for Obsidian, with icon, list, and card views, favorites, saved filters, and quick capture. It also works on tablets and desktops.

<a href="https://buymeacoffee.com/zhaofeng"><img src="./docs/images/buy-me-a-coffee.png" alt="在 Buy Me a Coffee 支持开发" width="160"></a>

## 功能

- **首页与收藏。** 从首页打开全部文件、收藏及 Markdown、PDF、Canvas 分类，也可以固定常用文件夹。
- **筛选文件夹。** 按标签、状态、属性或文件夹范围筛选笔记，并将条件保存为首页入口。
- **三种浏览视图。** 在图标、列表和卡片视图之间切换，浏览摘要和图片预览。
- **快速记录。** 在首页开启速记或日记，也可以直接在当前文件夹新建笔记。
- **界面语言。** 默认跟随 Obsidian，未设置或不支持时使用英文。在「主页 → 插件版本 → 界面语言」中可单独选择 10 种语言，重新启用插件或重启 Obsidian 后生效。

## 自定义笔记模板

在 **设置 → Mobile Home → 主页 → 笔记与模板** 中选择模板文件夹，也可以直接搜索库中的 Markdown 文件。点击「新建模板」可生成一个示例文件，在 Obsidian 中编辑并重命名即可。

- 文件夹中的「新建笔记」与首页的「新建速记」可分别设置默认模板。创建时可以换用其他模板或选择「空白笔记」。开启「记住上次使用的模板」后，创建成功才会更新对应默认值。
- 在「更多选项」中填写标题或沿用自动命名。支持 `{{title}}`、`{{folder}}`、`{{date}}`、`{{time}}`、`{{weekday}}` 和 `{{date:YYYY-MM}}`。`{{title}}` 取最终文件名（含重名后缀，不含扩展名），`{{folder}}` 取所在文件夹名。插件不执行 Templater 脚本。
- 创建时填写的属性优先，标签合并去重，模板原文件不变。已有日记直接打开。

## 手机界面

| 首页与收藏 | 所有文件 · 图标视图 | 筛选文件夹 |
| --- | --- | --- |
| ![导航首页的文件分类、收藏目录和筛选文件夹](./docs/images/mobile-home.jpg) | ![图标视图中的文件夹和笔记](./docs/images/mobile-file-grid.jpg) | ![用标签、状态和其他条件创建筛选文件夹](./docs/images/mobile-saved-filter.jpg) |

| 列表视图 | 卡片视图 | 显示方式 |
| --- | --- | --- |
| ![含文字摘要和图片预览的笔记列表](./docs/images/mobile-list-view.jpg) | ![含封面和内容摘要的双列笔记卡片](./docs/images/mobile-card-view.jpg) | ![切换图标、列表、卡片视图以及项目大小](./docs/images/mobile-display-options.jpg) |

## 安装与使用 / Installation and Usage

- **安装。** 在 Obsidian 的「设置 → 第三方插件 → 浏览」中搜索 **Mobile Home**。手动安装时，从 [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) 下载 `main.js`、`manifest.json` 和 `styles.css` 到笔记库的 `.obsidian/plugins/navigator-cards/`，重启 Obsidian 并启用插件。手动更新时请保留 `data.json`。
- **使用。** 启用插件后，在命令面板搜索 **Mobile Home**，运行打开导航的命令。点击「所有文件」浏览，或在「筛选文件夹」旁点击「新建」保存筛选条件。

### Installation

In Obsidian, go to **Settings → Community plugins → Browse** and search for **Mobile Home**. For manual installation, download `main.js`, `manifest.json`, and `styles.css` from [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) into `.obsidian/plugins/navigator-cards/` in your vault. Restart Obsidian and enable the plugin. Keep `data.json` when updating manually.

### Usage

Open the command palette, search for **Mobile Home**, and run **Open Mobile Home**. Select **All files** to browse your vault, or select **New** beside **Filter folders** on the home screen to save a filter.

## 开发

构建执行 `npm run build`，基础测试执行 `npm test`，安装 Playwright 和 Chromium 后执行 `npm run test:templates` 验证笔记模板。
