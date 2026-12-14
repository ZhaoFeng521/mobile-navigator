# Mobile Home

[简体中文](../../README.md) | [繁體中文](./README.zh-TW.md) | [English](./README.en.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | **Deutsch** | [Français](./README.fr.md) | [Español](./README.es.md) | [Português](./README.pt.md) | [Українська](./README.uk.md)

Mobile Home bietet einen für Smartphones gestalteten Startbildschirm und Dateibrowser für Obsidian und funktioniert auch auf Tablets und Desktops.

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="Die Entwicklung auf Buy Me a Coffee unterstützen" width="160"></a>

## Funktionen

- **Startseite & Favoriten.** Öffne alle Dateien, Favoriten sowie Markdown-, PDF- oder Canvas-Kategorien und hefte häufig genutzte Ordner an.
- **Filterordner.** Filtere Notizen nach Tags, Status, Eigenschaften oder Ordnern und speichere Filter auf der Startseite.
- **Drei Ansichten.** Wechsle zwischen Symbol-, Listen- und Kartenansicht mit Textauszügen und Bildvorschauen.
- **Schnellerfassung.** Erstelle Schnellnotizen und Tagebucheinträge auf der Startseite oder eine Notiz direkt im aktuellen Ordner.
- **Oberflächensprache.** Standardmäßig gilt die Sprache von Obsidian, mit Englisch als Rückfallsprache. Wähle unter Startseite → Plugin-Version → Oberflächensprache aus 10 Sprachen und aktiviere das Plugin erneut oder starte Obsidian neu.

## Mobile Oberfläche

| Startseite & Favoriten | Alle Dateien · Symbolansicht | Filterordner |
| --- | --- | --- |
| ![Dateikategorien, Favoritenordner und Filterordner auf der Navigations-Startseite](../images/mobile-home.jpg) | ![Ordner und Notizen in der Symbolansicht](../images/mobile-file-grid.jpg) | ![Erstellen eines Filterordners mit Tags, Status und weiteren Bedingungen](../images/mobile-saved-filter.jpg) |

| Listenansicht | Kartenansicht | Anzeigeoptionen |
| --- | --- | --- |
| ![Notizliste mit Textauszügen und Bildvorschauen](../images/mobile-list-view.jpg) | ![Zweispaltige Notizkarten mit Titelbildern und Inhaltsauszügen](../images/mobile-card-view.jpg) | ![Wechseln zwischen Symbol-, Listen- und Kartenansicht sowie Anpassen der Elementgröße](../images/mobile-display-options.jpg) |

## Installation

Lade `main.js`, `manifest.json` und `styles.css` von [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) herunter und lege sie in `.obsidian/plugins/navigator-cards/` in deinem Vault ab. Starte Obsidian neu und aktiviere Mobile Home unter „Einstellungen → Community-Plugins“.

Behalte bei manuellen Updates die Datei `data.json` im Plugin-Ordner.

## Entwicklung

Erstelle den Build mit `npm run build` und teste mit `npm test`.
