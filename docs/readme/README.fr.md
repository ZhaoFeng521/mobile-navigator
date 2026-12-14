# Mobile Home

[简体中文](../../README.md) | [繁體中文](./README.zh-TW.md) | [English](./README.en.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Deutsch](./README.de.md) | **Français** | [Español](./README.es.md) | [Português](./README.pt.md) | [Українська](./README.uk.md)

Mobile Home propose un nouvel écran d’accueil et un navigateur de fichiers pour Obsidian, adaptés aux téléphones, tablettes et ordinateurs.

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="Soutenir le développement sur Buy Me a Coffee" width="160"></a>

## Fonctionnalités

- **Accueil et favoris.** Accédez aux fichiers, favoris et catégories Markdown, PDF ou Canvas, et épinglez les dossiers fréquents.
- **Dossiers filtrés.** Filtrez les notes par étiquette, statut, propriété ou dossier, puis enregistrez vos filtres sur l’accueil.
- **Trois vues de navigation.** Passez de la vue en icônes à la liste ou aux cartes, avec extraits et aperçus d’images.
- **Prise de notes rapide.** Créez une note rapide ou une entrée de journal depuis l’accueil, ou une note dans le dossier courant.
- **Langue de l’interface.** La langue suit Obsidian par défaut, avec l’anglais en secours. Choisissez parmi 10 langues sous Accueil → Version de l’extension → Langue de l’interface, puis réactivez l’extension ou redémarrez Obsidian.

## Interface mobile

| Accueil et favoris | Tous les fichiers · Vue icônes | Dossiers filtrés |
| --- | --- | --- |
| ![Catégories de fichiers, dossiers favoris et dossiers filtrés sur la page d'accueil](../images/mobile-home.jpg) | ![Dossiers et notes en vue icônes](../images/mobile-file-grid.jpg) | ![Création d'un dossier filtré avec tags, statut et autres conditions](../images/mobile-saved-filter.jpg) |

| Vue liste | Vue cartes | Options d'affichage |
| --- | --- | --- |
| ![Liste de notes avec extraits de texte et aperçus d'images](../images/mobile-list-view.jpg) | ![Cartes de notes sur deux colonnes avec images de couverture et extraits](../images/mobile-card-view.jpg) | ![Changement entre les vues icônes, liste et cartes et réglage de la taille](../images/mobile-display-options.jpg) |

## Installation

Téléchargez `main.js`, `manifest.json` et `styles.css` depuis [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) et placez-les dans `.obsidian/plugins/navigator-cards/` au sein de votre coffre. Redémarrez Obsidian, puis activez Mobile Home dans « Paramètres → Modules complémentaires ».

Pour une mise à jour manuelle, conservez `data.json` dans le dossier de l’extension.

## Développement

Compilez avec `npm run build` et testez avec `npm test`.
