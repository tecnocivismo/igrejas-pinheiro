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

Um acervo aberto das igrejas evangélicas de **Pinheiro, Maranhão** — a maior cidade da Baixada Maranhense.

Para cada igreja, o site reúne quatro coisas: **onde ela fica** (num mapa de verdade, com coordenadas), **de onde veio** (a história contada por quem viveu), **o que declara crer** e **como se organiza**. Cada informação traz a fonte de onde saiu. Quando um dado não foi confirmado, a ficha diz isso em vez de preencher com suposição.

O site é feito em [Hugo](https://gohugo.io): 100% estático, sem banco de dados, sem back-end, sem rastreamento. Um `git push` na `main` dispara o build no **Cloudflare Pages** e publica em [igrejas.tecnocivismo.com.br](https://igrejas.tecnocivismo.com.br).

<div align="center">
  <img src="static/images/presbiteriana.webp" alt="Fachada da Igreja Presbiteriana de Pinheiro" width="380">
  <br>
  <sub>Igreja Presbiteriana de Pinheiro, na Avenida Presidente Dutra — primeira ficha publicada do acervo.</sub>
</div>

## O que já tem no mapa

| Igreja | Denominação | Bairro | Ficha |
| --- | --- | --- | :---: |
| Igreja Presbiteriana de Pinheiro | Presbiteriana (IPB) | Centro | ✅ história completa |
| Primeira Igreja Batista de Pinheiro | Batista | Centro | 📝 aberta para contribuições |
| Catedral das Assembleias de Deus Missão — Ministério de Pinheiro | Assembleia de Deus | Centro | 📝 aberta para contribuições |
| Igreja Adventista do Sétimo Dia — Central | Adventista | Centro | 📝 aberta para contribuições |
| Igreja Adventista do Sétimo Dia — Floresta | Adventista | Floresta | 📝 aberta para contribuições |

A ficha da igreja presbiteriana foi escrita a partir do [documentário dos 31 anos da igreja](https://www.youtube.com/watch?v=bQR_LhKQ_Rw), com depoimentos de membros, filhos de membros e pastores. As demais estão mapeadas com endereço e coordenadas conferidos em mapas públicos: falta a história.

**Projetos sociais** também entram no acervo e no mapa — escolinha de futebol, reforço escolar, distribuição de alimentos, curso profissionalizante —, com ou sem vínculo com uma igreja. Ainda não há nenhum cadastrado.

E há a outra metade do bem feito na cidade: **Graça comum em ação**, a parte do acervo para projetos que **não são cristãos nem ligados a igreja** — escolinha, reforço, mutirão, curso. A tradição reformada chama de graça comum a bondade de Deus que sustenta e faz florescer a vida de todos, crentes ou não; esses projetos entram registrados como são, sem serem apresentados como obra cristã. Também ainda não há nenhum cadastrado.

## Estrutura do projeto

```text
igrejas-pinheiro/
├── hugo.toml                 # configuração do site (título, slogan, links)
├── content/
│   ├── sobre.md              # página "Sobre o projeto"
│   ├── igrejas/
│   │   ├── _index.md         # texto de abertura da lista de fichas
│   │   ├── presbiteriana.md  # uma ficha = um arquivo Markdown
│   │   ├── primeira-batista.md
│   │   └── assembleia-de-deus-missao.md
│   ├── projetos/
│   │   └── _index.md         # projetos sociais (igreja com ou sem vínculo)
│   └── graca-comum/
│       └── _index.md         # projetos sem vínculo confessional (graça comum)
├── layouts/
│   ├── index.html            # home: abertura, mapa + lista, cartões
│   ├── _default/
│   │   ├── baseof.html       # esqueleto de todas as páginas
│   │   ├── single.html       # a ficha de uma igreja
│   │   └── list.html         # a lista de fichas
│   └── partials/             # topo, rodapé, <head>, árvore de origem
├── assets/
│   ├── css/main.css          # todo o CSS, sem framework
│   └── js/mapa.js            # Leaflet + OpenStreetMap e filtros
└── static/
    ├── images/               # fotos das igrejas + og.png (prévia social 1200×630)
    ├── logo.svg
    ├── favicon.svg
    └── CNAME                 # igrejas.tecnocivismo.com.br
```

Não há tema externo, nem Node, nem bundler: o CSS e o JS passam pelo pipeline de assets do Hugo (minificação + fingerprint) e viram arquivos estáticos.

## Referência rápida — Campos da ficha

Cada igreja é **um arquivo** em `content/igrejas/`. O front-matter aceita:

### Obrigatórios
```yaml
title: "Nome da igreja"
denominacao: "Presbiteriana | Batista | Assembleia de Deus | Adventista | ..."
governo: "Presbiteriano | Congregacional | Convencional | Episcopal"
vinculo: "Convenção / Presbitério / Ministério"
bairro: "Centro"
endereco: "Rua, número — Pinheiro — MA"
coords:
  lat: -2.5203
  lng: -45.0807
precisao: "exata" | "aproximada"
status: "revisao" | "publicada"
resumo: "Uma frase que resume a igreja."
fonte: "Entrevista com ..., em novembro de 2026."
```

### Opcionais (só aparecem se preenchidos)
```yaml
rotulo: "1ª Batista"                    # nome curto no mapa
fundacao: 1987                          # vazio se desconhecido
familia: "Reformada"                    # tradição
tracos: ["Presbiteriana (IPB)"]         # traços da tradição
dia_de_guarda: "sabado" | "dia-do-senhor" | "nenhum"
presbiterio: "Presbitério da Baixada"   # só presbiterianas
origem:                                 # árvore de origem
  nome: "Missão da IPB na Baixada"
  igreja: "presbiteriana"               # slug da igreja-mãe
ramificacoes:                           # congregações filhas
  - nome: "Congregação do Bairro Novo"
    bairro: "Bairro Novo"
    ano: 2004
    situacao: "ativa"
linha_do_tempo:                         # marcos históricos
  - ano: "1987"
    titulo: "Primeiro culto"
    texto: "O que aconteceu, contado por quem estava lá."
```

### Blocos ricos (aparecem como seções na ficha)
```yaml
cronograma:                             # cultos e atividades semanais
  - dia: "Domingo"
    horario: "09:00"
    titulo: "Escola Dominical"
    local: "Templo principal"
  - dia: "Domingo"
    horario: "19:00"
    titulo: "Culto público"

sociedades:                             # departamentos/organismos
  - nome: "UMP"
    descricao: "União da Mocidade Presbiteriana"
  - nome: "SF"
    descricao: "Sociedade Feminina"

pastores:                               # pastores ao longo da história
  - nome: "Rev. João Silva"
    periodo: "1995–2005"
    nota: "Fundador da congregação do Bairro Novo"

pregacoes:                              # mensagens com link direto
  - slug: "culto-2026-11-01"
    data: "2026-11-01"
    titulo: "A fé que vence o mundo"
    tipo: "Culto público"
    pregador: "Rev. Pedro"
    texto: "Resumo ou transcrição..."
    anotacoes:
      - "Versículo-chave: 1 Jo 5.4"
      - subs:
        - "O mundo = sistema contrário a Deus"
        - "A fé = confiança na obra de Cristo"
    aplicacao: "Viva como vencedor hoje."

liturgias:                              # ordens de culto por sociedade
  - titulo: "Culto da UMP"
    sociedade: "UMP"
    itens:
      - "Abertura: Salmo 100"
      - "Leitura: Romanos 12.1-2"
      - "Oração de adoração"
    nota: "Adaptada do Hinário Presbiteriano"
```

### Projetos sociais (`content/projetos/`)
```yaml
title: "Escolinha de futebol"
tipo: "Esporte | Educação | Assistência | Cultura"
vinculo: "Assembleia de Deus — Ministério de Pinheiro"  # ou vazio
igreja: "/igrejas/assembleia-de-deus-missao/"           # link opcional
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
```

### Graça comum em ação (`content/graca-comum/`)
Mesmos campos de projeto, **sem** `vinculo` nem `igreja` — por definição, não têm igreja/denominação por trás.

### Fotos
Coloque em `static/images/`, largura recomendada 1200 px. Crédito no campo `foto_credito` do front-matter. Fotos de fachada, cultos antigos, atas e boletins são bem-vindas — com autorização para publicação.

## Princípios editoriais

- **Nada de história inventada.** Campo sem informação fica visivelmente vazio.
- **A igreja tem a palavra final** sobre a própria história.
- **Fonte à vista.** Toda ficha lista o que foi usado, para que qualquer pessoa possa conferir e contestar.
- **Sem hierarquia entre igrejas.** O acervo registra, não ranqueia.
- **Independência.** O projeto não tem vínculo com denominação, convenção ou igreja alguma, e não recebe dinheiro de ninguém.

## Tecnologia

| Peça | Escolha | Por quê |
| --- | --- | --- |
| Gerador | [Hugo](https://gohugo.io) | Um binário, build em milissegundos, saída 100% estática |
| Mapa | [Leaflet](https://leafletjs.com) + [OpenStreetMap](https://www.openstreetmap.org/copyright) | Sem chave de API, sem custo, dados abertos |
| Fontes | [Newsreader](https://fonts.google.com/specimen/Newsreader) e [Atkinson Hyperlegible](https://fonts.google.com/specimen/Atkinson+Hyperlegible) | Leitura longa e acessibilidade |
| CSS | escrito à mão | Sem framework, sem dependência para quebrar |
| Deploy | Cloudflare Pages | Build automático no push, CDN global, TLS, _headers |

Sem cookies, sem analytics, sem JavaScript de terceiros além do mapa.

## Licença

- **Conteúdo** (textos, histórias, fichas): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br) — use, adapte e compartilhe citando a fonte.
- **Código** (layouts, CSS, JS): [MIT](LICENSE).

## Créditos

- Às igrejas e às pessoas que contaram suas histórias.
- Ao documentário dos 31 anos da Igreja Presbiteriana de Pinheiro, base da primeira ficha.
- Aos colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright), pela base cartográfica.

---

<div align="center">
<sub>Feito em Pinheiro, Maranhão. A história é contada por muitas vozes.</sub>
</div>