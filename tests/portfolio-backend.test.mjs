import test from 'node:test';
import assert from 'node:assert/strict';
import { validDraft, publicProject } from '../lib/backend.mjs';
import admin from '../api/admin/[...path].mjs';
import images from '../api/images/[id].mjs';
import publicList from '../api/projects/index.mjs';
import publicDetail from '../api/projects/[id].mjs';

const id = '00000000-0000-4000-8000-000000000001';
const draft = { title: 'Projeto', summary: 'Resumo', description: 'Descrição', images: [{ id, alt: 'Fachada' }] };
Object.assign(process.env, { SUPABASE_URL: 'https://example.supabase.co', SUPABASE_ANON_KEY: 'anon', SUPABASE_SERVICE_ROLE_KEY: 'secret', ADMIN_USER_ID: 'admin', APP_ORIGIN: 'https://portfolio.example' });

test('validação impede projetos sem título e mais de cinco imagens', () => {
  assert.equal(validDraft(draft), true);
  assert.equal(validDraft({ ...draft, title: '  ' }), false);
  assert.equal(validDraft({ ...draft, images: Array.from({ length: 6 }, (_, index) => ({ id: `00000000-0000-4000-8000-00000000000${index}`, alt: 'Imagem' })) }), false);
  assert.equal(validDraft({ ...draft, images: [{ id, alt: '' }] }), false);
});

test('serialização pública inclui somente a versão publicada', () => {
  const result = publicProject({ id: 'um', draft: { title: 'Segredo' }, published: draft });
  assert.equal(result.title, 'Projeto');
  assert.equal(result.gallery[0].src, `/api/images/${id}`);
  assert.equal(JSON.stringify(result).includes('Segredo'), false);
});

test('administração bloqueia requisições sem sessão e origem externa', async () => {
  const oldFetch = globalThis.fetch;
  try {
    const denied = await admin.fetch(new Request('https://portfolio.example/api/admin/projects'));
    assert.equal(denied.status, 401);
    globalThis.fetch = async () => Response.json({ id: 'admin' });
    const csrf = await admin.fetch(new Request('https://portfolio.example/api/admin/projects', { method: 'POST', headers: { cookie: 'portfolio_session=token', origin: 'https://externo.example' }, body: '{}' }));
    assert.equal(csrf.status, 403);
  } finally { globalThis.fetch = oldFetch; }
});

test('imagem privada não é devolvida a visitante sem sessão', async () => {
  const oldFetch = globalThis.fetch;
  try {
    globalThis.fetch = async url => String(url).includes('portfolio_images?')
      ? Response.json([{ id, project_id: 'projeto', storage_path: 'projeto/image.webp', content_type: 'image/webp' }])
      : Response.json([{ published: null }]);
    const response = await images.fetch(new Request(`https://portfolio.example/api/images/${id}`));
    assert.equal(response.status, 404);
  } finally { globalThis.fetch = oldFetch; }
});

test('lista pública consulta apenas versões publicadas e limita a quatro', async () => {
  const oldFetch = globalThis.fetch;
  try {
    globalThis.fetch = async url => {
      assert.match(String(url), /published=not\.is\.null/);
      assert.match(String(url), /limit=4/);
      return Response.json([{ id: 'um', published: draft }]);
    };
    const response = await publicList.fetch(new Request('https://portfolio.example/api/projects'));
    assert.equal(response.status, 200);
    assert.equal((await response.json())[0].title, 'Projeto');
  } finally { globalThis.fetch = oldFetch; }
});

test('detalhe de projeto privado ou inexistente responde 404', async () => {
  const oldFetch = globalThis.fetch;
  try {
    globalThis.fetch = async url => { assert.match(String(url), /published=not\.is\.null/); return Response.json([]); };
    const response = await publicDetail.fetch(new Request('https://portfolio.example/api/projects/privado'));
    assert.equal(response.status, 404);
  } finally { globalThis.fetch = oldFetch; }
});
