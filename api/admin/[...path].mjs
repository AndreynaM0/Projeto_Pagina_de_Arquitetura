import { randomUUID } from 'node:crypto';
import { env, json, fail, authorized, database, validDraft } from '../../lib/backend.mjs';

export default {
  async fetch(request) {
    try {
      const config = env();
      if (!await authorized(request, config)) return json(401, { error: 'Faça login para acessar o painel.' });
      if (request.method !== 'GET' && request.headers.get('origin') !== config.origin) return json(403, { error: 'Origem não autorizada.' });
      const parts = new URL(request.url).pathname.split('/').filter(Boolean).slice(2);
      if (parts[0] !== 'projects') return json(404, { error: 'Operação não encontrada.' });
      const id = parts[1];
      if (id && !/^[a-z0-9-]{1,100}$/.test(id)) return json(400, { error: 'Identificador inválido.' });
      if (!id && request.method === 'GET') return json(200, await database(config, 'portfolio_projects?select=id,draft,published,updated_at&order=updated_at.desc'));
      if (!id && request.method === 'POST') {
        const body = await request.json();
        if (!validDraft(body) || body.images.length) return json(400, { error: 'Informe título e descrição válidos; adicione imagens após salvar.' });
        const key = randomUUID();
        const rows = await database(config, 'portfolio_projects', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ id: key, draft: body }) });
        return json(201, rows[0]);
      }
      if (!id) return json(405, { error: 'Método não permitido.' });
      const rows = await database(config, `portfolio_projects?id=eq.${encodeURIComponent(id)}&select=*`);
      if (!rows.length) return json(404, { error: 'Projeto não encontrado.' });
      const project = rows[0];
      if (!parts[2] && request.method === 'GET') return json(200, project);
      if (!parts[2] && request.method === 'PATCH') {
        const draft = await request.json();
        if (!validDraft(draft)) return json(400, { error: 'Confira título, descrição e o limite de cinco imagens.' });
        const images = await database(config, `portfolio_images?project_id=eq.${encodeURIComponent(id)}&select=id`);
        const allowed = new Set(images.map(image => image.id));
        if (draft.images.some(image => !allowed.has(image.id))) return json(400, { error: 'Uma imagem não pertence a este projeto.' });
        const result = await database(config, `portfolio_projects?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ draft, updated_at: new Date().toISOString() }) });
        return json(200, result[0]);
      }
      if (!parts[2] && request.method === 'DELETE') {
        await database(config, `portfolio_projects?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
        return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
      }
      if (parts[2] === 'publish' && request.method === 'POST') {
        const outcome = await database(config, 'rpc/publish_portfolio_project', { method: 'POST', body: JSON.stringify({ project_key: id }) });
        if (outcome === 'limit') return json(409, { error: 'Há quatro projetos publicados. Retire um antes de publicar outro.' });
        if (outcome === 'invalid') return json(400, { error: 'Adicione de uma a cinco imagens antes de publicar.' });
        return outcome === 'ok' ? json(200, { published: true }) : json(404, { error: 'Projeto não encontrado.' });
      }
      if (parts[2] === 'unpublish' && request.method === 'POST') {
        await database(config, `portfolio_projects?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ published: null, published_at: null, updated_at: new Date().toISOString() }) });
        return json(200, { published: false });
      }
      if (parts[2] === 'images' && request.method === 'POST') {
        const body = await request.json();
        if (typeof body.data !== 'string' || body.data.length > 3400000 || typeof body.alt !== 'string' || !body.alt.trim() || body.alt.length > 500) return json(400, { error: 'Imagem ou texto alternativo inválido.' });
        if ((project.draft.images || []).length >= 5) return json(400, { error: 'O limite é de cinco imagens por projeto.' });
        const bytes = Buffer.from(body.data, 'base64');
        if (bytes.length > 2500000) return json(413, { error: 'A imagem otimizada ultrapassa o limite.' });
        if (bytes.length < 12 || bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WEBP') return json(400, { error: 'Formato de imagem inválido.' });
        const imageId = randomUUID();
        const path = `${id}/${imageId}.webp`;
        const upload = await fetch(`${config.url}/storage/v1/object/portfolio-private/${path}`, { method: 'POST', headers: { apikey: config.service, Authorization: `Bearer ${config.service}`, 'Content-Type': 'image/webp', 'x-upsert': 'false' }, body: bytes });
        if (!upload.ok) throw new Error('storage_error');
        try {
          await database(config, 'portfolio_images', { method: 'POST', body: JSON.stringify({ id: imageId, project_id: id, storage_path: path, content_type: 'image/webp' }) });
        } catch (error) {
          await fetch(`${config.url}/storage/v1/object/portfolio-private`, { method: 'DELETE', headers: { apikey: config.service, Authorization: `Bearer ${config.service}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ prefixes: [path] }) });
          throw error;
        }
        return json(201, { id: imageId, alt: body.alt.trim() });
      }
      return json(404, { error: 'Operação não encontrada.' });
    } catch (error) { return fail(error); }
  }
};
