const projectContent = document.getElementById('project-content');
const projectId = new URLSearchParams(window.location.search).get('id');
function showNotFound() {
  const heading = document.createElement('h1');
  heading.textContent = 'Projeto não encontrado';
  const message = document.createElement('p');
  message.textContent = 'Volte à página inicial para conhecer os projetos disponíveis.';
  projectContent.append(heading, message);
}

function showProject(project) {
  document.title = `${project.title} | Andresa Keily Arquitetura`;
  const intro = document.createElement('div');
  intro.className = 'project-detail__intro';
  const label = document.createElement('p');
  label.className = 'eyebrow';
  label.textContent = 'PROJETOS DE ARQUITETURA';
  const heading = document.createElement('h1');
  heading.textContent = project.title;
  const description = document.createElement('p');
  description.className = 'project-detail__description';
  description.textContent = project.description;
  intro.append(label, heading, description);

  const gallery = document.createElement('div');
  gallery.className = 'project-gallery';
  for (const photo of project.gallery) {
    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = 'lazy';
    gallery.append(image);
  }
  projectContent.append(intro, gallery);
  if (project.morePending) {
    const note = document.createElement('p');
    note.className = 'project-detail__note';
    note.textContent = 'Mais imagens e informações sobre este projeto serão adicionadas em breve.';
    projectContent.append(note);
  }
}

async function loadProject() {
  try {
    if (!projectId) { showNotFound(); return; }
    if (window.location.protocol === 'file:') {
      const local = projects.find(item => item.id === projectId && !item.morePending);
      if (!local) showNotFound(); else showProject(local);
      return;
    }
    const response = await fetch(`/api/projects/${encodeURIComponent(projectId)}`);
    if (response.status === 404) { showNotFound(); return; }
    if (!response.ok) throw new Error('indisponível');
    showProject(await response.json());
  } catch {
    const message = document.createElement('p');
    message.textContent = 'Não foi possível carregar este projeto. Tente novamente mais tarde.';
    projectContent.append(message);
  }
}
loadProject();
