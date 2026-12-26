// Gera uma versão autónoma que pode ser aberta diretamente no navegador.
const fs = require('fs');
let html = fs.readFileSync('StudyPro.html','utf8');
html = html.replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + fs.readFileSync('styles.css','utf8') + '\n</style>');
for (const name of ['catalog.js','catalog-extra.js','learning.js','premium.js','national.js','app.js']) {
  const tag = '<script defer src="' + name + '"></script>';
  html = html.replace(tag, '');
}
const scripts = ['catalog.js','catalog-extra.js','learning.js','premium.js','national.js','app.js'].map(name =>
  '<script>\n' + fs.readFileSync(name,'utf8').replace(/<\/script/gi,'<\\/script') + '\n</script>'
).join('\n');
html = html.replace('</body>', scripts + '\n</body>');
fs.writeFileSync('StudyPro-preview.html',html);
