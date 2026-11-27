export function env() {
  const { SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, ADMIN_USER_ID, APP_ORIGIN } = process.env;
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SERVICE_ROLE_KEY || !ADMIN_USER_ID || !APP_ORIGIN) throw new Error('not_configured');
  const url = new URL(SUPABASE_URL);
  const origin = new URL(APP_ORIGIN);
  if ((url.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(url.hostname)) || origin.origin !== APP_ORIGIN) throw new Error('not_configured');
  return { url: url.origin, anon: SUPABASE_ANON_KEY, service: SUPABASE_SERVICE_ROLE_KEY, admin: ADMIN_USER_ID, origin: origin.origin };
}

export const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
export const fail = error => error.message === 'not_configured' ? json(503, { error: 'Serviço não configurado.' }) : json(502, { error: 'Não foi possível acessar os dados. Tente novamente.' });

export async function authorized(request, config) {
  const token = /(?:^|;\s*)portfolio_session=([^;]+)/.exec(request.headers.get('cookie') || '')?.[1];
  if (!token) return false;
  const response = await fetch(`${config.url}/auth/v1/user`, { headers: { apikey: config.anon, Authorization: `Bearer ${token}` } });
  if (!response.ok) return false;
  return (await response.json()).id === config.admin;
}

export async function database(config, path, options = {}) {
  const response = await fetch(`${config.url}/rest/v1/${path}`, {
    ...options,
    headers: { apikey: config.service, Authorization: `Bearer ${config.service}`, 'Content-Type': 'application/json', ...options.headers }
  });
  if (!response.ok) throw new Error('database_error');
  if (response.status === 204) return null;
  return response.json();
}

export function validDraft(data) {
  return data && typeof data.title === 'string' && data.title.trim().length > 0 && data.title.length <= 160 &&
    typeof data.description === 'string' && data.description.trim().length > 0 && data.description.length <= 20000 &&
    typeof data.summary === 'string' && data.summary.length <= 500 && Array.isArray(data.images) && data.images.length <= 5 &&
    data.images.every(image => image && typeof image.id === 'string' && /^[0-9a-f-]{36}$/i.test(image.id) && typeof image.alt === 'string' && image.alt.trim().length > 0 && image.alt.length <= 500) &&
    new Set(data.images.map(image => image.id)).size === data.images.length;
}

export function publicProject(row) {
  const { title, description, summary, images } = row.published;
  const gallery = images.map(image => ({ src: `/api/images/${image.id}`, alt: image.alt }));
  return { id: row.id, title, description, summary, image: gallery[0]?.src, alt: gallery[0]?.alt, gallery };
}
