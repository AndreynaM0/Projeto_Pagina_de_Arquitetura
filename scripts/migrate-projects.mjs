import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import sharp from 'sharp';
import { env, database } from '../lib/backend.mjs';

const chosen = ['quarto-infantil', 'pastelaria', 'charles-otica', 'escritorio-advocacia'];
const source = await readFile(new URL('../js/products.js', import.meta.url), 'utf8');
const context = vm.createContext({});
const projects = vm.runInContext(`${source}\nprojects`, context);
const config = env();

function stableId(value) {
  const hex = createHash('sha256').update(value).digest('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

for (const id of chosen) {
  const project = projects.find(item => item.id === id);
  if (!project) throw new Error(`Projeto ausente nos dados locais: ${id}`);
  const rows = await database(config, `portfolio_projects?id=eq.${encodeURIComponent(id)}&select=*`);
  if (rows.length && !rows[0].draft?.migration_incomplete) {
    console.log(`${id}: já importado ou existente; nenhuma alteração aplicada.`);
    continue;
  }
  if (!rows.length) {
    await database(config, 'portfolio_projects', { method: 'POST', body: JSON.stringify({ id, draft: { title: project.title, summary: project.summary || '', description: project.description, images: [], migration_incomplete: true } }) });
  }
  const files = id === 'escritorio-advocacia' ? project.gallery.filter(image => !image.src.endsWith('escritorio6.png')) : project.gallery;
  if (files.length < 1 || files.length > 5) throw new Error(`${id}: número de imagens fora do limite.`);
  const imageRecords = [];
  for (const image of files) {
    const imageId = stableId(`${id}:${image.src}`);
    const path = `${id}/${imageId}.webp`;
    const existing = await database(config, `portfolio_images?id=eq.${imageId}&select=id,project_id`);
    if (existing.length && existing[0].project_id !== id) throw new Error(`Conflito de imagem em ${id}.`);
    if (!existing.length) {
      const file = await readFile(new URL(`../${image.src}`, import.meta.url));
      const optimized = await sharp(file).rotate().resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true }).webp({ quality: 85 }).toBuffer();
      if (optimized.length > 2500000) throw new Error(`${image.src}: imagem otimizada ultrapassa o limite de armazenamento.`);
      const upload = await fetch(`${config.url}/storage/v1/object/portfolio-private/${path}`, { method: 'POST', headers: { apikey: config.service, Authorization: `Bearer ${config.service}`, 'Content-Type': 'image/webp', 'x-upsert': 'true' }, body: optimized });
      if (!upload.ok) throw new Error(`Falha ao enviar imagem de ${id}: HTTP ${upload.status}.`);
      await database(config, 'portfolio_images', { method: 'POST', body: JSON.stringify({ id: imageId, project_id: id, storage_path: path, content_type: 'image/webp' }) });
    }
    imageRecords.push({ id: imageId, alt: image.alt });
  }
  const draft = { title: project.title, summary: project.summary || '', description: project.description, images: imageRecords };
  await database(config, `portfolio_projects?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ draft: { ...draft, migration_incomplete: true } }) });
  const result = await database(config, 'rpc/publish_portfolio_project', { method: 'POST', body: JSON.stringify({ project_key: id }) });
  if (result !== 'ok') throw new Error(`${id}: publicação não concluída (${result}); verifique projetos publicados e repita a migração.`);
  // Remover o marcador apenas após publicar permite retomar falhas sem duplicar conteúdo.
  await database(config, `portfolio_projects?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ draft }) });
  console.log(`${id}: importado com ${files.length} imagens.`);
}
