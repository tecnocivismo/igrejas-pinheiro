# Segurança e operação — Igrejas de Pinheiro

## Build e publicação

O site é compilado por Hugo. `mise.toml` fixa a versão `0.170.1`; `build.sh` executa `hugo --minify --gc` e grava os artefatos em `public/`.

O Cloudflare Pages publica `public/`. O build copia `static/_headers` para `public/_headers`. O workflow `.github/workflows/quality.yml` compila com Hugo Extended 0.170.1 e executa as suítes Node em pushes e pull requests. O workflow é validação de qualidade, não deploy. Confira separadamente o status da publicação no Pages após uma integração à `main`.

Depois do build, execute:

```sh
node --test tests/security.test.cjs
node --test tests/site.test.cjs
```

Os testes simulam Leaflet e verificam renderização segura de popup/tooltip, destinos locais, sitemap, metadados acessíveis, presença de `_headers`, suporte CSS à preferência por movimento reduzido e title/main/H1 da home gerada. Na validação local registrada em 30/12/2026, o build gerou 16 páginas com Hugo `0.154.5+extended`; as suítes passaram. O workflow usa a versão Hugo fixada pelo projeto (`0.170.1`).

Na validação local de 30/12/2026, o ambiente tinha Hugo `0.154.5+extended`, embora `mise.toml` fixe `0.170.1`. O build passou com a versão disponível; a versão fixada não foi instalada nem testada nesta etapa. Não foi feito teste em navegador real, viewport móvel ou leitor de tela.

## Acessibilidade e movimento

O layout global oferece o link “Pular para o conteúdo” e mantém o landmark nomeado da página. `assets/css/main.css` agora respeita `prefers-reduced-motion: reduce`, removendo rolagem suave e reduzindo animações/transições quando a preferência do sistema está ativa; o comportamento visual normal permanece inalterado para os demais usuários.

## Política de cabeçalhos

`static/_headers` permite scripts próprios e Leaflet de `unpkg.com`. Os estilos usam recursos locais, `fonts.googleapis.com` e Leaflet. `font-src` limita fontes externas a `fonts.gstatic.com`; `img-src` libera tiles do host `tile.openstreetmap.org` e imagens `data:` usadas pela biblioteca.

`style-src 'unsafe-inline'` permanece porque o mapa e alguns estilos usam atributos inline. Scripts inline não são permitidos. `connect-src` permanece same-origin: o mapa carrega tiles como imagens e não consulta APIs externas. A CSP também bloqueia objetos, frames, bases e formulários não autorizados. A política HSTS cobre subdomínios do host e não usa a diretiva `preload`.

O arquivo é um artefato local versionado. A presença em `public/_headers` confirma o resultado do build, não que o servidor publicado esteja enviando cada cabeçalho. Essa confirmação depende de uma checagem HTTP separada após publicação.

## Conteúdo e mapa

O mapa extrai textos da página e os insere em elementos DOM por `textContent`. Popups e tooltips não recebem strings HTML. O link do popup só é criado para um caminho relativo à mesma origem; sem caminho válido, a interface mostra “Ficha indisponível”.

Use `fonte` como texto simples no front matter. Para fontes com link, use `fontes` como uma lista de objetos com `rotulo` e `url`. Não inclua HTML nessas propriedades. Os templates escapam texto por padrão e renderizam os links estruturados com o mecanismo de contexto do Hugo.

O JavaScript recebe metadados de front matter já renderizados pelo Hugo. A lista com endereços e fichas continua disponível sem mapa interativo; em leitores de tela o mapa é uma região nomeada, não um modo de aplicação.

## Metadados locais

`.wrangler/` guarda cache e metadados de projeto/conta usados localmente pelo Wrangler. A pasta é ignorada e os dois arquivos de cache rastreados anteriormente foram removidos do índice, sem apagar as cópias locais. `wrangler.toml` continua versionado como configuração explícita do build.

## Validação externa

O workflow novo valida build e testes, mas não substitui a verificação HTTP dos cabeçalhos efetivamente enviados pelo Cloudflare. Nenhum dado D1/R2 ou configuração de produção é alterado pelos testes locais/CI; confira separadamente o deployment de Pages após o push.
