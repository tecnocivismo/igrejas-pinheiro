<div align="center">

<img src="static/logo.svg" alt="Igrejas de Pinheiro" width="96" height="96">

# Igrejas de Pinheiro

**Documentando a história do Evangelho em Pinheiro, no Maranhão, através das igrejas (e projetos) locais.**

[![Hugo](https://img.shields.io/badge/Hugo-0.170-ff4088?logo=hugo&logoColor=white)](https://gohugo.io)
[![Site estático](https://img.shields.io/badge/site-100%25%20est%C3%A1tico-2d5e46)](https://igrejas.tecnocivismo.com.br)
[![Licença do conteúdo](https://img.shields.io/badge/conte%C3%BAdo-CC%20BY--SA%204.0-1c2b2e)](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br)
[![Licença do código](https://img.shields.io/badge/c%C3%B3digo-MIT-7a3e6b)](LICENSE)

[**Ver o site**](https://igrejas.tecnocivismo.com.br) · [Fichas](https://igrejas.tecnocivismo.com.br/igrejas/) · [Sobre o projeto](https://igrejas.tecnocivismo.com.br/sobre/)

</div>

---

## O que é isto

Um acervo aberto das igrejas evangélicas de **Pinheiro, Maranhão**. Para cada igreja, o site reúne **onde ela fica** (mapa com coordenadas), **de onde veio** (a história contada por quem viveu), **o que declara crer** e **como se organiza**, sempre com a fonte. Quando um dado não foi confirmado, a ficha diz isso em vez de preencher com suposição.

Também entram projetos sociais (`content/projetos/`, com ou sem vínculo com uma igreja) e projetos sem vínculo confessional, em **Graça comum em ação** (`content/graca-comum/`).

## Fichas publicadas até agora

- Igreja Presbiteriana de Pinheiro (Centro) — história completa
- Primeira Igreja Batista de Pinheiro (Centro)
- Catedral das Assembleias de Deus Missão — Ministério de Pinheiro (Centro)
- Igreja Adventista do Sétimo Dia — Central (Centro)
- Igreja Adventista do Sétimo Dia — Floresta (Floresta)

As quatro últimas têm endereço e coordenadas conferidos em mapas públicos; falta a história.

## Rodar, testar e publicar

O projeto fixa Hugo `0.170.1` em `mise.toml`; Node.js é usado só nos testes.

```bash
mise install
mise exec -- hugo server     # http://localhost:1313/
mise exec -- ./build.sh      # gera public/
```

Build, testes, cabeçalhos (CSP), acessibilidade e publicação: [docs/seguranca-e-operacao.md](docs/seguranca-e-operacao.md).

## Como contribuir com uma ficha

Cada igreja é **um arquivo** em `content/igrejas/`. Copie o modelo, rode o servidor local e abra um Pull Request — ou, sem mexer em código, abra uma [issue](https://github.com/tecnocivismo/igrejas-pinheiro/issues/new) contando a história. A ficha só ganha o selo **publicada** depois que a própria igreja revisa nomes, datas e ênfases.

```yaml
---
title: "Nome da igreja"
denominacao: "Batista"          # Presbiteriana | Batista | Assembleia de Deus | Adventista | ...
rotulo: "1ª Batista"            # nome curto que aparece no mapa (opcional)
governo: "Congregacional"       # Presbiteriano | Congregacional | Convencional | Episcopal
vinculo: "Convenção Batista Brasileira"
fundacao: 1987                  # deixe vazio se ninguém sabe ao certo
bairro: "Centro"
endereco: "Rua, número — Pinheiro — MA"
coords:
  lat: -2.5203                  # coordenadas conferidas no mapa
  lng: -45.0807
precisao: "exata"               # "exata" ou "aproximada"
status: "revisao"               # "publicada" depois da revisão da igreja
resumo: "Uma frase que resume a igreja."
fonte: "Entrevista com ..., em novembro de 2026."
origem:                         # de onde a igreja veio
  nome: "Missão da IPB na Baixada Maranhense"
  igreja: ""                    # slug da igreja-mãe (ex.: "presbiteriana"); monta a árvore
ramificacoes:                   # congregações ou igrejas que nasceram desta
  - nome: "Congregação do Bairro Novo"
    bairro: "Bairro Novo"
    ano: 2004
    situacao: "ativa"
---

## A história

Texto em Markdown, com as fontes citadas no fim.
```

Campos opcionais: `familia` e `tracos`, `dia_de_guarda` (`sabado`, `dia-do-senhor`, `nenhum`), `presbiterio`, `cronograma` (só dias regulares de culto ou estudo), `sociedades`, `redes`, `fontes` (lista com `rotulo` e `url`; sem HTML). O site público mantém fatos duráveis, história e divisões internas; liturgias, anotações de sermões, mensagens datadas e programação variável ficam fora.

**Projetos** (`content/projetos/`) aparecem na home e no mapa com um losango, ligados a uma igreja ou independentes:

```yaml
---
title: "Escolinha de futebol do Bairro Novo"
tipo: "Esporte"                 # Esporte | Educação | Assistência | Cultura ...
vinculo: "Assembleia de Deus — Ministério de Pinheiro"   # ou vazio, se independente
igreja: "/igrejas/assembleia-de-deus-missao/"           # opcional
publico: "Crianças e adolescentes"
quando: "Sábados, 8h"
bairro: "Bairro Novo"
endereco: "Campo da praça ... — Pinheiro — MA"
coords:
  lat: -2.5300
  lng: -45.0900
precisao: "aproximada"
resumo: "Uma frase sobre o projeto."
fonte: "Conversa com o coordenador, em novembro de 2026."
---
```

**Graça comum** (`content/graca-comum/`) usa o mesmo modelo de projeto, sem os campos `vinculo` e `igreja`, e aparece no mapa com marcador vazado e filtro próprio.

**Fotos**: envie para `static/images/`, de preferência com 1200 px de largura e crédito em `foto_credito`.

## Princípios editoriais

- **Nada de história inventada.** Campo sem informação fica visivelmente vazio.
- **A igreja tem a palavra final** sobre a própria história.
- **Fonte à vista.** Toda ficha lista o que foi usado.
- **Informação durável.** Fatos institucionais, história e divisões internas; sem programação variável, liturgias ou sermões.
- **Sem hierarquia entre igrejas.** O acervo registra, não ranqueia.
- **Independência.** Sem vínculo com denominação, convenção ou igreja, e sem dinheiro de ninguém.

## Licença

- **Conteúdo** (textos, histórias, fichas): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br)
- **Código** (layouts, CSS, JS): [MIT](LICENSE)

## Créditos

Às igrejas e às pessoas que contaram suas histórias; ao documentário dos 31 anos da Igreja Presbiteriana de Pinheiro; aos colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright).
