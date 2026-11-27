import { env, json, fail, database, publicProject } from '../../lib/backend.mjs';

export default {
  async fetch(request) {
    try {
      if (request.method !== 'GET') return json(405, { error: 'Método não permitido.' });
      const rows = await database(env(), 'portfolio_projects?published=not.is.null&select=id,published&order=published_at.desc&limit=4');
      return json(200, rows.map(publicProject));
    } catch (error) { return fail(error); }
  }
};
