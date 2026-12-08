# Cinelis Take

Portal de filmes e séries feito com HTML, CSS e JavaScript puros, sem frameworks. Projeto de estudo com dados de exemplo.

## O que o site tem

- **Home:** trailer em destaque (reproduzível) e seções de lançamentos, cinema nacional, Marvel, animes e séries.
- **Catálogo:** 64 títulos, com busca pelo nome e filtro por Filme, Série, Anime, Marvel ou Nacional.
- **Detalhes:** sinopse e ficha técnica do título escolhido.
- **Visual:** paleta em tons de azul e creme, fonte Poppins e layout que se adapta ao celular.

## Tecnologias

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura da página (cabeçalho, área principal e rodapé) |
| `style.css` | Cores, fonte e layout responsivo |
| `script.js` | Dados dos títulos, telas, busca e filtros |

As três telas (home, catálogo e detalhes) ficam no mesmo `index.html` e o `script.js` troca o conteúdo conforme o link:

- Home: `index.html`
- Catálogo: `index.html#catalogo`
- Detalhes: `index.html#dark` (o `id` do título no fim)



## Como adicionar um título

No começo do `script.js`, copie um bloco da lista `T` e mude os dados:

```js
{ id: "novo-filme", nome: "Novo Filme", tipo: "Filme", ano: 2026,
  genero: "Ação, Aventura", info: "120 min", autor: "Nome da pessoa",
  sinopse: "Resumo curto do filme." }
```

- `tipo` pode ser `"Filme"`, `"Série"` ou `"Anime"`.
- Para aparecer no filtro **Marvel** ou **Nacional**, inclua essa palavra em `genero`.
- Salve a imagem como `imagens/novo-filme.jpg`.

## Como trocar o trailer em destaque

No bloco `DESTAQUE` do `script.js`, troque o valor de `youtube` pelo código que vem depois de `v=` no endereço do vídeo no YouTube. Confira se o trailer certo abre antes de apresentar.


isaac luka gama — info 4º semestre
