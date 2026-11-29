# Mobile Home

[简体中文](../../README.md) | [繁體中文](./README.zh-TW.md) | [English](./README.en.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Deutsch](./README.de.md) | [Français](./README.fr.md) | [Español](./README.es.md) | **Português**

O Mobile Home oferece uma página inicial multiplataforma de navegação de arquivos para o Obsidian. A partir da página inicial, você pode abrir Todos os arquivos, Favoritos e as categorias Markdown, PDF e Canvas, fixar pastas frequentes no início ou salvar critérios como tags e status das notas como pastas de filtro. Ao navegar pelos arquivos, é possível alternar entre os modos de ícones, lista e cartões, além de criar novas notas diretamente na pasta atual. Celulares usam um layout móvel, enquanto computadores e tablets usam um layout de desktop.

<a href="https://buymeacoffee.com/zhaofeng"><img src="../images/buy-me-a-coffee.png" alt="Apoiar o desenvolvimento no Buy Me a Coffee" width="160"></a>

## Recursos

- **Início e favoritos.** Abra a página inicial de navegação pela barra lateral esquerda. Toque em "Adicionar" ao lado de "Pastas favoritas" para colocar diretórios usados com frequência no início. Você também pode definir a página de navegação como página inicial padrão nas configurações do plugin.
- **Pastas de filtro.** Na página inicial, toque em "Novo" ao lado de "Pastas de filtro" e escolha tags ou o status da nota. Use "Mais condições" para refinar os resultados por escopo de pasta, propriedades e links. Dê um nome ao filtro e toque em "Salvar e visualizar" para abrir as notas correspondentes diretamente do início na próxima vez.
- **Três modos de visualização.** Abra "Exibição" na barra de ferramentas da pasta para escolher entre visualização em ícones, lista ou cartões e ajustar o tamanho dos itens. As visualizações em lista e cartões podem exibir trechos das notas e prévias de imagens, com ordenação por nome, data de criação ou data de modificação.
- **Captura rápida.** Toque no botão de novo na página inicial para começar uma nota rápida ou nota diária; dentro de uma pasta, crie uma nota diretamente nesse diretório.
- **Idioma da interface.** Por padrão, o Mobile Home segue o idioma do Obsidian e usa inglês quando não há um idioma compatível. Para escolher outro idioma, abra as configurações do Mobile Home e acesse Início → Versão do plugin → Idioma da interface. Depois, reative o plugin ou reinicie o Obsidian.

## Interface móvel

| Início e favoritos | Todos os arquivos · Visualização em ícones | Pastas de filtro |
| --- | --- | --- |
| ![Categorias de arquivos, pastas favoritas e pastas de filtro na página inicial](../images/mobile-home.jpg) | ![Pastas e notas na visualização em ícones](../images/mobile-file-grid.jpg) | ![Criação de pasta de filtro com tags, status e outras condições](../images/mobile-saved-filter.jpg) |

| Visualização em lista | Visualização em cartões | Opções de exibição |
| --- | --- | --- |
| ![Lista de notas com trechos de texto e prévias de imagens](../images/mobile-list-view.jpg) | ![Cartões de notas em duas colunas com capa e resumo do conteúdo](../images/mobile-card-view.jpg) | ![Alternância entre ícones, lista e cartões e ajuste do tamanho dos itens](../images/mobile-display-options.jpg) |

## Instalação

Baixe `main.js`, `manifest.json` e `styles.css` em [GitHub Releases](https://github.com/ZhaoFeng521/mobile-navigator/releases/latest) e coloque-os em `.obsidian/plugins/navigator-cards/` no seu cofre (vault). Reinicie o Obsidian e ative o Mobile Home em "Configurações → Plugins da comunidade".

Se você instalou anteriormente uma versão de teste como `1.2.5`, substitua manualmente esses três arquivos mantendo o `data.json` na mesma pasta. As atualizações futuras das versões publicadas serão instaladas pela interface de plugins da comunidade do Obsidian.

## Desenvolvimento

Os comandos de desenvolvimento são `npm run build`, `npm test` e `npm run test:ui`.
