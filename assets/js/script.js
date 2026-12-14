const byId = id => document.getElementById(id);
const projects = [
  {
    title: byId('title').textContent,
    description: byId('description').textContent,
    stack: byId('stack').textContent,
    demo: byId('demo').href,
    repo: 'Kleiwan/FloraWeb---MEG'
  },
  {
    title: 'StudyTrack',
    description: 'Planejamento de estudos com atividades, prazos e catálogo de materiais.',
    stack: 'Python • MySQL',
    repo: 'fabheit3886/StudyTrack'
  },
  {
    title: 'Dojo Fight Night',
    description: 'Placar de judô e jiu-jitsu com painel do mesário e exibição na TV.',
    stack: 'HTML • CSS • JS',
    repo: 'fabheit3886/Dojo-Fight-Night-System'
  },
  {
    title: 'FRNLP Scoreboard',
    description: 'Pontuação e cronometragem de lutas de jiu-jitsu em tempo real.',
    stack: 'HTML • CSS • JS',
    demo: 'https://frnlp-scoreboard-system.vercel.app/',
    repo: 'fabheit3886/frnlp-scoreboard-system'
  }
];

let current = 0;
function setLink(id, url) {
  const link = byId(id);
  link.hidden = !url;
  if (url) link.href = url;
  else link.removeAttribute('href');
}

function setRepository(project) {
  setLink('repo', project.repo && 'https://github.com/' + project.repo);
}
setRepository(projects[current]);

function label(button, index) {
  const number = document.createElement('small');
  number.textContent = String(index + 1).padStart(2, '0');
  button.replaceChildren(number, projects[index].title.toUpperCase());
  button.dataset.index = index;
}

projects.slice(1).forEach((_, i) => {
  const button = document.createElement('button');
  button.className = 'switch line';
  label(button, i + 1);
  button.addEventListener('click', () => {
    const next = Number(button.dataset.index);
    label(button, current);
    current = next;
    const project = projects[current];
    byId('number').textContent = String(current + 1).padStart(2, '0');
    byId('title').textContent = project.title.toUpperCase();
    byId('description').textContent = project.description;
    renderStack(project.stack);
    setLink('demo', project.demo);
    setRepository(project);
    if (matchMedia('(max-width: 767px)').matches) byId('projetos').scrollIntoView();
  });
  byId('choices').append(button);
});

const areas = document.querySelector('.areas');
const cards = [...areas.children];
function expandArea(active) {
  cards.forEach((card, i) => {
    const expanded = card === active;
    card.classList.toggle('ink', expanded || (!active && i === 0));
    card.setAttribute('aria-expanded', String(expanded));
  });
}
expandArea(null);
cards.forEach(card => {
  card.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && matchMedia('(min-width:768px)').matches) expandArea(card);
  });
  card.addEventListener('focus', () => {
    if (card.matches(':focus-visible')) expandArea(card);
  });
  card.addEventListener('click', event => {
    const close = event.detail > 0 && (event.pointerType !== 'mouse' || innerWidth < 768) && card.getAttribute('aria-expanded') === 'true';
    expandArea(close ? null : card);
  });
});
areas.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse') expandArea(null);
});
areas.addEventListener('focusout', event => {
  if (!areas.contains(event.relatedTarget)) expandArea(null);
});
areas.addEventListener('keydown', event => {
  if (event.key === 'Escape') expandArea(null);
});

const skills = document.querySelector('.tech');
const cells = [...skills.children];
cells.forEach((cell, i) => {
  cell.tabIndex = 0;
  const row = cells.slice(i - i % 3, i - i % 3 + 3);
  const highlight = () => row.forEach(item => item.classList.toggle('ink', item === cell));
  const reset = () => row.forEach(item => item.classList.toggle('ink', item.classList.contains('amber')));
  cell.addEventListener('pointerenter', highlight);
  cell.addEventListener('pointerleave', reset);
  cell.addEventListener('focus', highlight);
  cell.addEventListener('blur', reset);
});

function renderStack(stack) {
  const parts = stack.split(/ (•) /).map(text => {
    const span = document.createElement('span');
    span.textContent = text;
    return span;
  });
  byId('stack').replaceChildren(...parts);
}
renderStack(projects[0].stack);
