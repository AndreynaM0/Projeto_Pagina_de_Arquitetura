const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('a vitrine apresenta os projetos fornecidos com conteúdo acessível', () => {
  const grid = { children: [], append(node) { this.children.push(node); }, replaceChildren() { this.children = []; } };
  const status = { textContent: '' };
  const document = {
    getElementById(id) { return id === 'project-grid' ? grid : status; },
    createElement(tag) { return { tag, children: [], append(...nodes) { this.children.push(...nodes); } }; }
  };
  const context = vm.createContext({ document, window: { location: { protocol: 'file:' } } });
  const data = fs.readFileSync('js/products.js', 'utf8');
  const render = fs.readFileSync('js/main.js', 'utf8');
  vm.runInContext(`${data}\n${render}`, context);

  assert.equal(grid.children.length, 4);
  const expected = ['quarto1.png', 'pastelaria1.png', 'otica1.png', 'escritorio1.jpeg'];
  grid.children.forEach((card, index) => {
    const [link] = card.children;
    const [image, title, description] = link.children;
    assert.equal(card.tag, 'article');
    assert.equal(link.tag, 'a');
    assert.match(link.href, /^projeto\.html\?id=/);
    assert.equal(image.tag, 'img');
    assert.ok(image.src.endsWith(expected[index]));
    assert.ok(fs.existsSync(image.src));
    assert.ok(image.alt);
    assert.ok(title.textContent);
    assert.ok(description.textContent);
  });
});

test('a página encaminha para os canais e informa orçamento individual', () => {
  const page = fs.readFileSync('index.html', 'utf8');
  assert.match(page, /https:\/\/www\.instagram\.com\/andresakeily\.arq\//);
  assert.equal((page.match(/https:\/\/linktr\.ee\/arq\.andresakeily\?/g) || []).length, 2);
  assert.match(page, /orçamento é personalizado e individual/);
  assert.doesNotMatch(page, /R\$/);
});

test('a vitrine abre pelo servidor local sem depender de uma API configurada', () => {
  const grid = { children: [], append(node) { this.children.push(node); }, replaceChildren() { this.children = []; } };
  const status = { textContent: '' };
  const document = {
    getElementById(id) { return id === 'project-grid' ? grid : status; },
    createElement(tag) { return { tag, children: [], append(...nodes) { this.children.push(...nodes); } }; }
  };
  const context = vm.createContext({ document, window: { location: { protocol: 'http:' } }, fetch() { throw new Error('Não deve depender da API'); } });
  vm.runInContext(fs.readFileSync('js/products.js', 'utf8') + '\n' + fs.readFileSync('js/main.js', 'utf8'), context);
  assert.equal(grid.children.length, 4);
  assert.equal(status.textContent, '');
});
