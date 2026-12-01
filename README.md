# Cardápio online · Black Dog English Pub

Cardápio digital somente para visualização: sanduíches, petiscos, opções vegetarianas, drinks, soft drinks e doses. Está em português, inglês e espanhol.

## Como publicar no GitHub Pages

1. Crie uma conta em https://github.com (se ainda não tiver).
2. Clique em **New repository**, dê um nome (ex.: `cardapio-blackdog`), marque **Public** e crie.
3. Na página do repositório, clique em **uploading an existing file** e arraste **todos os arquivos desta pasta**. Depois clique em **Commit changes**.
4. Vá em **Settings → Pages**. Em *Source*, escolha **Deploy from a branch**, depois a branch **main** e a pasta **/ (root)**. Clique em **Save**.
5. Em 1 ou 2 minutos o cardápio fica no ar em:
   `https://SEU-USUARIO.github.io/cardapio-blackdog/`

Dica: gere um QR Code com esse link e coloque nas mesas.

## Como alterar preços e itens

Edite apenas o arquivo **`menu-data.js`** (dá para editar direto no site do GitHub clicando no lápis ✏️).

- Preço: altere o número em `price: 36`.
- Item sem preço definido: use `price: null` e aparece "Consulte".
- Remover um item: apague o bloco `{ ... },` dele.
- Foto: envie o arquivo `.jpg` para o repositório e informe o nome em `img: "nome-da-foto"`.
- Selos: `tags: ["lactose", "gluten", "veg"]`.

Salve com **Commit changes** e o site atualiza sozinho em cerca de 1 minuto.

## Arquivos

- `index.html`: a página
- `style.css`: o visual (cores, fontes, papel amassado, etiquetas de preço)
- `menu-data.js`: **ITENS E PREÇOS** (edite aqui)
- `app.js`: monta o cardápio e a troca de idioma
- `*.jpg` / `logo.png`: fotos e logo
- `*.woff2`: fontes (Anton, Caveat, Montserrat)
