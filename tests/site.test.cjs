const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const publicDir = path.join(__dirname, '..', 'public');

function publicFile(name) {
  return fs.readFileSync(path.join(publicDir, name), 'utf8');
}

test('build publica _headers na raiz do site', () => {
  assert.equal(publicFile('_headers'), fs.readFileSync(path.join(__dirname, '..', 'static/_headers'), 'utf8'));
});

test('sitemap não inclui as taxonomias padrão vazias', () => {
  const sitemap = publicFile('sitemap.xml');
  assert.doesNotMatch(sitemap, /<loc>https:\/\/igrejas\.tecnocivismo\.com\.br\/(?:categories|tags)\/?<\/loc>/);
});

test('home gerada oferece região nomeada para o mapa sem papel application', () => {
  const home = publicFile('index.html');
  assert.match(home, /id=(?:"mapa-canvas"|mapa-canvas)[^>]*role=(?:"region"|region)[^>]*aria-label=/);
  assert.doesNotMatch(home, /role=(?:"application"|application)/);
  assert.match(home, /id=(?:"vazio"|vazio)[^>]*role=(?:"status"|status)[^>]*aria-live=(?:"polite"|polite)/);
  assert.match(home, /Voltar ao Tecno Civismo/);
});

test('fontes da ficha são links estruturados, sem HTML editorial bruto', () => {
  const ficha = publicFile('igrejas/presbiteriana/index.html');
  assert.match(ficha, /youtube\.com\/watch\?v=bQR_LhKQ_Rw/);
  assert.match(ficha, /instagram\.com\/presbiterianapinheiro/);
  assert.match(ficha, /noopener noreferrer/);
  assert.doesNotMatch(ficha, /<a href="https:\/\/www\.youtube\.com[^>]*>YouTube<\/a>/);
});

test('CSS respeita a preferência do sistema por movimento reduzido', () => {
  const css = fs.readFileSync(path.join(__dirname, '..', 'assets/css/main.css'), 'utf8');
  assert.match(css, /prefers-reduced-motion\s*:\s*reduce/);
  assert.match(css, /animation-duration\s*:\s*0\.01ms\s*!important/);
  assert.match(css, /transition-duration\s*:\s*0\.01ms\s*!important/);
});
