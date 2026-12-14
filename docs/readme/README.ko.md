# Mobile Home

[简体中文](../../README.md) | [繁體中文](./README.zh-TW.md) | [English](./README.en.md) | [日本語](./README.ja.md) | **한국어** | [Deutsch](./README.de.md) | [Français](./README.fr.md) | [Español](./README.es.md) | [Português](./README.pt.md) | [Українська](./README.uk.md)

Mobile Home은 Obsidian에 스마트폰에 맞춘 홈 화면과 파일 탐색기를 제공하며, 태블릿과 데스크톱에서도 사용할 수 있습니다.

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="Buy Me a Coffee에서 개발 후원하기" width="160"></a>

## 기능

- **홈과 즐겨찾기.** 홈에서 모든 파일, 즐겨찾기, Markdown·PDF·Canvas 분류를 열고 자주 쓰는 폴더를 고정합니다.
- **필터 폴더.** 태그, 상태, 속성 또는 폴더 범위로 노트를 필터링하고 조건을 홈에 저장합니다.
- **세 가지 탐색 보기.** 아이콘, 목록, 카드 보기로 전환하고 노트 요약과 이미지 미리보기를 확인합니다.
- **빠른 기록.** 홈에서 빠른 노트나 일지를 작성하거나 현재 폴더에 노트를 만듭니다.
- **인터페이스 언어.** 기본적으로 Obsidian의 언어를 따르며, 지원하는 언어가 없으면 영어를 사용합니다. 홈 → 플러그인 버전 → 인터페이스 언어에서 10개 언어 중 하나를 선택한 뒤 플러그인을 다시 활성화하거나 Obsidian을 재시작하세요.

## 모바일 화면

| 홈과 즐겨찾기 | 모든 파일 · 아이콘 보기 | 필터 폴더 |
| --- | --- | --- |
| ![탐색 홈의 파일 카테고리, 즐겨찾는 폴더, 필터 폴더](../images/mobile-home.jpg) | ![아이콘 보기의 폴더와 노트](../images/mobile-file-grid.jpg) | ![태그, 상태 및 기타 조건으로 필터 폴더 만들기](../images/mobile-saved-filter.jpg) |

| 목록 보기 | 카드 보기 | 표시 방식 |
| --- | --- | --- |
| ![텍스트 요약과 이미지 미리보기가 포함된 노트 목록](../images/mobile-list-view.jpg) | ![커버 이미지와 내용 요약이 포함된 2열 노트 카드](../images/mobile-card-view.jpg) | ![아이콘, 목록, 카드 보기 전환 및 항목 크기 조절](../images/mobile-display-options.jpg) |

## 설치

[GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest)에서 `main.js`, `manifest.json`, `styles.css`를 다운로드해 보관함(Vault)의 `.obsidian/plugins/navigator-cards/` 폴더에 넣으세요. Obsidian을 다시 시작한 뒤 「설정 → 커뮤니티 플러그인」에서 Mobile Home를 활성화합니다.

수동으로 업데이트할 때는 플러그인 폴더의 `data.json`을 유지하세요.

## 개발

`npm run build`로 빌드하고 `npm test`로 테스트합니다.
