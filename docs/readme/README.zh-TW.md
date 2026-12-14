# Mobile Home

[简体中文](../../README.md) | **繁體中文** | [English](./README.en.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Deutsch](./README.de.md) | [Français](./README.fr.md) | [Español](./README.es.md) | [Português](./README.pt.md) | [Українська](./README.uk.md)

Mobile Home 為 Obsidian 提供專為手機設計的首頁與檔案瀏覽介面，也支援平板與電腦。

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="在 Buy Me a Coffee 支持開發" width="160"></a>

## 功能

- **首頁與收藏。** 從首頁開啟所有檔案、收藏及 Markdown、PDF、Canvas 分類，也可固定常用資料夾。
- **篩選資料夾。** 依標籤、狀態、屬性或資料夾範圍篩選筆記，並將條件儲存為首頁入口。
- **三種瀏覽檢視。** 切換圖示、清單與卡片檢視，瀏覽摘要與圖片預覽。
- **快速記錄。** 在首頁開始速記或日記，或直接在目前的資料夾新增筆記。
- **介面語言。** 預設跟隨 Obsidian，未設定或不支援時使用英文。可在「首頁 → 外掛版本 → 介面語言」選擇 10 種語言，重新啟用外掛或重啟 Obsidian 後生效。

## 手機介面

| 首頁與收藏 | 所有檔案 · 圖示檢視 | 篩選資料夾 |
| --- | --- | --- |
| ![導覽首頁的檔案分類、收藏目錄與篩選資料夾](../images/mobile-home.jpg) | ![圖示檢視中的資料夾與筆記](../images/mobile-file-grid.jpg) | ![透過標籤、狀態與其他條件建立篩選資料夾](../images/mobile-saved-filter.jpg) |

| 清單檢視 | 卡片檢視 | 顯示方式 |
| --- | --- | --- |
| ![含文字摘要與圖片預覽的筆記清單](../images/mobile-list-view.jpg) | ![含封面與內容摘要的雙欄筆記卡片](../images/mobile-card-view.jpg) | ![切換圖示、清單、卡片檢視與調整項目大小](../images/mobile-display-options.jpg) |

## 安裝

從 [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) 下載 `main.js`、`manifest.json` 與 `styles.css`，放入筆記庫的 `.obsidian/plugins/navigator-cards/` 目錄中。重新啟動 Obsidian 後，在「設定 → 第三方外掛」中啟用 Mobile Home。

手動更新時，請保留外掛資料夾中的 `data.json`。

## 開發

執行 `npm run build` 建置，執行 `npm test` 測試。
