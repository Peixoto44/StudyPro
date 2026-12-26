// Servidor local para abrir a aplicação e comunicar com um modelo Ollama disponível.
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const port = Number(process.env.PORT || 8765);
const ollama = 'http://127.0.0.1:11434';
const files = new Set(['StudyPro.html','StudyPro-preview.html','sobre.html','styles.css','catalog.js','catalog-extra.js','learning.js','premium.js','national.js','app.js']);
for (const name of ['index.html','sitemap.xml','robots.txt',...Array.from({length:12},(_,i) => 'ano-' + (i+1) + '.html')]) files.add(name);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8'};
function json(res, status, value) {
  res.writeHead(status, {'Content-Type':'application/json; charset=utf-8'});
  res.end(JSON.stringify(value));
}
async function readBody(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 12000000) throw Error('Material demasiado grande.');
  }
  return JSON.parse(body);
}
async function models() {
  const response = await fetch(ollama + '/api/tags', {signal:AbortSignal.timeout(2500)});
  if (!response.ok) throw Error('Modelo local indisponível.');
  const data = await response.json();
  return (data.models || []).filter(m => !m.remote_model && !m.remote_host && !/cloud/i.test(m.name)).map(m => m.name);
}
const modes = {
  guided:'Orienta o aluno por etapas. Começa com uma pergunta útil e uma pista. Explica os passos quando necessário.',
  solve:'Explica a resolução passo a passo, justificando cada operação e verificando o resultado.',
  exam:'Ajuda a preparar o exame. Explica o conceito e propõe um exercício de treino com solução separada.'
};
http.createServer(async (req,res) => {
  const route = new URL(req.url,'http://localhost').pathname;
  try {
    if (route === '/api/ai/status' && req.method === 'GET') {
      try { return json(res,200,{models:await models()}); }
      catch { return json(res,200,{models:[],available:false}); }
    }
    if (route === '/api/ai/chat' && req.method === 'POST') {
      const body = await readBody(req);
      const available = await models();
      if (!available.includes(body.model)) return json(res,400,{error:'Seleciona um modelo local disponível.'});
      const question = String(body.question || '').slice(0,12000);
      const image = typeof body.image === 'string' ? body.image : '';
      if (!question && !image) return json(res,400,{error:'Escreve uma pergunta ou adiciona uma fotografia.'});
      const history = Array.isArray(body.history) ? body.history.slice(-8).filter(m => ['user','assistant'].includes(m.role)).map(m => ({role:m.role,content:String(m.content || '').slice(0,12000)})) : [];
      const message = {role:'user',content:question || 'Explica o exercício nesta imagem.'};
      if (image) message.images = [image];
      const response = await fetch(ollama + '/api/chat', {
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({model:body.model,stream:false,messages:[
          {role:'system',content:'És um tutor escolar em português de Portugal. ' + (modes[body.mode] || modes.guided) + ' Indica incerteza quando necessário. Adapta a linguagem ao ano ' + Math.min(12,Math.max(1,Number(body.year)||7)) + '.'},
          ...history,message
        ]}),signal:AbortSignal.timeout(180000)
      });
      if (!response.ok) return json(res,502,{error:'O modelo não conseguiu responder. Para fotografias, escolhe um modelo com visão.'});
      const result = await response.json();
      return json(res,200,{answer:result.message?.content || ''});
    }
    const name = route === '/' ? 'StudyPro.html' : decodeURIComponent(route.slice(1));
    if (req.method !== 'GET' || !files.has(name)) { res.writeHead(404); return res.end('Página não encontrada.'); }
    const content = await fs.readFile(path.join(__dirname,name));
    res.writeHead(200,{'Content-Type':types[path.extname(name)] || 'application/octet-stream'});
    res.end(content);
  } catch (error) {
    json(res,503,{error:error.name === 'TimeoutError' ? 'O modelo demorou demasiado a responder.' : 'Não foi possível contactar o modelo local.'});
  }
}).listen(port,'127.0.0.1',() => console.log('StudyPro disponível em http://127.0.0.1:' + port));
