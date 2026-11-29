# Mobile Home

[简体中文](../../README.md) | [繁體中文](./README.zh-TW.md) | [English](./README.en.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Deutsch](./README.de.md) | [Français](./README.fr.md) | **Español** | [Português](./README.pt.md)

Mobile Home ofrece una página de inicio multiplataforma para navegar por los archivos de Obsidian. Desde el inicio puedes abrir Todos los archivos, Favoritos y las categorías de Markdown, PDF y Canvas, fijar carpetas frecuentes en la pantalla principal o guardar criterios como etiquetas y estado de las notas como carpetas de filtro. Al explorar archivos puedes alternar entre las vistas de iconos, lista y tarjetas, así como crear notas nuevas directamente en la carpeta actual. Los teléfonos usan un diseño móvil, mientras que ordenadores y tabletas usan un diseño de escritorio.

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="Apoyar el desarrollo en Buy Me a Coffee" width="160"></a>

## Funciones

- **Inicio y favoritos.** Abre la página de inicio de navegación desde la barra lateral izquierda. Pulsa «Añadir» junto a «Carpetas favoritas» para colocar tus directorios habituales en el inicio. También puedes establecer la página de navegación como inicio predeterminado en los ajustes del complemento.
- **Carpetas de filtro.** En el inicio, pulsa «Nuevo» junto a «Carpetas de filtro» y elige etiquetas o el estado de la nota. Usa «Más condiciones» para acotar los resultados por ámbito de carpeta, propiedades y enlaces. Ponle un nombre al filtro y pulsa «Guardar y ver» para abrir las notas coincidentes directamente desde el inicio la próxima vez.
- **Tres vistas de navegación.** Abre «Visualización» en la barra de herramientas de la carpeta para elegir entre vista de iconos, lista o tarjetas y ajustar el tamaño de los elementos. Las vistas de lista y tarjetas pueden mostrar resúmenes de notas y vistas previas de imágenes, y permiten ordenar por nombre, fecha de creación o fecha de modificación.
- **Captura rápida.** Pulsa el botón de nuevo en el inicio para empezar una nota rápida o una nota diaria; dentro de una carpeta, crea una nota directamente en ese directorio.
- **Idioma de la interfaz.** Mobile Home usa el idioma de Obsidian de forma predeterminada y recurre al inglés si no hay un idioma compatible. Para elegir otro idioma, abre los ajustes de Mobile Home y ve a Inicio → Versión del complemento → Idioma de la interfaz. Luego vuelve a activar el complemento o reinicia Obsidian.

## Interfaz móvil

| Inicio y favoritos | Todos los archivos · Vista de iconos | Carpetas de filtro |
| --- | --- | --- |
| ![Categorías de archivos, carpetas favoritas y carpetas de filtro en la página de inicio](../images/mobile-home.jpg) | ![Carpetas y notas en vista de iconos](../images/mobile-file-grid.jpg) | ![Creación de una carpeta de filtro con etiquetas, estado y otras condiciones](../images/mobile-saved-filter.jpg) |

| Vista de lista | Vista de tarjetas | Opciones de visualización |
| --- | --- | --- |
| ![Lista de notas con extractos de texto y vistas previas de imágenes](../images/mobile-list-view.jpg) | ![Tarjetas de notas en dos columnas con portada y extracto de contenido](../images/mobile-card-view.jpg) | ![Cambio entre vistas de iconos, lista y tarjetas y ajuste del tamaño](../images/mobile-display-options.jpg) |

## Instalación

Descarga `main.js`, `manifest.json` y `styles.css` desde [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) y colócalos en `.obsidian/plugins/navigator-cards/` dentro de tu bóveda. Reinicia Obsidian y activa Mobile Home en «Ajustes → Complementos de la comunidad».

Si habías instalado anteriormente una versión de prueba como `1.2.5`, sobrescribe manualmente esos tres archivos conservando `data.json` en la misma carpeta. Las actualizaciones posteriores de las versiones publicadas se instalan desde la interfaz de complementos de la comunidad de Obsidian.

## Desarrollo

Los comandos de desarrollo son `npm run build`, `npm test` y `npm run test:ui`.
