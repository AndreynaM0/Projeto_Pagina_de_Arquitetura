const projectGrid = document.getElementById('project-grid');

for (const project of projects) {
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
