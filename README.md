# Mobile Navigator · 1.0.4 私密自用版

手机优先的 Obsidian 笔记导航插件。基于项目包里的 Navigator Cards 固定快照改造，独立插件 ID：`mobile-navigator`。

## 安装与启用

从 [最新 Release](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) 下载 `mobile-navigator.zip`，将其中的 `mobile-navigator` 目录放到目标库的 `.obsidian/plugins/`。也可单独下载 `main.js`、`styles.css`、`manifest.json` 放进同名目录。重启 Obsidian，在「设置 → 第三方插件」启用 **Mobile Navigator**。首次测试建议暂时关闭 Navigator Cards，避免两个插件的全局样式和首页设置互相影响；旧插件文件和配置保留。

打开命令面板，运行 **Mobile Navigator: 打开Mobile Navigator**。第一次打开会初始化导航页。目录首页默认叫 `Mobile Navigator.md`，文件夹使用 `_Mobile Navigator.md`；遇到普通同名笔记会另取文件名，不覆盖原笔记。

另一台设备可解压安装 ZIP，把里面的 `mobile-navigator` 目录放进目标库的 `.obsidian/plugins/`，再启用插件。只安装这份程序文件，不把测试库配置或个人 `data.json` 分发到 GitHub。

## 已实现的交互

- 顶部「目录 / 最近 / 收藏」，右侧设置；保留 Obsidian 原生返回和前进。
- 目录首页分组显示「所有文件、文件夹、常用分类」；所有文件入口展示根目录的直接子项，文件夹逐层进入。
- 列表、图标、卡片三种显示方式；列表最多三张图片，卡片一张封面。
- 配色跟随 Obsidian；恢复原来的文件夹图标和纸页、圆角、画廊、柔和、经典 UI 选择。
- 顶部分段框架突出目录／最近／收藏；三个点在入口附近展开快速设置，底部可进入完整设置。
- 导航与笔记各自设置上方和下方操作栏，支持固定、隐藏、浮动。默认上方隐藏、下方浮动。
- 最近和收藏采用一行小统计、排序与视图按钮；所有文件及文件夹增加小筛选按钮。
- 筛选先选择已保存条件，底部提供“确认”和“新建”，新建才进入编辑。
- 显示方式使用紧凑底部面板，提供视图、大小、排序和新旧顺序。
- 筛选条件编辑使用底部面板。标签支持全部或任一符合，父标签匹配子标签；状态、文件夹范围及任意属性可组合。
- 把条件保存为常用分类，支持编辑、调整顺序和删除分类；分类计算结果随笔记元数据更新。
- 最近按修改时间排序；收藏由项目菜单添加，二者不会沿用之前的筛选条件。
- 导航文字与普通 Markdown 阅读字号独立。阅读缩放以原生字号为基准，100% 保留原生字号，重复更新不会放大。
- 起始页可选目录、最近、收藏、分类或上次入口。保留多选移动、复制和新建等基础操作。

筛选条件只作用于可见文件集合，排除规则仍有效。非 Markdown 文件只有在没有标签、状态、属性条件时参与结果。已删除的文件夹筛选范围会显示失效，不自动扩大到整个库。

## 检查更新

「设置 → Mobile Navigator」中始终保留 **检查更新**。本自用版内置 `ZhaoFeng521/mobile-navigator` 私密仓库的只读凭据，无需填写密钥。检查版本、查询历史版本和安装文件下载使用认证 API。更改仓库地址后，内置密钥不会向其他仓库或网站发送。

仓库和 Release 均为私密，需要有权访问的 GitHub 登录才能手动下载。已安装本版时插件自动使用内置只读凭据检查更新。内置凭据能从源码和安装包中提取；只将本版提供给你允许读取整个仓库的人，不能作为公共发行包。发布用的读写密钥没有打包。

发布时每个正式 Release 必须包含匹配版本的 `main.js`、`styles.css`、`manifest.json`。安装前校验插件 ID、版本、兼容性和下载来源，先备份再替换；失败会尝试恢复原程序。检查更新本身不替换文件。

## 数据与旧插件

新插件只把 `mobileNavigatorPages: true` 的文件认作自己生成的导航页，不接管旧插件的 `autoNavigatorPages` 页面。删除导航页功能移至 Obsidian 回收站，不删除普通笔记。

设置里可显式导入当前库 Navigator Cards 的显示、排序、排除和收藏等白名单配置，不导入更新凭据，不改旧插件配置。对本仓库已发布的 1.0.0 设置，首次升级会先写入 `migration-backups/` 备份，再迁移收藏、常用分类、显示、排除规则和启动设置。旧页面入口与命令 ID 保持可用。1.0.1 起改用真实 Markdown 导航页；如降回 1.0.0，需从备份恢复旧版 `data.json` 格式。

## 测试与源码

已完成的检查及真机待测项目见 `VALIDATION.md` 和 `使用说明.md`。`docs/images/classic.png` 是 1.0.3 在本机真实 Obsidian 隔离测试库的经典外观截图；其余图片为较早版本的浏览器隔离环境运行截图，不是手机真机截图。

![Obsidian 经典外观](docs/images/classic.png)

源码修改后运行 `node build.cjs`。核心筛选测试：`node tests/mobile-filter.cjs`；更新模块测试：`node tests/updater.cjs`。UI 测试需要 Playwright 与 Chromium，运行 `tests/mobile-runtime.cjs`，可通过 `NAVIGATOR_CHROMIUM` 指定浏览器。

## 来源与许可

上游 Auto Navigator Pages 的 MIT 许可保留在 `LICENSE` 和打包产物内；详见 `THIRD_PARTY_NOTICES.md`。
