// Temas (largos, servem de filtro) e tópicos (o que se dá mesmo em cada cadeira).
// Tirados do programa e das ferramentas das fichas de 2025/26. Para acrescentar, basta editar aqui.
const TEMAS = {
  devops: "DevOps", redes: "Redes", seguranca: "Segurança", ia: "Inteligência artificial",
  texto: "Texto e linguagem", dados: "Ciência de dados", bd: "Bases de dados", engsw: "Engenharia de software",
  algoritmos: "Algoritmos", otimizacao: "Otimização", logica: "Lógica e verificação", paralelo: "Paralelismo e GPU",
  embutidos: "Sistemas embutidos", mobile: "Mobile", jogos: "Jogos", media: "Imagem, áudio e vídeo", negocio: "Negócio e gestão"
};
const TOPICOS = {
  LGP:  { temas: ["negocio", "engsw"], lista: ["Gestão de projetos", "Trabalho em equipa", "Planeamento", "Gestão de risco", "PERT e CPM", "Earned value"] },
  GEE:  { temas: ["negocio"], lista: ["Empreendedorismo", "Estratégia", "Modelo de negócio", "Gestão financeira", "Operações", "Proposta de valor"] },
  MK:   { temas: ["negocio"], lista: ["Plano de marketing", "Marketing digital", "Segmentação", "CRM", "Estudos de mercado"] },
  O:    { temas: ["otimizacao"], lista: ["Programação linear", "Programação inteira", "Solvers", "Simplex", "Branch and Bound", "Dualidade"] },
  ASMA: { temas: ["ia"], lista: ["Agentes inteligentes", "Sistemas multi-agente", "Simulação", "Agentes BDI", "Agentes reativos"] },
  CAC:  { temas: ["dados", "ia", "texto"], lista: ["Sistemas de recomendação", "Text mining", "Séries temporais", "Análise de redes sociais", "Dados espácio-temporais"] },
  PLN:  { temas: ["texto", "ia"], lista: ["Transformers", "Modelos de linguagem", "Embeddings", "Classificação de texto", "Attention", "Fine-tuning", "Tradução automática"] },
  ASSO: { temas: ["engsw"], lista: ["Padrões de desenho", "Padrões de arquitetura", "Refatoração", "Estilos arquiteturais", "Reutilização"] },
  ER:   { temas: ["engsw", "negocio"], lista: ["Elicitação de requisitos", "Casos de uso", "Priorização", "Negociação", "Validação", "Rastreabilidade"] },
  MFS:  { temas: ["logica", "engsw"], lista: ["Model checking", "Sistemas críticos", "Design by contract", "Lógica temporal", "Lógica de Hoare", "Tolerância a falhas"] },
  CPM:  { temas: ["mobile"], lista: ["Apps Android", "Armazenamento local", "Apps offline", "Serviços remotos", "Frameworks nativos e genéricos"] },
  EDAA: { temas: ["algoritmos", "otimizacao"], lista: ["Árvores B e kd-trees", "Heurísticas e aproximação", "Randomização", "Geometria computacional", "Algoritmos paralelos", "Análise amortizada"] },
  PLR:  { temas: ["logica", "otimizacao"], lista: ["Prolog", "Programação com restrições", "Problemas combinatórios", "Restrições globais", "Propagação"] },
  DDJD: { temas: ["jogos"], lista: ["Motor de jogo", "Game design", "Física e gráficos", "IA para jogos", "Geração procedimental", "Som"] },
  SAM:  { temas: ["media"], lista: ["Streaming de vídeo", "Compressão", "Processamento de imagem", "Processamento de áudio", "Normas MPEG"] },
  VC:   { temas: ["media", "ia"], lista: ["Processamento de imagem", "Deep learning", "Segmentação", "Extração de características", "Movimento", "Câmaras e 3D"] },
  CPA:  { temas: ["paralelo"], lista: ["GPUs com CUDA", "OpenMP", "MPI", "Memória partilhada e distribuída", "MapReduce", "Desempenho e cache"] },
  GRS:  { temas: ["devops", "redes"], lista: ["DevOps", "Automação de redes", "Integração contínua", "Monitorização", "SDN e NFV", "Balanceamento de carga", "Virtualização"] },
  SETR: { temas: ["embutidos"], lista: ["Tempo real", "Escalonamento", "RTOS", "Debugging em hardware", "Pipelines e caches"] },
  GSAI: { temas: ["seguranca"], lista: [] },
  SR:   { temas: ["seguranca", "redes"], lista: ["Pentesting", "Sniffing e spoofing", "Firewalls e VPNs", "Deteção de intrusões", "TLS e IPSec", "Malware e honeypots"] },
  SSI:  { temas: ["seguranca"], lista: ["Criptografia", "Programação segura", "Segurança web", "Segurança em SOs", "Sistemas distribuídos"] },
  BDNR: { temas: ["bd"], lista: ["NoSQL", "Teorema CAP", "Grafos, documentos e chave-valor", "Dados distribuídos", "ACID e BASE"] },
  GSSI: { temas: ["negocio"], lista: ["Transformação digital", "Business Intelligence", "Estratégia de TI", "Comércio eletrónico", "Ética"] },
  TBD:  { temas: ["bd"], lista: ["Otimização de queries", "Índices", "Concorrência", "Recuperação e replicação", "Objeto-relacional"] }
};
