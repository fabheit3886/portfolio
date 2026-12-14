const byId = id => document.getElementById(id);
const projects = [
  {
    title: byId('title').textContent,
    description: byId('description').textContent,
    stack: byId('stack').textContent,
    demo: byId('demo').href
  },
  {
    title: 'StudyTrack',
    description: 'Organizador de estudos que reúne atividades, prazos e materiais de uma biblioteca em um único plano.',
    stack: 'Python • MySQL',
    repo: 'StudyTrack'
  },
  {
    title: 'Dojo Fight Night',
    description: 'Placar para judô e jiu-jitsu com controles para a mesa, exibição na TV e cards de resultado para as redes sociais.',
    stack: 'HTML • CSS • JS',
    repo: 'Dojo-Fight-Night-System'
  },
  {
    title: 'FRNLP Scoreboard',
    description: 'Sistema de pontuação e cronometragem para acompanhar lutas de jiu-jitsu em tempo real.',
    stack: 'HTML • CSS • JS',
    demo: 'https://frnlp-scoreboard-system.vercel.app/',
    repo: 'frnlp-scoreboard-system'
  }
];

let current = 0;
function setLink(id, url) {
  const link = byId(id);
  link.hidden = !url;
  if (url) link.href = url;
  else link.removeAttribute('href');
}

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
    byId('stack').textContent = project.stack;
    setLink('demo', project.demo);
    setLink('repo', project.repo && 'https://github.com/fabheit3886/' + project.repo);
    if (matchMedia('(max-width: 767px)').matches) byId('projetos').scrollIntoView();
  });
  byId('choices').append(button);
});
