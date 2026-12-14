# Mobile Home

[简体中文](../../README.md) | [繁體中文](./README.zh-TW.md) | [English](./README.en.md) | **日本語** | [한국어](./README.ko.md) | [Deutsch](./README.de.md) | [Français](./README.fr.md) | [Español](./README.es.md) | [Português](./README.pt.md) | [Українська](./README.uk.md)

Mobile Home は、スマートフォン向けに再設計したホーム画面とファイルブラウザーを Obsidian に追加します。タブレットやデスクトップでも利用できます。

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="Buy Me a Coffee で開発を支援" width="160"></a>

## 主な機能

- **ホームとお気に入り。** ホームからすべてのファイル、お気に入り、Markdown・PDF・Canvas の分類を開けます。よく使うフォルダーを固定できます。
- **フィルターフォルダ。** タグ、ステータス、プロパティ、フォルダーの範囲でノートを絞り込み、条件をホームに保存できます。
- **3つの閲覧ビュー。** アイコン・一覧・カード表示に切り替え、概要や画像のプレビューを確認できます。
- **クイック記録。** ホームでクイックノートや日記を作成したり、現在のフォルダーにノートを追加したりできます。
- **表示言語。** 既定では Obsidian に従い、未設定または未対応の場合は英語を使います。「ホーム → プラグインのバージョン → 表示言語」で 10 言語から選び、プラグインを再度有効にするか Obsidian を再起動してください。

## モバイル画面

| ホームとお気に入り | すべてのファイル · アイコンビュー | フィルターフォルダ |
| --- | --- | --- |
| ![ナビゲーションホームのファイル分類、お気に入りフォルダ、フィルターフォルダ](../images/mobile-home.jpg) | ![アイコンビューで表示されたフォルダとノート](../images/mobile-file-grid.jpg) | ![タグや状態などの条件でフィルターフォルダを作成する画面](../images/mobile-saved-filter.jpg) |

| リストビュー | カードビュー | 表示オプション |
| --- | --- | --- |
| ![テキスト抜粋と画像プレビュー付きのノート一覧](../images/mobile-list-view.jpg) | ![カバー画像と内容抜粋付きの2カラムノートカード](../images/mobile-card-view.jpg) | ![アイコン・リスト・カードビューと項目サイズを切り替える画面](../images/mobile-display-options.jpg) |

## インストール

[GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) から `main.js`、`manifest.json`、`styles.css` をダウンロードし、保管庫（Vault）内の `.obsidian/plugins/navigator-cards/` に配置します。Obsidian を再起動し、「設定 → コミュニティプラグイン」から Mobile Home を有効にしてください。

手動で更新するときは、プラグインフォルダーの `data.json` を残してください。

## 開発

`npm run build` でビルドし、`npm test` でテストします。
