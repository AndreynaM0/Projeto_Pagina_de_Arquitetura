const list = document.getElementById('project-list');
const projectForm = document.getElementById('project-form');
const imageForm = document.getElementById('image-form');
const imageList = document.getElementById('image-list');
let currentProject = null;

async function api(path, options = {}) {
  const response = await fetch(`/api/admin/projects${path}`, { ...options, headers: { 'Content-Type': 'application/json' }, body: options.body ? JSON.stringify(options.body) : undefined });
  if (response.status === 204) return null;
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Não foi possível concluir a operação.');
  return result;
}
function report(error) { message.textContent = error.message || 'Não foi possível concluir a operação.'; }
function button(text, action) { const element = document.createElement('button'); element.type = 'button'; element.textContent = text; element.addEventListener('click', action); return element; }

async function refreshProjects() {
  try {
    const projects = await api('');
    list.replaceChildren();
    if (!projects.length) { const empty = document.createElement('p'); empty.textContent = 'Você ainda não cadastrou projetos.'; list.append(empty); }
    for (const project of projects) {
      const item = document.createElement('article'); item.className = 'admin-project';
      const title = document.createElement('h3'); title.textContent = project.draft.title;
      const status = document.createElement('p'); status.textContent = project.published ? 'Publicado' : 'Privado no histórico';
      item.append(title, status, button('Editar', () => editProject(project)));
      item.append(button(project.published ? 'Atualizar publicação' : 'Publicar', async () => {
        if (!confirm(project.published ? 'Publicar as alterações deste projeto?' : 'Publicar este projeto no portfólio?')) return;
        try { await api(`/${project.id}/publish`, { method: 'POST' }); message.textContent = 'Projeto publicado.'; await refreshProjects(); } catch (error) { report(error); }
      }));
      if (project.published) item.append(button('Retirar da página', async () => {
        if (!confirm('Retirar este projeto da página pública e mantê-lo no histórico?')) return;
        try { await api(`/${project.id}/unpublish`, { method: 'POST' }); message.textContent = 'Projeto retirado da página.'; await refreshProjects(); } catch (error) { report(error); }
      }));
      item.append(button('Excluir', async () => {
        if (!confirm('Excluir permanentemente este projeto?')) return;
        try { await api(`/${project.id}`, { method: 'DELETE' }); message.textContent = 'Projeto excluído.'; if (currentProject?.id === project.id) closeEditor(); await refreshProjects(); } catch (error) { report(error); }
      }));
      list.append(item);
    }
  } catch (error) { report(error); }
}
function closeEditor() { currentProject = null; projectForm.hidden = true; imageForm.hidden = true; projectForm.reset(); imageList.replaceChildren(); }
function editProject(project) {
  currentProject = project;
  projectForm.hidden = false; imageForm.hidden = false;
  document.getElementById('form-title').textContent = 'Editar projeto';
  document.getElementById('project-title').value = project.draft.title;
  document.getElementById('project-summary').value = project.draft.summary;
  document.getElementById('project-description').value = project.draft.description;
  renderImages(); projectForm.scrollIntoView({ behavior: 'smooth' });
}
function renderImages() {
  imageList.replaceChildren();
  if (!currentProject) return;
  currentProject.draft.images.forEach((image, index) => {
    const row = document.createElement('div'); row.className = 'admin-image';
    const preview = document.createElement('img'); preview.src = `/api/images/${image.id}`; preview.alt = image.alt;
    const text = document.createElement('span'); text.textContent = `${index === 0 ? 'Capa: ' : ''}${image.alt}`;
    row.append(preview, text, button('Usar como capa', () => { currentProject.draft.images.splice(index, 1); currentProject.draft.images.unshift(image); renderImages(); }), button('Remover', () => { currentProject.draft.images.splice(index, 1); renderImages(); }));
    imageList.append(row);
  });
}
document.getElementById('new-project').addEventListener('click', () => { closeEditor(); document.getElementById('form-title').textContent = 'Novo projeto'; projectForm.hidden = false; projectForm.scrollIntoView({ behavior: 'smooth' }); });
document.getElementById('cancel-project').addEventListener('click', closeEditor);
projectForm.addEventListener('submit', async event => {
  event.preventDefault(); message.textContent = '';
  const draft = { title: document.getElementById('project-title').value.trim(), summary: document.getElementById('project-summary').value.trim(), description: document.getElementById('project-description').value.trim(), images: currentProject?.draft.images || [] };
  try {
    currentProject = await api(currentProject ? `/${currentProject.id}` : '', { method: currentProject ? 'PATCH' : 'POST', body: draft });
    message.textContent = 'Rascunho salvo. As alterações só aparecem no site após publicação.';
    editProject(currentProject); await refreshProjects();
  } catch (error) { report(error); }
});
async function optimize(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 25 * 1024 * 1024) throw new Error('Escolha uma imagem JPG, PNG ou WebP de até 25 MB.');
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas'); canvas.width = Math.max(1, Math.round(bitmap.width * scale)); canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL('image/webp', .85);
    if (!data.startsWith('data:image/webp;base64,') || data.length > 3300000) throw new Error('Não foi possível otimizar a imagem. Escolha outro arquivo.');
    return data.split(',')[1];
  } finally { bitmap.close(); }
}
imageForm.addEventListener('submit', async event => {
  event.preventDefault(); message.textContent = '';
  if (!currentProject) return;
  if (currentProject.draft.images.length >= 5) { message.textContent = 'O limite é de cinco imagens por projeto.'; return; }
  try {
    const data = await optimize(document.getElementById('project-image').files[0]);
    const image = await api(`/${currentProject.id}/images`, { method: 'POST', body: { data, alt: document.getElementById('image-alt').value } });
    currentProject.draft.images.push(image); renderImages(); imageForm.reset();
    message.textContent = 'Imagem adicionada. Salve o rascunho para guardar a alteração.';
  } catch (error) { report(error); }
});
window.addEventListener('portfolio:authorized', refreshProjects);
