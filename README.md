# Guará · Cultura — apresentação em slides horizontais

Página editorial da Cultura Guará, recriando os 15 slides do deck original em PowerPoint (`Guara_Cultura.pptx`) em HTML/CSS/JS puro — sem framework, sem instalação.

## Estrutura da pasta

```
guara-cultura/
├── index.html          → os 15 <section class="slide"> dentro de <div id="slides">
├── css/
│   └── style.css        → todo o visual (fontes locais, cores, layout, animações)
├── js/
│   └── main.js           → navegação horizontal (teclado, wheel, setas, swipe, deep-link #N)
├── fonts/                → Neue Haas Grotesk Display (Light/Regular/Medium + itálicos)
│                            e Chivo Mono (Regular/Medium/SemiBold), em .woff2
└── images/
    ├── hero.jpg            → slide 1 (capa)
    ├── origem-quote.jpg    → slide 5 (quebra de imagem)
    ├── mantras.jpg         → slide 6 (abertura dos mantras)
    ├── identidade.jpg      → slides 13–14 (faixa vertical à direita)
    ├── closing.jpg         → slide 15 (fechamento)
    └── logo/                → logotipo em 5 cores da paleta (offwhite, rose, terracota, taupe, preto)
```

## Navegação

- **Setas do teclado** (←/→, ↑/↓), **PageUp/PageDown**, **espaço**, **Home/End**.
- **Scroll do mouse/trackpad** (vertical é convertido em horizontal) e **swipe** em touch.
- **Setas na tela** e **menu lateral** (pula direto para o início de cada capítulo).
- **Deep link**: abrir `index.html#7` já carrega direto no slide 7.

## Como ver a página funcionando

Abra `index.html` direto no navegador, ou use a extensão **Live Server** no VS Code (botão direito → "Open with Live Server") para recarregar automaticamente a cada alteração salva.

## O que editar em cada lugar

- **Trocar um texto** → abra `index.html`, procure o texto (Ctrl+F / Cmd+F) e edite dentro do `<section class="slide" data-slide="N">` correspondente.
- **Trocar uma cor, fonte ou espaçamento** → abra `css/style.css`. As cores da marca estão em `:root { ... }`:
  - `--terracotta`: cor terracota principal (sempre com maior destaque visual)
  - `--off-white`: fundo claro
  - `--ink`: cor do texto escuro / fundo dos slides de identidade
- **Trocar uma foto** → substitua o arquivo correspondente dentro de `images/` mantendo o mesmo nome.
- **Trocar o logotipo** → escolha a variação de cor certa dentro de `images/logo/` (nunca rotacionar, distorcer, ou usar cor fora da paleta).
- **Mudar a navegação entre slides** → `js/main.js`.

Regra de tipografia: títulos usam Neue Haas Grotesk Display apenas nos pesos Light, Regular ou Medium (nunca Bold); o corpo de texto usa Chivo Mono.

## Publicar a página (deixar ela online)

Como você já usa o Vercel para o `guara-catalogo`, o caminho mais simples é o mesmo:
1. Suba esta pasta para um repositório novo no GitHub.
2. No Vercel, importe esse repositório — como é HTML puro, não precisa configurar nenhum build, o Vercel já publica direto.

Qualquer outra dúvida no passo a passo, é só perguntar.
