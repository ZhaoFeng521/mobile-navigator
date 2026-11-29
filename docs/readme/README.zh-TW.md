# Mobile Home

[简体中文](../../README.md) | **繁體中文** | [English](./README.en.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Deutsch](./README.de.md) | [Français](./README.fr.md) | [Español](./README.es.md) | [Português](./README.pt.md)

Mobile Home 為 Obsidian 提供跨裝置的檔案導覽首頁。你可以從首頁開啟所有檔案、收藏，以及 Markdown、PDF、Canvas 分類，把常用資料夾釘選到首頁，或將標籤與筆記狀態等條件儲存為篩選資料夾。瀏覽檔案時可在圖示、清單與卡片三種檢視模式之間切換，也能直接在目前資料夾建立新筆記。手機採用行動版面配置，電腦與平板則採用桌面版面配置。

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="在 Buy Me a Coffee 支持開發" width="160"></a>

## 功能

- **首頁與收藏。** 從左側工具列開啟導覽首頁。點擊「收藏的資料夾」旁的「新增」，即可把常用目錄放到首頁，也能在外掛設定中將導覽頁設為預設首頁。
- **篩選資料夾。** 在首頁點擊「篩選資料夾」旁的「新增」，選擇標籤或筆記狀態；可展開「更多條件」依資料夾範圍、屬性與連結縮小結果。為篩選命名後點擊「儲存並檢視」，下次即可從首頁直接開啟符合條件的筆記。
- **三種瀏覽檢視。** 在目錄工具列開啟「顯示方式」，選擇圖示、清單或卡片檢視，並調整項目大小。清單與卡片檢視可顯示筆記摘要與圖片預覽，亦支援依名稱、建立時間或修改時間排序。
- **快速記錄。** 在首頁點擊新增按鈕即可開始速記或撰寫日記；在資料夾內則可直接於該目錄建立新筆記。
- **介面語言。** 預設跟隨 Obsidian 的語言設定。未設定或不支援時使用英文。你也可以在 Mobile Home 設定的「首頁 → 外掛版本 → 介面語言」個別選擇語言，重新啟用外掛或重啟 Obsidian 後生效。

## 手機介面

| 首頁與收藏 | 所有檔案 · 圖示檢視 | 篩選資料夾 |
| --- | --- | --- |
| ![導覽首頁的檔案分類、收藏目錄與篩選資料夾](../images/mobile-home.jpg) | ![圖示檢視中的資料夾與筆記](../images/mobile-file-grid.jpg) | ![透過標籤、狀態與其他條件建立篩選資料夾](../images/mobile-saved-filter.jpg) |

| 清單檢視 | 卡片檢視 | 顯示方式 |
| --- | --- | --- |
| ![含文字摘要與圖片預覽的筆記清單](../images/mobile-list-view.jpg) | ![含封面與內容摘要的雙欄筆記卡片](../images/mobile-card-view.jpg) | ![切換圖示、清單、卡片檢視與調整項目大小](../images/mobile-display-options.jpg) |

## 安裝

從 [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) 下載 `main.js`、`manifest.json` 與 `styles.css`，放入筆記庫的 `.obsidian/plugins/navigator-cards/` 目錄中。重新啟動 Obsidian 後，在「設定 → 第三方外掛」中啟用 Mobile Home。

如果先前安裝過 `1.2.5` 等測試版本，請手動覆蓋上述三個檔案，並保留同一目錄下的 `data.json`。正式上架版本的後續更新可透過 Obsidian 的第三方外掛介面安裝。

## 開發

開發常用指令為 `npm run build`、`npm test` 與 `npm run test:ui`。
