// Aulas originais de apoio ao ensino em Portugal. As ligações oficiais permitem consultar os referenciais.
const nationalCore = {
  mat: [
    ['Decompor até 20|Um número pode ser representado pela soma de parcelas. Procurar dez ajuda a calcular mentalmente.|8 + 5 = 8 + 2 + 3 = 13.|Quanto é 9 + 4 usando dez?|13',
     'Comparar quantidades|A reta numérica ajuda a comparar números. Um número à direita é maior.|Na reta, 12 fica à direita de 8.|Qual é maior, 14 ou 11?|14'],
    ['Multiplicação em grupos|A multiplicação representa grupos com a mesma quantidade.|4 grupos de 3 correspondem a 4 × 3 = 12.|Quanto é 5 × 4?|20',
     'Repartir igualmente|A divisão pode repartir uma quantidade por grupos iguais.|12 lápis por 3 caixas dão 4 lápis por caixa.|15 objetos por 5 grupos dão quantos por grupo?|3'],
    ['Valor posicional|O valor de um algarismo depende da posição que ocupa no número.|Em 352, o 5 representa 50 unidades.|Quanto vale o 7 em 274?|70',
     'Frações de uma quantidade|Para encontrar um terço de uma quantidade, divide-a em três partes iguais.|Um terço de 12 é 12 ÷ 3 = 4.|Quanto é um quarto de 20?|5'],
    ['Áreas e perímetros|O perímetro mede o contorno. A área mede a superfície ocupada.|Um retângulo de 3 cm por 4 cm tem perímetro 14 cm e área 12 cm².|Qual é a área de um quadrado de lado 5 cm?|25 cm²',
     'Números decimais|As décimas e centésimas representam partes da unidade.|2,35 equivale a 2 unidades, 3 décimas e 5 centésimas.|Quanto é 1,2 + 0,35?|1,55'],
    ['Frações equivalentes|Frações equivalentes representam a mesma quantidade. Multiplica numerador e denominador pelo mesmo número não nulo.|1/2 = 2/4 porque ambos os termos foram multiplicados por 2.|Qual é a fração equivalente a 1/3 com denominador 12?|4/12',
     'Volume de um paralelepípedo|O volume de um paralelepípedo retângulo é o produto das três dimensões.|Uma caixa de 2 × 3 × 4 cm tem volume 24 cm³.|Qual é o volume de uma caixa de 2 × 2 × 5 cm?|20 cm³'],
    ['Razões e proporções|Uma razão compara duas quantidades. Numa proporção, duas razões são iguais.|Se 2 litros custam 6 €, 5 litros custam 15 € ao mesmo preço por litro.|Se 3 cadernos custam 9 €, quanto custam 7?|21 €',
     'Média aritmética|A média é a soma dos valores dividida pela quantidade de valores.|A média de 4, 6 e 8 é 18 ÷ 3 = 6.|Qual é a média de 3, 5 e 10?|6'],
    ['Equações lineares|Uma equação mantém a igualdade quando se faz a mesma operação nos dois membros.|3x + 2 = 14 implica 3x = 12 e x = 4.|Resolve 2x + 5 = 13.|x = 4',
     'Números negativos|Os números negativos representam valores inferiores a zero. Na reta, ficam à esquerda de zero.|−4 + 7 = 3.|Quanto é −6 + 9?|3'],
    ['Teorema de Pitágoras|Num triângulo retângulo, o quadrado da hipotenusa é a soma dos quadrados dos catetos.|Catetos 6 e 8 dão hipotenusa √100 = 10.|Qual é a hipotenusa com catetos 5 e 12?|13',
     'Função afim|Em f(x) = ax + b, a é o declive e b é a ordenada na origem.|Se f(x) = 3x − 2, então f(2) = 4.|Quanto vale f(4) se f(x) = 2x + 3?|11'],
    ['Equações quadráticas|Uma equação ax² + bx + c = 0 pode ter duas, uma ou nenhuma solução real.|x² − 5x + 6 = (x − 2)(x − 3), logo x = 2 ou x = 3.|Quais são as soluções de x² − 4 = 0?|−2 e 2',
     'Probabilidade simples|Em resultados equiprováveis, a probabilidade é a razão entre casos favoráveis e possíveis.|Num dado equilibrado, sair par tem probabilidade 3/6 = 1/2.|Qual é a probabilidade de sair 6 num dado equilibrado?|1/6'],
    ['Trigonometria no triângulo|Num triângulo retângulo, o seno de um ângulo agudo é o cateto oposto dividido pela hipotenusa.|Se o cateto oposto mede 3 e a hipotenusa 5, o seno é 3/5.|Qual é o seno se o cateto oposto mede 4 e a hipotenusa 5?|4/5',
     'Funções e domínio|O domínio é o conjunto dos valores de entrada para os quais a função está definida.|Para f(x) = 1/x, x não pode ser zero.|Qual é o domínio real de f(x) = 1/(x − 2)?|Reais exceto 2'],
    ['Derivadas de polinómios|A derivada descreve a taxa de variação instantânea. A derivada de x elevado a n é n vezes x elevado a n − 1.|Se f(x) = x³ + 2x, então f′(x) = 3x² + 2.|Qual é a derivada de 4x²?|8x',
     'Limites por substituição|Para uma função polinomial, o limite num ponto obtém-se por substituição direta.|O limite de x² + 1 quando x tende a 2 é 5.|Qual é o limite de 3x + 2 quando x tende a 1?|5'],
    ['Estatística e dispersão|A amplitude é a diferença entre o maior e o menor valor. A variância considera os desvios face à média.|Nos dados 2, 4 e 7, a amplitude é 7 − 2 = 5.|Qual é a amplitude de 1, 6 e 9?|8',
     'Probabilidade condicionada|A probabilidade de A sabendo que B ocorreu é a probabilidade da interseção dividida pela probabilidade de B, se esta for positiva.|Se P(A e B) = 0,2 e P(B) = 0,5, a probabilidade condicionada é 0,4.|Se P(A e B) = 0,1 e P(B) = 0,5, qual é a probabilidade de A sabendo que B ocorreu?|0,2']
  ],
  pt: [
    ['Construir uma frase|Uma frase escrita pode começar por maiúscula e terminar com pontuação adequada.|A frase Onde está o livro? termina com ponto de interrogação.|Que sinal termina uma pergunta?|Ponto de interrogação',
     'Separar sílabas|Uma sílaba é uma unidade de som de uma palavra.|A palavra menina divide-se em me-ni-na.|Quantas sílabas tem sapato?|Três'],
    ['Nome e adjetivo|O nome identifica seres, objetos ou ideias. O adjetivo pode atribuir uma característica.|Em casa pequena, casa é nome e pequena é adjetivo.|Qual é o adjetivo em livro novo?|Novo',
     'Pontuação em diálogo|O travessão pode introduzir a fala de uma personagem numa narrativa.|Em — Bom dia! o travessão assinala uma fala.|Que sinal pode introduzir a fala numa narrativa?|Travessão'],
    ['Famílias de palavras|Palavras da mesma família partilham uma base e uma relação de significado.|Flor, florista e florir pertencem à mesma família.|Florista pertence à família de flor?|Sim',
     'Verbos no passado|O pretérito perfeito apresenta frequentemente uma ação concluída.|Ontem li um livro. Li está no pretérito perfeito.|Qual é a forma verbal em Ontem estudámos?|Estudámos'],
    ['Discurso direto|O discurso direto apresenta as palavras de uma personagem. Pode usar dois pontos e travessão.|A Ana disse — Vou ler. A fala é Vou ler.|Qual é a fala em O Rui disse — Estou pronto?|Estou pronto',
     'Ideia principal|A ideia principal sintetiza a informação central de um texto. Os pormenores ajudam a explicá-la.|Num texto sobre poupar água, as sugestões são pormenores da ideia central.|O que sintetiza a informação central de um texto?|A ideia principal'],
    ['Classes de palavras|O nome pode designar uma entidade. O adjetivo pode caracterizá-la e o verbo exprime ação ou estado.|Em O gato dorme, gato é nome e dorme é verbo.|Qual é a classe de palavra em rapidamente?|Advérbio',
     'Resumo de um texto|Um resumo conserva as ideias essenciais com palavras próprias e reduz exemplos secundários.|De três parágrafos sobre reciclagem, seleciona a ideia principal de cada um.|O resumo deve manter todos os exemplos?|Não'],
    ['Sujeito e predicado|O sujeito é o constituinte sobre o qual se declara algo. O predicado inclui o verbo e os elementos que o acompanham.|Em Os alunos chegaram cedo, o sujeito é Os alunos.|Qual é o predicado de A Marta leu o livro?|Leu o livro',
     'Conectores textuais|Os conectores estabelecem relações entre ideias. Porque pode introduzir causa e portanto pode introduzir conclusão.|Estudei, portanto estou preparado. Portanto introduz conclusão.|Que relação pode indicar porque?|Causa'],
    ['Complemento direto|O complemento direto pode frequentemente ser substituído por o, a, os ou as.|Em A Rita comprou o livro, o livro pode ser substituído por o.|Qual é o complemento direto em Li a carta?|A carta',
     'Comparação e metáfora|A comparação explicita uma semelhança. A metáfora associa duas realidades sem uma comparação explícita.|Rápido como o vento é comparação. Ele é um raio pode ser metáfora.|Em branco como a neve há comparação ou metáfora?|Comparação'],
    ['Oração subordinada|Uma oração subordinada depende sintaticamente de outra. Pode desempenhar diferentes funções.|Em Espero que venhas, que venhas depende de espero.|Qual é a oração subordinada em Espero que venhas?|Que venhas',
     'Tese e argumentos|A tese é a posição defendida. Os argumentos apresentam razões que a sustentam.|Defender bibliotecas com o argumento de que facilitam o acesso à leitura é uma estrutura argumentativa.|Que elemento apresenta a posição defendida?|A tese'],
    ['Modalidade e intenção|A modalidade exprime a atitude do locutor perante o conteúdo. Talvez pode marcar possibilidade.|Talvez chova apresenta a chuva como possibilidade.|Que valor exprime talvez?|Possibilidade',
     'Coesão referencial|A coesão referencial liga expressões que remetem para a mesma entidade.|A Ana chegou. Ela sentou-se. Ela retoma A Ana.|A que se refere Ela no exemplo?|A Ana'],
    ['Recursos expressivos|A metáfora cria uma associação implícita entre realidades. A personificação atribui características humanas a seres não humanos.|A cidade acordou pode personificar a cidade.|Que recurso atribui características humanas a objetos?|Personificação',
     'Estrutura argumentativa|Uma introdução apresenta a questão e a tese. O desenvolvimento sustenta a posição e a conclusão retoma-a.|Um texto sobre leitura pode defender um hábito e apresentar duas razões.|Onde se desenvolvem os argumentos?|No desenvolvimento'],
    ['Leitura crítica|Comparar perspetivas exige identificar a tese, as evidências e os pressupostos de cada texto.|Dois autores podem defender medidas diferentes com base em dados distintos.|O que deves identificar para comparar argumentos?|Teses e evidências',
     'Intertextualidade|A intertextualidade é a relação entre textos através de referências ou transformações.|Um poema que evoca uma história anterior estabelece uma relação intertextual.|O que relaciona uma alusão literária?|Dois ou mais textos'],
     ['Intertextualidade|A intertextualidade é a relação entre textos através de referências ou transformações.|Um poema que evoca uma história anterior estabelece uma relação intertextual.|O que relaciona uma alusão literária?|Dois ou mais textos']
  ]
};
function nationalCoreLessons(year) {
  return Object.entries(nationalCore).flatMap(([subject,years]) => (years[year-1] || []).map((row,i) => {
    const [title,explanation,example,question,answer] = row.split('|');
    return {id:'pt-extra-' + year + '-' + subject + '-' + i,year,subject,title,explanation,example,question,answer};
  }));
}
const previousNationalLessons = getLessons;
getLessons = function(year, track = 'Todas') {
  const base = previousNationalLessons(year,track);
  return [...base,...nationalCoreLessons(Number(year)).filter(l => l.subject !== 'mat' || Number(year) < 10),...nationalSubjectLessons(Number(year),track)];
};
const nationalTopics = {
  meio:[
    'Corpo humano|Os sentidos ajudam a conhecer o meio. Os olhos permitem ver e os ouvidos permitem ouvir.|Ao identificar uma campainha pelo som usamos a audição.|Que sentido usamos para ouvir?|Audição',
    'Plantas|As plantas precisam de água, luz e nutrientes para crescer.|Uma planta junto à luz pode orientar o crescimento para ela.|De que precisa uma planta para fazer fotossíntese?|Luz, água e dióxido de carbono',
    'Pontos cardeais|Os pontos cardeais são norte, sul, este e oeste.|Numa bússola, o norte e o sul são direções opostas.|Qual é o ponto oposto a este?|Oeste',
    'Ciclo da água|A água circula entre a superfície e a atmosfera por evaporação, condensação e precipitação.|O vapor que arrefece pode formar gotículas numa nuvem.|Como se chama a passagem de vapor a líquido?|Condensação'
  ],
  cn:[
    'Ecossistemas|Uma comunidade reúne populações de espécies diferentes num local.|Num lago, algas e peixes pertencem a populações diferentes.|O que reúne uma população?|Indivíduos da mesma espécie',
    'Digestão|A digestão transforma alimentos em substâncias que o organismo pode absorver.|A absorção de muitos nutrientes ocorre no intestino delgado.|Onde se absorve a maior parte dos nutrientes?|Intestino delgado',
    'Células e tecidos|As células são unidades básicas dos seres vivos. Células semelhantes podem organizar-se em tecidos.|O tecido muscular contém células especializadas na contração.|O que pode formar um conjunto organizado de células semelhantes?|Um tecido',
    'Sistema cardiovascular|O coração impulsiona o sangue pelos vasos. A circulação transporta substâncias pelo organismo.|As artérias transportam sangue para fora do coração.|Que órgão impulsiona o sangue?|Coração',
    'Genética|Os genes são segmentos de ADN associados à informação hereditária.|Um alelo é uma versão de um gene.|O que é um alelo?|Uma versão de um gene'
  ],
  fis:[
    'Movimento e referencial|Um corpo move-se quando a sua posição varia em relação a um referencial.|Um passageiro sentado está em repouso face ao autocarro e em movimento face à estrada.|O movimento depende do referencial?|Sim',
    'Forças|Uma força pode alterar a velocidade ou deformar um corpo. Mede-se em newtons.|Uma força resultante nula é compatível com movimento retilíneo uniforme.|Qual é a unidade SI de força?|Newton',
    'Reações químicas|Numa reação, os átomos dos reagentes reorganizam-se para formar produtos.|Num sistema fechado, a massa total conserva-se.|Como se chamam as substâncias iniciais?|Reagentes'
  ],
  hg:[
    'Território português|Portugal continental situa-se na Península Ibérica. Os Açores e a Madeira são arquipélagos atlânticos.|Espanha é o único país com fronteira terrestre com Portugal.|Que país faz fronteira terrestre com Portugal?|Espanha',
    'Fontes históricas|Uma fonte histórica é um vestígio usado para estudar o passado.|Uma carta antiga pode ajudar a conhecer a vida de uma época.|Uma moeda antiga pode ser uma fonte histórica?|Sim',
    'Formação de Portugal|A formação do reino português ocorreu no século XII, num processo político e militar gradual.|Afonso Henriques foi o primeiro rei de Portugal.|Em que século se formou o reino português?|Século XII'
  ],
  hist:[
    'Fontes e interpretação|O historiador compara fontes e considera o contexto em que foram produzidas.|Duas cartas sobre o mesmo acontecimento podem apresentar perspetivas diferentes.|Porque se comparam fontes?|Para avaliar perspetivas e evidências',
    'Industrialização|A industrialização aumentou a produção mecanizada e transformou o trabalho e as cidades.|As máquinas a vapor tiveram um papel importante na indústria britânica.|Que mudança caracterizou a produção industrial?|A mecanização'
  ],
  geo:[
    'Escala cartográfica|A escala relaciona distâncias no mapa e distâncias reais.|À escala 1:100 000, 1 cm representa 1 km.|À escala 1:100 000, quanto representam 3 cm?|3 km',
    'Densidade populacional|A densidade populacional divide a população pela área do território.|1000 habitantes em 10 km² correspondem a 100 habitantes por km².|Qual é a densidade de 600 habitantes em 3 km²?|200 habitantes por km²'
  ],
  fqa:[
    'Quantidade de matéria|A mole é a unidade SI de quantidade de matéria.|Uma mole contém cerca de 6,022 × 10²³ entidades elementares.|Qual é a unidade SI de quantidade de matéria?|Mole',
    'Velocidade média|A velocidade média relaciona deslocamento e intervalo de tempo.|Um deslocamento de 20 m em 4 s corresponde a 5 m/s.|Qual é a velocidade média para 30 m em 6 s?|5 m/s'
  ],
  bg:[
    'Membrana plasmática|A membrana delimita a célula e regula as trocas com o meio.|A difusão pode transportar partículas segundo o gradiente de concentração.|O que regula a membrana plasmática?|As trocas entre célula e meio',
    'Tectónica de placas|A litosfera está dividida em placas que se deslocam lentamente.|Num limite divergente, as placas afastam-se.|O que acontece num limite divergente?|As placas afastam-se'
  ],
  ma:[
    'Domínio de uma função|O domínio reúne os valores admissíveis da variável independente.|Em f(x) = 1/(x − 2), o denominador não pode ser zero.|Que valor fica excluído do domínio de 1/(x − 2)?|2',
    'Derivada de um polinómio|A derivada mede uma taxa de variação instantânea. A derivada de x elevado a n é n vezes x elevado a n − 1.|A derivada de x³ + 2x é 3x² + 2.|Qual é a derivada de 3x²?|6x'
  ],
  matb:[
    'Coordenadas no plano|Um ponto no plano cartesiano é identificado por um par ordenado.|O ponto (2,3) tem abcissa 2 e ordenada 3.|Qual é a ordenada de (4,7)?|7',
    'Estatística|A média aritmética soma os valores e divide pelo número de observações.|A média de 2, 4 e 6 é 4.|Qual é a média de 3, 6 e 9?|6'
  ],
  mats:[
    'Mediana|A mediana é o valor central dos dados ordenados quando há um número ímpar de observações.|Nos dados 1, 4 e 9, a mediana é 4.|Qual é a mediana de 2, 5 e 8?|5',
    'Probabilidade|Em resultados equiprováveis, a probabilidade é a razão entre casos favoráveis e possíveis.|Num dado equilibrado, sair 1 tem probabilidade 1/6.|Qual é a probabilidade de sair par num dado equilibrado?|1/2'
  ],
  fil:[
    'Validade de um argumento|Um argumento é válido se a conclusão se seguir logicamente das premissas.|Todos os mamíferos são animais. O cão é mamífero. Logo, o cão é animal.|O que são premissas?|Proposições que sustentam a conclusão',
    'Problema filosófico|Um problema filosófico pede análise de conceitos e justificação de respostas.|Perguntar o que é conhecimento exige esclarecer o conceito e avaliar razões.|Uma opinião sem justificação é um argumento completo?|Não'
  ],
  econ:[
    'Custo de oportunidade|O custo de oportunidade é o valor da melhor alternativa a que se renuncia.|Se escolhes estudar em vez de ir ao cinema, abdicas da alternativa cinema.|O que representa o custo de oportunidade?|O valor da melhor alternativa sacrificada',
    'Equilíbrio de mercado|Num modelo simples, o equilíbrio ocorre quando a quantidade oferecida iguala a procurada.|Se oferta e procura são ambas 100 unidades, há equilíbrio nesse modelo.|Que quantidades se igualam no equilíbrio?|Oferta e procura'
  ],
  ha:[
    'Cidadania em Atenas|A democracia ateniense clássica permitia participação direta a parte da população, com exclusões importantes.|Mulheres, escravos e estrangeiros residentes não eram cidadãos políticos.|A cidadania ateniense abrangia toda a população?|Não',
    'Liberalismo|O liberalismo político valorizou limites ao poder e direitos individuais.|Uma constituição pode estabelecer limites ao exercício do poder.|Que documento pode limitar o poder político?|Uma constituição'
  ]
};
function nationalSubjectLessons(year,track) {
  const allowed = year < 10 || track === 'Todas' ? null : tracks[track];
  return yearSubjects[year].split(' ').filter(id => nationalTopics[id] && (!allowed || allowed.includes(id))).flatMap(id =>
    nationalTopics[id].map((row,i) => {
      const [title,explanation,example,question,answer] = row.split('|');
      return {id:'pt-topic-' + year + '-' + id + '-' + i,year,subject:id,title,explanation,example,question,answer};
    }).slice(year < 10 ? Math.min(Math.max(0,year-5),Math.max(0,nationalTopics[id].length-2)) : 0,
      year < 10 ? Math.min(Math.max(0,year-5),Math.max(0,nationalTopics[id].length-2))+2 : 2));
}
function nationalPage() {
  const list = lessons(), ids = subjects(), done = list.filter(l => state.completed.includes(l.id)).length;
  const year = Number(state.year), stage = year <= 4 ? '1.º ciclo' : year <= 6 ? '2.º ciclo' : year <= 9 ? '3.º ciclo' : 'Ensino secundário';
  const guidance = [4,6].includes(year) ? 'Consulta no IAVE as provas de monitorização da aprendizagem e a informação do ano letivo.' :
    year === 9 ? 'Consulta as informações e provas finais do ensino básico no IAVE.' :
    year >= 11 ? 'Consulta as informações dos exames finais nacionais das disciplinas aplicáveis ao teu percurso.' :
    'Consolida as bases do teu ano e acompanha os referenciais curriculares da DGE.';
  const diagnostics = advancedHistory().filter(a => a.mode === 'diagnostic');
  return '<div class="national-banner"><div class="eyebrow">Portugal · ' + stage + '</div><h1>Centro Nacional de Estudo</h1>' +
    '<p>Aulas, diagnóstico e preparação escolar do 1.º ao 12.º ano.</p>' +
    '<button class="primary" data-national-diagnostic>Fazer diagnóstico →</button></div>' +
    '<div class="stats">' + stat('▤',ids.length,'Disciplinas neste ano') + stat('✓',done + '/' + list.length,'Aulas concluídas') +
    stat('◎',diagnostics.length,'Diagnósticos realizados') + '</div>' +
    '<section class="section"><div class="section-title"><div><h2>O teu percurso nacional</h2><p>' + year + '.º ano · ' + stage + '</p></div>' +
    '<button class="link-btn" data-go="catalogo">Abrir catálogo →</button></div><div class="national-subjects">' +
    ids.map(id => '<button class="national-subject" data-subject="' + id + '"><span><b>' + escapeText(subjectName(id)) +
      '</b><small>' + list.filter(l => l.subject === id).length + ' aulas</small></span><span>' + progressFor(id) + '% →</span></button>').join('') + '</div></section>' +
    '<section class="section split"><article class="card"><div class="eyebrow">Avaliação externa</div><h2>Preparar provas e exames</h2>' +
    '<p class="muted">' + guidance + '</p><button class="secondary" data-go="studio">Abrir Estúdio</button></article>' +
    '<article class="card"><div class="eyebrow">Fontes oficiais</div><h2>Referenciais nacionais</h2>' +
    '<div class="official-links"><a href="https://www.dge.mec.pt/aprendizagens-essenciais-ensino-basico" target="_blank" rel="noopener">DGE · Ensino básico ↗</a>' +
    '<a href="https://www.dge.mec.pt/aprendizagens-essenciais-ensino-secundario" target="_blank" rel="noopener">DGE · Ensino secundário ↗</a>' +
    '<a href="https://iave.pt/provas-e-exames/" target="_blank" rel="noopener">IAVE · Provas e exames ↗</a>' +
    '<a href="https://iave.pt/provas-e-exames/calendario/" target="_blank" rel="noopener">IAVE · Calendário oficial ↗</a></div></article></section>' +
    '<div class="notice">As aulas são materiais de apoio originais. A seleção de temas é indicativa e deve ser complementada pelos documentos oficiais.</div>' +
    '<a class="link-btn" href="sobre.html">Conhecer a StudyPro ↗</a>';
}
document.addEventListener('click', e => {
  if (!e.target.closest('[data-national-diagnostic]')) return;
  dialog('Diagnóstico do ano','<form id="nationalDiagnostic"><p class="muted">Responde a perguntas de escolha múltipla para identificar temas a rever.</p>' +
    '<div class="field"><label for="nationalSubject">Disciplina</label><select id="nationalSubject" name="subject">' +
    '<option value="all">Todas as disciplinas</option>' + subjects().map(id => '<option value="' + id + '">' + escapeText(subjectName(id)) + '</option>').join('') +
    '</select></div><div class="field"><label for="nationalCount">Número de perguntas</label><input id="nationalCount" type="number" name="count" min="1" max="30" value="10" required></div>' +
    '<button class="primary">Iniciar diagnóstico</button></form>');
});
document.addEventListener('submit', e => {
  if (e.target.id !== 'nationalDiagnostic') return;
  e.preventDefault(); const f = new FormData(e.target);
  startAdvanced('diagnostic',String(f.get('subject')),Number(f.get('count')),0);
});
