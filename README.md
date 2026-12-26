# StudyPro

Plataforma de apoio ao estudo em Portugal, do 1.º ao 12.º ano.

## Começar

É necessário Node.js. No Windows, abre `Iniciar StudyPro.cmd` e visita `http://127.0.0.1:8765`. Também podes executar `node server.js` na pasta do projeto.

Para experimentar sem servidor, abre `StudyPro-preview.html`. O tutor com IA necessita do servidor e de um modelo local no Ollama.

## Funcionalidades

- Centro Nacional com catálogo por ano, exemplos resolvidos, diagnóstico e ligações à DGE e ao IAVE.
- Estúdio com cartões a partir de apontamentos, revisão espaçada e planos de exame.
- Tutor de equações e pesquisa de aulas, com integração opcional para modelos locais Ollama.
- Recursos normais de estudo e prévia Premium com exames cronometrados, treino adaptativo e análise.
- Progresso local e importação ou exportação de cópias JSON.

## Desenvolvimento

Os ficheiros principais são `StudyPro.html`, `styles.css`, `catalog.js`, `catalog-extra.js`, `national.js`, `learning.js`, `premium.js`, `app.js` e `server.js`.

Depois de editar o código, executa `node build-preview.js` para atualizar a versão autónoma.

## Estado

O catálogo contém materiais introdutórios originais. A cobertura deve ser revista e alargada com base nas Aprendizagens Essenciais. A prévia Premium apresenta preços propostos e ainda não processa pagamentos. As contas e a sincronização entre dispositivos estão previstas para uma fase futura.

Consulta [ROADMAP.md](ROADMAP.md) e [PLANO-NACIONAL.md](PLANO-NACIONAL.md) para os próximos passos.
