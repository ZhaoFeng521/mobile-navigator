# Mobile Home

[简体中文](../../README.md) | [繁體中文](./README.zh-TW.md) | **English** | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Deutsch](./README.de.md) | [Français](./README.fr.md) | [Español](./README.es.md) | [Português](./README.pt.md) | [Українська](./README.uk.md)

Mobile Home gives Obsidian a redesigned home screen and file browser for phones, tablets, and desktops.

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="Support development on Buy Me a Coffee" width="160"></a>

## Features

- **Home & Favorites.** Open all files, favorites, and Markdown, PDF, or Canvas categories. Pin frequently used folders.
- **Filter folders.** Filter notes by tags, status, properties, or folder scope and save the filters to Home.
- **Three Browsing Views.** Browse notes in icon, list, or card views with excerpts and image previews.
- **Quick Capture.** Start a quick note or journal entry from Home, or create a note in the current folder.
- **Interface language.** Follow Obsidian by default, with English as the fallback. Choose from 10 languages under Home → Plugin version → Interface language, then re-enable the plugin or restart Obsidian.

## Note templates

Go to **Settings → Mobile Home → Home → Notes and templates**. Choose a template folder or search Markdown files across the vault. **New template** opens an editable sample. Set separate defaults for regular and quick notes. Use **Choose template** to switch templates or start with a blank note. **Remember last template** updates the corresponding default after successful creation.

Set an optional title under **More options**. Use `{{title}}` for the final filename without its extension, `{{folder}}` for the parent folder name, and `{{date}}`, `{{time}}`, `{{weekday}}` or `{{date:YYYY-MM}}` for dates and times. Mobile Home does not run Templater scripts. Tags are merged, other properties entered in the form take precedence, and existing journal entries open unchanged.

## Mobile Interface

| Home & Favorites | All Files · Icon View | Filter folders |
| --- | --- | --- |
| ![File categories, favorite folders, and saved filters on the navigation home page](../images/mobile-home.jpg) | ![Folders and notes in icon view](../images/mobile-file-grid.jpg) | ![Creating a saved filter with tags, status, and other conditions](../images/mobile-saved-filter.jpg) |

| List View | Card View | Display Options |
| --- | --- | --- |
| ![Note list with text excerpts and image previews](../images/mobile-list-view.jpg) | ![Two-column note cards with cover images and content excerpts](../images/mobile-card-view.jpg) | ![Switching between icon, list, and card views and adjusting item size](../images/mobile-display-options.jpg) |

## Installation

Download `main.js`, `manifest.json`, and `styles.css` from [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) and place them in `.obsidian/plugins/navigator-cards/` inside your vault. Restart Obsidian and enable Mobile Home in `Settings → Community plugins`.

Keep `data.json` in the plugin folder when updating manually.

## Development

Run `npm run build` to build and `npm test` to test.
