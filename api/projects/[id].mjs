import { env, json, fail, database, publicProject } from '../../lib/backend.mjs';

export default {
  async fetch(request) {
    try {
      if (request.method !== 'GET') return json(405, { error: 'Método não permitido.' });
      const id = new URL(request.url).pathname.split('/').pop();
      if (!/^[a-z0-9-]{1,100}$/.test(id)) return json(404, { error: 'Projeto não encontrado.' });
      const rows = await database(env(), `portfolio_projects?id=eq.${encodeURIComponent(id)}&published=not.is.null&select=id,published`);
      return rows.length ? json(200, publicProject(rows[0])) : json(404, { error: 'Projeto não encontrado.' });
    } catch (error) { return fail(error); }
  }
};
