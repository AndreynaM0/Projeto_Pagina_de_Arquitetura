const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
const json = (status, body, extra = {}) => new Response(JSON.stringify(body), { status, headers: { ...headers, ...extra } });

function configuration() {
  const { SUPABASE_URL, SUPABASE_ANON_KEY, ADMIN_USER_ID, APP_ORIGIN } = process.env;
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !ADMIN_USER_ID || !APP_ORIGIN) return null;
  try {
    const url = new URL(SUPABASE_URL);
    const origin = new URL(APP_ORIGIN);
    if ((url.protocol !== 'https:' && url.hostname !== 'localhost' && url.hostname !== '127.0.0.1') || origin.origin !== APP_ORIGIN) return null;
    return { url: url.origin, key: SUPABASE_ANON_KEY, admin: ADMIN_USER_ID, origin: origin.origin };
  } catch { return null; }
}

function sessionToken(request) {
  const match = /(?:^|;\s*)portfolio_session=([^;]+)/.exec(request.headers.get('cookie') || '');
  return match ? match[1] : '';
}

async function authRequest(config, path, options = {}) {
  return fetch(`${config.url}/auth/v1${path}`, {
    ...options,
    headers: { apikey: config.key, 'Content-Type': 'application/json', ...options.headers }
  });
}

async function adminUser(config, token) {
  if (!token) return false;
  const response = await authRequest(config, '/user', { headers: { Authorization: `Bearer ${token}` } });
  if (!response.ok) return false;
  const user = await response.json();
  return user.id === config.admin;
}

export default {
  async fetch(request) {
    const config = configuration();
    if (!config) return json(503, { error: 'Acesso administrativo não configurado.' });
    const action = new URL(request.url).pathname.split('/').pop();
    const token = sessionToken(request);
    const secure = new URL(config.origin).protocol === 'https:' ? '; Secure' : '';
    const cookie = value => `portfolio_session=${value}; Path=/; HttpOnly; SameSite=Strict${secure}`;
    try {
      if (action === 'session' && request.method === 'GET') {
        return await adminUser(config, token) ? json(200, { authenticated: true }) : json(401, { authenticated: false });
      }
      if (request.method !== 'POST') return json(405, { error: 'Método não permitido.' }, { Allow: 'POST' });
      if (request.headers.get('origin') !== config.origin) return json(403, { error: 'Origem não autorizada.' });
      if (!(request.headers.get('content-type') || '').startsWith('application/json')) return json(415, { error: 'Formato inválido.' });
      let data;
      try { data = await request.json(); } catch { return json(400, { error: 'Dados inválidos.' }); }
      if (action === 'login') {
        if (typeof data.email !== 'string' || typeof data.password !== 'string' || data.email.length > 254 || data.password.length > 1024) return json(400, { error: 'Informe e-mail e senha.' });
        const response = await authRequest(config, '/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email: data.email, password: data.password }) });
        if (response.status === 429) return json(429, { error: 'Muitas tentativas. Tente novamente mais tarde.' });
        if (!response.ok) return json(401, { error: 'Credenciais inválidas ou acesso não autorizado.' });
        const session = await response.json();
        if (!session.access_token || session.user?.id !== config.admin) return json(401, { error: 'Credenciais inválidas ou acesso não autorizado.' });
        return json(200, { authenticated: true }, { 'Set-Cookie': `${cookie(session.access_token)}; Max-Age=${Math.min(Number(session.expires_in) || 3600, 3600)}` });
      }
      if (action === 'logout') {
        if (!await adminUser(config, token)) return json(401, { error: 'Sessão expirada.' }, { 'Set-Cookie': `${cookie('')}; Max-Age=0` });
        const response = await authRequest(config, '/logout', { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
        if (!response.ok) return json(502, { error: 'Não foi possível encerrar a sessão. Tente novamente.' });
        return json(200, { authenticated: false }, { 'Set-Cookie': `${cookie('')}; Max-Age=0` });
      }
      if (action === 'recovery') {
        if (typeof data.email !== 'string' || !data.email || data.email.length > 254) return json(400, { error: 'Informe um e-mail válido.' });
        const response = await authRequest(config, `/recover?redirect_to=${encodeURIComponent(config.origin + '/admin-reset.html')}`, { method: 'POST', body: JSON.stringify({ email: data.email }) });
        if (response.status === 429) return json(429, { error: 'Aguarde antes de tentar novamente.' });
        if (response.status >= 500) return json(502, { error: 'Não foi possível solicitar a recuperação. Tente novamente.' });
        return json(200, { message: 'Se o endereço puder receber acesso, enviaremos instruções de recuperação.' });
      }
      if (action === 'reset') {
        if (typeof data.token !== 'string' || typeof data.password !== 'string' || data.password.length < 8 || data.password.length > 1024) return json(400, { error: 'Link inválido ou senha com menos de 8 caracteres.' });
        if (!await adminUser(config, data.token)) return json(401, { error: 'Link inválido ou expirado.' });
        const response = await authRequest(config, '/user', { method: 'PUT', headers: { Authorization: `Bearer ${data.token}` }, body: JSON.stringify({ password: data.password }) });
        return response.ok ? json(200, { message: 'Senha atualizada. Faça login.' }) : json(400, { error: 'Não foi possível atualizar a senha. Solicite um novo link.' });
      }
      return json(404, { error: 'Operação não encontrada.' });
    } catch { return json(502, { error: 'Serviço de acesso indisponível. Tente novamente.' }); }
  }
};
