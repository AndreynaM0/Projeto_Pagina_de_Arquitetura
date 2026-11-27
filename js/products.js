// Portfólio e descrições fornecidos para apresentação.
const projects = [
  {
    id: 'quarto-infantil', title: 'Quarto infantil',
    summary: 'Um ambiente lúdico e romântico, feito de suavidade e delicadeza.',
    description: 'Um quarto que é puro encanto, lúdico e romântico. Suavidade e delicadeza são as palavras-chaves desse projeto encantador!\n\nCada detalhe traz aconchego e transforma o ambiente em um verdadeiro mundo de sonhos. As formas curvas estão presentes em vários detalhes, trazendo suavidade e personalidade para esse ambiente.',
    image: 'assets/images/portfolio/quarto1.png', alt: 'Quarto infantil em tons de rosa com cama e papel de parede floral.',
    gallery: [
      { src: 'assets/images/portfolio/quarto1.png', alt: 'Quarto infantil com cama, cabeceira curva e papel de parede floral.' },
      { src: 'assets/images/portfolio/quarto2.png', alt: 'Vista do quarto infantil com armário, cama e nichos iluminados.' },
      { src: 'assets/images/portfolio/quarto3.png', alt: 'Vista do quarto infantil mostrando armário e cama em tons suaves.' }
    ]
  },
  {
    id: 'pastelaria', title: 'Pastelaria Karisma',
    summary: 'Um espaço comercial que combina estilo industrial, paisagismo e aconchego.',
    description: 'Pensado minuciosamente para criar uma atmosfera aconchegante e memorável, o espaço interno conecta o estilo industrial moderno à leveza do paisagismo e ao toque rústico do painel em pedras naturais.\n\nA iluminação cênica com trilhos e lâmpadas filamento quentes, somada ao mobiliário preto fosco e amadeirado, garante o equilíbrio perfeito entre o sofisticado e o acolhedor. Cada canto foi planejado para enriquecer a experiência do cliente enquanto ele saboreia o melhor do cardápio.\n\nProjeto completo com a assinatura @andresakeily.arq — criando espaços comerciais que encantam do primeiro olhar ao último detalhe!',
    image: 'assets/images/portfolio/pastelaria1.png', alt: 'Fachada iluminada da Pastelaria Karisma.',
    gallery: [
      { src: 'assets/images/portfolio/pastelaria1.png', alt: 'Fachada da Pastelaria Karisma com entrada envidraçada.' },
      { src: 'assets/images/portfolio/pastelaria2.png', alt: 'Interior da pastelaria com mesas, luminárias e painel de pedra.' },
      { src: 'assets/images/portfolio/pastelaria3.png', alt: 'Interior da pastelaria com mesas, vegetação e iluminação suspensa.' }
    ]
  },
  {
    id: 'charles-otica', title: 'Charles Ótica',
    summary: 'Design e iluminação para uma experiência de atendimento sofisticada.',
    description: 'Sofisticação é enxergar além, design que traduz sofisticação em cada detalhe. ✨\n\nUm projeto exclusivo para a Charles Ótica, pensado para transformar a experiência do cliente…\nCada linha, textura e iluminação deste projeto foi desenhada para refletir exclusividade e bom gosto.',
    image: 'assets/images/portfolio/otica1.png', alt: 'Fachada da Charles Ótica com entrada envidraçada.',
    gallery: [
      { src: 'assets/images/portfolio/otica1.png', alt: 'Fachada da Charles Ótica com letreiro e vitrine.' },
      { src: 'assets/images/portfolio/otica2.jpeg', alt: 'Interior da ótica com expositores de óculos e mesas de atendimento.' },
      { src: 'assets/images/portfolio/otica3.jpeg', alt: 'Área de atendimento da ótica com poltronas e prateleiras iluminadas.' },
      { src: 'assets/images/portfolio/otica5.png', alt: 'Banheiro com bancada escura, espelho e iluminação embutida.' }
    ]
  },
  {
    id: 'escritorio-advocacia', title: 'Albuquerque & Barbosa',
    summary: 'Um escritório de advocacia com identidade, presença e funcionalidade.',
    description: 'Escritório de advocacia | ALBUQUERQUE & BARBOSA.\n\nUma nova história, um novo propósito!\nA fachada sem sombra de dúvidas exerce o papel primordial de um projeto, ela é seu cartão de visita! Ela expressa a identidade do seu empreendimento.\n\nNeste projeto, unimos estética e funcionalidade, através do jogo de volumes e diferentes materiais e texturas, dentro da mesma paleta de cores. Pensado para causar impacto já na chegada! Com volumetria marcante, materiais nobres e iluminação estratégica! Uma fachada elegante, com presença, que valoriza a marca ALBUQUERQUE & BARBOSA. Advogadas Associadas.',
    image: 'assets/images/portfolio/escritorio1.jpeg', alt: 'Fachada iluminada do escritório Albuquerque & Barbosa.',
    gallery: [
      { src: 'assets/images/portfolio/escritorio1.jpeg', alt: 'Fachada do escritório Albuquerque & Barbosa com iluminação quente.' },
      { src: 'assets/images/portfolio/escritorio2.png', alt: 'Recepção do escritório com balcão escuro e painel da marca.' },
      { src: 'assets/images/portfolio/escritorio3.png', alt: 'Sala de reunião do escritório com mesa e cadeiras.' },
      { src: 'assets/images/portfolio/escritorio4.png', alt: 'Sala do escritório com mesa e estante iluminada.' },
      { src: 'assets/images/portfolio/escritorio5.png', alt: 'Área de espera com painel de madeira e espaço infantil.' },
      { src: 'assets/images/portfolio/escritorio6.png', alt: 'Copa do escritório com bancada e armários.' }
    ]
  },
  { id: 'fachada-residencial', title: 'Fachada residencial', description: 'Uma proposta arquitetônica apresentada em vista de fachada.', image: 'assets/images/projeto-fachada.jpg', alt: 'Apresentação de fachada residencial com amostras de materiais.', morePending: true, gallery: [{ src: 'assets/images/projeto-fachada.jpg', alt: 'Apresentação de fachada residencial com amostras de materiais.' }] },
  { id: 'estudo-residencial', title: 'Estudo residencial', description: 'Uma apresentação de planta e fachada para um projeto residencial.', image: 'assets/images/projeto-estudo.jpg', alt: 'Planta e imagem de fachada residencial com garagem.', morePending: true, gallery: [{ src: 'assets/images/projeto-estudo.jpg', alt: 'Planta e imagem de fachada residencial com garagem.' }] }
];
