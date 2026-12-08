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

## Como rodar no VS Code

1. Deixe `index.html`, `style.css` e `script.js` na mesma pasta, com a pasta `imagens` ao lado.
2. Abra a pasta no VS Code (**File > Open Folder**).
3. Clique com o botão direito em `index.html` e escolha **Open with Live Server** (extensão "Live Server"). Também dá para abrir o arquivo no navegador, mas o trailer pode não carregar sem o Live Server.

## Imagens dos pôsteres

Coloque os pôsteres em `imagens/`, em `.jpg`, com o mesmo nome do `id` do título (por exemplo `imagens/dark.jpg`). A lista completa está em `lista-de-imagens.txt`. Sem imagem, o card mostra um bloco azul com o nome do título.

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

## Como publicar (GitHub Pages)

1. Crie um repositório no GitHub e envie `index.html`, `style.css`, `script.js`, `README.md` e a pasta `imagens`.
2. Em **Settings > Pages**, escolha a branch `main` e a pasta `/ (root)`.
3. Em um ou dois minutos o link aparece: `https://seu-usuario.github.io/nome-do-repositorio/`.

Depois de publicado, os nomes das imagens precisam estar em minúsculas e iguais aos da lista.

## Autor

[Seu nome] — [Turma e disciplina]
