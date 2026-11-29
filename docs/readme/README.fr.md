# Mobile Home

[简体中文](../../README.md) | [繁體中文](./README.zh-TW.md) | [English](./README.en.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Deutsch](./README.de.md) | **Français** | [Español](./README.es.md) | [Português](./README.pt.md)

Mobile Home offre à Obsidian une page d'accueil multi-appareils dédiée à la navigation de fichiers. Depuis l'accueil, vous pouvez ouvrir Tous les fichiers, les Favoris ainsi que les catégories Markdown, PDF et Canvas, épingler vos dossiers fréquents sur l'accueil ou enregistrer des critères comme les tags et le statut des notes sous forme de dossiers filtrés. Lors de la navigation, vous pouvez basculer entre les vues icônes, liste et cartes, et créer directement une nouvelle note dans le dossier courant. Les téléphones utilisent une mise en page mobile, tandis que les ordinateurs et tablettes utilisent une mise en page bureau.

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="Soutenir le développement sur Buy Me a Coffee" width="160"></a>

## Fonctionnalités

- **Accueil et favoris.** Ouvrez la page d'accueil de navigation depuis le ruban latéral gauche. Appuyez sur « Ajouter » à côté de « Dossiers favoris » pour placer vos dossiers fréquents sur l'accueil. Vous pouvez également définir cette page comme page d'accueil par défaut dans les paramètres du module.
- **Dossiers filtrés.** Sur l'accueil, appuyez sur « Nouveau » à côté de « Dossiers filtrés » puis choisissez des tags ou un statut de note. Utilisez « Plus de conditions » pour affiner les résultats par dossier, propriétés et liens. Nommez le filtre puis appuyez sur « Enregistrer et afficher » pour ouvrir directement les notes correspondantes depuis l'accueil par la suite.
- **Trois vues de navigation.** Ouvrez « Affichage » dans la barre d'outils d'un dossier pour choisir la vue icônes, liste ou cartes et ajuster la taille des éléments. Les vues liste et cartes peuvent afficher des extraits de notes et des aperçus d'images, avec un tri par nom, date de création ou date de modification.
- **Prise de notes rapide.** Appuyez sur le bouton de création sur l'accueil pour démarrer une note rapide ou une note quotidienne ; dans un dossier, créez directement une note dans ce répertoire.
- **Langue de l’interface.** Mobile Home suit par défaut la langue d’Obsidian et utilise l’anglais si elle est absente ou indisponible. Pour choisir une autre langue, ouvrez les paramètres de Mobile Home, puis Accueil → Version de l’extension → Langue de l’interface. Réactivez ensuite le module ou redémarrez Obsidian.

## Interface mobile

| Accueil et favoris | Tous les fichiers · Vue icônes | Dossiers filtrés |
| --- | --- | --- |
| ![Catégories de fichiers, dossiers favoris et dossiers filtrés sur la page d'accueil](../images/mobile-home.jpg) | ![Dossiers et notes en vue icônes](../images/mobile-file-grid.jpg) | ![Création d'un dossier filtré avec tags, statut et autres conditions](../images/mobile-saved-filter.jpg) |

| Vue liste | Vue cartes | Options d'affichage |
| --- | --- | --- |
| ![Liste de notes avec extraits de texte et aperçus d'images](../images/mobile-list-view.jpg) | ![Cartes de notes sur deux colonnes avec images de couverture et extraits](../images/mobile-card-view.jpg) | ![Changement entre les vues icônes, liste et cartes et réglage de la taille](../images/mobile-display-options.jpg) |

## Installation

Téléchargez `main.js`, `manifest.json` et `styles.css` depuis [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) et placez-les dans `.obsidian/plugins/navigator-cards/` au sein de votre coffre. Redémarrez Obsidian, puis activez Mobile Home dans « Paramètres → Modules complémentaires ».

Si vous aviez précédemment installé une version de test telle que `1.2.5`, remplacez manuellement ces trois fichiers tout en conservant `data.json` dans le même dossier. Les mises à jour ultérieures des versions publiées s'installent depuis l'interface des modules complémentaires d'Obsidian.

## Développement

Les commandes de développement sont `npm run build`, `npm test` et `npm run test:ui`.
