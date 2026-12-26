// Gera páginas públicas de estudo e o mapa do site para o GitHub Pages.
const fs = require('node:fs');
const vm = require('node:vm');
const base = 'https://peixoto44.github.io/StudyPro/';
const source = ['catalog.js','catalog-extra.js','national.js'].map(f => fs.readFileSync(f,'utf8')).join('\n');
const years = vm.runInNewContext(source + '\nJSON.stringify(Array.from({length:12},(_,i)=>({year:i+1,lessons:getLessons(i+1).map(l=>({...l,subjectName:subjectDefinitions[l.subject]?.[0]}))})))',
  {document:{addEventListener(){}}});
const data = JSON.parse(years);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const yearLinks = '<section class="section"><h2>Explorar por ano</h2><div class="national-subjects">' +
  data.map(y => '<a class="national-subject" href="ano-' + y.year + '.html"><b>' + y.year + '.º ano</b><span>Ver temas →</span></a>').join('') + '</div></section>';
let index = fs.readFileSync('sobre.html','utf8')
  .replace('<title>StudyPro · Espaço de estudo em Portugal</title>',
    '<meta name="google-site-verification" content="riYyeRh5dz6O7owWkTCYrwrUKBO8IHdqSGH6oYZWyy0"><link rel="canonical" href="' + base + '"><link rel="sitemap" type="application/xml" href="sitemap.xml">' +
    '<meta property="og:url" content="' + base + '"><title>StudyPro · Estudo do 1.º ao 12.º ano em Portugal</title>')
  .replace('</main>',yearLinks + '</main>');
fs.writeFileSync('index.html',index);
for (const y of data) {
  const topics = y.lessons.filter(l => l.example).slice(0,6);
  const cards = topics.map(l => '<article class="lesson-card"><span class="tag">' + esc(l.subjectName || 'Estudo') +
    '</span><h3>' + esc(l.title) + '</h3><p>' + esc(l.explanation) + '</p><p><b>Exemplo</b> ' + esc(l.example) +
    '</p><a class="link-btn" href="StudyPro.html?ano=' + y.year + '&amp;disciplina=' + l.subject + '#catalogo">Abrir aulas →</a></article>').join('');
  const title = 'Estudo do ' + y.year + '.º ano em Portugal';
  const html = '<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + title + ' · StudyPro</title><meta name="description" content="Aulas e exemplos de Português e Matemática para o ' + y.year +
    '.º ano em Portugal. Explora temas e pratica na StudyPro."><link rel="canonical" href="' + base + 'ano-' + y.year +
    '.html"><link rel="stylesheet" href="styles.css"></head><body><main class="workspace"><nav class="section-title"><a class="link-btn" href="index.html">← StudyPro</a>' +
    '<a class="secondary" href="StudyPro.html?ano=' + y.year + '#catalogo">Abrir aplicação →</a></nav><header class="page-head"><div class="eyebrow">Portugal · ' +
    y.year + '.º ano</div><h1>' + title + '</h1><p>Temas introdutórios com explicações e exemplos para estudar.</p></header>' +
    '<div class="lesson-grid">' + cards + '</div>' + yearLinks +
    '<section class="section"><h2>Referenciais oficiais</h2><p>Consulta as <a class="link-btn" href="https://www.dge.mec.pt/aprendizagens-essenciais">Aprendizagens Essenciais da DGE</a> e as <a class="link-btn" href="https://iave.pt/provas-e-exames/">informações do IAVE</a>.</p></section>' +
    '</main></body></html>';
  fs.writeFileSync('ano-' + y.year + '.html',html);
}
const urls = [base,...data.map(y => base + 'ano-' + y.year + '.html')];
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => '  <url><loc>' + u + '</loc></url>').join('\n') + '\n</urlset>\n');
fs.writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: ' + base + 'sitemap.xml\n');
