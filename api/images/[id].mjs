import { env, json, fail, authorized, database } from '../../lib/backend.mjs';

export default {
  async fetch(request) {
    try {
      if (request.method !== 'GET') return json(405, { error: 'Método não permitido.' });
      const config = env();
      const id = new URL(request.url).pathname.split('/').pop();
      if (!/^[0-9a-f-]{36}$/i.test(id)) return json(404, { error: 'Imagem não encontrada.' });
      const images = await database(config, `portfolio_images?id=eq.${encodeURIComponent(id)}&select=*`);
      if (!images.length) return json(404, { error: 'Imagem não encontrada.' });
      const image = images[0];
      const rows = await database(config, `portfolio_projects?id=eq.${encodeURIComponent(image.project_id)}&select=published`);
      const isPublic = rows[0]?.published?.images?.some(item => item.id === id);
      if (!isPublic && !await authorized(request, config)) return json(404, { error: 'Imagem não encontrada.' });
      const file = await fetch(`${config.url}/storage/v1/object/authenticated/portfolio-private/${image.storage_path}`, { headers: { apikey: config.service, Authorization: `Bearer ${config.service}` } });
      if (!file.ok) throw new Error('storage_error');
      return new Response(file.body, { status: 200, headers: { 'Content-Type': image.content_type, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' } });
    } catch (error) { return fail(error); }
  }
};
