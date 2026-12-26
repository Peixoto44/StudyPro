// Conteúdos introdutórios originais. A organização segue os ciclos portugueses.
const subjectDefinitions = {
  pt: ['Português','Línguas'], mat: ['Matemática','Ciências'], meio: ['Estudo do Meio','Ciências'],
  cn: ['Ciências Naturais','Ciências'], fis: ['Físico-Química','Ciências'], hg: ['História e Geografia de Portugal','Sociedade'],
  hist: ['História','Sociedade'], geo: ['Geografia','Sociedade'], ing: ['Inglês','Línguas'],
  fra: ['Francês','Línguas'], esp: ['Espanhol','Línguas'], ale: ['Alemão','Línguas'],
  ev: ['Educação Visual','Artes'], em: ['Educação Musical','Artes'], ef: ['Educação Física','Desporto'],
  et: ['Educação Tecnológica','Tecnologia'], tic: ['TIC','Tecnologia'], cid: ['Cidadania e Desenvolvimento','Sociedade'],
  fil: ['Filosofia','Sociedade'], fqa: ['Física e Química A','Ciências'], bg: ['Biologia e Geologia','Ciências'],
  ma: ['Matemática A','Ciências'], matb: ['Matemática B','Ciências'], mats: ['Matemática Aplicada às Ciências Sociais','Ciências'],
  econ: ['Economia A','Sociedade'], geoa: ['Geografia A','Sociedade'], ha: ['História A','Sociedade'],
  hd: ['História da Cultura e das Artes','Artes'], dg: ['Desenho A','Artes'], geom: ['Geometria Descritiva A','Artes'],
  bio: ['Biologia','Ciências'], fis12: ['Física','Ciências'], qui12: ['Química','Ciências'], psi: ['Psicologia B','Sociedade'],
  soci: ['Sociologia','Sociedade'], liter: ['Literaturas de Língua Portuguesa','Línguas'],
  aplic: ['Aplicações Informáticas B','Tecnologia'], multim: ['Oficina Multimédia B','Artes'],
  materiais: ['Materiais e Tecnologias','Tecnologia'], direito: ['Introdução ao Direito','Sociedade'],
  rel: ['Educação Moral e Religiosa','Sociedade'], proj: ['Trabalho de projeto','Tecnologia']
};

// Cada linha contém título, explicação, pergunta e resposta.
const lessonBank = {
  pt: [
    'Vogais e consoantes|As letras representam sons da fala. Em casa, a primeira letra é c e a última é a.|Que vogal inicia a palavra ilha?|i',
    'Sílaba|Uma palavra pode dividir-se em sílabas. Janela divide-se em ja-ne-la.|Quantas sílabas tem janela?|Três',
    'Nome e adjetivo|O nome identifica seres, objetos ou ideias. O adjetivo pode indicar uma característica, como em flor bonita.|Qual é o adjetivo em gato preto?|Preto',
    'Frase e pontuação|Uma frase escrita começa geralmente por maiúscula e termina com um sinal de pontuação. Uma pergunta termina com ponto de interrogação.|Que sinal termina uma pergunta?|Ponto de interrogação',
    'Verbos|O verbo pode exprimir uma ação ou um estado. Em nós lemos, o verbo está na primeira pessoa do plural.|Qual é o infinitivo de lemos?|Ler',
    'Classes de palavras|Nomes, verbos e adjetivos têm funções diferentes. Em a menina corre, menina é nome e corre é verbo.|Qual é a classe de rapidamente?|Advérbio',
    'Sujeito e predicado|O sujeito é o constituinte sobre o qual se declara algo. Em A Ana estuda, A Ana é o sujeito e estuda é o predicado.|Qual é o sujeito de Os alunos chegaram?|Os alunos',
    'Complementos|O complemento direto pode ser substituído por o, a, os ou as em muitos contextos. Li o livro torna-se Li-o.|Em Comprei a revista, qual é o complemento direto?|A revista',
    'Texto argumentativo|Uma tese apresenta uma posição. Os argumentos justificam-na e os exemplos ajudam a sustentá-la.|Qual é a função de um argumento?|Justificar uma posição',
    'Recursos expressivos|A metáfora associa duas realidades sem uma comparação explícita. A comparação usa frequentemente como.|Em forte como um leão há metáfora ou comparação?|Comparação',
    'Coesão textual|Pronomes e conectores ligam ideias. Contudo introduz uma oposição e portanto pode introduzir uma conclusão.|Que relação exprime contudo?|Oposição',
    'Leitura crítica|Ao interpretar um texto, identifica a tese, os argumentos e a intenção do autor. Uma inferência deve apoiar-se em pistas do texto.|O que sustenta uma inferência?|Pistas do texto e conhecimento relevante'
  ],
  mat: [
    'Contar até 20|Contar é associar um número a cada elemento. O número final indica quantos elementos existem.|Quanto é 7 + 4?|11',
    'Adição e subtração|A adição junta quantidades. A subtração pode indicar retirar ou encontrar a diferença.|Quanto é 15 − 6?|9',
    'Multiplicação|Multiplicar permite representar grupos iguais. Três grupos de quatro têm doze elementos.|Quanto é 3 × 4?|12',
    'Divisão|Dividir pode significar repartir igualmente. Se 12 objetos forem repartidos por 3 pessoas, cada uma recebe 4.|Quanto é 20 ÷ 5?|4',
    'Frações|Uma fração representa partes iguais de um todo. Em 3/4, o denominador indica quatro partes e o numerador indica três.|Qual é a metade de 10?|5',
    'Decimais|Nos números decimais, a vírgula separa a parte inteira da parte decimal. 0,5 representa cinco décimas.|Quanto é 0,5 + 0,2?|0,7',
    'Números inteiros|Os inteiros incluem números negativos, zero e positivos. Na reta numérica, os números aumentam para a direita.|Quanto é −3 + 7?|4',
    'Proporcionalidade direta|Duas grandezas são diretamente proporcionais quando o quociente entre valores correspondentes é constante.|Se 2 cadernos custam 6 €, quanto custam 4?|12 €',
    'Equações do primeiro grau|Uma equação mantém a igualdade quando fazemos a mesma operação nos dois membros. Em 2x + 3 = 9, subtrai 3 e divide por 2.|Resolve 2x + 3 = 9.|x = 3',
    'Teorema de Pitágoras|Num triângulo retângulo, o quadrado da hipotenusa é a soma dos quadrados dos catetos.|Se os catetos medem 3 e 4, quanto mede a hipotenusa?|5',
    'Equação quadrática|Uma equação ax² + bx + c = 0, com a diferente de zero, pode resolver-se por fatorização ou pela fórmula resolvente.|Quais são as soluções de x² − 9 = 0?|x = −3 ou x = 3',
    'Função afim|Uma função f(x) = ax + b tem declive a e ordenada na origem b. O declive indica a variação de f por unidade de x.|Em f(x) = 2x + 1, quanto vale f(3)?|7'
  ],
  meio: [
    'Os cinco sentidos|A visão, audição, olfato, paladar e tato ajudam a conhecer o ambiente.|Qual é o sentido associado aos ouvidos?|Audição',
    'Seres vivos|Os seres vivos precisam de condições para viver, crescer e reproduzir-se. As plantas precisam de água e luz para crescerem.|O que precisa uma planta para fazer fotossíntese?|Luz, água e dióxido de carbono',
    'Ciclo da água|A água evapora, condensa e regressa à superfície por precipitação.|Como se chama a passagem de vapor a líquido?|Condensação',
    'Orientação no espaço|Os pontos cardeais são norte, sul, este e oeste. Uma bússola ajuda a identificar o norte.|Qual é o ponto cardeal oposto a este?|Oeste',
    'Materiais|Os materiais podem distinguir-se por propriedades como dureza, transparência e absorção.|O vidro transparente deixa passar luz?|Sim'
  ],
  cn: [
    'Rochas e minerais|As rochas são agregados naturais de minerais. As rochas magmáticas formam-se pelo arrefecimento do magma ou da lava.|Como se forma uma rocha magmática?|Pelo arrefecimento e solidificação do magma ou lava',
    'Célula|A célula é a unidade básica dos seres vivos. As células vegetais apresentam parede celular e muitas possuem cloroplastos.|Que organelo realiza a fotossíntese?|Cloroplasto',
    'Sistema digestivo|A digestão transforma alimentos em moléculas que podem ser absorvidas. A maior parte da absorção de nutrientes ocorre no intestino delgado.|Onde se absorve a maior parte dos nutrientes?|Intestino delgado',
    'Ecossistemas|Uma população reúne indivíduos da mesma espécie numa área. Uma comunidade inclui populações de espécies diferentes.|Uma floresta com várias espécies é uma população?|Não, inclui uma comunidade',
    'Genética','Evolução das espécies'
  ],
  fis: [
    'Estados físicos|A matéria pode apresentar-se nos estados sólido, líquido e gasoso. Na fusão, um sólido passa a líquido.|Como se chama a passagem de líquido a gás?|Vaporização',
    'Densidade|A densidade é a massa por unidade de volume. Calcula-se por d = m/V.|Uma massa de 100 g ocupa 50 cm³. Qual é a densidade?|2 g/cm³',
    'Energia','Reações químicas','Movimento'
  ],
  hg: ['Portugal no mapa|Portugal continental situa-se no sudoeste da Europa, na Península Ibérica. Os arquipélagos dos Açores e da Madeira ficam no Atlântico.|Que país faz fronteira terrestre com Portugal?|Espanha','Fontes históricas|Uma fonte histórica é um vestígio do passado. Uma carta antiga pode ajudar a conhecer a vida de outra época.|Uma moeda antiga pode ser fonte histórica?|Sim','Formação de Portugal','Expansão marítima'],
  hist: ['Civilizações antigas|As primeiras civilizações desenvolveram formas de organização social e política complexas. A escrita permitiu registar informações.|Para que servia a escrita nas primeiras cidades?|Para registar informações','Sociedade medieval|A sociedade medieval europeia organizava-se em grupos com funções e privilégios diferentes.|Que grupo se dedicava sobretudo às atividades religiosas?|Clero','Revolução Industrial','Liberalismo'],
  geo: ['Escala de um mapa|A escala relaciona uma distância no mapa com a distância real. Na escala 1:100 000, 1 cm representa 1 km.|Na escala 1:100 000, quanto representam 2 cm?|2 km','Distribuição da população|A densidade populacional relaciona o número de habitantes com a área de um território.|Como se calcula a densidade populacional?|Habitantes divididos pela área','Clima e relevo','Globalização'],
  ing: ['Greetings|Hello and good morning are greetings. Good evening is used in the evening.|How do you say bom dia in English?|Good morning','Present simple|Use the present simple for habits. With he, she or it, most verbs take s.|Complete She ___ every day (read).|reads','Past simple|The past simple describes completed past actions. Regular verbs usually add ed.|What is the past of play?|played','Present perfect','Conditionals'],
  fra: ['Bonjour|Bonjour significa bom dia ou olá durante o dia. Merci significa obrigado.|Como se diz obrigado em francês?|Merci','Être|O verbo être significa ser ou estar. Je suis significa eu sou ou estou.|Como se diz eu sou em francês?|Je suis','Passé composé'],
  esp: ['Saludos|Buenos días significa bom dia. Gracias significa obrigado.|Como se diz obrigado em espanhol?|Gracias','Ser e estar|Em espanhol, ser descreve frequentemente identidade e estar pode indicar localização.|Completa Yo ___ estudiante.|soy','Pretérito perfecto'],
  ale: ['Begrüßung|Guten Morgen significa bom dia. Danke significa obrigado.|Como se diz obrigado em alemão?|Danke','Sein|O verbo sein significa ser ou estar. A primeira pessoa é ich bin.|Como se diz eu sou em alemão?|Ich bin'],
  ev: ['Cor e contraste|O contraste entre cores claras e escuras pode destacar formas. As cores complementares ocupam posições opostas num círculo cromático tradicional.|Qual é a complementar do azul nesse círculo?|Laranja','Perspetiva|Na perspetiva linear, linhas paralelas podem convergir visualmente num ponto de fuga.|Como se chama esse ponto?|Ponto de fuga','Composição'],
  em: ['Pulsação|A pulsação é uma sucessão regular de batimentos. O ritmo organiza sons e silêncios no tempo.|O que é uma pulsação?|Um batimento regular','Altura e intensidade|A altura distingue sons graves e agudos. A intensidade relaciona-se com sons mais fortes ou mais fracos.|Um som agudo é forte por definição?|Não','Compasso'],
  ef: ['Aquecimento|O aquecimento prepara o corpo para o esforço através de movimentos progressivos.|Qual é a função do aquecimento?|Preparar o corpo para o esforço','Coordenação|A coordenação permite organizar movimentos de forma eficaz.|Que capacidade combina movimentos de diferentes partes do corpo?|Coordenação','Resistência'],
  et: ['Materiais e propriedades|A escolha de um material depende da função do objeto. A madeira pode ser rígida e o tecido flexível.|Que propriedade permite dobrar facilmente um material?|Flexibilidade','Projeto tecnológico|Um projeto começa pela identificação de uma necessidade e passa pelo desenho e construção de uma solução.|Qual é o primeiro passo de um projeto?|Identificar a necessidade'],
  tic: ['Ficheiros e pastas|Uma pasta organiza ficheiros. A extensão de um ficheiro ajuda a identificar o seu formato.|Que extensão é habitual num documento de texto simples?|.txt','Folha de cálculo|Uma folha de cálculo organiza dados em células. Uma fórmula pode somar valores de várias células.|Que função costuma somar um intervalo?|SOMA','Dados e gráficos'],
  cid: ['Participação|Participar numa comunidade inclui ouvir opiniões, colaborar e contribuir para decisões comuns.|Que atitude ajuda numa decisão coletiva?|Ouvir e respeitar diferentes opiniões','Sustentabilidade|O desenvolvimento sustentável procura satisfazer necessidades atuais preservando recursos para o futuro.|Que recurso pode ser poupado ao reduzir desperdícios?|Água, energia ou materiais'],
  fil: ['Argumentação|Um argumento reúne premissas que apoiam uma conclusão. A validade depende da relação lógica entre elas.|O que são premissas?|Proposições que apoiam uma conclusão','Problema filosófico|Uma questão filosófica pede reflexão e justificação conceptual, como perguntar o que é o conhecimento.|Uma opinião sem justificação constitui um argumento completo?|Não','Ética'],
  ma: ['Funções reais|Uma função associa a cada elemento do domínio um único valor. O domínio contém os valores admissíveis da variável.|Qual é o domínio de f(x) = 1/x nos reais?|Todos os reais exceto zero','Trigonometria|No círculo trigonométrico, o cosseno corresponde à coordenada horizontal e o seno à vertical.|Quanto vale sen(0)?|0','Derivadas|A derivada mede a taxa de variação instantânea de uma função. A derivada de x² é 2x.|Qual é a derivada de x²?|2x','Limites e continuidade'],
  matb: ['Geometria analítica|No plano cartesiano, um ponto é representado por duas coordenadas. A origem tem coordenadas (0,0).|Quais são as coordenadas da origem?|(0,0)','Estatística|A média aritmética é a soma dos valores dividida pelo número de valores.|Qual é a média de 2, 4 e 6?|4','Funções'],
  mats: ['Estatística descritiva|A mediana é o valor central dos dados ordenados quando o número de observações é ímpar.|Qual é a mediana de 1, 3 e 8?|3','Probabilidade|Num espaço com resultados equiprováveis, a probabilidade é o número de casos favoráveis dividido pelo número de casos possíveis.|Qual é a probabilidade de sair 1 num dado equilibrado de seis faces?|1/6','Modelos financeiros'],
  fqa: ['Quantidade de matéria|A mole é uma unidade de quantidade de matéria. Uma mole contém aproximadamente 6,022 × 10²³ entidades elementares.|Qual é a unidade SI de quantidade de matéria?|Mole','Movimento|A velocidade média é a variação da posição dividida pelo intervalo de tempo, considerando a direção.|Qual é a unidade SI de velocidade?|Metro por segundo','Energia e potência','Equilíbrio químico'],
  bg: ['Membrana celular|A membrana plasmática delimita a célula e regula trocas com o meio. A difusão permite movimento de partículas segundo o gradiente de concentração.|O que regula a membrana plasmática?|As trocas entre a célula e o meio','Tectónica de placas|A litosfera está dividida em placas que se deslocam. Nos limites divergentes, as placas afastam-se.|O que acontece num limite divergente?|As placas afastam-se','Respiração celular','História da Terra'],
  econ: ['Necessidades e recursos|A economia estuda escolhas perante recursos limitados. O custo de oportunidade é o valor da melhor alternativa sacrificada.|O que representa o custo de oportunidade?|O valor da melhor alternativa sacrificada','Oferta e procura|A procura relaciona preço e quantidade procurada. A oferta relaciona preço e quantidade oferecida.|O que representa o equilíbrio de mercado?|Igualdade entre quantidade oferecida e procurada','Contas nacionais'],
  geoa: ['Distribuição territorial|A distribuição da população depende de fatores naturais, económicos e sociais. A densidade permite comparar territórios de áreas diferentes.|Que indicador relaciona população e área?|Densidade populacional','Atividades económicas','Ordenamento do território'],
  ha: ['Democracia ateniense|Na Atenas clássica, alguns cidadãos participavam diretamente nas decisões políticas. A cidadania excluía mulheres, escravos e estrangeiros residentes.|A cidadania ateniense abrangia toda a população?|Não','Renascimento','Revoluções liberais'],
  hd: ['Arte clássica|A arte da Grécia antiga valorizou frequentemente proporção e representação do corpo humano.|Que princípio formal é associado à arte clássica?|Proporção','Renascimento artístico','Arte contemporânea'],
  dg: ['Contorno','Perspetiva linear|A perspetiva linear representa profundidade através de linhas que convergem em pontos de fuga.|O que representa um ponto de fuga?|A convergência visual de linhas paralelas'],
  geom: ['Projeção ortogonal|Uma projeção ortogonal representa pontos por linhas projetantes perpendiculares ao plano de projeção.|Como são as projetantes em relação ao plano?|Perpendiculares','Sistema diédrico'],
  bio: ['Expressão genética|A informação do ADN pode ser transcrita em ARN. Na tradução, ribossomas usam o ARN mensageiro para produzir proteínas.|Que processo produz ARN a partir de ADN?|Transcrição','Biotecnologia'],
  fis12: ['Campo elétrico|O campo elétrico descreve a força elétrica por unidade de carga de prova positiva.|Qual é a relação entre força e campo elétrico?|F = qE','Ondas'],
  qui12: ['Equilíbrio químico|Num equilíbrio dinâmico, as velocidades das reações direta e inversa são iguais.|As reações param no equilíbrio?|Não','Ácidos e bases'],
  psi: ['Memória|A memória envolve processos de codificação, armazenamento e recuperação.|Quais são os três processos gerais da memória?|Codificação, armazenamento e recuperação','Aprendizagem'],
  soci: ['Socialização|A socialização é o processo pelo qual aprendemos normas e valores de uma sociedade.|O que é socialização?|Aprender normas e valores sociais','Instituições sociais'],
  liter: ['Narrador','Poesia lírica|Na poesia lírica, a voz poética exprime uma perspetiva ou experiência. O sujeito poético pode diferir do autor.|O sujeito poético é sempre o autor?|Não'],
  aplic: ['Folhas de cálculo','Bases de dados|Uma base de dados relacional organiza informação em tabelas relacionadas. Uma chave primária identifica cada registo.|Para que serve uma chave primária?|Identificar um registo de forma única'],
  multim: ['Narrativa audiovisual|Uma sequência audiovisual combina imagem e som para construir uma narrativa. A montagem organiza os planos.|Qual é a função da montagem?|Organizar os planos','Composição digital'],
  materiais: ['Propriedades dos materiais|A resistência mecânica descreve a capacidade de um material suportar esforços.|Que propriedade indica resistência a esforços?|Resistência mecânica','Prototipagem'],
  direito: ['Norma jurídica|Uma norma jurídica regula comportamentos e integra uma ordem jurídica.|Qual é a função de uma norma jurídica?|Regular comportamentos na ordem jurídica','Fontes do direito'],
  rel: ['Valores e respeito|O diálogo entre pessoas com diferentes crenças exige respeito pela liberdade de consciência.|Que atitude favorece o diálogo entre crenças?|Respeito','Comunidade'],
  proj: ['Planear um projeto|Define um objetivo, divide o trabalho em etapas e estabelece prazos para acompanhar o progresso.|O que deve ser definido primeiro?|O objetivo'],
};

// A seleção por ano é uma orientação inicial. As opções variam entre escolas e cursos.
const yearSubjects = {
  1:'pt mat meio ev em ef cid', 2:'pt mat meio ev em ef cid', 3:'pt mat meio ing ev em ef cid', 4:'pt mat meio ing ev em ef cid',
  5:'pt mat cn hg ing ev em ef et tic cid rel', 6:'pt mat cn hg ing ev em ef et tic cid rel',
  7:'pt mat cn fis hist geo ing fra esp ale ev ef tic cid rel',
  8:'pt mat cn fis hist geo ing fra esp ale ev ef tic cid rel',
  9:'pt mat cn fis hist geo ing fra esp ale ev ef tic cid rel',
  10:'pt ef fil ing fra esp ale ma matb mats fqa bg econ geoa ha hd dg geom aplic proj rel',
  11:'pt ef fil ing fra esp ale ma matb mats fqa bg econ geoa ha hd dg geom aplic proj rel',
  12:'pt ef fil ing fra esp ale ma matb mats bio fis12 qui12 econ geoa ha hd dg geom psi soci liter aplic multim materiais direito proj rel'
};
const tracks = {
  'Todas': [], 'Ciências e Tecnologias':['pt','ef','fil','ing','fra','esp','ale','ma','fqa','bg','bio','fis12','qui12','aplic','materiais','proj','rel'],
  'Ciências Socioeconómicas':['pt','ef','fil','ing','fra','esp','ale','ma','econ','geoa','mats','psi','soci','direito','proj','rel'],
  'Línguas e Humanidades':['pt','ef','fil','ing','fra','esp','ale','ha','geoa','mats','liter','soci','psi','direito','proj','rel'],
  'Artes Visuais':['pt','ef','fil','ing','fra','esp','ale','dg','geom','matb','hd','multim','materiais','proj','rel']
};
function getLessons(year, track = 'Todas') {
  const allowed = year < 10 || track === 'Todas' ? null : tracks[track];
  return yearSubjects[year].split(' ').filter(id => !allowed || allowed.includes(id)).flatMap(id => {
    const bank = lessonBank[id] || [];
    const primary = ['pt','mat'].includes(id);
    const index = primary ? year - 1 : id === 'meio' ? year - 1 : id === 'cn' || id === 'fis' ? Math.min(year - 5, bank.length - 1) : Math.max(0, year - (year >= 10 ? 10 : 7)) % Math.max(1, bank.length);
    const rows = primary ? bank.slice(index, index + 1) : [bank[index] || bank[0]];
    return rows.filter(Boolean).map((row, i) => {
      const [title, explanation, question, answer] = row.split('|');
      return {id: year + '-' + id + '-' + i, subject: id, title, explanation: explanation || 'Tema de aprofundamento. Consulta os apontamentos da disciplina e identifica os conceitos principais.', question: question || 'Que conceitos consegues explicar sobre este tema?', answer: answer || 'Revê a explicação e compara a tua resposta com os apontamentos da disciplina.'};
    });
  });
}
