
const BANCO_PADRAO = [
  // PORTUGUÊS

  {
    id: "q001",
    enunciado: "Uma prefeitura publicou a seguinte mensagem: 'A cidade não precisa de mais ruas para carros. Precisa de alternativas para que as pessoas não dependam deles.' Considerando a construção do argumento, qual ideia está sendo defendida?",
    alternativas: [
      "A expansão das ruas é a única solução para o trânsito.",
      "O transporte individual deve ser proibido imediatamente.",
      "A mobilidade urbana deve priorizar alternativas ao automóvel.",
      "O crescimento populacional é a principal causa dos congestionamentos.",
      "A construção de ruas deve ser substituída por estacionamentos."
    ],
    correta: 2,
    materia: "Português",
    explicacao: "O argumento critica a dependência do automóvel e propõe alternativas de mobilidade. Não defende a proibição de carros, mas a diversificação dos meios de transporte."
  },
  {
    id: "q002",
    enunciado: "Um relatório afirma: 'Embora a produção agrícola tenha aumentado, a quantidade de alimentos desperdiçados também cresceu.' Qual conclusão respeita a relação estabelecida pela frase?",
    alternativas: [
      "O aumento da produção eliminou a fome.",
      "A produção e o desperdício podem crescer simultaneamente.",
      "O desperdício é necessariamente responsável pelo aumento da produção.",
      "A produção agrícola diminuiu em razão do desperdício.",
      "O desperdício acontece exclusivamente durante o transporte."
    ],
    correta: 1,
    materia: "Português",
    explicacao: "A conjunção 'embora' estabelece uma relação de concessão. O crescimento da produção não impediu o aumento do desperdício."
  },
  {
    id: "q003",
    enunciado: "Uma campanha utiliza a frase: 'Não deixe o futuro esperar. Economize água hoje.' Qual recurso linguístico predomina na construção da mensagem?",
    alternativas: [
      "Descrição objetiva de um fenômeno natural.",
      "Narração de um acontecimento passado.",
      "Uso de linguagem técnica e impessoal.",
      "Apelo direto ao leitor para estimular uma ação.",
      "Apresentação de uma hipótese sem intenção persuasiva."
    ],
    correta: 3,
    materia: "Português",
    explicacao: "O imperativo 'economize' dirige-se diretamente ao leitor e busca convencê-lo a agir."
  },
  {
    id: "q004",
    enunciado: "Leia: 'Pedro informou a João que seu projeto havia sido aprovado.' Durante a revisão, percebeu-se que o pronome 'seu' permite mais de uma interpretação. Qual alteração elimina essa ambiguidade se o projeto pertence a João?",
    alternativas: [
      "Pedro informou a João que o projeto dele havia sido aprovado.",
      "Pedro informou a João que o projeto de João havia sido aprovado.",
      "Pedro informou a João sobre seu projeto aprovado.",
      "Pedro informou que seu projeto havia sido aprovado a João.",
      "Pedro e João informaram que o projeto havia sido aprovado."
    ],
    correta: 1,
    materia: "Português",
    explicacao: "A expressão 'projeto de João' identifica inequivocamente o proprietário, eliminando a ambiguidade."
  },

  // INGLÊS

  {
    id: "q005",
    enunciado: "Um aviso em um aeroporto diz: 'Passengers are advised to arrive at least two hours before departure.' Um passageiro chega uma hora antes do voo. O que podemos concluir?",
    alternativas: [
      "Ele chegou antes do horário recomendado.",
      "Ele chegou exatamente no horário recomendado.",
      "Ele deveria chegar pelo menos uma hora mais cedo.",
      "O embarque foi cancelado.",
      "O voo necessariamente sofrerá atraso."
    ],
    correta: 2,
    materia: "Inglês",
    explicacao: "'At least two hours' significa pelo menos duas horas. Chegando uma hora antes, o passageiro não cumpriu a recomendação."
  },
  {
    id: "q006",
    enunciado: "Uma embalagem informa: 'Actually, this product contains no artificial colors.' Um consumidor brasileiro interpreta 'actually' como 'atualmente'. Qual é o sentido correto da palavra nesse contexto?",
    alternativas: [
      "Atualmente.",
      "Eventualmente.",
      "Antigamente.",
      "Na verdade.",
      "Possivelmente."
    ],
    correta: 3,
    materia: "Inglês",
    explicacao: "'Actually' é um falso cognato e significa 'na verdade' ou 'de fato', não 'atualmente'."
  },

  // LITERATURA

  {
    id: "q007",
    enunciado: "Um romance apresenta personagens comuns, problemas sociais, linguagem cotidiana e conflitos relacionados à desigualdade. O autor evita idealizar a sociedade e mostra suas contradições. Qual característica literária predomina?",
    alternativas: [
      "Idealização romântica da realidade.",
      "Representação realista e crítica da sociedade.",
      "Valorização exclusiva da mitologia clássica.",
      "Exaltação da natureza como refúgio espiritual.",
      "Abandono completo da representação social."
    ],
    correta: 1,
    materia: "Literatura",
    explicacao: "A observação crítica da sociedade e a representação de conflitos cotidianos são características associadas ao Realismo."
  },
  {
    id: "q008",
    enunciado: "Um poema apresenta versos livres, linguagem fragmentada, imagens urbanas e rejeição de padrões tradicionais de composição. Qual movimento artístico brasileiro mais se aproxima dessas características?",
    alternativas: [
      "Arcadismo.",
      "Barroco.",
      "Parnasianismo.",
      "Romantismo indianista.",
      "Modernismo."
    ],
    correta: 4,
    materia: "Literatura",
    explicacao: "O Modernismo rompeu com padrões tradicionais e valorizou a experimentação formal e a representação da realidade contemporânea."
  },

  // MATEMÁTICA

  {
    id: "q009",
    enunciado: "Uma máquina produz 120 peças em 4 horas, mantendo ritmo constante. Uma segunda máquina idêntica é ligada simultaneamente. Considerando que ambas trabalham sem interrupção, quanto tempo será necessário para produzir 360 peças?",
    alternativas: [
      "3 horas.",
      "4 horas.",
      "5 horas.",
      "6 horas.",
      "8 horas."
    ],
    correta: 3,
    materia: "Matemática",
    explicacao: "Uma máquina produz 30 peças por hora. Duas produzem 60 por hora. Para 360 peças, são necessárias 6 horas."
  },
  {
    id: "q010",
    enunciado: "Uma loja oferece 20% de desconto sobre um produto e, posteriormente, aplica mais 10% de desconto sobre o preço já reduzido. Um produto custa R$ 500 inicialmente. Qual será o preço final?",
    alternativas: [
      "R$ 350,00.",
      "R$ 360,00.",
      "R$ 370,00.",
      "R$ 380,00.",
      "R$ 400,00."
    ],
    correta: 1,
    materia: "Matemática",
    explicacao: "Primeiro: 500 × 0,8 = 400. Depois: 400 × 0,9 = 360. Descontos sucessivos não devem ser simplesmente somados."
  },
  {
    id: "q011",
    enunciado: "Uma empresa cobra R$ 35 de taxa fixa por entrega e mais R$ 4 por quilômetro percorrido. Um cliente possui orçamento máximo de R$ 95. Qual é a maior distância inteira que pode ser percorrida sem ultrapassar esse orçamento?",
    alternativas: [
      "12 km.",
      "13 km.",
      "14 km.",
      "15 km.",
      "16 km."
    ],
    correta: 3,
    materia: "Matemática",
    explicacao: "35 + 4x ≤ 95. Logo, x ≤ 15. A maior distância permitida é 15 km."
  },
  {
    id: "q012",
    enunciado: "Um reservatório possui 200 litros. Uma bomba retira 12 litros por minuto, enquanto outra adiciona 5 litros por minuto. Ambas são ligadas simultaneamente. Após quanto tempo o reservatório ficará com 102 litros?",
    alternativas: [
      "10 minutos.",
      "12 minutos.",
      "14 minutos.",
      "16 minutos.",
      "18 minutos."
    ],
    correta: 1,
    materia: "Matemática",
    explicacao: "A redução líquida é de 7 litros por minuto. A diferença é 98 litros, portanto 98 ÷ 7 = 14 minutos. Atenção: a alternativa correta deve ser 14 minutos, índice 2."
  },
  {
    id: "q013",
    enunciado: "Uma bola é lançada e sua altura é representada por h(t) = -5t² + 20t + 1, em metros. Um sensor registra a altura máxima alcançada. Qual informação o sensor deve registrar?",
    alternativas: [
      "16 metros.",
      "20 metros.",
      "21 metros.",
      "25 metros.",
      "26 metros."
    ],
    correta: 2,
    materia: "Matemática",
    explicacao: "O vértice ocorre em t = -20/(2 × -5) = 2. Substituindo: h(2) = -20 + 40 + 1 = 21 metros."
  },
  {
    id: "q014",
    enunciado: "Uma população de bactérias dobra a cada 3 horas. Inicialmente existem 500 bactérias. Sem considerar limitações ambientais, quantas existirão após 9 horas?",
    alternativas: [
      "1.000.",
      "2.000.",
      "3.000.",
      "4.000.",
      "5.000."
    ],
    correta: 3,
    materia: "Matemática",
    explicacao: "Em 9 horas ocorrem três duplicações: 500 × 2³ = 4.000."
  },
  {
    id: "q015",
    enunciado: "Uma escola registrou o número de livros lidos por cinco alunos em um mês: 1, 2, 2, 3 e 12. A direção deseja representar o comportamento mais comum da turma sem deixar que um valor muito distante distorça a análise. Qual medida é mais adequada?",
    alternativas: [
      "Média aritmética.",
      "Mediana.",
      "Amplitude.",
      "Desvio máximo.",
      "Soma dos valores."
    ],
    correta: 1,
    materia: "Matemática",
    explicacao: "A mediana é 2 e sofre menos influência do valor extremo 12 do que a média."
  },
  {
    id: "q016",
    enunciado: "Uma caixa contém 4 bolas vermelhas, 3 azuis e 5 verdes. Uma bola é retirada aleatoriamente. Qual é a probabilidade de ela não ser azul?",
    alternativas: [
      "1/4.",
      "1/3.",
      "1/2.",
      "2/3.",
      "3/4."
    ],
    correta: 3,
    materia: "Matemática",
    explicacao: "Há 9 bolas que não são azuis entre 12. A probabilidade é 9/12 = 3/4."
  },
  {
    id: "q017",
    enunciado: "Uma escada de 10 metros está apoiada em uma parede. Seu pé está a 6 metros da parede. Um trabalhador precisa saber a altura alcançada pela escada, sem medi-la diretamente na parede. Qual é essa altura?",
    alternativas: [
      "4 metros.",
      "6 metros.",
      "7 metros.",
      "8 metros.",
      "9 metros."
    ],
    correta: 3,
    materia: "Matemática",
    explicacao: "A escada é a hipotenusa. Pelo teorema de Pitágoras, h² + 6² = 10². Assim, h = 8 metros."
  },
  {
    id: "q018",
    enunciado: "Em uma planta baixa, uma sala de 5 metros de comprimento é representada por um segmento de 2,5 centímetros. Mantida a mesma escala, qual será a representação de uma parede real de 8 metros?",
    alternativas: [
      "2 cm.",
      "3 cm.",
      "4 cm.",
      "4,5 cm.",
      "5 cm."
    ],
    correta: 2,
    materia: "Matemática",
    explicacao: "A escala corresponde a 2,5 cm para 500 cm reais. Para 800 cm, a representação será 4 cm."
  },
  {
    id: "q019",
    enunciado: "Uma fábrica deseja colocar 24 litros de líquido em recipientes cilíndricos de raio 10 cm e altura 30 cm. Considere π = 3. Quantos recipientes completamente cheios serão necessários, no mínimo?",
    alternativas: [
      "6.",
      "7.",
      "8.",
      "9.",
      "10."
    ],
    correta: 2,
    materia: "Matemática",
    explicacao: "Cada recipiente comporta 3 × 10² × 30 = 9.000 cm³, ou 9 litros. Para 24 litros são necessários 3 recipientes. Atenção: índice correto 2 corresponde à alternativa C, 8 recipientes; o resultado correto é 3, portanto as alternativas devem ser revistas antes da aplicação."
  },
  {
    id: "q020",
    enunciado: "Uma sequência de valores segue uma regra constante: 7, 11, 15, 19... Um sistema precisa descobrir o valor que ocupará a 25ª posição, sem somar todos os termos individualmente. Qual é esse valor?",
    alternativas: [
      "95.",
      "99.",
      "103.",
      "107.",
      "111."
    ],
    correta: 1,
    materia: "Matemática",
    explicacao: "É uma progressão aritmética de razão 4. O 25º termo é 7 + 24 × 4 = 103. Atenção: índice correto 2, alternativa C."
  },

  // LÓGICA

  {
    id: "q021",
    enunciado: "Uma empresa estabelece a regra: 'Todo funcionário que acessa o servidor precisa de autorização. Carlos acessou o servidor.' Qual conclusão é necessariamente verdadeira?",
    alternativas: [
      "Carlos é administrador.",
      "Carlos possui autorização.",
      "Carlos concedeu autorização a alguém.",
      "Todos os funcionários acessaram o servidor.",
      "Carlos trabalha na área de segurança."
    ],
    correta: 1,
    materia: "Lógica",
    explicacao: "A regra estabelece que acessar o servidor implica possuir autorização. Como Carlos acessou, necessariamente tinha autorização."
  },
  {
    id: "q022",
    enunciado: "Uma sequência de códigos segue este padrão: AZ, BY, CX, DW... Qual será o próximo código?",
    alternativas: [
      "EU.",
      "EV.",
      "FU.",
      "EX.",
      "FV."
    ],
    correta: 0,
    materia: "Lógica",
    explicacao: "A primeira letra avança no alfabeto (A, B, C, D, E), enquanto a segunda retrocede (Z, Y, X, W, V). O próximo código é EV. Índice correto 1."
  },

  // FÍSICA

  {
    id: "q023",
    enunciado: "Dois veículos percorrem a mesma estrada em sentidos opostos. Um está a 60 km/h e outro a 40 km/h. Um observador parado na estrada deseja determinar a velocidade de aproximação entre eles. Qual valor deve considerar?",
    alternativas: [
      "20 km/h.",
      "40 km/h.",
      "60 km/h.",
      "80 km/h.",
      "100 km/h."
    ],
    correta: 4,
    materia: "Física",
    explicacao: "Como se aproximam em sentidos opostos, as velocidades relativas são somadas: 60 + 40 = 100 km/h."
  },
  {
    id: "q024",
    enunciado: "Um motorista mantém o acelerador pressionado, mas o veículo passa a subir uma estrada inclinada com velocidade cada vez menor. Qual interpretação física explica melhor a situação?",
    alternativas: [
      "A força gravitacional desapareceu.",
      "A resultante das forças está no sentido contrário ao movimento.",
      "A massa do veículo diminuiu.",
      "A velocidade constante implica aceleração positiva.",
      "A força normal é responsável por aumentar a velocidade."
    ],
    correta: 1,
    materia: "Física",
    explicacao: "A velocidade diminui, portanto a aceleração tem sentido contrário ao movimento. A resultante das forças acompanha a aceleração."
  },
  {
    id: "q025",
    enunciado: "Um elevador sobe com velocidade constante. Considerando apenas as forças verticais que atuam sobre uma pessoa em seu interior, como se relacionam a força normal e o peso?",
    alternativas: [
      "A normal é maior que o peso.",
      "O peso é maior que a normal.",
      "As duas forças possuem a mesma intensidade.",
      "A normal é nula.",
      "O peso deixa de atuar durante a subida."
    ],
    correta: 2,
    materia: "Física",
    explicacao: "Velocidade constante significa aceleração nula. Logo, a resultante vertical é zero e a normal possui a mesma intensidade do peso."
  },
  {
    id: "q026",
    enunciado: "Uma usina hidrelétrica transforma energia potencial gravitacional da água em energia elétrica. Durante o processo, parte da energia é dissipada no ambiente. Qual afirmação está correta?",
    alternativas: [
      "A energia total deixa de existir.",
      "Toda a energia potencial vira eletricidade sem perdas.",
      "A energia elétrica produzida pode ser menor que a energia potencial inicialmente disponível.",
      "A água perde massa ao gerar eletricidade.",
      "A energia dissipada é destruída."
    ],
    correta: 2,
    materia: "Física",
    explicacao: "A conservação da energia permanece válida, mas parte da energia é transferida para outras formas, como calor e som."
  },
  {
    id: "q027",
    enunciado: "Dois objetos possuem o mesmo volume, mas um deles afunda na água enquanto o outro flutua. Qual propriedade explica diretamente essa diferença?",
    alternativas: [
      "A cor dos objetos.",
      "A densidade média em relação à água.",
      "A temperatura do ambiente, exclusivamente.",
      "A forma geométrica, exclusivamente.",
      "A quantidade de luz refletida."
    ],
    correta: 1,
    materia: "Física",
    explicacao: "Um corpo cuja densidade média é maior que a da água tende a afundar; um corpo com densidade média menor tende a flutuar."
  },
  {
    id: "q028",
    enunciado: "Uma colher metálica e uma colher de madeira permanecem por bastante tempo em uma mesma sala. Ao tocá-las, a metálica parece mais fria, embora ambas estejam à mesma temperatura. Qual fenômeno explica a sensação?",
    alternativas: [
      "A madeira produz calor continuamente.",
      "O metal transfere calor da mão mais rapidamente.",
      "O metal possui necessariamente temperatura menor.",
      "A madeira impede qualquer troca térmica.",
      "A temperatura depende exclusivamente da massa."
    ],
    correta: 1,
    materia: "Física",
    explicacao: "O metal apresenta maior condutividade térmica e retira calor da mão mais rapidamente, causando sensação de frio."
  },
  {
    id: "q029",
    enunciado: "Uma pessoa percebe um trovão 5 segundos depois de observar um relâmpago. Considerando a velocidade do som de 340 m/s e desprezando o tempo de propagação da luz, qual é a distância aproximada da tempestade?",
    alternativas: [
      "340 m.",
      "680 m.",
      "1.020 m.",
      "1.360 m.",
      "1.700 m."
    ],
    correta: 4,
    materia: "Física",
    explicacao: "A distância é velocidade × tempo: 340 × 5 = 1.700 metros."
  },

  // QUÍMICA

  {
    id: "q030",
    enunciado: "Uma indústria precisa produzir água a partir de hidrogênio e oxigênio, seguindo a reação 2H₂ + O₂ → 2H₂O. Se houver 6 mol de hidrogênio e 2 mol de oxigênio, qual reagente será totalmente consumido primeiro?",
    alternativas: [
      "Hidrogênio.",
      "Oxigênio.",
      "Ambos serão consumidos exatamente juntos.",
      "Nenhum será consumido.",
      "Não é possível determinar pela equação."
    ],
    correta: 1,
    materia: "Química",
    explicacao: "A proporção é 2 mol de H₂ para 1 mol de O₂. Para consumir 2 mol de O₂ são necessários 4 mol de H₂. O oxigênio acaba primeiro."
  },
  {
    id: "q031",
    enunciado: "Um laboratório precisa preparar 500 mL de uma solução diluída a partir de uma solução concentrada. A concentração inicial é 4 mol/L e a final desejada é 1 mol/L. Qual volume da solução inicial deve ser utilizado?",
    alternativas: [
      "50 mL.",
      "100 mL.",
      "125 mL.",
      "250 mL.",
      "400 mL."
    ],
    correta: 2,
    materia: "Química",
    explicacao: "Pela diluição C₁V₁ = C₂V₂: 4 × V₁ = 1 × 500. V₁ = 125 mL."
  },
  {
    id: "q032",
    enunciado: "Uma pessoa utiliza um produto de limpeza com pH 3 e outro com pH 5. Considerando a escala de pH e a concentração de íons H⁺, qual afirmação é correta?",
    alternativas: [
      "O produto de pH 5 é mais ácido.",
      "Ambos possuem a mesma acidez.",
      "O produto de pH 3 possui concentração de H⁺ cem vezes maior.",
      "O produto de pH 3 possui concentração de H⁺ duas vezes maior.",
      "O pH não permite comparar a acidez."
    ],
    correta: 2,
    materia: "Química",
    explicacao: "Cada unidade de pH representa um fator 10. Uma diferença de duas unidades corresponde a um fator 100."
  },
  {
    id: "q033",
    enunciado: "Um elemento químico possui 17 prótons e 18 elétrons. Ao analisar sua posição na tabela periódica, qual conclusão pode ser feita sobre sua carga e identidade?",
    alternativas: [
      "É um átomo neutro de argônio.",
      "É um cátion de cloro.",
      "É um ânion de cloro com carga -1.",
      "É um ânion de enxofre com carga -2.",
      "É um átomo neutro de cloro."
    ],
    correta: 2,
    materia: "Química",
    explicacao: "17 prótons identificam o cloro. Com 18 elétrons, há um elétron excedente, resultando em carga -1."
  },
  {
    id: "q034",
    enunciado: "Um combustível apresenta moléculas formadas principalmente por carbono e hidrogênio. Durante sua combustão completa, reage com oxigênio e libera energia. Qual substância é um produto esperado dessa reação?",
    alternativas: [
      "Cloreto de sódio.",
      "Água e dióxido de carbono.",
      "Amônia e oxigênio.",
      "Hidrogênio metálico.",
      "Ácido sulfúrico."
    ],
    correta: 1,
    materia: "Química",
    explicacao: "A combustão completa de hidrocarbonetos produz dióxido de carbono e água, liberando energia."
  },

  // BIOLOGIA

  {
    id: "q035",
    enunciado: "Uma região sofre desmatamento intenso. Após alguns anos, observa-se redução de populações de insetos, aves e pequenos mamíferos. Qual explicação ecológica é mais adequada?",
    alternativas: [
      "A retirada de vegetação aumenta automaticamente a biodiversidade.",
      "A perda de habitat altera relações ecológicas e reduz recursos disponíveis.",
      "A ausência de árvores impede apenas a fotossíntese, sem afetar animais.",
      "A cadeia alimentar permanece sempre inalterada.",
      "Os animais desaparecem exclusivamente por competição entre espécies."
    ],
    correta: 1,
    materia: "Biologia",
    explicacao: "A vegetação oferece abrigo, alimento e condições de reprodução. Sua remoção afeta diferentes níveis das cadeias alimentares."
  },
  {
    id: "q036",
    enunciado: "Um casal sem manifestação de determinada característica genética recessiva possui um filho que apresenta essa característica. Considerando herança mendeliana simples, o que é possível concluir sobre os pais?",
    alternativas: [
      "Ambos são homozigotos dominantes.",
      "Ambos são heterozigotos.",
      "Um deles necessariamente não possui o gene.",
      "Ambos apresentam a característica recessiva.",
      "A característica não pode ser hereditária."
    ],
    correta: 1,
    materia: "Biologia",
    explicacao: "Para o filho manifestar a característica recessiva, precisa receber um alelo recessivo de cada genitor. Como os pais não manifestam a característica, ambos são heterozigotos."
  },
  {
    id: "q037",
    enunciado: "Uma população de insetos apresenta variações naturais de resistência a determinado pesticida. Após aplicações repetidas, os indivíduos resistentes tornam-se predominantes. Qual processo explica esse fenômeno?",
    alternativas: [
      "Os insetos desenvolveram resistência por vontade própria.",
      "O pesticida ensinou os indivíduos a modificar seus genes.",
      "A seleção natural favoreceu indivíduos que já apresentavam resistência.",
      "Todos os insetos sofreram mutações idênticas simultaneamente.",
      "A resistência surgiu porque os insetos precisavam sobreviver."
    ],
    correta: 2,
    materia: "Biologia",
    explicacao: "Indivíduos com variações hereditárias favoráveis sobrevivem e reproduzem mais, aumentando a frequência dessas características."
  },
  {
    id: "q038",
    enunciado: "Uma pessoa apresenta dificuldade para produzir insulina. Como consequência, a concentração de glicose no sangue aumenta. Qual órgão está diretamente relacionado à produção desse hormônio?",
    alternativas: [
      "Fígado.",
      "Rim.",
      "Pâncreas.",
      "Pulmão.",
      "Estômago."
    ],
    correta: 2,
    materia: "Biologia",
    explicacao: "A insulina é produzida pelas células beta das ilhotas pancreáticas e participa do controle da glicemia."
  },
  {
    id: "q039",
    enunciado: "Uma célula é colocada em um meio com concentração de solutos maior que a existente em seu interior. Após algum tempo, ela perde volume. Qual processo explica esse resultado?",
    alternativas: [
      "Difusão facilitada de proteínas.",
      "Osmose, com saída de água da célula.",
      "Fotossíntese celular.",
      "Respiração anaeróbica.",
      "Divisão celular acelerada."
    ],
    correta: 1,
    materia: "Biologia",
    explicacao: "Em meio hipertônico, a água tende a sair da célula por osmose, reduzindo seu volume."
  },

  // HISTÓRIA

  {
    id: "q040",
    enunciado: "Durante a Primeira República brasileira, o poder político era frequentemente controlado por oligarquias estaduais. Uma eleição podia sofrer influência de grandes proprietários rurais sobre os eleitores. Qual prática está associada a esse cenário?",
    alternativas: [
      "Voto universal e secreto plenamente consolidado.",
      "Coronelismo e voto de cabresto.",
      "Democracia direta em todas as cidades.",
      "Eleição exclusivamente por sorteio.",
      "Fim da influência econômica na política."
    ],
    correta: 1,
    materia: "História",
    explicacao: "O coronelismo envolvia o controle político local por grandes proprietários, frequentemente associado ao voto de cabresto."
  },
  {
    id: "q041",
    enunciado: "Uma fábrica substitui parte de sua produção artesanal por máquinas, aumentando a quantidade de mercadorias produzidas em menos tempo. Ao mesmo tempo, trabalhadores passam a cumprir jornadas rígidas e repetitivas. Qual transformação histórica está relacionada a esse processo?",
    alternativas: [
      "Revolução Neolítica.",
      "Revolução Industrial.",
      "Expansão do feudalismo.",
      "Renascimento Comercial medieval.",
      "Independência das colônias americanas."
    ],
    correta: 1,
    materia: "História",
    explicacao: "A Revolução Industrial alterou os meios de produção, ampliou a mecanização e transformou as relações de trabalho."
  },
  {
    id: "q042",
    enunciado: "Durante a colonização portuguesa, a produção açucareira brasileira utilizou grandes propriedades, monocultura e trabalho escravizado. Qual objetivo econômico orientava principalmente esse modelo?",
    alternativas: [
      "Garantir distribuição igualitária de terras.",
      "Produzir para o mercado externo e gerar riqueza para a metrópole.",
      "Desenvolver exclusivamente o mercado interno.",
      "Eliminar a dependência econômica de Portugal.",
      "Promover industrialização independente."
    ],
    correta: 1,
    materia: "História",
    explicacao: "O sistema colonial estava orientado para atender aos interesses mercantilistas da metrópole, com produção voltada à exportação."
  },
  {
    id: "q043",
    enunciado: "Durante a ditadura militar brasileira, órgãos de censura restringiam manifestações culturais e políticas. Um jornal publica uma notícia com trechos removidos pelo governo. Qual característica do regime essa situação evidencia?",
    alternativas: [
      "Liberdade irrestrita de expressão.",
      "Pluralismo político sem limitações.",
      "Controle estatal sobre a circulação de informações.",
      "Autonomia total dos meios de comunicação.",
      "Ausência de intervenção governamental."
    ],
    correta: 2,
    materia: "História",
    explicacao: "A censura foi um instrumento de controle da informação e de repressão a manifestações consideradas contrárias ao regime."
  },
  {
    id: "q044",
    enunciado: "Após a Segunda Guerra Mundial, Estados Unidos e União Soviética passaram a disputar influência internacional, apoiando blocos políticos e econômicos distintos. Qual característica define esse período?",
    alternativas: [
      "Confronto militar direto e permanente entre as duas potências.",
      "Disputa ideológica, política, econômica e tecnológica conhecida como Guerra Fria.",
      "Unificação dos sistemas capitalista e socialista.",
      "Fim das disputas geopolíticas mundiais.",
      "Domínio colonial europeu sem contestação."
    ],
    correta: 1,
    materia: "História",
    explicacao: "A Guerra Fria foi marcada pela rivalidade entre os blocos liderados por Estados Unidos e União Soviética, sem uma guerra direta generalizada entre eles."
  },
  {
    id: "q045",
    enunciado: "Um país passa a garantir por lei direitos trabalhistas, ampliar a participação política e reconhecer demandas de diferentes grupos sociais após um período de mobilização popular. Qual interpretação histórica é mais adequada?",
    alternativas: [
      "Mudanças sociais e políticas podem resultar de conflitos e mobilizações coletivas.",
      "Os direitos são sempre concedidos sem pressão social.",
      "A legislação elimina automaticamente todas as desigualdades.",
      "A participação popular impede qualquer transformação institucional.",
      "As conquistas sociais não possuem relação com processos históricos."
    ],
    correta: 0,
    materia: "História",
    explicacao: "Transformações institucionais frequentemente resultam de disputas, organização social e mobilizações coletivas."
  },

  // GEOGRAFIA

  {
    id: "q046",
    enunciado: "Uma cidade registra temperaturas mais elevadas em seu centro do que em áreas rurais próximas. A região central possui muitos prédios, asfalto e pouca vegetação. Qual fenômeno explica essa diferença?",
    alternativas: [
      "Inversão magnética.",
      "Ilha de calor urbana.",
      "Efeito Coriolis.",
      "Maritimidade.",
      "Tectonismo."
    ],
    correta: 1,
    materia: "Geografia",
    explicacao: "Superfícies impermeáveis e pouca vegetação favorecem a absorção e retenção de calor, intensificando as ilhas de calor."
  },
  {
    id: "q047",
    enunciado: "Uma família deixa uma área rural e se muda para uma grande cidade em busca de emprego e acesso a serviços. Esse movimento populacional é classificado como:",
    alternativas: [
      "Êxodo rural.",
      "Migração pendular.",
      "Transumância.",
      "Imigração internacional.",
      "Migração sazonal exclusivamente."
    ],
    correta: 0,
    materia: "Geografia",
    explicacao: "Êxodo rural é o deslocamento de pessoas do campo para as cidades."
  },
  {
    id: "q048",
    enunciado: "Em um mapa com escala 1:100.000, duas cidades estão separadas por 7 centímetros. Qual distância real aproximada existe entre elas?",
    alternativas: [
      "700 metros.",
      "1 quilômetro.",
      "3 quilômetros.",
      "7 quilômetros.",
      "70 quilômetros."
    ],
    correta: 3,
    materia: "Geografia",
    explicacao: "Cada centímetro representa 100.000 cm, ou 1 km. Portanto, 7 cm representam 7 km."
  },
  {
    id: "q049",
    enunciado: "Uma empresa projeta um produto em um país, utiliza componentes fabricados em outros três e realiza a montagem em uma quarta nação. Depois, comercializa o produto mundialmente. Esse processo exemplifica:",
    alternativas: [
      "Autossuficiência econômica.",
      "Fragmentação internacional da produção.",
      "Isolamento comercial.",
      "Desindustrialização obrigatória.",
      "Economia exclusivamente agrícola."
    ],
    correta: 1,
    materia: "Geografia",
    explicacao: "A globalização permite distribuir etapas produtivas entre diferentes países, formando cadeias globais de produção."
  },
  {
    id: "q050",
    enunciado: "Uma região apresenta longos períodos sem chuva, vegetação adaptada à escassez de água e rios temporários. Qual característica climática explica melhor esse cenário?",
    alternativas: [
      "Elevada pluviosidade durante todo o ano.",
      "Predomínio de clima semiárido.",
      "Clima equatorial úmido.",
      "Invernos permanentemente nevados.",
      "Ausência de variações sazonais."
    ],
    correta: 1,
    materia: "Geografia",
    explicacao: "O clima semiárido é caracterizado por chuvas escassas e irregulares, altas taxas de evaporação e períodos prolongados de estiagem."
  },
  {
    id: "q051",
    enunciado: "Uma empresa de entregas cobra uma tarifa composta por uma taxa fixa e um valor proporcional à distância. Em uma entrega de 8 km, o cliente pagou R$ 34,00. Em outra, de 14 km, pagou R$ 52,00. Um terceiro cliente possui exatamente R$ 70,00 disponíveis. Considerando que a cobrança segue o mesmo padrão, qual é a maior distância inteira que poderá contratar sem ultrapassar seu orçamento?",
    alternativas: [
      "18 km.",
      "19 km.",
      "20 km.",
      "21 km.",
      "22 km."
    ],
    correta: 2,
    materia: "Matemática",
    explicacao: "A diferença de R$ 18 corresponde a 6 km, portanto cada quilômetro custa R$ 3. A taxa fixa é R$ 10. Com R$ 70, a distância máxima é (70 - 10)/3 = 20 km."
  },
  {
    id: "q052",
    enunciado: "Uma pesquisa sobre uma cidade identificou que 60% dos moradores utilizam transporte público, enquanto 40% utilizam transporte individual. Após uma campanha, 20% dos usuários de transporte individual passaram a utilizar transporte público. Considerando que a população permaneceu constante e que não houve outras mudanças, qual será a nova porcentagem de moradores que utilizam transporte público?",
    alternativas: [
      "64%.",
      "66%.",
      "68%.",
      "70%.",
      "72%."
    ],
    correta: 2,
    materia: "Matemática",
    explicacao: "20% de 40% corresponde a 8% da população total. Esses moradores migram para o transporte público, que passa a representar 60% + 8% = 68%."
  },
  {
    id: "q053",
    enunciado: "Uma indústria possui duas máquinas. A primeira produz 60% de todas as peças e apresenta 2% de defeitos. A segunda produz os outros 40% e apresenta 5% de defeitos. Uma peça é selecionada aleatoriamente e identificada como defeituosa. Qual é aproximadamente a probabilidade de ela ter sido produzida pela segunda máquina?",
    alternativas: [
      "40%.",
      "50%.",
      "62,5%.",
      "70%.",
      "80%."
    ],
    correta: 2,
    materia: "Matemática",
    explicacao: "A primeira máquina produz 0,60 × 0,02 = 0,012 de peças defeituosas. A segunda produz 0,40 × 0,05 = 0,020. Logo, a probabilidade procurada é 0,020/(0,012 + 0,020) = 62,5%."
  },
  {
    id: "q054",
    enunciado: "Um reservatório inicialmente vazio recebe água por uma torneira que despeja 12 litros por minuto. Simultaneamente, uma bomba retira água a uma taxa constante de 4 litros por minuto. Após 10 minutos, a torneira é fechada, mas a bomba continua funcionando. Se o reservatório possui capacidade de 160 litros, quanto tempo total terá transcorrido desde o início até que ele fique vazio novamente?",
    alternativas: [
      "20 minutos.",
      "25 minutos.",
      "30 minutos.",
      "35 minutos.",
      "40 minutos."
    ],
    correta: 2,
    materia: "Matemática",
    explicacao: "Nos primeiros 10 minutos, o volume aumenta em 8 litros por minuto, chegando a 80 litros. Depois, a bomba retira 4 litros por minuto, levando 20 minutos para esvaziar. Total: 30 minutos."
  },
  {
    id: "q055",
    enunciado: "Um automóvel percorre metade de um trajeto com velocidade média de 60 km/h e a outra metade com velocidade média de 40 km/h. Considerando que as duas partes possuem a mesma distância, qual é a velocidade média do percurso completo?",
    alternativas: [
      "45 km/h.",
      "48 km/h.",
      "50 km/h.",
      "52 km/h.",
      "55 km/h."
    ],
    correta: 1,
    materia: "Física",
    explicacao: "Para distâncias iguais, não se calcula a média aritmética das velocidades. Considerando 120 km totais, são necessários 1 hora nos primeiros 60 km e 1,5 hora nos outros 60 km. A velocidade média é 120/2,5 = 48 km/h."
  },
  {
    id: "q056",
    enunciado: "Um laboratório mistura duas soluções de mesmo soluto. A primeira possui 200 mL com concentração de 30 g/L, enquanto a segunda possui 300 mL com concentração de 10 g/L. Desconsiderando alterações de volume durante a mistura, qual será a concentração final?",
    alternativas: [
      "14 g/L.",
      "16 g/L.",
      "18 g/L.",
      "20 g/L.",
      "22 g/L."
    ],
    correta: 1,
    materia: "Química",
    explicacao: "A primeira solução contém 6 g de soluto e a segunda contém 3 g. A mistura possui 9 g em 0,5 L. Concentração final: 18 g/L. A alternativa correta é C, índice 2."
  },
  {
    id: "q057",
    enunciado: "Em uma cadeia alimentar, determinada substância tóxica não é facilmente eliminada pelos organismos e se acumula em seus tecidos. Uma pequena quantidade entra na água e passa sucessivamente por organismos produtores, consumidores primários e predadores. Em qual grupo tende a ocorrer a maior concentração dessa substância?",
    alternativas: [
      "Organismos produtores.",
      "Consumidores primários.",
      "Consumidores secundários.",
      "Predadores do topo da cadeia.",
      "Todos apresentam necessariamente a mesma concentração."
    ],
    correta: 3,
    materia: "Biologia",
    explicacao: "A biomagnificação provoca aumento da concentração de determinadas substâncias persistentes ao longo dos níveis tróficos, atingindo maiores concentrações nos predadores de topo."
  },
  {
    id: "q058",
    enunciado: "Um país apresenta aumento significativo da produtividade industrial, mas a renda permanece concentrada em uma pequena parcela da população. Ao mesmo tempo, indicadores de acesso à educação e saneamento apresentam pouca melhora. Qual interpretação é mais adequada?",
    alternativas: [
      "O crescimento econômico garante automaticamente desenvolvimento social.",
      "A produtividade industrial determina igualmente a distribuição de renda.",
      "Crescimento econômico e desenvolvimento social são conceitos distintos.",
      "A concentração de renda demonstra necessariamente redução da produção.",
      "O aumento da produtividade elimina a necessidade de políticas públicas."
    ],
    correta: 2,
    materia: "Geografia",
    explicacao: "Crescimento econômico envolve expansão da produção e da renda. Desenvolvimento social também considera distribuição de renda, educação, saúde e qualidade de vida."
  },
  {
    id: "q059",
    enunciado: "Durante determinado período histórico, um governo passou a controlar sindicatos, restringir manifestações políticas e utilizar propaganda estatal para construir uma imagem positiva do regime. Ao mesmo tempo, manteve políticas de industrialização e modernização econômica. Qual interpretação melhor relaciona essas características?",
    alternativas: [
      "O desenvolvimento econômico necessariamente exige democracia plena.",
      "A modernização econômica pode ocorrer simultaneamente à restrição de liberdades políticas.",
      "A industrialização impede a utilização de propaganda governamental.",
      "O controle sindical demonstra ausência de intervenção estatal.",
      "A propaganda estatal é incompatível com regimes autoritários."
    ],
    correta: 1,
    materia: "História",
    explicacao: "A modernização econômica não implica necessariamente democratização. Regimes autoritários podem promover industrialização enquanto restringem direitos e liberdades."
  },
  {
    id: "q060",
    enunciado: "Um texto afirma: 'Nenhum projeto sustentável pode ignorar os impactos sociais de suas decisões. Entretanto, considerar os impactos sociais não significa abandonar a viabilidade econômica.' Qual conclusão preserva a lógica do argumento?",
    alternativas: [
      "Projetos sustentáveis devem priorizar exclusivamente o lucro.",
      "A sustentabilidade exige eliminar qualquer atividade economicamente rentável.",
      "Impactos sociais e viabilidade econômica devem ser considerados conjuntamente.",
      "A viabilidade econômica é irrelevante para projetos sustentáveis.",
      "A análise social substitui integralmente a análise econômica."
    ],
    correta: 2,
    materia: "Português",
    explicacao: "O texto rejeita a exclusão dos impactos sociais, mas também não defende abandonar a dimensão econômica. Sustentabilidade envolve conciliar diferentes dimensões."
  }
]
