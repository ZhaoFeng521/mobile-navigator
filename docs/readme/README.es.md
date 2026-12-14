# Mobile Home

[简体中文](../../README.md) | [繁體中文](./README.zh-TW.md) | [English](./README.en.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Deutsch](./README.de.md) | [Français](./README.fr.md) | **Español** | [Português](./README.pt.md) | [Українська](./README.uk.md)

Mobile Home ofrece a Obsidian una pantalla de inicio y un explorador de archivos diseñados para teléfonos, tabletas y equipos de escritorio.

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="Apoyar el desarrollo en Buy Me a Coffee" width="160"></a>

## Funciones

- **Inicio y favoritos.** Abre todos los archivos, favoritos y categorías de Markdown, PDF o Canvas. Fija las carpetas más usadas.
- **Carpetas de filtro.** Filtra notas por etiquetas, estado, propiedades o carpeta y guarda los filtros en Inicio.
- **Tres vistas de navegación.** Alterna entre iconos, lista y tarjetas, con extractos y vistas previas de imágenes.
- **Captura rápida.** Crea una nota rápida o una entrada de diario desde Inicio, o una nota dentro de la carpeta actual.
- **Idioma de la interfaz.** Sigue el idioma de Obsidian por defecto y recurre al inglés si hace falta. Elige entre 10 idiomas en Inicio → Versión del complemento → Idioma de la interfaz y vuelve a activar el complemento o reinicia Obsidian.

## Interfaz móvil

| Inicio y favoritos | Todos los archivos · Vista de iconos | Carpetas de filtro |
| --- | --- | --- |
| ![Categorías de archivos, carpetas favoritas y carpetas de filtro en la página de inicio](../images/mobile-home.jpg) | ![Carpetas y notas en vista de iconos](../images/mobile-file-grid.jpg) | ![Creación de una carpeta de filtro con etiquetas, estado y otras condiciones](../images/mobile-saved-filter.jpg) |

| Vista de lista | Vista de tarjetas | Opciones de visualización |
| --- | --- | --- |
| ![Lista de notas con extractos de texto y vistas previas de imágenes](../images/mobile-list-view.jpg) | ![Tarjetas de notas en dos columnas con portada y extracto de contenido](../images/mobile-card-view.jpg) | ![Cambio entre vistas de iconos, lista y tarjetas y ajuste del tamaño](../images/mobile-display-options.jpg) |

## Instalación

Descarga `main.js`, `manifest.json` y `styles.css` desde [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) y colócalos en `.obsidian/plugins/navigator-cards/` dentro de tu bóveda. Reinicia Obsidian y activa Mobile Home en «Ajustes → Complementos de la comunidad».

Conserva `data.json` en la carpeta del complemento al actualizar manualmente.

## Desarrollo

Compila con `npm run build` y ejecuta las pruebas con `npm test`.
