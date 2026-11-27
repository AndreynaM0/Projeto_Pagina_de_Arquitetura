const projectGrid = document.getElementById('project-grid');
const projectStatus = document.getElementById('project-status');

function renderProjects(items) {
  projectGrid.replaceChildren();
  projectStatus.textContent = items.length ? '' : 'Ainda não há projetos publicados.';
for (const project of items) {
  const card = document.createElement('article');
  card.className = 'project-card';
  const link = document.createElement('a');
  link.className = 'project-card__link';
  link.href = `projeto.html?id=${encodeURIComponent(project.id)}`;
  const image = document.createElement('img');
  image.src = project.image;
  image.alt = project.alt;
  image.loading = 'lazy';
  const title = document.createElement('h3');
  title.textContent = project.title;
  const description = document.createElement('p');
  description.textContent = project.summary || project.description;
  const action = document.createElement('span');
  action.className = 'project-card__action';
  action.textContent = 'Conhecer projeto';
  link.append(image, title, description, action);
  card.append(link);
  projectGrid.append(card);
}
}

async function loadProjects() {
  try {
    if (window.location.protocol === 'file:') { renderProjects(projects.filter(project => !project.morePending)); return; }
    const response = await fetch('/api/projects');
    if (!response.ok) throw new Error('Não foi possível carregar os projetos.');
    renderProjects(await response.json());
  } catch { projectStatus.textContent = 'Não foi possível carregar os projetos. Tente novamente mais tarde.'; }
}
loadProjects();
