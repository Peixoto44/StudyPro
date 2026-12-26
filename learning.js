// Ferramentas locais de estudo. As respostas e os cartões conservam a referência ao material.
const learningUI = {review:null, exam:null, tutorResult:null};
const normalizeStudy = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const localDate = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
};
const studyId = () => Date.now().toString(36) + Math.random().toString(36).slice(2,8);
function studyCards() {
  const catalogCards = lessons().map(l => ({id:l.id,question:l.question,answer:l.answer,label:subjectName(l.subject),source:l.title}));
  const sourceCards = state.sources.filter(s => Number(s.year) === Number(state.year)).flatMap(s =>
    s.cards.map(c => ({...c,label:s.title,source:s.title})));
  return [...catalogCards,...sourceCards];
}
function dueStudyCards() {
  return studyCards().filter(c => !state.reviewSchedule[c.id] || state.reviewSchedule[c.id].due <= localDate())
    .sort((a,b) => (state.reviewSchedule[a.id]?.due || '') .localeCompare(state.reviewSchedule[b.id]?.due || ''));
}
function studioPage() {
  const due = dueStudyCards().length;
  const sources = state.sources.filter(s => Number(s.year) === Number(state.year));
  const plans = state.plans.filter(p => Number(p.year) === Number(state.year));
  return head('Ferramentas de aprendizagem','Estúdio de estudo','Transforma apontamentos em cartões e prepara a próxima avaliação.') +
    '<div class="studio-banner"><div><div class="eyebrow">Revisão espaçada</div><h2>' + due + ' cartões para rever</h2><p>As revisões seguintes são ajustadas à tua avaliação de cada resposta.</p></div>' +
    '<button class="primary" data-review-start ' + (!due ? 'disabled' : '') + '>Começar revisão →</button></div>' +
    '<div class="premium-grid section"><article class="premium-card"><span class="tag">Materiais</span><h3>Criar cartões</h3><p>Cola texto ou importa um ficheiro TXT ou Markdown. Os cartões usam frases do teu material.</p><button class="link-btn" data-source-new>Adicionar material →</button></article>' +
    '<article class="premium-card"><span class="tag">Avaliação</span><h3>Teste de revisão</h3><p>Escolhe uma disciplina ou material e corrige as respostas no fim.</p><button class="link-btn" data-exam-setup>Preparar teste →</button></article>' +
    '<article class="premium-card"><span class="tag">Objetivos</span><h3>Plano para exame</h3><p>Distribui as aulas pelos dias disponíveis até à avaliação.</p><button class="link-btn" data-plan-setup>Criar plano →</button></article></div>' +
    '<section class="section"><div class="section-title"><div><h2>Os teus materiais</h2><p>Materiais guardados para este ano</p></div></div>' +
    (sources.length ? '<div class="lesson-grid">' + sources.map(s => '<article class="lesson-card"><span class="tag">' + s.cards.length + ' cartões</span><h3>' + escapeText(s.title) + '</h3><p>' + escapeText(s.text.slice(0,120)) + '…</p><button class="link-btn" data-source-open="' + s.id + '">Ver cartões →</button></article>').join('') + '</div>' : '<div class="empty">Adiciona os teus apontamentos para criar a primeira coleção.</div>') + '</section>' +
    '<section class="section"><div class="section-title"><div><h2>Planos de exame</h2><p>Segue as sessões que programaste</p></div></div>' +
    (plans.length ? plans.map(p => '<article class="card" style="margin-bottom:12px"><div class="section-title"><div><h3>' + escapeText(p.title) + '</h3><p>Até ' + escapeText(p.end) + ' · ' + p.minutes + ' min por sessão</p></div><button class="link-btn" data-plan-open="' + p.id + '">Abrir →</button></div></article>').join('') : '<div class="empty">Ainda não criaste planos para este ano.</div>') + '</section>';
}
const stopStudyWords = new Set('para pelo pela pelos pelas como mais esta este estas estes uma umas uns dos das com que são ser tem uma seu sua seus suas entre sobre quando onde porque isso esse essa eles elas muito pode podem'.split(' '));
function extractStudyCards(text, sourceId) {
  const sentences = text.replace(/\s+/g,' ').match(/[^.!?]+[.!?]?/g) || [];
  return sentences.map(s => s.trim()).filter(s => s.length >= 30 && s.length <= 420).slice(0,30).map((s,i) => {
    const words = s.match(/[A-Za-zÀ-ÿ]{5,}/g) || [];
    const word = words.filter(w => !stopStudyWords.has(normalizeStudy(w))).sort((a,b) => b.length-a.length)[0];
    if (!word) return null;
    return {id:sourceId + '-' + i,question:'Completa a frase: ' + s.replace(word,'_____'),answer:word,context:s};
  }).filter(Boolean);
}
function sourceSetup() {
  dialog('Adicionar material','<form id="sourceForm"><div class="field"><label for="sourceTitle">Título do material</label><input id="sourceTitle" name="title" required maxlength="100"></div>' +
    '<div class="field"><label for="sourceFile">Importar TXT ou Markdown</label><input type="file" id="sourceFile" accept=".txt,.md,text/plain,text/markdown"></div>' +
    '<div class="field"><label for="sourceText">Apontamentos</label><textarea id="sourceText" name="text" rows="8" required minlength="30" placeholder="Cola aqui o texto que queres estudar…"></textarea></div>' +
    '<p class="small muted">Os cartões são extraídos das frases do texto e podem ser revistos antes de guardar.</p>' +
    '<div class="dialog-actions"><button class="primary">Gerar prévia</button></div></form>');
}
let pendingSource = null;
function previewSource(title,text) {
  const id = studyId(), cards = extractStudyCards(text,id);
  if (!cards.length) { notify('Acrescenta pelo menos uma frase completa.'); return; }
  pendingSource = {id,title,text,cards,year:Number(state.year)};
  dialog('Prévia dos cartões','<p class="muted">Edita as perguntas e respostas antes de guardar.</p><form id="sourcePreview">' +
    cards.map((c,i) => '<div class="preview-card"><div class="eyebrow">Cartão ' + (i+1) + '</div>' +
      '<div class="field"><label>Pergunta</label><textarea name="q' + i + '" rows="2" required>' + escapeText(c.question) + '</textarea></div>' +
      '<div class="field"><label>Resposta</label><input name="a' + i + '" value="' + escapeText(c.answer) + '" required></div>' +
      '<label class="small"><input type="checkbox" name="keep' + i + '" checked> Incluir cartão</label></div>').join('') +
    '<div class="dialog-actions"><button class="primary">Guardar coleção</button></div></form>');
}
function sourceOpen(id) {
  const source = state.sources.find(s => s.id === id);
  if (!source) return;
  dialog(source.title, '<p class="muted">' + source.cards.length + ' cartões nesta coleção.</p>' +
    source.cards.map(c => '<div class="preview-card"><b>' + escapeText(c.question) + '</b><p class="muted small">' + escapeText(c.answer) + '</p></div>').join('') +
    '<div class="dialog-actions"><button class="ghost" data-source-delete="' + source.id + '">Apagar coleção</button></div>');
}
function startReview() {
  const queue = dueStudyCards();
  if (!queue.length) { notify('Não há cartões pendentes.'); return; }
  learningUI.review = {queue,index:0,revealed:false};
  showReview();
}
function showReview() {
  const r = learningUI.review;
  if (!r || r.index >= r.queue.length) {
    dialog('Revisão concluída','<p>Reviste ' + (r?.index || 0) + ' cartões. As próximas revisões foram agendadas.</p><button class="primary" data-close>Fechar</button>');
    learningUI.review = null; render(); return;
  }
  const c = r.queue[r.index];
  dialog('Revisão espaçada','<span class="tag">' + escapeText(c.label) + ' · ' + (r.index+1) + '/' + r.queue.length + '</span>' +
    '<div class="progress" style="margin-top:14px"><i style="width:' + (r.index/r.queue.length*100) + '%"></i></div>' +
    '<p class="lesson-text" style="margin-top:18px">' + escapeText(c.question) + '</p>' +
    (r.revealed ? '<div class="question"><b>Resposta</b><p>' + escapeText(c.answer) + '</p>' +
      (c.context ? '<p class="small muted">' + escapeText(c.context) + '</p>' : '') + '</div>' +
      '<p class="small muted" style="margin-top:16px">Como correu a tua resposta?</p><div class="dialog-actions">' +
      [['again','Repetir hoje'],['hard','Difícil'],['good','Boa'],['easy','Fácil']].map(([key,label]) => '<button class="ghost" data-rate="' + key + '">' + label + '</button>').join('') + '</div>' :
      '<button class="primary" data-review-reveal>Revelar resposta</button>'));
}
function rateReview(rating) {
  const r = learningUI.review, c = r?.queue[r.index];
  if (!c || !r.revealed) return;
  const previous = state.reviewSchedule[c.id]?.interval || 1;
  const interval = rating === 'again' ? 0 : rating === 'hard' ? 1 : rating === 'good' ? Math.max(2,Math.round(previous*1.8)) : Math.max(4,Math.round(previous*2.7));
  state.reviewSchedule[c.id] = {interval:Math.min(interval,180),due:localDate(Math.min(interval,180)),rating,seen:(state.reviewSchedule[c.id]?.seen || 0)+1};
  if (!state.reviewed.includes(c.id)) state.reviewed.push(c.id);
  persist(); r.index++; r.revealed = false; showReview();
}
function examSetup() {
  dialog('Preparar teste','<form id="examForm"><div class="field"><label for="examGroup">Conteúdo</label><select id="examGroup" name="group">' +
    '<option value="all">Todas as disciplinas</option>' + subjects().map(id => '<option value="subject:' + id + '">' + escapeText(subjectName(id)) + '</option>').join('') +
    state.sources.filter(s => Number(s.year) === Number(state.year)).map(s => '<option value="source:' + s.id + '">' + escapeText(s.title) + '</option>').join('') +
    '</select></div><div class="field"><label for="examCount">Número de perguntas</label><input id="examCount" name="count" type="number" min="1" max="30" value="10" required></div>' +
    '<p class="small muted">Responde primeiro e compara depois com a solução. A classificação usa a tua avaliação de cada resposta.</p><button class="primary">Iniciar teste</button></form>');
}
function startExam(group,count) {
  let list = studyCards();
  if (group.startsWith('subject:')) {
    const ids = new Set(lessons().filter(l => l.subject === group.slice(8)).map(l => l.id));
    list = list.filter(c => ids.has(c.id));
  }
  if (group.startsWith('source:')) {
    const ids = new Set((state.sources.find(s => s.id === group.slice(7))?.cards || []).map(c => c.id));
    list = list.filter(c => ids.has(c.id));
  }
  if (!list.length) { notify('Não há perguntas neste conteúdo.'); return; }
  for (let i=list.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [list[i],list[j]]=[list[j],list[i]]; }
  learningUI.exam = {queue:list.slice(0,Number(count)),index:0,correct:0,results:[],revealed:false};
  showExam();
}
function showExam() {
  const e = learningUI.exam;
  if (!e) return;
  if (e.index >= e.queue.length) {
    const percent = Math.round(e.correct/e.queue.length*100);
    state.attempts.push({date:localDate(),year:state.year,correct:e.correct,total:e.queue.length,results:e.results});
    persist();
    dialog('Resultado do teste','<div class="studio-banner"><div><div class="eyebrow">Resultado</div><h2>' + percent + '%</h2><p>' + e.correct + ' de ' + e.queue.length + ' respostas corretas, segundo a tua correção.</p></div></div>' +
      '<h3>Para rever</h3>' + (e.results.filter(x => !x.correct).map(x => '<div class="preview-card"><b>' + escapeText(x.question) + '</b><p>' + escapeText(x.answer) + '</p></div>').join('') || '<p>Não assinalaste respostas incorretas.</p>') +
      '<div class="dialog-actions"><button class="primary" data-close>Fechar</button><button class="ghost" data-review-start>Rever cartões</button></div>');
    learningUI.exam = null; return;
  }
  const c = e.queue[e.index];
  dialog('Teste de revisão','<span class="tag">' + (e.index+1) + '/' + e.queue.length + ' · ' + escapeText(c.label) + '</span>' +
    '<p class="lesson-text" style="margin-top:16px">' + escapeText(c.question) + '</p>' +
    (e.revealed ? '<div class="question"><b>Correção</b><p>' + escapeText(c.answer) + '</p></div><p class="small muted">Compara com a tua resposta.</p>' +
      '<div class="dialog-actions"><button class="primary" data-exam-rate="yes">Correta</button><button class="ghost" data-exam-rate="no">Incorreta</button></div>' :
      '<textarea id="examAnswer" rows="3" placeholder="Escreve a tua resposta (opcional)"></textarea><div class="dialog-actions"><button class="primary" data-exam-reveal>Ver correção</button></div>'));
}
function planSetup() {
  dialog('Criar plano de exame','<form id="planForm"><div class="field"><label for="planSubject">Disciplina</label><select id="planSubject" name="subject">' +
    subjects().map(id => '<option value="' + id + '">' + escapeText(subjectName(id)) + '</option>').join('') + '</select></div>' +
    '<div class="field"><label for="planEnd">Data do exame</label><input id="planEnd" name="end" type="date" min="' + localDate(1) + '" value="' + localDate(7) + '" required></div>' +
    '<div class="field"><label for="planMinutes">Minutos por dia</label><input id="planMinutes" name="minutes" type="number" min="5" max="180" value="25" required></div>' +
    '<button class="primary">Criar plano diário</button></form>');
}
function makePlan(subject,end,minutes) {
  const list = lessons().filter(l => l.subject === subject).sort((a,b) => Number(state.completed.includes(a.id))-Number(state.completed.includes(b.id)));
  if (!list.length || end <= localDate()) { notify('Escolhe uma disciplina e uma data futura.'); return; }
  const days = Math.min(60,Math.max(1,Math.round((new Date(end+'T12:00:00')-new Date(localDate()+'T12:00:00'))/86400000)));
  const sessions = Array.from({length:days},(_,i) => {
    const l = list[i % list.length];
    return {date:localDate(i),lesson:l.id,title:l.title,done:false};
  });
  const plan = {id:studyId(),year:Number(state.year),subject,title:'Exame de ' + subjectName(subject),end,minutes:Number(minutes),sessions};
  state.plans.push(plan); persist(); $('dialog').close(); render(); planOpen(plan.id);
}
function planOpen(id) {
  const p = state.plans.find(x => x.id === id); if (!p) return;
  dialog(p.title,'<p class="muted">' + p.minutes + ' minutos por dia · ' + p.sessions.filter(s => s.done).length + '/' + p.sessions.length + ' sessões concluídas</p>' +
    p.sessions.map((s,i) => '<label class="list-row"><input type="checkbox" data-plan-check="' + p.id + ':' + i + '" ' + (s.done ? 'checked' : '') + '><span class="grow"><b>' + escapeText(s.title) + '</b><div class="small muted">' + s.date + (i >= lessons().filter(l => l.subject === p.subject).length ? ' · Revisão' : '') + '</div></span></label>').join('') +
    '<div class="dialog-actions"><button class="ghost" data-plan-delete="' + p.id + '">Apagar plano</button></div>');
}
function tutorPage() {
  return head('Tutor guiado','Explora uma dúvida','Resolve equações simples por etapas ou encontra uma explicação no catálogo.') +
    '<section class="card ai-panel"><div class="section-title"><div><div class="eyebrow">Tutor com IA</div><h2>Explicação personalizada</h2></div><span class="tag" id="aiStatus">A verificar ligação</span></div>' +
    '<p class="muted small">Usa um modelo local para explicar uma pergunta, orientar a resolução ou comentar uma fotografia.</p>' +
    '<form id="aiForm"><div class="toolbar"><select id="aiMode" aria-label="Modo do tutor"><option value="guided">Orientação por etapas</option><option value="solve">Resolução explicada</option><option value="exam">Preparação de exame</option></select>' +
    '<select id="aiModel" aria-label="Modelo local"><option value="">Modelo local</option></select></div>' +
    '<div class="field"><label for="aiQuestion">A tua pergunta</label><textarea id="aiQuestion" rows="3" placeholder="Escreve a dúvida ou descreve a fotografia…"></textarea></div>' +
    '<div class="field"><label for="aiImage">Fotografia opcional</label><input id="aiImage" type="file" accept="image/*"></div>' +
    '<button class="primary" id="aiSubmit">Perguntar ao tutor</button></form><div id="aiConversation" aria-live="polite"></div></section>' +
    '<div class="split"><section class="card"><h2>Equações do 1.º grau</h2><p class="muted">Introduz uma equação como 3x + 5 = 20. Também podes usar x nos dois membros.</p>' +
    '<form id="mathTutorForm"><div class="field"><label for="equation">Equação</label><input id="equation" name="equation" placeholder="3x + 5 = 20" required></div><button class="primary">Mostrar primeiro passo</button></form><div id="mathResult"></div></section>' +
    '<section class="card"><h2>Encontrar uma explicação</h2><p class="muted">Pesquisa um tema nas aulas do teu ano.</p><form id="topicTutorForm"><div class="field"><label for="topicQuery">Tema</label><input id="topicQuery" name="query" placeholder="Ex. frações" required></div><button class="secondary">Procurar aulas</button></form><div id="topicResult"></div></section></div>' +
    '<div class="notice">As ferramentas de equações e pesquisa funcionam sem IA. Para respostas abertas, inicia o servidor StudyPro com um modelo Ollama disponível.</div>';
}
function parseLinearSide(s) {
  s = s.replace(/\s/g,'').replace(/−/g,'-').replace(/,/g,'.');
  if (!s || !/^[+\-\d.x]+$/.test(s)) return null;
  const terms = s.match(/[+-]?[^+-]+/g) || [];
  if (terms.join('') !== s) return null;
  let a=0,b=0;
  for (const term of terms) {
    if (term.includes('x')) {
      if (!/^[+-]?(?:\d+(?:\.\d+)?)?x$/.test(term)) return null;
      const n = term.replace('x',''); a += n === '' || n === '+' ? 1 : n === '-' ? -1 : Number(n);
    } else {
      if (!/^[+-]?\d+(?:\.\d+)?$/.test(term)) return null;
      b += Number(term);
    }
  }
  return {a,b};
}
function solveLinear(raw) {
  const sides = raw.split('=');
  if (sides.length !== 2) return null;
  const left = parseLinearSide(sides[0]), right = parseLinearSide(sides[1]);
  if (!left || !right) return null;
  const a=left.a-right.a, b=right.b-left.b;
  if (!a) return [ 'Reúne os termos com x e os termos constantes.', b === 0 ? 'A igualdade é verdadeira para qualquer x.' : 'A igualdade é impossível. Não há solução.' ];
  const x = b/a;
  return ['Reúne os termos com x no primeiro membro e as constantes no segundo.',
    a + 'x = ' + b, 'Divide ambos os membros por ' + a + '.', 'x = ' + Number(x.toFixed(8))];
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.more !== undefined) dialog('Mais opções', '<div class="dialog-actions">' + navItems.filter(n => !['inicio','catalogo','cartoes'].includes(n[0])).map(([key,label]) => '<button class="ghost" data-go="' + key + '">' + label + '</button>').join('') + '</div>');
  else if (d.sourceNew !== undefined) sourceSetup();
  else if (d.sourceOpen) sourceOpen(d.sourceOpen);
  else if (d.sourceDelete) { state.sources = state.sources.filter(s => s.id !== d.sourceDelete); persist(); $('dialog').close(); render(); notify('Coleção apagada.'); }
  else if (d.reviewStart !== undefined) startReview();
  else if (d.reviewReveal !== undefined && learningUI.review) { learningUI.review.revealed = true; showReview(); }
  else if (d.rate) rateReview(d.rate);
  else if (d.examSetup !== undefined) examSetup();
  else if (d.examReveal !== undefined && learningUI.exam) { learningUI.exam.revealed = true; showExam(); }
  else if (d.examRate && learningUI.exam) {
    const ex = learningUI.exam, c = ex.queue[ex.index], correct = d.examRate === 'yes';
    if (!ex.revealed || !c) return;
    if (correct) ex.correct++;
    ex.results.push({question:c.question,answer:c.answer,correct}); ex.index++; ex.revealed=false; showExam();
  }
  else if (d.planSetup !== undefined) planSetup();
  else if (d.planOpen) planOpen(d.planOpen);
  else if (d.planDelete) { state.plans = state.plans.filter(p => p.id !== d.planDelete); persist(); $('dialog').close(); render(); }
});
document.addEventListener('change', async e => {
  if (e.target.id === 'sourceFile' && e.target.files[0]) {
    const file = e.target.files[0];
    if (!/\.(txt|md)$/i.test(file.name) || file.size > 200000) { notify('Escolhe um TXT ou Markdown até 200 KB.'); return; }
    $('sourceText').value = await file.text();
    if (!$('sourceTitle').value) $('sourceTitle').value = file.name.replace(/\.[^.]+$/,'');
  }
  if (e.target.dataset.planCheck) {
    const [id,index] = e.target.dataset.planCheck.split(':');
    const p = state.plans.find(x => x.id === id);
    if (p?.sessions[Number(index)]) { p.sessions[Number(index)].done = e.target.checked; persist(); }
  }
});
document.addEventListener('submit', e => {
  const id = e.target.id;
  if (!['sourceForm','sourcePreview','examForm','planForm','mathTutorForm','topicTutorForm'].includes(id)) return;
  e.preventDefault();
  const f = new FormData(e.target);
  if (id === 'sourceForm') previewSource(String(f.get('title')).trim(),String(f.get('text')).trim());
  if (id === 'sourcePreview' && pendingSource) {
    pendingSource.cards = pendingSource.cards.map((c,i) => ({...c,question:String(f.get('q'+i)).trim(),answer:String(f.get('a'+i)).trim(),keep:f.has('keep'+i)})).filter(c => c.keep);
    if (!pendingSource.cards.length) { notify('Seleciona pelo menos um cartão.'); return; }
    state.sources.push(pendingSource); pendingSource=null; persist(); $('dialog').close(); render(); notify('Coleção guardada.');
  }
  if (id === 'examForm') startExam(String(f.get('group')),Number(f.get('count')));
  if (id === 'planForm') makePlan(String(f.get('subject')),String(f.get('end')),Number(f.get('minutes')));
  if (id === 'mathTutorForm') {
    const steps = solveLinear(String(f.get('equation')));
    $('mathResult').innerHTML = steps ? '<div class="question"><b>Resolução guiada</b>' + steps.map((s,i) => '<details ' + (i === 0 ? 'open' : '') + '><summary>Passo ' + (i+1) + '</summary><p>' + escapeText(s) + '</p></details>').join('') + '</div>' :
      '<p class="notice">Usa uma equação linear como 3x + 5 = 20, sem parênteses ou frações.</p>';
  }
  if (id === 'topicTutorForm') {
    const q = normalizeStudy(f.get('query'));
    const found = lessons().filter(l => normalizeStudy(l.title + ' ' + subjectName(l.subject) + ' ' + l.explanation).includes(q)).slice(0,8);
    $('topicResult').innerHTML = found.length ? found.map(l => '<div class="preview-card"><b>' + escapeText(l.title) + '</b><p class="small muted">' + escapeText(l.explanation) + '</p><button class="link-btn" data-lesson="' + l.id + '">Abrir aula →</button></div>').join('') : '<p class="muted">Nenhuma aula encontrada. Experimenta outro termo.</p>';
  }
});
const aiHistory = [];
let aiStatusCache = null;
async function initLocalAI() {
  const status = $('aiStatus'), model = $('aiModel'), submit = $('aiSubmit');
  if (!status || !model || !submit) return;
  if (location.protocol === 'file:' || location.hostname.endsWith('github.io')) {
    status.textContent = 'Servidor necessário'; submit.disabled = true;
    status.title = 'O tutor com IA necessita do servidor local StudyPro.';
    return;
  }
  try {
    const data = aiStatusCache || await (await fetch('/api/ai/status')).json();
    aiStatusCache = data.models?.length ? data : null;
    if (!$('aiStatus')) return;
    $('aiStatus').textContent = data.models?.length ? 'Modelo disponível' : 'Sem modelo local';
    $('aiModel').innerHTML = data.models?.length ? data.models.map(n => '<option>' + escapeText(n) + '</option>').join('') : '<option value="">Sem modelo</option>';
    $('aiSubmit').disabled = !data.models?.length;
    if (!data.models?.length) $('aiStatus').title = 'Ollama e um modelo local são necessários.';
    drawAIHistory();
  } catch {
    if ($('aiStatus')) { $('aiStatus').textContent = 'Ligação indisponível'; $('aiSubmit').disabled = true; }
  }
}
function drawAIHistory() {
  const el = $('aiConversation');
  if (!el) return;
  el.innerHTML = aiHistory.map(m => '<div class="ai-message ' + m.role + '"><b>' + (m.role === 'user' ? 'Tu' : 'Tutor') +
    '</b><div>' + escapeText(m.content) + '</div></div>').join('');
}
function imageBase64(file) {
  return new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
    reader.onerror = reject; reader.readAsDataURL(file);
  });
}
document.addEventListener('submit', async e => {
  if (e.target.id !== 'aiForm') return;
  e.preventDefault();
  const question = $('aiQuestion').value.trim(), file = $('aiImage').files[0];
  if (!question && !file) { notify('Escreve uma pergunta ou escolhe uma fotografia.'); return; }
  if (file && file.size > 8000000) { notify('Escolhe uma fotografia até 8 MB.'); return; }
  const model = $('aiModel').value, mode = $('aiMode').value, button = $('aiSubmit');
  if (!model) return;
  button.disabled = true; button.textContent = 'A preparar resposta…';
  try {
    const image = file ? await imageBase64(file) : '';
    const response = await fetch('/api/ai/chat',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({question,image,model,mode,year:state.year,history:aiHistory.slice(-8)})});
    const result = await response.json();
    if (!response.ok || !result.answer) throw Error(result.error || 'O tutor não devolveu uma resposta.');
    aiHistory.push({role:'user',content:question + (file ? (question ? ' · ' : '') + 'Fotografia enviada' : '')},
      {role:'assistant',content:result.answer});
    if (aiHistory.length > 20) aiHistory.splice(0,aiHistory.length-20);
    if ($('aiQuestion')) { $('aiQuestion').value = ''; $('aiImage').value = ''; }
    drawAIHistory();
  } catch (error) { notify(error.message || 'Não foi possível contactar o tutor.'); }
  finally { if ($('aiSubmit')) { $('aiSubmit').disabled = false; $('aiSubmit').textContent = 'Perguntar ao tutor'; } }
});
