# Commits sugeridos

O projeto ainda não tem histórico Git. Este arquivo guarda a ordem dos commits, a mensagem de cada um e os arquivos incluídos. Aplique na ordem.

## Como aplicar

```bash
git init -b main
git add data/igrejas/presbiteriana.json content/igrejas/presbiteriana.md
git commit -m "feat(dados): dados da Igreja Presbiteriana em JSON"

git add layouts/_default/single.html layouts/partials/pregacao.html assets/js/pregacoes.js
git commit -m "feat(ficha): cronograma, culto público, pregações e sociedades"

git add content/sociedades layouts/sociedades
git commit -m "feat(sociedades): páginas da UMP e da EBD"

git add assets/css/main.css
git commit -m "fix(css): estilos da ficha, sociedades e pregações"

git add README.md
git commit -m "docs(readme): campos da ficha e dados em JSON"

git add COMMITS.md
git commit -m "docs: arquivo de commits sugeridos"
```

## 1. Dados da igreja em JSON

`feat(dados): dados da Igreja Presbiteriana em JSON`

- `data/igrejas/presbiteriana.json` (novo): hinário, culto público, cronograma, sociedades, mensagens.
- `content/igrejas/presbiteriana.md`: ganha família, tradição, dia de guarda, presbitério, pastores e redes. Cronograma, sociedades, liturgias e pregações saem do front matter e passam para o JSON.

## 2. Ficha com culto público, pregações e sociedades

`feat(ficha): cronograma, culto público, pregações e sociedades`

- `layouts/_default/single.html`: blocos de cronograma, culto público, sociedades (cartões com link) e tradição, dia de guarda e filiação na lateral. Os blocos só aparecem quando a igreja tem o dado.
- `layouts/partials/pregacao.html` (novo): acordeão de uma pregação, com anotações e botão de copiar link.
- `assets/js/pregacoes.js` (novo): abre a pregação indicada no endereço e copia o link.

## 3. Páginas das sociedades

`feat(sociedades): páginas da UMP e da EBD`

- `content/sociedades/` (novo): `_index.md`, `ump.md`, `ebd.md`.
- `layouts/sociedades/single.html` (novo): liturgias, mensagens, Instagram e presidente da sociedade.

## 4. Estilos

`fix(css): estilos da ficha, sociedades e pregações`

- `assets/css/main.css`: o projeto não tinha as regras de ficha (`.corpo`, `.lateral`, `.bloco-titulo`, `.dados`, `.badge` e outras). Esta correção as adiciona, junto com os estilos de cronograma, pregações, sociedades e liturgias.

## 5. Documentação

`docs(readme): campos da ficha e dados em JSON`

- `README.md`: campos opcionais da ficha e onde ficam os dados em JSON.

## 6. Arquivo de commits

`docs: arquivo de commits sugeridos`

- `COMMITS.md` (este arquivo).
