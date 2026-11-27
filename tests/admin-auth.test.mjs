import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/auth/[action].mjs';

process.env.SUPABASE_URL = 'https://example.supabase.co';
process.env.SUPABASE_ANON_KEY = 'test-key';
process.env.ADMIN_USER_ID = 'authorized-user';
process.env.APP_ORIGIN = 'https://portfolio.example';

const call = (action, body, cookie, origin = 'https://portfolio.example') => handler.fetch(new Request(`https://portfolio.example/api/auth/${action}`, {
  method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: JSON.stringify(body)
}));

test('somente a conta autorizada recebe cookie seguro', async () => {
  const oldFetch = globalThis.fetch;
  try {
    globalThis.fetch = async () => Response.json({ access_token: 'token-valido', expires_in: 3600, user: { id: 'authorized-user' } });
    const response = await call('login', { email: 'admin@example.com', password: 'senha' });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('set-cookie'), /HttpOnly/);
    assert.match(response.headers.get('set-cookie'), /Secure/);
    globalThis.fetch = async () => Response.json({ access_token: 'outro', user: { id: 'other-user' } });
    const denied = await call('login', { email: 'other@example.com', password: 'senha' });
    assert.equal(denied.status, 401);
    assert.equal(denied.headers.get('set-cookie'), null);
  } finally { globalThis.fetch = oldFetch; }
});

test('operações recusam origem externa e sessão não autorizada', async () => {
  const oldFetch = globalThis.fetch;
  try {
    const wrongOrigin = await call('login', { email: 'a', password: 'b' }, null, 'https://evil.example');
    assert.equal(wrongOrigin.status, 403);
    globalThis.fetch = async () => Response.json({ id: 'other-user' });
    const response = await call('logout', {}, 'portfolio_session=token');
    assert.equal(response.status, 401);
  } finally { globalThis.fetch = oldFetch; }
});

test('logout invalida o cookie após confirmar o encerramento remoto', async () => {
  const oldFetch = globalThis.fetch;
  try {
    globalThis.fetch = async url => String(url).endsWith('/user') ? Response.json({ id: 'authorized-user' }) : new Response(null, { status: 204 });
    const response = await call('logout', {}, 'portfolio_session=token');
    assert.equal(response.status, 200);
    assert.match(response.headers.get('set-cookie'), /Max-Age=0/);
  } finally { globalThis.fetch = oldFetch; }
});

test('recuperação responde de modo genérico e não aceita configuração ausente', async () => {
  const oldFetch = globalThis.fetch;
  try {
    globalThis.fetch = async () => new Response('{}', { status: 400 });
    const response = await call('recovery', { email: 'test@example.com' });
    assert.equal(response.status, 200);
    assert.match((await response.json()).message, /Se o endereço/);
    const previous = process.env.ADMIN_USER_ID;
    delete process.env.ADMIN_USER_ID;
    assert.equal((await call('login', { email: 'a', password: 'b' })).status, 503);
    process.env.ADMIN_USER_ID = previous;
  } finally { globalThis.fetch = oldFetch; }
});
