const $ = id => document.getElementById(id);
const escapeText = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const defaults = {year:7, track:'Todas', completed:[], saved:[], reviewed:[], tasks:[], customSubjects:[], customLessons:[], sources:[], reviewSchedule:{}, plans:[], attempts:[], advancedAttempts:[], premiumPreview:false, focusPlans:[], dark:false};
function readState() {
  try { return {...defaults, ...JSON.parse(localStorage.getItem('studypro-v2') || '{}')}; }
  catch { return {...defaults}; }
}
let state = readState();
let page = 'inicio', subjectFilter = 'all', search = '', cardIndex = 0, revealed = false, quizIndex = 0;
const navItems = [
  ['inicio','Início','home'],['catalogo','Disciplinas','book'],['cartoes','Cartões','cards'],
  ['national','Centro Nacional','book'],['studio','Estúdio','cards'],['tutor','Tutor','book'],['recursos','Recursos','book'],['plano','Planeador','calendar'],['progresso','Progresso','chart'],['premium','Premium','star']
];
const paths = {
  home:'<path d="M3 10 12 3l9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
  book:'<path d="M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2z"/><path d="M12 7v14"/>',
  cards:'<rect x="6" y="5" width="15" height="14" rx="3"/><path d="M3 15V5a3 3 0 0 1 3-3M10 10h7M10 14h5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  chart:'<path d="M4 20h17M7 16v-5m5 5V6m5 10V9"/>',
  star:'<path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z"/>'
};
function icon(name) { return '<span class="nav-icon"><svg viewBox="0 0 24 24" aria-hidden="true">' + paths[name] + '</svg></span>'; }
function persist() {
  try { localStorage.setItem('studypro-v2', JSON.stringify(state)); }
  catch { notify('Não foi possível guardar neste navegador.'); }
}
let toastTimer;
function notify(message) {
  $('toast').textContent = message;
  $('toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('show'), 2600);
}
function registerSubjects() {
  for (const s of state.customSubjects || []) subjectDefinitions[s.id] = [s.name, 'Personalizada'];
}
registerSubjects();
function allLessons(year, track = 'Todas') {
  return [...getLessons(year, track), ...(state.customLessons || []).filter(l => Number(l.year) === Number(year))];
}
function lessons() { return allLessons(Number(state.year), state.track); }
function subjectName(id) { return subjectDefinitions[id]?.[0] || 'Geral'; }
function subjects() { return [...new Set(lessons().map(l => l.subject))]; }
function progressFor(id) {
  const list = lessons().filter(l => l.subject === id);
  return list.length ? Math.round(list.filter(l => state.completed.includes(l.id)).length / list.length * 100) : 0;
}
function renderNav() {
  const item = ([key,label,symbol]) => '<button class="nav-item ' + (page === key ? 'active' : '') + '" data-go="' + key + '">' + icon(symbol) + '<span>' + label + '</span></button>';
  $('navigation').innerHTML = navItems.map(item).join('');
  $('mobileNav').innerHTML = navItems.filter(n => ['inicio','catalogo','cartoes'].includes(n[0])).map(item).join('') +
    '<button class="nav-item" data-more>' + icon('star') + '<span>Mais</span></button>';
  $('pageName').textContent = navItems.find(n => n[0] === page)?.[1] || 'Início';
  document.body.classList.toggle('dark', !!state.dark);
  $('yearSelect').value = String(state.year);
  $('trackButton').hidden = Number(state.year) < 10;
  $('sideYear').innerHTML = trackSelect();
}
function trackSelect() {
  if (Number(state.year) < 10) return '<span style="font-weight:750">' + state.year + '.º ano</span>';
  return '<select id="trackSelect" aria-label="Percurso">' + Object.keys(tracks).map(t => '<option ' + (t === state.track ? 'selected' : '') + '>' + escapeText(t) + '</option>').join('') + '</select>';
}
function go(next, options = {}) {
  if (!navItems.some(n => n[0] === next)) next = 'inicio';
  page = next;
  if (!options.keepFilter) { subjectFilter = 'all'; search = ''; }
  cardIndex = 0; revealed = false; quizIndex = 0;
  history.replaceState(null, '', '#' + next);
  render();
  window.scrollTo({top:0, behavior:'smooth'});
}
function head(kicker, title, description) {
  return '<div class="page-head"><div class="eyebrow">' + kicker + '</div><h1>' + title + '</h1><p>' + description + '</p></div>';
}
function stat(symbol, value, label) {
  return '<div class="stat"><span class="stat-symbol">' + symbol + '</span><div><strong>' + value + '</strong><span>' + label + '</span></div></div>';
}
const tones = [['#385be5','#e9edff'],['#087b68','#dff5ee'],['#a15b27','#fff0df'],['#7751bd','#f0e9ff'],['#a03f65','#ffe7f1']];
function subjectCard(id) {
  const name = subjectName(id), area = subjectDefinitions[id]?.[1] || 'Geral', tone = tones[Math.max(0,Object.keys(subjectDefinitions).indexOf(id)) % tones.length];
  const list = lessons().filter(l => l.subject === id), pct = progressFor(id);
  return '<article class="subject-card" style="--tone:' + tone[0] + ';--tint:' + tone[1] + '">' +
    '<div class="subject-top"><span class="subject-symbol">' + escapeText(name.slice(0,2).toUpperCase()) + '</span><span class="tag">' + area + '</span></div>' +
    '<h3>' + escapeText(name) + '</h3><p>' + list.length + ' ' + (list.length === 1 ? 'aula disponível' : 'aulas disponíveis') + '</p>' +
    '<div class="progress"><i style="width:' + pct + '%;background:' + tone[0] + '"></i></div><p>' + pct + '% concluído</p>' +
    '<button class="link-btn" data-subject="' + id + '">Ver aulas →</button></article>';
}
function lessonCard(l) {
  const done = state.completed.includes(l.id), saved = state.saved.includes(l.id);
  return '<article class="lesson-card"><div class="subject-top" style="width:100%"><span class="tag">' + escapeText(subjectName(l.subject)) + '</span>' +
    '<button class="link-btn" data-save="' + l.id + '" aria-label="Guardar aula">' + (saved ? '★' : '☆') + '</button></div>' +
    '<h3>' + escapeText(l.title) + '</h3><p>' + escapeText(l.explanation.slice(0,115)) + '…</p>' +
    '<span class="tag ' + (done ? 'mint' : '') + '">' + (done ? 'Concluída' : 'Aula de estudo') + '</span>' +
    '<button class="link-btn" data-lesson="' + l.id + '">Abrir aula →</button></article>';
}
function home() {
  const list = lessons(), done = list.filter(l => state.completed.includes(l.id)).length;
  const pct = list.length ? Math.round(done / list.length * 100) : 0;
  const recent = [...list].sort((a,b) => Number(state.completed.includes(a.id)) - Number(state.completed.includes(b.id))).slice(0,3);
  return '<section class="hero"><div class="hero-copy"><div class="eyebrow">O teu espaço de estudo</div>' +
    '<h1>Aprende ao teu ritmo.</h1><p>Explora as disciplinas do ' + state.year + '.º ano, estuda com aulas e consolida com cartões.</p>' +
    '<div class="hero-actions"><button class="primary" data-go="catalogo">Explorar disciplinas →</button><button class="hero-secondary" data-go="studio">Abrir estúdio</button></div></div>' +
    '<div class="hero-art" aria-hidden="true"><div class="art-orbit"></div><div class="art-orbit two"></div><div class="art-book"></div><div class="art-book second"></div><span class="art-star">✦</span></div></section>' +
    '<div class="stats">' + stat('▤',subjects().length,'Disciplinas') + stat('✓',done + '/' + list.length,'Aulas concluídas') + stat('◔',pct + '%','Progresso no ano') + '</div>' +
    '<section class="section"><div class="section-title"><div><h2>Continua a estudar</h2><p>Aulas do teu ano de escolaridade</p></div><button class="link-btn" data-go="catalogo">Ver catálogo →</button></div>' +
    '<div class="lesson-grid">' + recent.map(lessonCard).join('') + '</div></section>' +
    '<section class="section"><div class="section-title"><div><h2>As tuas disciplinas</h2><p>Escolhe uma área para começar</p></div></div>' +
    '<div class="subject-grid">' + subjects().slice(0,6).map(subjectCard).join('') + '</div></section>';
}
function catalog() {
  const list = lessons();
  return head('Biblioteca de aprendizagem','Disciplinas do ' + state.year + '.º ano','Escolhe uma disciplina ou pesquisa uma aula.') +
    '<button class="secondary" data-custom-lesson>＋ Adicionar aula ou disciplina</button>' +
    '<div class="toolbar"><input id="catalogSearch" placeholder="Pesquisar disciplinas e aulas…" value="' + escapeText(search) + '">' +
    '<select id="subjectSelect" aria-label="Filtrar disciplina"><option value="all">Todas as disciplinas</option>' +
    subjects().map(id => '<option value="' + id + '" ' + (subjectFilter === id ? 'selected' : '') + '>' + escapeText(subjectName(id)) + '</option>').join('') + '</select></div>' +
    '<div id="catalogResults">' + catalogResults(list) + '</div>';
}
function catalogResults(list = lessons()) {
  const q = search.trim().toLocaleLowerCase('pt-PT');
  if (subjectFilter === 'all' && !q) return '<div class="subject-grid">' + subjects().map(subjectCard).join('') + '</div>';
  const filtered = list.filter(l => (subjectFilter === 'all' || l.subject === subjectFilter) &&
    (l.title + ' ' + subjectName(l.subject)).toLocaleLowerCase('pt-PT').includes(q));
  return filtered.length ? '<div class="lesson-grid">' + filtered.map(lessonCard).join('') + '</div>' : '<div class="empty">Nenhuma aula encontrada.</div>';
}
function cards() {
  const list = lessons().filter(l => subjectFilter === 'all' || l.subject === subjectFilter);
  if (cardIndex >= list.length) cardIndex = 0;
  const l = list[cardIndex];
  return head('Revisão ativa','Cartões de estudo','Lê a pergunta, tenta responder e revela a resposta.') +
    '<div class="toolbar"><select id="subjectSelect" aria-label="Filtrar disciplina"><option value="all">Todas as disciplinas</option>' +
    subjects().map(id => '<option value="' + id + '" ' + (subjectFilter === id ? 'selected' : '') + '>' + escapeText(subjectName(id)) + '</option>').join('') + '</select></div>' +
    (l ? '<div class="card" style="max-width:680px;margin:auto;text-align:center;padding:30px"><span class="tag">' + escapeText(subjectName(l.subject)) + '</span>' +
    '<div style="font-size:12px;color:var(--muted);margin:14px 0">' + (cardIndex + 1) + ' de ' + list.length + '</div>' +
    '<h2 style="margin:22px 0">' + escapeText(revealed ? l.answer : l.question) + '</h2>' +
    '<button class="primary" data-reveal>' + (revealed ? 'Ver pergunta' : 'Revelar resposta') + '</button>' +
    '<div class="dialog-actions" style="justify-content:center"><button class="ghost" data-card-prev>← Anterior</button>' +
    '<button class="secondary" data-card-known>Sei a resposta</button><button class="ghost" data-card-next>Seguinte →</button></div></div>' :
    '<div class="empty">Ainda não há cartões neste filtro.</div>');
}
function planner() {
  return head('Organização','Planeador','Regista tarefas e acompanha o que já concluíste.') +
    '<button class="primary" data-new-task>＋ Nova tarefa</button><section class="section card">' +
    (state.tasks.length ? state.tasks.map(t => '<div class="list-row"><input type="checkbox" data-task-check="' + t.id + '" ' + (t.done ? 'checked' : '') + ' aria-label="Concluir tarefa">' +
    '<div class="grow"><b class="' + (t.done ? 'strike' : '') + '">' + escapeText(t.title) + '</b><div class="small muted">' + escapeText(t.date || 'Sem data') + '</div></div>' +
    '<button class="link-btn" data-task-delete="' + t.id + '">Apagar</button></div>').join('') : '<div class="empty">Ainda não tens tarefas. Adiciona a primeira para começar.</div>') + '</section>';
}
function progressPage() {
  const list = lessons(), done = list.filter(l => state.completed.includes(l.id)).length;
  return head('Resultados','O teu progresso','Acompanha as aulas concluídas por disciplina.') +
    '<div class="stats">' + stat('✓',done,'Aulas concluídas') + stat('★',state.saved.length,'Aulas guardadas') + stat('▣',state.reviewed.length,'Cartões revistos') + '</div>' +
    '<section class="section card"><h2>Progresso por disciplina</h2>' + subjects().map(id => '<div style="margin-top:15px"><div class="section-title"><b>' + escapeText(subjectName(id)) + '</b><span class="small muted">' + progressFor(id) + '%</span></div><div class="progress"><i style="width:' + progressFor(id) + '%"></i></div></div>').join('') + '</section>' +
    '<section class="section card"><h2>Resultados dos testes</h2>' +
    (state.attempts.filter(a => Number(a.year) === Number(state.year)).slice().reverse().slice(0,10).map(a =>
      '<div class="list-row"><span>' + escapeText(a.date) + '</span><b>' + a.correct + '/' + a.total + ' corretas</b></div>').join('') ||
      '<p class="muted small">Os resultados aparecem depois de terminares um teste no Estúdio.</p>') + '</section>';
}
function premium() {
  return premiumDashboard();
}
function render() {
  renderNav();
  $('workspace').innerHTML = ({inicio:home,catalogo:catalog,cartoes:cards,national:nationalPage,recursos:resourcesPage,plano:planner,progresso:progressPage,premium,studio:studioPage,tutor:tutorPage})[page]();
  if (page === 'tutor') initLocalAI();
}
function dialog(title, content) {
  $('dialogContent').innerHTML = '<div class="dialog-head"><h2>' + escapeText(title) + '</h2><button class="ghost" data-close aria-label="Fechar">✕</button></div>' + content;
  if (!$('dialog').open) $('dialog').showModal();
}
function openLesson(id) {
  const l = lessons().find(x => x.id === id);
  if (!l) return;
  const done = state.completed.includes(id);
  dialog(l.title, '<span class="tag">' + escapeText(subjectName(l.subject)) + ' · ' + state.year + '.º ano</span>' +
    '<p class="lesson-text" style="margin-top:17px">' + escapeText(l.explanation) + '</p>' +
    (l.example ? '<div class="question"><b>Exemplo resolvido</b><p>' + escapeText(l.example) + '</p></div>' : '') +
    '<div class="question"><b>Experimenta</b><p style="margin:5px 0">' + escapeText(l.question) + '</p>' +
    '<button class="link-btn" data-answer>Mostrar resposta</button><p id="lessonAnswer" hidden>' + escapeText(l.answer) + '</p></div>' +
    '<div class="dialog-actions"><button class="primary" data-complete="' + id + '">' + (done ? 'Marcar por concluir' : 'Concluir aula') + '</button>' +
    '<button class="ghost" data-save="' + id + '" data-refresh-lesson="' + id + '">' + (state.saved.includes(id) ? '★ Guardada' : '☆ Guardar') + '</button></div>');
}
function showQuiz() {
  const list = lessons().slice(0,10);
  if (quizIndex >= list.length) {
    dialog('Mini teste concluído','<p>Terminaste a revisão de ' + list.length + ' perguntas.</p><button class="primary" data-close>Fechar</button>');
    return;
  }
  const l = list[quizIndex];
  if (!l) return;
  dialog('Mini teste', '<span class="tag">' + (quizIndex + 1) + ' / ' + list.length + ' · ' + escapeText(subjectName(l.subject)) + '</span>' +
    '<p class="lesson-text" style="margin-top:15px">' + escapeText(l.question) + '</p><button class="link-btn" data-answer>Mostrar correção</button>' +
    '<p id="lessonAnswer" hidden>' + escapeText(l.answer) + '</p><div class="dialog-actions"><button class="primary" data-quiz-next>Seguinte →</button></div>');
}
function toggleList(key, id) {
  state[key] = state[key].includes(id) ? state[key].filter(x => x !== id) : [...state[key],id];
  persist();
}
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.go) { if ($('dialog').open) $('dialog').close(); go(d.go); }
  else if (d.subject) { go('catalogo'); subjectFilter = d.subject; render(); }
  else if (d.lesson) openLesson(d.lesson);
  else if (d.close !== undefined) $('dialog').close();
  else if (d.answer !== undefined) { $('lessonAnswer').hidden = !$('lessonAnswer').hidden; b.textContent = $('lessonAnswer').hidden ? 'Mostrar resposta' : 'Ocultar resposta'; }
  else if (d.complete) { toggleList('completed',d.complete); render(); openLesson(d.complete); }
  else if (d.save) { toggleList('saved',d.save); render(); if (d.refreshLesson) openLesson(d.refreshLesson); notify(state.saved.includes(d.save) ? 'Aula guardada.' : 'Aula removida da coleção.'); }
  else if (d.reveal !== undefined) { revealed = !revealed; render(); }
  else if (d.cardPrev !== undefined || d.cardNext !== undefined || d.cardKnown !== undefined) {
    const list = lessons().filter(l => subjectFilter === 'all' || l.subject === subjectFilter);
    if (!list.length) return;
    if (d.cardKnown !== undefined) { if (!state.reviewed.includes(list[cardIndex].id)) state.reviewed.push(list[cardIndex].id); persist(); }
    cardIndex = (cardIndex + (d.cardPrev !== undefined ? -1 : 1) + list.length) % list.length; revealed = false; render();
  }
  else if (d.customLesson !== undefined) dialog('Adicionar aula', '<form id="customForm">' +
    '<div class="field"><label for="customSubject">Disciplina existente</label><select id="customSubject" name="subject"><option value="">Nova disciplina</option>' +
    subjects().map(id => '<option value="' + id + '">' + escapeText(subjectName(id)) + '</option>').join('') + '</select></div>' +
    '<div class="field"><label for="customName">Nome da nova disciplina, se necessário</label><input id="customName" name="name" maxlength="80"></div>' +
    '<div class="field"><label for="customTitle">Título da aula</label><input id="customTitle" name="title" required maxlength="120"></div>' +
    '<div class="field"><label for="customText">Explicação</label><textarea id="customText" name="explanation" required></textarea></div>' +
    '<div class="field"><label for="customQuestion">Pergunta do cartão</label><input id="customQuestion" name="question" required></div>' +
    '<div class="field"><label for="customAnswer">Resposta</label><textarea id="customAnswer" name="answer" required></textarea></div>' +
    '<div class="dialog-actions"><button class="primary">Guardar aula do ' + state.year + '.º ano</button></div></form>');
  else if (d.newTask !== undefined) dialog('Nova tarefa','<form id="taskForm"><div class="field"><label for="taskTitle">Título</label><input id="taskTitle" name="title" required maxlength="120"></div><div class="field"><label for="taskDate">Data</label><input id="taskDate" name="date" type="date"></div><div class="dialog-actions"><button class="primary">Guardar tarefa</button></div></form>');
  else if (d.taskDelete) { state.tasks = state.tasks.filter(t => String(t.id) !== d.taskDelete); persist(); render(); }
  else if (d.quiz !== undefined) { quizIndex = 0; showQuiz(); }
  else if (d.quizNext !== undefined) { quizIndex++; showQuiz(); }
  else if (d.saved !== undefined) {
    const all = Array.from({length:12},(_,i) => allLessons(i+1)).flat();
    const saved = all.filter(l => state.saved.includes(l.id));
    dialog('Aulas guardadas', saved.length ? saved.map(l => '<div class="list-row"><div class="grow"><b>' + escapeText(l.title) + '</b><div class="small muted">' + escapeText(subjectName(l.subject)) + '</div></div><button class="link-btn" data-saved-lesson="' + l.id + '">Abrir →</button></div>').join('') : '<p class="muted">Guarda uma aula através da estrela no catálogo.</p>');
  }
  else if (d.savedLesson) {
    const l = Array.from({length:12},(_,i) => allLessons(i+1)).flat().find(x => x.id === d.savedLesson);
    if (l) { state.year = Number(l.year || l.id.split('-')[0]); state.track = 'Todas'; persist(); render(); openLesson(l.id); }
  }
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.id === 'yearSelect') { state.year = Number(el.value); state.track = 'Todas'; persist(); subjectFilter = 'all'; search = ''; cardIndex = 0; revealed = false; render(); }
  else if (el.id === 'trackSelect' || el.id === 'trackDialog') {
    state.track = el.value; persist(); subjectFilter = 'all'; cardIndex = 0; render();
    if (el.id === 'trackDialog') $('dialog').close();
  }
  else if (el.id === 'subjectSelect') { subjectFilter = el.value; cardIndex = 0; revealed = false; render(); }
  else if (el.dataset.taskCheck) { const t = state.tasks.find(x => String(x.id) === el.dataset.taskCheck); if (t) t.done = el.checked; persist(); render(); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'catalogSearch') { search = e.target.value; $('catalogResults').innerHTML = catalogResults(); }
});
document.addEventListener('submit', e => {
  if (e.target.id === 'customForm') {
    e.preventDefault();
    const form = new FormData(e.target);
    let subject = String(form.get('subject') || '');
    if (!subject) {
      const name = String(form.get('name') || '').trim();
      if (!name) { notify('Indica o nome da disciplina.'); return; }
      subject = 'custom-' + Date.now();
      state.customSubjects.push({id:subject,name});
      registerSubjects();
    }
    state.customLessons.push({id:'custom-lesson-' + Date.now(),year:state.year,subject,
      title:String(form.get('title')).trim(),explanation:String(form.get('explanation')).trim(),
      question:String(form.get('question')).trim(),answer:String(form.get('answer')).trim()});
    persist(); $('dialog').close(); render(); notify('Aula adicionada ao catálogo.'); return;
  }
  if (e.target.id !== 'taskForm') return;
  e.preventDefault();
  const form = new FormData(e.target);
  const title = String(form.get('title')).trim();
  if (!title) return;
  state.tasks.push({id:Date.now(),title,date:form.get('date'),done:false});
  persist(); $('dialog').close(); render(); notify('Tarefa guardada.');
});
$('themeToggle').onclick = () => { state.dark = !state.dark; persist(); renderNav(); };
$('trackButton').onclick = () => dialog('Percurso do secundário', '<p class="muted">Filtra as disciplinas pelo curso.</p><div class="field"><label for="trackDialog">Curso</label><select id="trackDialog">' +
  Object.keys(tracks).map(t => '<option ' + (t === state.track ? 'selected' : '') + '>' + escapeText(t) + '</option>').join('') + '</select></div>');
$('backupButton').onclick = () => dialog('Cópia de segurança','<p class="muted">Guarda os teus dados num ficheiro ou importa uma cópia existente.</p><div class="dialog-actions"><button class="primary" id="downloadBackup">Exportar JSON</button><button class="ghost" id="importBackup">Importar JSON</button></div>');
document.addEventListener('click', e => {
  if (e.target.id === 'downloadBackup') {
    const url = URL.createObjectURL(new Blob([JSON.stringify({version:2,state},null,2)],{type:'application/json'}));
    const a = document.createElement('a'); a.href = url; a.download = 'studypro-backup.json'; a.click(); URL.revokeObjectURL(url);
    $('dialog').close(); notify('Cópia exportada.');
  }
  if (e.target.id === 'importBackup') $('backupFile').click();
});
$('backupFile').onchange = async e => {
  const file = e.target.files[0]; if (!file) return;
  try {
    const imported = JSON.parse(await file.text()).state;
    if (!imported || !Number.isInteger(imported.year) || imported.year < 1 || imported.year > 12 ||
      !['completed','saved','reviewed','tasks'].every(k => Array.isArray(imported[k]))) throw Error('Formato inválido');
    state = {...defaults,...imported,track:Object.hasOwn(tracks,imported.track) ? imported.track : 'Todas'};
    registerSubjects();
    persist(); $('dialog').close(); render(); notify('Cópia importada.');
  } catch { notify('Não foi possível importar esta cópia.'); }
  e.target.value = '';
};
$('yearSelect').innerHTML = Array.from({length:12},(_,i) => '<option value="' + (i+1) + '">' + (i+1) + '.º</option>').join('');
const publicParams = new URLSearchParams(location.search);
const requestedYear = Number(publicParams.get('ano'));
if (Number.isInteger(requestedYear) && requestedYear >= 1 && requestedYear <= 12) {
  state.year = requestedYear; state.track = 'Todas'; persist();
  const requestedSubject = publicParams.get('disciplina');
  if (requestedSubject && subjects().includes(requestedSubject)) subjectFilter = requestedSubject;
  history.replaceState(null,'',location.pathname + location.hash);
}
if (location.hash) page = navItems.some(n => n[0] === location.hash.slice(1)) ? location.hash.slice(1) : 'inicio';
window.addEventListener('hashchange', () => go(location.hash.slice(1)));
render();
