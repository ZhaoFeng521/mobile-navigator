# Mobile Home

[简体中文](../../README.md) | [繁體中文](./README.zh-TW.md) | **English** | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Deutsch](./README.de.md) | [Français](./README.fr.md) | [Español](./README.es.md) | [Português](./README.pt.md)

Mobile Home provides a cross-device file navigation home page for Obsidian. From the home page, you can open All Files, Favorites, and Markdown, PDF, or Canvas categories, pin frequently used folders to Home, or save criteria such as tags and note status as Filter folders. While browsing, you can switch between icon, list, and card views and create new notes directly in the current folder. Phones use a mobile layout, while desktops and tablets use a desktop layout.

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="Support development on Buy Me a Coffee" width="160"></a>

## Features

- **Home & Favorites.** Open the navigation home page from the left ribbon. Tap "Add" next to "Favorite Folders" to place frequently used folders on the home page. You can also set the navigation page as your default home page in plugin settings.
- **Filter folders.** Tap "New" next to "Filter folders" on the home page and choose tags or note status. Use "More conditions" to narrow results by folder scope, properties, and links. Name your filter and tap "Save and view" to open matching notes straight from the home page next time.
- **Three Browsing Views.** Open "View mode" in the folder toolbar to switch between icon, list, and card views and adjust item size. List and card views can show note excerpts and image previews, and items can be sorted by name, created time, or modified time.
- **Quick Capture.** Tap the new button on the home page to start a quick note or daily note, or create a note directly inside the current folder while browsing.
- **Interface language.** Mobile Home follows Obsidian’s language by default and uses English if that language is unsupported or unset. To choose a different language, open Home → Plugin version → Interface language in Mobile Home settings, then re-enable the plugin or restart Obsidian.

## Mobile Interface

| Home & Favorites | All Files · Icon View | Filter folders |
| --- | --- | --- |
| ![File categories, favorite folders, and saved filters on the navigation home page](../images/mobile-home.jpg) | ![Folders and notes in icon view](../images/mobile-file-grid.jpg) | ![Creating a saved filter with tags, status, and other conditions](../images/mobile-saved-filter.jpg) |

| List View | Card View | Display Options |
| --- | --- | --- |
| ![Note list with text excerpts and image previews](../images/mobile-list-view.jpg) | ![Two-column note cards with cover images and content excerpts](../images/mobile-card-view.jpg) | ![Switching between icon, list, and card views and adjusting item size](../images/mobile-display-options.jpg) |

## Installation

Download `main.js`, `manifest.json`, and `styles.css` from [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) and place them in `.obsidian/plugins/navigator-cards/` inside your vault. Restart Obsidian and enable Mobile Home in `Settings → Community plugins`.

If you previously installed a test build such as `1.2.5`, manually overwrite those three files while keeping `data.json` in the same folder. Future updates for published releases can be installed through Obsidian's Community plugins interface.

## Development

Development commands are `npm run build`, `npm test`, and `npm run test:ui`.
