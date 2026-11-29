# Mobile Home

[简体中文](../../README.md) | [繁體中文](./README.zh-TW.md) | [English](./README.en.md) | [日本語](./README.ja.md) | **한국어** | [Deutsch](./README.de.md) | [Français](./README.fr.md) | [Español](./README.es.md) | [Português](./README.pt.md)

Mobile Home는 Obsidian을 위한 크로스 디바이스 파일 탐색 홈 화면 플러그인입니다. 홈 화면에서 모든 파일, 즐겨찾기, 그리고 Markdown·PDF·Canvas 카테고리를 바로 열 수 있으며, 자주 쓰는 폴더를 홈에 고정하거나 태그·노트 상태 등의 조건을 필터 폴더로 저장할 수 있습니다. 파일을 탐색할 때 아이콘, 목록, 카드 세 가지 보기를 전환할 수 있고 현재 폴더에 바로 새 노트를 만들 수도 있습니다. 스마트폰에서는 모바일 레이아웃이, 데스크톱과 태블릿에서는 데스크톱 레이아웃이 적용됩니다.

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="Buy Me a Coffee에서 개발 후원하기" width="160"></a>

## 기능

- **홈과 즐겨찾기.** 왼쪽 리본(도구 모음)에서 탐색 홈을 열 수 있습니다. 「즐겨찾는 폴더」 옆의 「추가」를 눌러 자주 사용하는 폴더를 홈에 배치할 수 있으며, 플러그인 설정에서 탐색 페이지를 기본 홈 화면으로 지정할 수도 있습니다.
- **필터 폴더.** 홈 화면에서 「필터 폴더」 옆의 「새로 만들기」를 누르고 태그나 노트 상태를 선택하세요. 「추가 조건」을 통해 폴더 범위, 속성, 링크 기준으로 결과를 더 좁힐 수 있습니다. 필터 이름을 입력하고 「저장 후 보기」를 누르면 다음부터 홈 화면에서 조건에 맞는 노트를 바로 열 수 있습니다.
- **세 가지 탐색 보기.** 폴더 도구 모음의 「표시 방식」에서 아이콘, 목록, 카드 보기를 전환하고 항목 크기를 조절할 수 있습니다. 목록과 카드 보기에서는 노트 요약과 이미지 미리보기를 표시할 수 있으며, 이름·생성일·수정일 순으로 정렬할 수 있습니다.
- **빠른 기록.** 홈 화면의 새로 만들기 버튼으로 빠른 메모나 데일리 노트를 시작할 수 있고, 폴더 안에서는 해당 폴더에 바로 노트를 생성할 수 있습니다.
- **인터페이스 언어.** 기본적으로 Obsidian의 언어를 따르며, 설정되지 않았거나 지원하지 않는 언어는 영어로 표시합니다. 별도의 언어를 사용하려면 Mobile Home 설정에서 홈 → 플러그인 버전 → 인터페이스 언어를 열고, 선택 후 플러그인을 다시 활성화하거나 Obsidian을 다시 시작하세요.

## 모바일 화면

| 홈과 즐겨찾기 | 모든 파일 · 아이콘 보기 | 필터 폴더 |
| --- | --- | --- |
| ![탐색 홈의 파일 카테고리, 즐겨찾는 폴더, 필터 폴더](../images/mobile-home.jpg) | ![아이콘 보기의 폴더와 노트](../images/mobile-file-grid.jpg) | ![태그, 상태 및 기타 조건으로 필터 폴더 만들기](../images/mobile-saved-filter.jpg) |

| 목록 보기 | 카드 보기 | 표시 방식 |
| --- | --- | --- |
| ![텍스트 요약과 이미지 미리보기가 포함된 노트 목록](../images/mobile-list-view.jpg) | ![커버 이미지와 내용 요약이 포함된 2열 노트 카드](../images/mobile-card-view.jpg) | ![아이콘, 목록, 카드 보기 전환 및 항목 크기 조절](../images/mobile-display-options.jpg) |

## 설치

[GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest)에서 `main.js`, `manifest.json`, `styles.css`를 다운로드해 보관함(Vault)의 `.obsidian/plugins/navigator-cards/` 폴더에 넣으세요. Obsidian을 다시 시작한 뒤 「설정 → 커뮤니티 플러그인」에서 Mobile Home를 활성화합니다.

이전에 `1.2.5` 같은 테스트 버전을 설치한 적이 있다면, 같은 폴더의 `data.json`은 그대로 두고 위 세 파일만 수동으로 덮어쓰세요. 정식 등록 버전의 이후 업데이트는 Obsidian의 커뮤니티 플러그인 화면에서 설치할 수 있습니다.

## 개발

개발 명령어는 `npm run build`, `npm test`, `npm run test:ui`입니다.
