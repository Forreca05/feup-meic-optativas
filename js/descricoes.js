// Descrições em linguagem normal, escritas a partir do programa e da avaliação das fichas de 2025/26.
// texto: o que se faz em concreto. leic: [cadeira da LEIC, o que têm em comum]. sim / nao: para quem é e para quem não é.
// As comparações com a LEIC são uma leitura dos programas, não são oficiais. Corrige à vontade.
const LEIC = {
  FSC: "Fundamentos de Sistemas Computacionais", AC: "Arquitetura de Computadores", SO: "Sistemas Operativos", LC: "Laboratório de Computadores",
  P: "Programação", AED: "Algoritmos e Estruturas de Dados", DA: "Desenho de Algoritmos", PFL: "Programação Funcional e em Lógica", C: "Compiladores",
  CPD: "Computação Paralela e Distribuída", RC: "Redes de Computadores", FSI: "Fundamentos de Segurança Informática",
  BD: "Bases de Dados", LTW: "Linguagens e Tecnologias Web", LBAW: "Laboratório de Bases de Dados e Aplicações Web",
  LDTS: "Laboratório de Desenho e Teste de Software", ES: "Engenharia de Software", IPC: "Interação Pessoa-Computador",
  CG: "Computação Gráfica", IA: "Inteligência Artificial", ME: "Métodos Estatísticos", MD: "Matemática Discreta", TC: "Teoria da Computação"
};
const DESCRICOES = {
  LGP: {
    texto: "É gerir um projeto de software em equipa do princípio ao fim: dividir o trabalho, estimar esforço, fazer o calendário, controlar o risco e apresentar o resultado. O programa trata mais de pessoas, prazos e comunicação do que de código, e o projeto vale 90% da nota.",
    leic: [["ES", "trabalho em equipa com processo e entregas, aqui com muito mais gestão"]],
    sim: "gostas de coordenar, apresentar e ver um produto a nascer.", nao: "querias um semestre só técnico. Esta é obrigatória, por isso conta com ela na carga de trabalho."
  },
  GEE: {
    texto: "Uma visão geral de como funciona uma empresa: finanças, marketing, operações e estratégia. A última parte é sobre passar de uma ideia a um negócio, com modelo de negócio e proposta de valor. Aprende-se a discutir casos e a fazer um trabalho.",
    leic: [],
    sim: "pensas em ter um negócio teu ou queres perceber o lado de quem decide.", nao: "não gostas de discutir em aula: a participação vale 30%."
  },
  MK: {
    texto: "Perceber um mercado e decidir a quem vender, com que mensagem e por que canais. O trabalho central é um plano de marketing, e o programa inclui marketing digital e o impacto da IA.",
    leic: [["IPC", "partir das pessoas e do que elas precisam, mas para vender e não para desenhar interfaces"]],
    sim: "gostas de produto, comunicação e de perceber como as pessoas decidem.", nao: "detestas escrever relatórios: o trabalho escrito vale 60%."
  },
  O: {
    texto: "Pegar num problema de decisão, como planear produção ou distribuir recursos, escrevê-lo como um modelo matemático e deixar um solver encontrar a melhor solução. Dás programação linear, Simplex, dualidade e programação inteira com Branch and Bound, e usas Excel Solver e CPLEX.",
    leic: [["DA", "a parte de programação linear e inteira, agora com calma e com solvers a sério"], ["MD", "raciocínio matemático aplicado a problemas concretos"]],
    sim: "queres cumprir a vaga de Gestão com a opção mais próxima de matemática e algoritmos.", nao: "não gostas de modelar no papel: o exame vale 50% e programa-se pouco."
  },
  ASMA: {
    texto: "Programar vários agentes que decidem sozinhos e têm de cooperar, negociar ou competir. Serve para construir sistemas distribuídos inteligentes e para simular fenómenos complexos. Dás arquiteturas de agentes, como BDI e reativos, e usas SPADE, JADE e Gymnasium.",
    leic: [["IA", "continua a ideia de agente, agora com muitos ao mesmo tempo"], ["CPD", "componentes independentes que comunicam por mensagens"]],
    sim: "gostaste de IA e achas graça a simulações e comportamento emergente.", nao: "procuravas machine learning com datasets: aqui o foco são os agentes e a interação entre eles."
  },
  CAC: {
    texto: "O que fazer quando os dados não são uma tabela certinha: texto, redes sociais, séries temporais, dados com localização e sistemas de recomendação. Trabalha-se em R ou Python, com um projeto e a discussão de um artigo científico.",
    leic: [["IA", "a parte de aprendizagem automática, aplicada a dados mais difíceis"], ["ME", "avaliar resultados com rigor estatístico"]],
    sim: "já te sentes à vontade com o básico de machine learning e queres variedade.", nao: "procuras profundidade num só tema: passa por muitos em pouco tempo."
  },
  PLN: {
    texto: "Como se ensina um computador a lidar com linguagem. Começa em expressões regulares e n-grams, passa por classificação de texto e embeddings, e chega às redes neuronais, à attention e aos Transformers que estão por trás dos LLMs. Os trabalhos práticos valem 60%.",
    leic: [["IA", "usa aprendizagem automática e redes neuronais como ponto de partida"], ["TC", "expressões regulares e linguagem como objeto formal, só no início"], ["ME", "probabilidades nos modelos de linguagem"]],
    sim: "queres perceber por dentro como funcionam os LLMs, em vez de só chamares uma API.", nao: "não te interessa treinar e avaliar modelos."
  },
  ASSO: {
    texto: "Como organizar um sistema grande para que não se torne impossível de mexer. Estudas padrões de desenho e de arquitetura, comparas alternativas para o mesmo problema e aprendes a justificar decisões. É mais desenhar e argumentar do que programar sem parar.",
    leic: [["LDTS", "os padrões de desenho e a refatoração, subidos ao nível do sistema inteiro"], ["ES", "decisões de arquitetura num projeto de software"]],
    sim: "gostaste dos padrões em LDTS e queres saber estruturar sistemas maiores.", nao: "te aborrece discutir soluções sem uma única resposta certa."
  },
  ER: {
    texto: "Descobrir o que o software deve fazer antes de alguém o programar. Aprendes a entrevistar, fazer workshops, escrever objetivos e cenários, negociar conflitos, validar e gerir mudanças. Não há exame nem programação no programa: é análise, escrita e apresentação.",
    leic: [["ES", "a parte de requisitos e user stories, agora como cadeira inteira"], ["IPC", "perceber utilizadores e contexto antes de desenhar"]],
    sim: "te vês em produto ou análise, ou gostas de falar com clientes.", nao: "queres escrever código."
  },
  MFS: {
    texto: "Provar matematicamente que um programa está certo, em vez de só o testar. Em TLA+ descreves um sistema concorrente e a ferramenta explora os estados possíveis à procura de erros. Em Dafny escreves código com contratos e o verificador confirma que são cumpridos. O contexto são sistemas em que falhar é grave.",
    leic: [["TC", "modelar sistemas como máquinas de estados"], ["MD", "lógica e demonstrações, agora aplicadas a código"], ["PFL", "pensar em propriedades e não em passos"], ["SO", "os problemas de concorrência que aqui se conseguem apanhar com ferramentas"]],
    sim: "gostas de lógica e de ter a certeza de que uma coisa está certa.", nao: "te irrita formalismo ou ter uma ferramenta a recusar o teu código."
  },
  CPM: {
    texto: "Construir aplicações móveis em Android Studio: o que muda por ser um telemóvel, como guardar dados localmente, falar com serviços remotos e continuar a funcionar sem rede. A nota vem sobretudo dos trabalhos (60%).",
    leic: [["ES", "desenvolver uma aplicação em equipa"], ["LTW", "ligar uma interface a um servidor, noutra plataforma"], ["IPC", "adaptar a interface ao dispositivo"]],
    sim: "queres acabar o semestre com apps feitas para mostrar.", nao: "o desenvolvimento de aplicações já não te traz nada de novo."
  },
  EDAA: {
    texto: "A continuação de algoritmos para quando os clássicos não chegam: árvores B e kd-trees, problemas geométricos, algoritmos aleatorizados e paralelos, e soluções aproximadas para problemas demasiado difíceis de resolver ao certo. Escolhes a linguagem e não há exame.",
    leic: [["AED", "estruturas de dados mais avançadas"], ["DA", "técnicas novas e análise mais fina para problemas mais difíceis"]],
    sim: "gostaste de AED e DA ou de programação competitiva.", nao: "a análise de complexidade foi a parte que menos gostaste."
  },
  PLR: {
    texto: "Em vez de dizer ao computador como resolver, descreves as regras do problema e ele procura a solução: horários, puzzles, escalas, planeamento. Começas em Prolog e passas para programação com restrições, com SICStus, OR-Tools e CP Optimizer.",
    leic: [["PFL", "continua diretamente a parte de Prolog"], ["IA", "procura e problemas com restrições"], ["DA", "problemas combinatórios difíceis, atacados de outra maneira"]],
    sim: "gostaste de Prolog ou te divertes com puzzles de lógica.", nao: "sofreste com Prolog em PFL."
  },
  DDJD: {
    texto: "Fazer um jogo e perceber o motor por trás dele: gráficos, física, lógica, inteligência artificial e geração procedimental. Passa também por game design, som e níveis, mas o foco é a programação. A parte laboratorial vale 85%.",
    leic: [["CG", "os gráficos, agora dentro de um motor de jogo"], ["LC", "o gozo de fazer um jogo que reage em tempo real, com ferramentas de mais alto nível"], ["LDTS", "estruturar o código de um jogo"]],
    sim: "queres um semestre muito prático e com um resultado divertido.", nao: "tens pouco tempo: um jogo acaba sempre por pedir mais."
  },
  SAM: {
    texto: "O que acontece a som e imagem entre a câmara e o teu ecrã: digitalizar, filtrar, comprimir e transmitir. Mexes em sinais com Matlab ou Python e percebes como funciona o streaming de vídeo e as normas que usa. Não há exame.",
    leic: [["RC", "transmitir em rede, aplicado a áudio e vídeo"], ["CG", "cor e imagem, do lado do processamento"]],
    sim: "tens curiosidade por codecs, streaming e processamento de sinal.", nao: "esperavas criar conteúdo multimédia ou fazer frontend."
  },
  VC: {
    texto: "Tirar informação de imagens e vídeo: filtrar, separar objetos do fundo, extrair características, estimar movimento e profundidade. Usas OpenCV e há uma introdução a deep learning. Metade da nota é laboratório e metade é teste.",
    leic: [["CG", "o caminho inverso: da imagem para o mundo em vez do mundo para a imagem"], ["IA", "aprendizagem automática aplicada a imagens"]],
    sim: "queres IA com resultados que se veem no ecrã.", nao: "foges de álgebra linear e geometria."
  },
  CPA: {
    texto: "Espremer desempenho do hardware. Medes o efeito da cache, descobres onde o programa perde tempo e paralelizas em C ou C++ com OpenMP, MPI e GPUs em CUDA ou SYCL. É das cadeiras em que a arquitetura da máquina mais conta para o código que escreves.",
    leic: [["CPD", "a continuação direta: mais modelos, mais GPU e mais análise de desempenho"], ["AC", "cache, processadores superescalares e memória, vistos pelo lado de quem programa"], ["SO", "concorrência, secções críticas e sincronização"], ["P", "programar em C e C++, agora a pensar no desempenho"], ["FSC", "a base de como a máquina executa instruções"]],
    sim: "gostas de low-level e de ver um programa ficar muito mais rápido.", nao: "não gostaste de CPD, ou preferes evitar exames: vale 50%."
  },
  GRS: {
    texto: "Tratar redes e servidores como código. Percebes como funciona a rede de uma organização, com routing, DNS, proxies e balanceamento de carga, e automatizas a configuração e a monitorização com APIs, templates, git e integração contínua. Entra também em redes definidas por software.",
    leic: [["RC", "a base de redes, agora à escala de uma organização"], ["SO", "serviços e virtualização"], ["ES", "integração contínua e repositórios, aplicados a infraestrutura"]],
    sim: "te interessa DevOps, cloud ou infraestrutura.", nao: "RC foi um suplício: aqui há bastante rede."
  },
  SETR: {
    texto: "Software que corre dentro de aparelhos e que tem de responder a tempo: não basta dar o resultado certo, tem de o dar antes do prazo. O programa vai da compilação, linkagem e debugging para estes sistemas ao tempo que o código demora mesmo a correr (ciclos, pipelines e caches) e a como escalonar tarefas concorrentes para nenhuma falhar o prazo, com um sistema operativo de tempo real quando faz sentido.",
    leic: [["SO", "o escalonamento e a concorrência são o centro, agora com prazos a cumprir"], ["AC", "pipelines e caches, para saber quanto tempo demora o código"], ["LC", "programar perto do hardware, embora a ficha fale mais de tempo do que de drivers"], ["FSC", "a base de como a máquina executa instruções"], ["C", "o que acontece na compilação e na linkagem"]],
    sim: "gostaste de SO e AC e queres perceber a máquina ao pormenor do tempo.", nao: "esperas passar o semestre a programar placas. A ficha dá 40% ao teste, 25% a trabalho de campo e 35% a trabalho escrito e apresentação, e não diz que hardware se usa. Pergunta ao docente ou a quem já fez."
  },
  GSAI: { texto: "Não foi lecionada em 2025/26 e a ficha não tem programa nem avaliação, por isso não dá para dizer o que se faz. Confirma se abre antes de contares com ela.", leic: [], sim: "", nao: "" },
  SR: {
    texto: "Atacar e defender redes. Escreves pacotes à mão em Scapy, fazes sniffing, spoofing e ataques man-in-the-middle, e depois montas as defesas: firewalls, VPNs, deteção de intrusões e protocolos como TLS e IPSec.",
    leic: [["FSI", "a parte de redes e de criptografia, com muito mais detalhe"], ["RC", "tens de conhecer bem os protocolos para os conseguires partir"]],
    sim: "gostaste dos labs de FSI e de RC.", nao: "queres evitar exames: vale 50%."
  },
  SSI: {
    texto: "Segurança vista de forma mais larga do que em SR: escrever código seguro, criptografia, segurança no sistema operativo, em sistemas distribuídos e na web. As aulas práticas passam por sistemas, redes e programação.",
    leic: [["FSI", "a continuação mais direta, com temas muito próximos"], ["SO", "permissões e segurança no sistema operativo"], ["LTW", "as falhas de segurança na web"]],
    sim: "queres uma base sólida de segurança para qualquer área.", nao: "procuras muita matéria nova depois de FSI: compara os dois programas primeiro."
  },
  BDNR: {
    texto: "Bases de dados para quando as tabelas SQL não encaixam: documentos em MongoDB, grafos em Neo4j, chave-valor em Redis e colunas em Cassandra. Percebes o que se ganha e o que se perde em cada uma, e cada grupo desenvolve um caso diferente.",
    leic: [["BD", "o mesmo problema de modelar dados, com outras regras"], ["LBAW", "escolher e montar os dados de uma aplicação"], ["CPD", "dados distribuídos e consistência"]],
    sim: "queres experimentar várias tecnologias usadas em backend.", nao: "preferes dominar uma só base de dados a fundo: vê TBD."
  },
  GSSI: {
    texto: "Como as empresas decidem que tecnologia usar e como a gerem: estratégia digital, comércio eletrónico, business intelligence, infraestrutura e questões éticas. É uma cadeira de discussão, apresentações e trabalho de grupo, sem exame.",
    leic: [],
    sim: "pensas em consultoria, gestão de TI ou liderança técnica.", nao: "queres prática técnica: aqui fala-se de tecnologia, não se constrói."
  },
  TBD: {
    texto: "O que se passa dentro de uma base de dados relacional: como guarda os dados, que índices usa, porque é que uma query é lenta e como a acelerar. Junta concorrência entre transações, recuperação e replicação, tudo em Oracle.",
    leic: [["BD", "a continuação direta: de escrever SQL para perceber como corre"], ["AED", "os índices são estruturas de dados em ação"], ["SO", "concorrência e acesso ao disco"]],
    sim: "gostas de SQL e de otimizar.", nao: "queres variedade de tecnologias: vê BDNR."
  }
};
