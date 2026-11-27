const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function render(search, protocol = 'file:') {
  const content = { children: [], append(...nodes) { this.children.push(...nodes); } };
  const document = {
    title: '',
    getElementById(id) { assert.equal(id, 'project-content'); return content; },
    createElement(tag) { return { tag, children: [], append(...nodes) { this.children.push(...nodes); } }; }
  };
  const context = vm.createContext({ document, window: { location: { search, protocol } }, URLSearchParams });
  vm.runInContext(fs.readFileSync('js/products.js', 'utf8') + '\n' + fs.readFileSync('js/project.js', 'utf8'), context);
  return { content, document };
}

test('cada projeto abre os próprios detalhes e imagens', () => {
  for (const [id, title, imagePath] of [
    ['quarto-infantil', 'Quarto infantil', 'assets/images/portfolio/quarto1.png'],
    ['pastelaria', 'Pastelaria Karisma', 'assets/images/portfolio/pastelaria1.png']
  ]) {
    const { content, document } = render(`?id=${id}`);
    const [intro, gallery] = content.children;
    assert.equal(intro.children[1].textContent, title);
    assert.ok(intro.children[2].textContent);
    assert.equal(gallery.children[0].src, imagePath);
    assert.ok(gallery.children[0].alt);
    assert.match(document.title, new RegExp(title));
  }
});

test('um projeto inexistente apresenta uma mensagem de retorno', () => {
  const { content } = render('?id=inexistente');
  assert.equal(content.children[0].textContent, 'Projeto não encontrado');
  assert.match(content.children[1].textContent, /Volte à página inicial/);
});

test('detalhes funcionam em servidor local sem API configurada', () => {
  const { content } = render('?id=quarto-infantil', 'http:');
  assert.equal(content.children[0].children[1].textContent, 'Quarto infantil');
  assert.equal(content.children[1].children.length, 3);
});

test('os projetos recebidos exibem a descrição e todas as imagens correspondentes', () => {
  for (const [id, title, count, text] of [
    ['quarto-infantil', 'Quarto infantil', 3, 'mundo de sonhos'],
    ['pastelaria', 'Pastelaria Karisma', 3, 'pedras naturais'],
    ['charles-otica', 'Charles Ótica', 4, 'experiência do cliente'],
    ['escritorio-advocacia', 'Albuquerque & Barbosa', 5, 'funcionalidade']
  ]) {
    const { content } = render(`?id=${id}`);
    const [intro, gallery] = content.children;
    assert.equal(intro.children[1].textContent, title);
    assert.ok(intro.children[2].textContent.includes(text));
    assert.equal(gallery.children.length, count);
    for (const image of gallery.children) {
      assert.ok(fs.existsSync(image.src), image.src);
      assert.ok(image.alt);
    }
    assert.equal(content.children.length, 2);
  }
});
