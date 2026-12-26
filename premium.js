function resourcesPage() {
  return head('Disponível para todos','Recursos de estudo','Todas estas ferramentas fazem parte da versão normal da StudyPro.') +
    '<div class="premium-grid">' +
    resourceCard('Avaliação','Teste de revisão','Escolhe uma disciplina ou material e corrige as respostas.','data-exam-setup','Preparar teste') +
    resourceCard('Planeamento','Plano de exame','Distribui aulas por dias até à data da avaliação.','data-plan-setup','Criar plano') +
    resourceCard('Coleção','Aulas guardadas','Consulta as aulas que marcaste com uma estrela.','data-saved','Ver coleção') +
    resourceCard('Memória','Revisão espaçada','Revê cartões na data indicada pela tua dificuldade.','data-review-start','Começar revisão') +
    resourceCard('Materiais','Estúdio','Cria cartões a partir dos teus apontamentos.','data-go="studio"','Abrir estúdio') +
    resourceCard('Tutor','Tutor de estudo','Resolve equações e consulta o tutor com IA local.','data-go="tutor"','Abrir tutor') + '</div>';
}
function resourceCard(tag,title,description,action,label) {
  return '<article class="premium-card"><span class="tag">' + tag + '</span><h3>' + title + '</h3><p>' + description +
    '</p><button class="link-btn" ' + action + '>' + label + ' →</button></article>';
}
const premiumPrices = {monthly:{price:'4,99 €',period:'mês'},yearly:{price:'39,99 €',period:'ano'}};
function premiumDashboard() {
  const period = state.premiumPeriod === 'yearly' ? 'yearly' : 'monthly', price = premiumPrices[period];
  const active = !!state.premiumPreview;
  return '<div class="premium-banner premium-hero"><div class="eyebrow">StudyPro Premium</div><h1>Treino avançado para exames.</h1>' +
    '<p>Simulações cronometradas, análise por tema e planos que dão prioridade às tuas dificuldades.</p></div>' +
    '<section class="pricing-layout"><div><div class="eyebrow">Ferramentas Premium</div><h2>O que podes fazer</h2>' +
    '<div class="premium-grid">' +
    resourceCard('Simulação','Exame cronometrado','Responde a perguntas de escolha múltipla com classificação automática.','data-advanced-setup="exam"','Preparar exame') +
    resourceCard('Adaptação',' Treino adaptativo','Pratica primeiro os temas em que falhaste nos testes.','data-advanced-setup="adaptive"','Iniciar treino') +
    resourceCard('Análise','Mapa de domínio','Consulta o desempenho por disciplina e as perguntas a rever.','data-advanced-report','Ver análise') +
    resourceCard('Estratégia','Plano de recuperação','Cria sete dias de treino com prioridade para os temas mais difíceis.','data-advanced-plan','Criar plano') +
    '</div></div><aside class="card price-card"><span class="tag gold">Premium</span><h2>Escolhe o período</h2>' +
    '<div class="period-switch"><button class="' + (period === 'monthly' ? 'selected' : '') + '" data-period="monthly">Mensal</button>' +
    '<button class="' + (period === 'yearly' ? 'selected' : '') + '" data-period="yearly">Anual</button></div>' +
    '<div class="price-value">' + price.price + '<span> / ' + price.period + '</span></div>' +
    (period === 'yearly' ? '<p class="small muted">Equivale a 3,33 € por mês.</p>' : '<p class="small muted">Preço proposto para a versão mensal.</p>') +
    '<button class="primary" data-premium-toggle>' + (active ? 'Desativar prévia' : 'Ativar prévia Premium') + '</button>' +
    '<p class="small muted">Prévia local gratuita. Os preços são propostos e ainda não há cobrança.</p></aside></section>' +
    (active && state.focusPlans.some(p => Number(p.year) === Number(state.year)) ? '<section class="section card"><h2>Os teus planos de recuperação</h2>' +
      state.focusPlans.filter(p => Number(p.year) === Number(state.year)).map(p => '<div class="list-row"><span>' + escapeText(p.days[0]?.date || '') + ' · ' +
      p.days.filter(d => d.done).length + '/7 sessões</span><button class="link-btn" data-recovery-open="' + p.id + '">Abrir plano →</button></div>').join('') + '</section>' : '') +
    '<div class="notice">Os recursos normais continuam disponíveis em <button class="link-btn" data-go="recursos">Recursos</button> e no Estúdio. ' +
    (active ? 'A prévia Premium está ativa.' : 'Ativa a prévia para experimentar as ferramentas avançadas.') + '</div>';
}
function shuffleStudy(list) {
  const copy = [...list];
  for (let i=copy.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [copy[i],copy[j]]=[copy[j],copy[i]]; }
  return copy;
}
function advancedPool(subject = 'all') {
  return lessons().filter(l => subject === 'all' || l.subject === subject).map(l => ({
    id:l.id,subject:l.subject,question:l.question,answer:l.answer,title:l.title
  }));
}
function advancedHistory() { return state.advancedAttempts.filter(a => Number(a.year) === Number(state.year)); }
function masteryRows() {
  const totals = {};
  for (const attempt of advancedHistory()) for (const result of attempt.results) {
    const row = totals[result.subject] ||= {subject:result.subject,correct:0,total:0,misses:[]};
    row.total++; if (result.correct) row.correct++; else row.misses.push(result);
  }
  return Object.values(totals).sort((a,b) => a.correct/a.total - b.correct/b.total);
}
function advancedSetup(mode) {
  if (!state.premiumPreview) { notify('Ativa a prévia Premium para experimentar.'); return; }
  const adaptive = mode === 'adaptive';
  dialog(adaptive ? 'Treino adaptativo' : 'Exame cronometrado',
    '<form id="advancedForm"><input type="hidden" name="mode" value="' + mode + '">' +
    '<div class="field"><label for="advancedSubject">Disciplina</label><select id="advancedSubject" name="subject"><option value="all">Todas</option>' +
    subjects().map(id => '<option value="' + id + '">' + escapeText(subjectName(id)) + '</option>').join('') + '</select></div>' +
    '<div class="field"><label for="advancedCount">Perguntas</label><input id="advancedCount" name="count" type="number" min="1" max="30" value="10" required></div>' +
    (adaptive ? '<p class="small muted">O treino prioriza erros anteriores. Se ainda não houver resultados, usa o catálogo.</p>' :
      '<div class="field"><label for="advancedMinutes">Tempo em minutos</label><input id="advancedMinutes" name="minutes" type="number" min="1" max="120" value="15" required></div>') +
    '<button class="primary">Começar</button></form>');
}
let advancedSession = null, advancedTimer = null;
function clearAdvancedTimer() { if (advancedTimer) clearInterval(advancedTimer); advancedTimer = null; }
function startAdvanced(mode,subject,count,minutes) {
  const pool = advancedPool(subject), all = advancedPool();
  const wrong = new Set(advancedHistory().flatMap(a => a.results.filter(r => !r.correct).map(r => r.id)));
  const ordered = shuffleStudy(pool).sort((a,b) => mode === 'adaptive' ? Number(wrong.has(b.id))-Number(wrong.has(a.id)) : 0);
  const questions = [];
  for (const q of ordered) {
    const candidates = [...shuffleStudy(all.filter(x => x.subject === q.subject)),...shuffleStudy(all)];
    const seen = new Set([normalizeStudy(q.answer)]);
    const alternatives = [];
    for (const c of candidates) {
      const key = normalizeStudy(c.answer);
      if (key && !seen.has(key)) { seen.add(key); alternatives.push(c.answer); }
      if (alternatives.length === 3) break;
    }
    if (alternatives.length === 3) questions.push({...q,options:shuffleStudy([q.answer,...alternatives])});
    if (questions.length >= count) break;
  }
  if (!questions.length) { notify('Não há respostas suficientes para criar opções.'); return; }
  clearAdvancedTimer();
  advancedSession = {mode,questions,index:0,results:[],selected:null,deadline:mode === 'exam' ? Date.now()+minutes*60000 : null};
  showAdvanced();
  if (mode === 'exam') advancedTimer = setInterval(() => {
    if (!advancedSession || !$('dialog').open) { clearAdvancedTimer(); return; }
    if (Date.now() >= advancedSession.deadline) { finishAdvanced(true); return; }
    const clock = $('advancedClock');
    if (clock) clock.textContent = formatRemaining(advancedSession.deadline-Date.now());
  },1000);
}
function formatRemaining(ms) {
  const seconds = Math.max(0,Math.ceil(ms/1000));
  return String(Math.floor(seconds/60)).padStart(2,'0') + ':' + String(seconds%60).padStart(2,'0');
}
function showAdvanced() {
  const s = advancedSession, q = s.questions[s.index];
  if (!q) { finishAdvanced(false); return; }
  dialog(s.mode === 'exam' ? 'Exame cronometrado' : s.mode === 'diagnostic' ? 'Diagnóstico nacional' : 'Treino adaptativo',
    '<div class="section-title"><span class="tag">Pergunta ' + (s.index+1) + '/' + s.questions.length + '</span>' +
    (s.deadline ? '<b id="advancedClock" class="timer">' + formatRemaining(s.deadline-Date.now()) + '</b>' : '') + '</div>' +
    '<div class="progress"><i style="width:' + (s.index/s.questions.length*100) + '%"></i></div>' +
    '<p class="lesson-text" style="margin-top:16px">' + escapeText(q.question) + '</p>' +
    '<div class="answer-options">' + q.options.map((o,i) => '<label><input type="radio" name="advancedAnswer" value="' + i + '"><span>' + escapeText(o) + '</span></label>').join('') + '</div>' +
    '<div class="dialog-actions"><button class="primary" data-advanced-next>Confirmar resposta</button></div>');
}
function nextAdvanced() {
  const s = advancedSession;
  if (!s) return;
  if (s.deadline && Date.now() >= s.deadline) { finishAdvanced(true); return; }
  const selected = document.querySelector('input[name="advancedAnswer"]:checked');
  if (!selected) { notify('Escolhe uma resposta.'); return; }
  const q = s.questions[s.index], answer = q.options[Number(selected.value)];
  s.results.push({id:q.id,subject:q.subject,question:q.question,answer:q.answer,selected:answer,correct:answer === q.answer});
  s.index++; showAdvanced();
}
function finishAdvanced(timedOut) {
  const s = advancedSession; if (!s) return;
  clearAdvancedTimer();
  if (timedOut) for (const q of s.questions.slice(s.index)) {
    s.results.push({id:q.id,subject:q.subject,question:q.question,answer:q.answer,selected:'Sem resposta',correct:false});
  }
  const correct = s.results.filter(r => r.correct).length, total = s.results.length;
  state.advancedAttempts.push({year:Number(state.year),date:localDate(),mode:s.mode,results:s.results,correct,total});
  persist(); advancedSession=null;
  dialog(timedOut ? 'Tempo terminado' : 'Resultado do treino',
    '<div class="studio-banner"><div><div class="eyebrow">Classificação</div><h2>' + Math.round(correct/total*100) + '%</h2><p>' + correct + ' de ' + total + ' respostas corretas.</p></div></div>' +
    '<h3 style="margin-top:17px">Correção</h3>' + s.results.map(r => '<div class="preview-card"><b>' + (r.correct ? '✓ ' : '× ') + escapeText(r.question) +
      '</b><p class="small muted">A tua resposta · ' + escapeText(r.selected) + '</p><p>Resposta · ' + escapeText(r.answer) + '</p></div>').join('') +
    '<button class="primary" data-close>Fechar</button>');
}
function advancedReport() {
  if (!state.premiumPreview) { notify('Ativa a prévia Premium para experimentar.'); return; }
  const rows = masteryRows(), attempts = advancedHistory();
  dialog('Mapa de domínio', rows.length ?
    '<p class="muted">' + attempts.length + ' testes e treinos neste ano.</p>' + rows.map(r => {
      const pct = Math.round(r.correct/r.total*100);
      return '<div class="preview-card"><div class="section-title"><b>' + escapeText(subjectName(r.subject)) + '</b><span>' + pct + '%</span></div>' +
        '<div class="progress"><i style="width:' + pct + '%"></i></div><p class="small muted">' + r.correct + '/' + r.total + ' corretas</p>' +
        [...new Map(r.misses.map(m => [m.id,m])).values()].map(m => '<p class="small">• ' + escapeText(m.question) + '</p>').join('') + '</div>';
    }).join('') : '<p class="muted">Faz um exame ou treino Premium para criar o primeiro mapa.</p>');
}
function makeRecoveryPlan() {
  if (!state.premiumPreview) { notify('Ativa a prévia Premium para experimentar.'); return; }
  const weak = masteryRows(), pool = advancedPool();
  const wrong = new Set(weak.flatMap(r => r.misses.map(m => m.id)));
  const ordered = shuffleStudy(pool).sort((a,b) => Number(wrong.has(b.id))-Number(wrong.has(a.id)));
  if (!ordered.length) return;
  const days = Array.from({length:7},(_,i) => ({
    date:localDate(i),lessons:ordered.slice((i*3)%ordered.length,(i*3)%ordered.length+3).map(q => ({id:q.id,title:q.title})),done:false
  }));
  const plan = {id:studyId(),year:Number(state.year),days};
  state.focusPlans.push(plan); persist(); openRecoveryPlan(plan.id);
}
function openRecoveryPlan(id) {
  const p = state.focusPlans.find(x => x.id === id); if (!p) return;
  dialog('Plano de recuperação','<p class="muted">Sete sessões com prioridade para perguntas em que erraste.</p>' +
    p.days.map((d,i) => '<div class="preview-card"><label class="list-row"><input type="checkbox" data-recovery-check="' + id + ':' + i + '" ' +
      (d.done ? 'checked' : '') + '><b>' + escapeText(d.date) + '</b></label>' +
      d.lessons.map(l => '<div class="list-row"><span>' + escapeText(l.title) + '</span><button class="link-btn" data-lesson="' + l.id + '">Abrir</button></div>').join('') + '</div>').join('') +
    '<button class="ghost" data-recovery-delete="' + id + '">Apagar plano</button>');
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.period) { state.premiumPeriod = d.period; persist(); render(); }
  else if (d.premiumToggle !== undefined) { state.premiumPreview = !state.premiumPreview; persist(); render(); notify(state.premiumPreview ? 'Prévia Premium ativa.' : 'Prévia desativada.'); }
  else if (d.advancedSetup) advancedSetup(d.advancedSetup);
  else if (d.advancedNext !== undefined) nextAdvanced();
  else if (d.advancedReport !== undefined) advancedReport();
  else if (d.advancedPlan !== undefined) makeRecoveryPlan();
  else if (d.recoveryOpen) openRecoveryPlan(d.recoveryOpen);
  else if (d.recoveryDelete) { state.focusPlans = state.focusPlans.filter(p => p.id !== d.recoveryDelete); persist(); $('dialog').close(); render(); }
});
document.addEventListener('submit', e => {
  if (e.target.id !== 'advancedForm') return;
  e.preventDefault(); const f = new FormData(e.target);
  startAdvanced(String(f.get('mode')),String(f.get('subject')),Number(f.get('count')),Number(f.get('minutes') || 0));
});
document.addEventListener('change', e => {
  if (!e.target.dataset.recoveryCheck) return;
  const [id,index] = e.target.dataset.recoveryCheck.split(':');
  const day = state.focusPlans.find(p => p.id === id)?.days[Number(index)];
  if (day) { day.done = e.target.checked; persist(); }
});
document.getElementById('dialog').addEventListener('close', () => { clearAdvancedTimer(); advancedSession = null; });
