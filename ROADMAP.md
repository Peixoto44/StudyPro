# StudyPro

## Abrir

No Windows, abre `Iniciar StudyPro.cmd`. É necessário Node.js. A aplicação fica disponível em `http://127.0.0.1:8765`.

Também podes abrir `StudyPro-preview.html` diretamente. O catálogo, o Estúdio e o planeador funcionam nessa versão autónoma. O tutor com IA necessita do servidor.

## Tutor com IA

O servidor procura modelos locais no Ollama. Instala o [Ollama](https://ollama.com/download) e escolhe um modelo local na sua biblioteca. A [documentação de início](https://docs.ollama.com/quickstart) explica como descarregar um modelo. Para fotografias, escolhe um modelo com visão.

Depois de iniciares o Ollama e a StudyPro, abre a página Tutor. O modelo aparece na lista quando está disponível. O download e a velocidade dependem do modelo e do computador.

## Funcionalidades

- Catálogo indicativo do 1.º ao 12.º ano, com aulas e cartões personalizáveis.
- Estúdio para criar cartões a partir de texto, TXT ou Markdown, com prévia editável.
- Revisão espaçada com agendamento por dificuldade.
- Testes com correção pelo aluno e histórico de resultados.
- Planos de exame por data e disciplina.
- Tutor de equações lineares e pesquisa no catálogo disponíveis sem modelo.
- Tutor com IA local para orientação, resolução e preparação de exames.

Os dados ficam no navegador. A cópia JSON permite exportar e importar o progresso.

## Recursos e Premium

Os testes de revisão, planos de exame, aulas guardadas, cartões, Estúdio e Tutor estão disponíveis na versão normal.

A prévia Premium acrescenta exames cronometrados de escolha múltipla, classificação automática, treino que prioriza erros anteriores, mapa de desempenho e planos de recuperação de sete dias. Os preços propostos são 4,99 € por mês e 39,99 € por ano. A prévia é gratuita e local. Ainda não existem cobranças ou contas.

## Desenvolvimento

Os ficheiros principais são `StudyPro.html`, `styles.css`, `catalog.js`, `catalog-extra.js`, `learning.js`, `app.js` e `server.js`. Para atualizar a versão autónoma, executa `node build-preview.js`.

## Próximas etapas

1. Alargar o catálogo com aulas completas e exercícios alinhados com as Aprendizagens Essenciais da DGE.
2. Acrescentar correção automática de respostas e exercícios com níveis de dificuldade.
3. Melhorar o calendário, os lembretes e as recomendações de revisão.
4. Desenvolver contas, sincronização e subscrições Premium.
5. Preparar a publicação e avaliar a qualidade das respostas do tutor com alunos.
