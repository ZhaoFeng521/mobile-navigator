# Mobile Home

[简体中文](../../README.md) | [繁體中文](./README.zh-TW.md) | [English](./README.en.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | **Deutsch** | [Français](./README.fr.md) | [Español](./README.es.md) | [Português](./README.pt.md)

Mobile Home bietet eine geräteübergreifende Startseite für die Dateinavigation in Obsidian. Von der Startseite aus kannst du „Alle Dateien“, „Favoriten“ sowie die Kategorien Markdown, PDF und Canvas öffnen, häufig genutzte Ordner anheften oder Kriterien wie Tags und Notizstatus als Filterordner speichern. Beim Durchsuchen kannst du zwischen Symbol-, Listen- und Kartenansicht wechseln und direkt im aktuellen Ordner neue Notizen erstellen. Smartphones verwenden ein mobiles Layout, während Computer und Tablets ein Desktop-Layout nutzen.

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="Die Entwicklung auf Buy Me a Coffee unterstützen" width="160"></a>

## Funktionen

- **Startseite & Favoriten.** Öffne die Navigations-Startseite über die linke Seitenleiste (Ribbon). Tippe neben „Favoritenordner“ auf „Hinzufügen“, um häufig genutzte Ordner auf der Startseite zu platzieren. In den Plugin-Einstellungen kannst du die Navigationsseite auch als Standard-Startseite festlegen.
- **Filterordner.** Tippe auf der Startseite neben „Filterordner“ auf „Neu“ und wähle Tags oder den Notizstatus aus. Mit „Weitere Bedingungen“ lassen sich Ergebnisse nach Ordnerbereich, Eigenschaften und Links eingrenzen. Vergib einen Namen für den Filter und tippe auf „Speichern & anzeigen“, um passende Notizen künftig direkt von der Startseite aus zu öffnen.
- **Drei Ansichten.** Öffne in der Ordner-Symbolleiste „Anzeige“, um zwischen Symbol-, Listen- und Kartenansicht zu wählen und die Elementgröße anzupassen. Listen- und Kartenansichten können Notizauszüge und Bildvorschauen anzeigen; sortiert werden kann nach Name, Erstellungszeit oder Änderungszeit.
- **Schnellerfassung.** Über die Neu-Schaltfläche auf der Startseite startest du eine schnelle Notiz oder Tagesnotiz; in einem Ordner erstellst du Notizen direkt im jeweiligen Verzeichnis.
- **Oberflächensprache.** Mobile Home folgt standardmäßig der Sprache von Obsidian und verwendet Englisch, wenn keine unterstützte Sprache eingestellt ist. Eine andere Sprache lässt sich in den Einstellungen unter Startseite → Plugin-Version → Oberflächensprache wählen. Aktiviere danach das Plugin erneut oder starte Obsidian neu.

## Mobile Oberfläche

| Startseite & Favoriten | Alle Dateien · Symbolansicht | Filterordner |
| --- | --- | --- |
| ![Dateikategorien, Favoritenordner und Filterordner auf der Navigations-Startseite](../images/mobile-home.jpg) | ![Ordner und Notizen in der Symbolansicht](../images/mobile-file-grid.jpg) | ![Erstellen eines Filterordners mit Tags, Status und weiteren Bedingungen](../images/mobile-saved-filter.jpg) |

| Listenansicht | Kartenansicht | Anzeigeoptionen |
| --- | --- | --- |
| ![Notizliste mit Textauszügen und Bildvorschauen](../images/mobile-list-view.jpg) | ![Zweispaltige Notizkarten mit Titelbildern und Inhaltsauszügen](../images/mobile-card-view.jpg) | ![Wechseln zwischen Symbol-, Listen- und Kartenansicht sowie Anpassen der Elementgröße](../images/mobile-display-options.jpg) |

## Installation

Lade `main.js`, `manifest.json` und `styles.css` von [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) herunter und lege sie in `.obsidian/plugins/navigator-cards/` in deinem Vault ab. Starte Obsidian neu und aktiviere Mobile Home unter „Einstellungen → Community-Plugins“.

Wenn du zuvor eine Testversion wie `1.2.5` installiert hast, überschreibe diese drei Dateien manuell und behalte die `data.json` im selben Ordner bei. Zukünftige Updates veröffentlichter Versionen werden über die Community-Plugins-Oberfläche von Obsidian installiert.

## Entwicklung

Die Entwicklungsbefehle lauten `npm run build`, `npm test` und `npm run test:ui`.
