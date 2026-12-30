const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'assets/js/mapa.js'), 'utf8');
const fichaTemplate = fs.readFileSync(path.join(__dirname, '..', 'layouts/_default/single.html'), 'utf8');

test('mapa e templates de ficha não reintroduzem sinks innerHTML/safeHTML', () => {
  assert.doesNotMatch(source, /\.innerHTML\s*=/);
  assert.doesNotMatch(fichaTemplate, /\|\s*safeHTML\b/);
});

function fakeElement(tagName = 'div', text = '') {
  let ownText = String(text);
  const attributes = {};
  const element = {
    tagName: tagName.toUpperCase(),
    children: [],
    attributes,
    style: { setProperty() {} },
    appendChild(child) {
      this.children.push(child);
      return child;
    },
    replaceChildren(...children) {
      this.children = children;
      return children;
    },
    setAttribute(name, value) {
      attributes[name] = String(value);
    },
    getAttribute(name) {
      return attributes[name] ?? null;
    },
    set textContent(value) {
      ownText = String(value);
      this.children = [];
    },
    get textContent() {
      return ownText + this.children.map((child) => child.textContent).join('');
    },
    set href(value) {
      attributes.href = String(value);
    },
    get href() {
      return attributes.href;
    },
    set rel(value) {
      attributes.rel = String(value);
    },
    get rel() {
      return attributes.rel;
    },
  };
  return element;
}

function runMap({ name, sub, rotulo, href, leafletAvailable = true }) {
  const popupContents = [];
  const tooltipContents = [];
  const item = {
    dataset: { lat: '-2.5172', lng: '-45.0792', den: 'Presbiteriana', tipo: 'igreja', rotulo },
    parentElement: { hidden: false },
    classList: { add() {}, remove() {} },
    querySelector(selector) {
      if (selector === '.nome') return { textContent: name };
      if (selector === '.sub') return { textContent: sub };
      return null;
    },
    getAttribute(attribute) {
      return attribute === 'href' ? href : null;
    },
    addEventListener() {},
    textContent: `${name} ${sub}`,
  };
  const lista = { querySelectorAll: () => [item] };
  const mapaCanvas = fakeElement('div');
  const mapa = {
    scrollWheelZoom: { enable() {}, disable() {} },
    on() {},
    fitBounds() {},
    setView() {},
    getZoom: () => 15,
    hasLayer: () => true,
  };
  const marker = {
    addTo() { return this; },
    getElement() { return { querySelector: () => ({ style: { setProperty() {} } }) }; },
    bindTooltip(content) { tooltipContents.push(content); return this; },
    bindPopup(content) { popupContents.push(content); return this; },
    on() {},
    getTooltip() { return { getElement: () => ({ style: {} }) }; },
  };
  const document = {
    getElementById(id) {
      if (id === 'mapa-canvas') return mapaCanvas;
      if (id === 'itens') return lista;
      if (id === 'vazio' || id === 'ver-todas' || id === 'busca') return null;
      return null;
    },
    querySelectorAll: () => [],
    createElement: (tag) => fakeElement(tag),
  };
  const L = {
    map: () => mapa,
    tileLayer: () => ({ addTo() {} }),
    divIcon: (options) => options,
    marker: () => marker,
  };
  const context = {
    document,
    window: { location: { origin: 'https://igrejas.tecnocivismo.com.br' } },
    getComputedStyle: () => ({ getPropertyValue: () => '#1c2b2e' }),
    URL,
    console,
  };
  if (leafletAvailable) context.L = L;
  vm.runInNewContext(source, context, { filename: 'assets/js/mapa.js' });
  return { popupContents, tooltipContents, mapaCanvas };
}

test('popup e tooltip tratam conteúdo editorial como texto, sem interpretar HTML', () => {
  const name = '<img src=x onerror=alert(1)>';
  const sub = '</span><script>alert(2)</script>';
  const rotulo = '<svg onload=alert(3)>';
  const { popupContents, tooltipContents } = runMap({
    name,
    sub,
    rotulo,
    href: '/igrejas/presbiteriana/',
  });

  assert.equal(typeof popupContents[0], 'object');
  assert.equal(popupContents[0].children[0].textContent, name);
  assert.equal(popupContents[0].children[1].textContent, sub);
  assert.equal(popupContents[0].children[2].textContent, 'Abrir ficha →');
  assert.equal(popupContents[0].children[2].href, '/igrejas/presbiteriana/');
  assert.equal(popupContents[0].children[2].rel, 'noopener noreferrer');
  assert.equal(typeof tooltipContents[0], 'object');
  assert.equal(tooltipContents[0].textContent, rotulo);
});

test('popup não cria link quando o destino não é caminho interno', () => {
  const { popupContents } = runMap({
    name: 'Igreja de teste',
    sub: '',
    rotulo: 'Teste',
    href: 'javascript:alert(1)',
  });

  assert.equal(popupContents[0].children.some((child) => child.tagName === 'A'), false);
  assert.match(popupContents[0].textContent, /ficha indisponível/i);
});

test('falha do Leaflet apresenta orientação como texto e não como HTML', () => {
  const { mapaCanvas } = runMap({
    name: 'Igreja de teste',
    sub: '',
    rotulo: '',
    href: '/igrejas/teste/',
    leafletAvailable: false,
  });

  assert.equal(mapaCanvas.children[0].tagName, 'P');
  assert.match(mapaCanvas.children[0].textContent, /não foi possível carregar o mapa/i);
  assert.equal(mapaCanvas.innerHTML, undefined);
});
