// Explicações e exercícios adicionais para os temas do catálogo.
const topicDetails = {
  'Contas nacionais':['O produto interno bruto mede o valor dos bens e serviços finais produzidos num território durante um período.','Que significa a sigla PIB?','Produto interno bruto'],
  'Expansão marítima':['Nos séculos XV e XVI, navegadores portugueses estabeleceram rotas marítimas entre a Europa e outras regiões. O cabo da Boa Esperança situa-se no sul de África.','Que oceanos ligou a rota em torno do cabo?','Atlântico e Índico'],
  'Genética':['Os genes são segmentos de ADN que contêm informação hereditária. Um alelo é uma versão de um gene.','O que é um alelo?','Uma versão de um gene'],
  'Evolução das espécies':['A seleção natural pode alterar a frequência de características hereditárias numa população ao longo das gerações.','A evolução acontece num indivíduo durante a sua vida?','A evolução ocorre em populações ao longo de gerações'],
  'Energia':['A energia pode transferir-se e transformar-se. A energia cinética está associada ao movimento.','Que energia tem um objeto devido ao movimento?','Energia cinética'],
  'Reações químicas':['Numa reação química, os reagentes transformam-se em produtos. Os átomos são reorganizados.','Como se chamam as substâncias iniciais?','Reagentes'],
  'Movimento':['Um corpo está em movimento quando a sua posição varia em relação a um referencial.','O movimento depende do referencial?','Sim'],
  'Formação de Portugal':['A formação do reino português ocorreu no século XII. O reconhecimento de Afonso Henriques como rei foi um processo gradual.','Em que século se formou o reino português?','Século XII'],
  'Revolução Industrial':['A industrialização iniciada na Grã Bretanha no século XVIII aumentou a produção mecanizada e transformou o trabalho.','Que fonte de energia alimentou muitas máquinas a vapor?','Carvão'],
  'Liberalismo':['O liberalismo político valorizou a limitação do poder e a defesa de direitos individuais.','Que documento pode estabelecer limites ao poder político?','Uma constituição'],
  'Clima e relevo':['O clima descreve padrões atmosféricos de longo prazo. O relevo influencia a temperatura e a precipitação.','Como tende a variar a temperatura com a altitude?','Diminui'],
  'Globalização':['A globalização intensifica ligações económicas, culturais e sociais entre regiões do mundo.','Dá um exemplo de ligação económica global.','Comércio internacional'],
  'Present perfect':['The present perfect uses have or has plus a past participle. It can connect a past event with the present.','Complete She ___ finished.','has'],
  'Conditionals':['A first conditional sentence can describe a possible future result. Use if plus present simple, then will plus the base verb.','Complete If it rains, we ___ stay home.','will'],
  'Passé composé':['O passé composé usa normalmente avoir ou être e um particípio passado. J’ai parlé significa falei.','Como se diz eu falei?','J’ai parlé'],
  'Pretérito perfecto':['Em espanhol, o pretérito perfecto composto usa haber e um particípio. He hablado significa falei ou tenho falado, conforme o contexto.','Completa Yo ___ hablado.','he'],
  'Compasso':['O compasso agrupa pulsações segundo uma organização regular. Em 3/4, cada compasso tem três tempos de semínima.','Quantos tempos de semínima tem um compasso 3/4?','Três'],
  'Composição':['Uma composição visual organiza formas, cores e espaços. O contraste pode criar um ponto de atenção.','O que pode destacar um elemento visual?','O contraste'],
  'Resistência':['A resistência física permite sustentar um esforço durante um período prolongado.','Que capacidade é trabalhada numa corrida longa?','Resistência'],
  'Dados e gráficos':['Um gráfico representa dados visualmente. Um gráfico de barras permite comparar categorias.','Que gráfico é útil para comparar categorias?','Gráfico de barras'],
  'Ética':['A ética examina razões para considerar ações corretas ou incorretas. Uma reflexão ética compara princípios e consequências.','O que deve acompanhar uma posição ética?','Uma justificação'],
  'Limites e continuidade':['O limite descreve o valor de que uma função se aproxima quando a variável se aproxima de um ponto. Uma função contínua nesse ponto tem limite igual ao seu valor.','Uma função contínua em a satisfaz qual relação?','lim f(x) quando x tende a a é igual a f(a)'],
  'Funções':['Uma função associa cada elemento do domínio a um único valor. O gráfico representa pares (x, f(x)).','Se f(x) = x + 2, quanto vale f(3)?','5'],
  'Modelos financeiros':['O juro simples é calculado sobre o capital inicial. Para capital C, taxa r e tempo t, J = C × r × t.','Qual é o juro simples de 100 € a 5% durante um ano?','5 €'],
  'Energia e potência':['A potência média é a energia transferida dividida pelo intervalo de tempo. Mede-se em watts.','Qual é a unidade SI de potência?','Watt'],
  'Equilíbrio químico':['Num sistema em equilíbrio dinâmico, as velocidades das reações direta e inversa são iguais.','As concentrações variam obrigatoriamente no equilíbrio?','Não'],
  'Respiração celular':['Na respiração aeróbia, a célula transfere energia de moléculas orgânicas para ATP, usando oxigénio.','Qual é a molécula que transfere energia para muitas atividades celulares?','ATP'],
  'História da Terra':['A idade relativa ordena acontecimentos geológicos. Em estratos não deformados, os inferiores são geralmente mais antigos.','Qual dos estratos não deformados é geralmente mais antigo?','O inferior'],
  'Contorno':['O contorno delimita a forma de um objeto. A variação da linha pode sugerir luz, volume ou distância.','O que delimita a forma de um objeto no desenho?','O contorno'],
  'Sistema diédrico':['O sistema diédrico representa objetos por projeções em dois planos perpendiculares, horizontal e frontal.','Como se relacionam os dois planos?','São perpendiculares'],
  'Biotecnologia':['A biotecnologia usa organismos ou componentes biológicos para desenvolver produtos e processos. A fermentação é um exemplo tradicional.','A produção de pão com levedura é um exemplo de biotecnologia?','Sim'],
  'Ondas':['Uma onda transporta energia através de uma perturbação. A frequência indica o número de ciclos por segundo.','Qual é a unidade de frequência?','Hertz'],
  'Ácidos e bases':['Na definição de Brønsted e Lowry, um ácido doa protões e uma base aceita protões.','Uma base aceita ou doa um protão?','Aceita'],
  'Atividades económicas':['O setor primário inclui atividades como agricultura e pesca. O setor secundário transforma matérias primas.','A agricultura pertence a que setor?','Primário'],
  'Ordenamento do território':['O ordenamento do território procura organizar usos do solo considerando população, recursos e ambiente.','Que decisão pode envolver ordenamento do território?','A localização de habitação ou serviços'],
  'Renascimento':['O Renascimento europeu valorizou o estudo de autores clássicos e a observação. A perspetiva linear foi desenvolvida na representação artística.','Que técnica representa profundidade com pontos de fuga?','Perspetiva linear'],
  'Revoluções liberais':['As revoluções liberais defenderam princípios como constituições e limites ao poder absoluto.','Que princípio limita a concentração do poder?','Separação de poderes'],
  'Renascimento artístico':['O Renascimento artístico retomou referências clássicas e desenvolveu estudos de perspetiva e proporção.','Que técnica ajuda a representar profundidade?','Perspetiva'],
  'Arte contemporânea':['A arte contemporânea utiliza materiais e meios diversos. Uma instalação pode transformar a experiência de um espaço.','Uma instalação pode incluir objetos e som?','Sim'],
  'Aprendizagem':['Aprender envolve mudanças relativamente duradouras no conhecimento ou comportamento. A prática espaçada distribui a revisão ao longo do tempo.','O que é prática espaçada?','Revisão distribuída por várias sessões'],
  'Instituições sociais':['As instituições sociais organizam práticas e normas em áreas como educação e família.','A escola pode ser uma instituição social?','Sim'],
  'Narrador':['O narrador é a voz que conta uma história. Um narrador participante pode usar a primeira pessoa.','Que pessoa gramatical usa frequentemente um narrador participante?','Primeira pessoa'],
  'Folhas de cálculo':['Uma folha de cálculo organiza valores em células. Uma fórmula começa habitualmente pelo sinal de igual.','Que sinal inicia uma fórmula?','='],
  'Composição digital':['A composição digital combina elementos visuais em camadas. A ordem das camadas influencia o resultado.','O que pode ficar por cima de uma camada?','Outra camada'],
  'Prototipagem':['Um protótipo é uma versão inicial de uma solução que permite explorar e avaliar ideias.','Para que serve um protótipo?','Para experimentar e avaliar uma solução'],
  'Fontes do direito':['As fontes do direito são modos de produção ou reconhecimento de normas jurídicas. A lei é uma fonte importante.','Dá um exemplo de fonte do direito.','A lei'],
  'Comunidade':['Uma comunidade reúne pessoas ligadas por um território, interesses ou práticas. A cooperação ajuda a resolver necessidades comuns.','Que atitude ajuda a vida em comunidade?','Cooperação']
};
for (const bank of Object.values(lessonBank)) {
  for (let i = 0; i < bank.length; i++) {
    if (!bank[i].includes('|') && topicDetails[bank[i]]) bank[i] = [bank[i], ...topicDetails[bank[i]]].join('|');
  }
}
const corePractice = {
  pt: [
    'Palavras da escola|Palavras nomeiam pessoas e objetos. Livro e professora são exemplos de nomes.|Qual é o nome em o livro azul?|Livro',
    'Letras e sons|A mesma letra pode representar sons diferentes. O c soa de modo diferente em casa e cinema.|As palavras casa e cinema começam com o mesmo som?|Não',
    'Ordem alfabética|Para ordenar palavras, compara primeiro as letras iniciais. Se forem iguais, compara as seguintes.|Qual vem primeiro, bola ou barco?|Barco',
    'Plural|Muitos nomes terminados em vogal formam o plural acrescentando s. Casa passa a casas.|Qual é o plural de livro?|Livros',
    'Tempos verbais|O presente situa frequentemente uma ação no momento atual ou num hábito. O passado pode indicar uma ação já ocorrida.|Em ontem estudei, a ação está no presente ou no passado?|Passado',
    'Pronomes pessoais|Os pronomes pessoais podem substituir grupos nominais. A Maria chegou pode tornar-se Ela chegou.|Que pronome pode substituir o Pedro em O Pedro chegou?|Ele',
    'Constituintes da frase|Um grupo nominal pode ter um nome como núcleo. Em o livro novo, livro é o núcleo.|Qual é o núcleo de a casa antiga?|Casa',
    'Coordenação|Uma conjunção coordenativa liga constituintes. E pode indicar adição, mas pode indicar oposição.|Que relação exprime mas?|Oposição',
    'Discurso direto|O discurso direto reproduz palavras atribuídas a uma personagem. Pode ser introduzido por travessão ou aspas.|Que discurso reproduz diretamente a fala?|Discurso direto',
    'Modalidade|A modalidade exprime a atitude do locutor perante o que diz. Talvez pode indicar possibilidade.|Que ideia exprime talvez?|Possibilidade',
    'Estrutura do ensaio|Um ensaio pode organizar uma introdução, desenvolvimento e conclusão. Cada parágrafo deve contribuir para a ideia central.|Onde se sintetiza normalmente a posição final?|Na conclusão',
    'Intertextualidade|Um texto pode dialogar com outro através de referências ou transformações. Reconhecer a referência amplia a interpretação.|O que é intertextualidade?|Relação entre textos'
  ],
  mat: [
    'Decompor números|Um número pode ser formado por parcelas. O número 8 pode ser 5 + 3.|Escreve 9 como soma de 6 e outro número.|6 + 3',
    'Dezenas e unidades|Uma dezena tem dez unidades. O número 34 tem três dezenas e quatro unidades.|Quantas unidades tem uma dezena?|10',
    'Medidas de comprimento|O centímetro e o metro são unidades de comprimento. Um metro tem 100 centímetros.|Quantos centímetros tem 2 metros?|200',
    'Perímetro|O perímetro é a medida do contorno de uma figura. Num quadrado, soma os quatro lados.|Qual é o perímetro de um quadrado de lado 3 cm?|12 cm',
    'Múltiplos|Os múltiplos de 4 incluem 0, 4, 8 e 12. Um múltiplo resulta de multiplicar por um inteiro.|12 é múltiplo de 4?|Sim',
    'Áreas|A área de um retângulo é o produto do comprimento pela largura.|Qual é a área de um retângulo de 3 cm por 5 cm?|15 cm²',
    'Percentagens|Uma percentagem representa uma razão de denominador 100. Assim, 25% corresponde a 0,25.|Quanto é 25% de 80?|20',
    'Estatística|A média aritmética obtém-se somando os valores e dividindo pelo número de valores.|Qual é a média de 2, 4 e 6?|4',
    'Probabilidade|Se os resultados forem equiprováveis, divide os casos favoráveis pelo total de casos.|Qual é a probabilidade de sair cara numa moeda equilibrada?|1/2',
    'Potências|Uma potência de base 2 e expoente 3 representa 2 × 2 × 2.|Quanto vale 2³?|8',
    'Sistemas de equações|Um sistema reúne equações que devem ser satisfeitas simultaneamente. A substituição pode ajudar a resolvê-lo.|Se x + y = 5 e x = 2, quanto vale y?|3',
    'Geometria no plano|A distância entre (0,0) e (3,4) calcula-se pelo teorema de Pitágoras.|Qual é essa distância?|5'
  ]
};
const baseGetLessons = getLessons;
getLessons = function(year, track = 'Todas') {
  const base = baseGetLessons(year, track);
  return base.flatMap(l => {
    const result = [l];
    let row = corePractice[l.subject]?.[year - 1];
    if (!row) {
      const bank = lessonBank[l.subject] || [];
      row = bank.find(r => r.includes('|') && r.split('|')[0] !== l.title);
    }
    if (row) {
      const [title, explanation, question, answer] = row.split('|');
      if (title && explanation && question && answer) result.push({...l,id:l.id.replace(/-0$/,'-1'),title,explanation,question,answer});
    }
    return result;
  });
};
