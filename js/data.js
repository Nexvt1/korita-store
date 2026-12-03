// Catálogo oficial KORITA extraído do protótipo
export const HERO_SLIDES = [
  {
    id: 'streetwear',
    image: 'assets/images/banner-streetwear.png',
    alt: 'Seja quem você quer ser - Streetwear',
    route: '#estilo/streetwear',
    cta: 'Explorar Streetwear'
  },
  {
    id: 'y2k',
    image: 'assets/images/banner-y2k.png',
    alt: 'Coleção Y2K Korita',
    route: '#estilo/y2k',
    cta: 'Explorar Y2K'
  }
];

export const STYLES = [
  {
    slug: 'fairy-grunge',
    name: 'Fairy Grunge',
    cardImage: 'assets/images/style-card-fairy-grunge.png',
    bannerImage: 'assets/images/banner-fairy-grunge.png',
    description:
      'O Fairy Grunge é uma estética de moda e estilo de vida nascida na internet que combina os elementos suaves e fantasiosos do fairycore com os aspectos sombrios, desgastados e rebeldes do grunge dos anos 90 e do estilo Y2K.',
    accent: '#5A4634',
    essentials: [
      {
        title: 'Parte de cima',
        image: 'assets/images/prod-camiseta-fairy-grunge.png',
        text: 'A parte de cima tem muito de camisas oversized, cardigãs curtos, boleros de tricô, estampas místicas e tons terrosos.'
      },
      {
        title: 'Parte de baixo',
        image: 'assets/images/prod-saia-longa-marrom.png',
        text: 'A parte de baixo tem muito de saias fluidas com barra assimétrica, saias cargo, camadas e texturas naturais.'
      },
      {
        title: 'Calçados e acessórios',
        image: 'assets/images/prod-botas-combate-marrom.png',
        text: 'Os calçados e acessórios têm muito de botas de combate, luvas sem dedos, colares de estrelas, correntes e bolsas tiracolo.'
      }
    ]
  },
  {
    slug: 'juminocore',
    name: 'JuminoCore',
    cardImage: 'assets/images/style-card-juminocore.png',
    homeImage: 'assets/images/style-home-juminocore.png',
    bannerImage: 'assets/images/style-home-juminocore.png',
    description:
      'O JuminoCore celebra o universo fofo, acolhedor e nostálgico inspirado em jogos cozy, botões gigantes, xadrez pastel, estampas de frutas e sobreposições criativas que transbordam personalidade.',
    accent: '#E66BA8',
    essentials: [
      {
        title: 'Parte de cima',
        image: 'assets/images/prod-cardigan-morango.png',
        text: 'Cardigãs de tricô com bordados fofos, camisas xadrez pastel, laços delicados e camisetas com estampas lúdicas.'
      },
      {
        title: 'Parte de baixo',
        image: 'assets/images/prod-saia-piano.png',
        text: 'Saias plissadas ou em camadas, bermudas jeans com patches e meias coloridas divertidas.'
      },
      {
        title: 'Acessórios',
        image: 'assets/images/prod-blusa-social-pins.png',
        text: 'Broches e pins colecionáveis, bolsas em formato de bichinhos, presilhas de estrela e polainas listradas.'
      }
    ]
  },
  {
    slug: 'lolita-fashion',
    name: 'Lolita Fashion',
    cardImage: 'assets/images/style-card-lolita.png',
    bannerImage: 'assets/images/style-card-lolita.png',
    description:
      'Originada nas ruas de Harajuku no Japão, a Lolita Fashion combina silhuetas inspiradas na era vitoriana e rococó com rendas, babados, laços estruturados e estética romântica de conto de fadas.',
    accent: '#C46D85',
    essentials: [
      {
        title: 'Vestidos & JSKs',
        image: 'assets/images/prod-vestido-azul-bebe.png',
        text: 'Vestidos estruturados com saia rodada (para usar com anágua), laços frontais, rendas delicadas e golas trabalhadas.'
      },
      {
        title: 'Blusas de babado',
        image: 'assets/images/prod-blusa-babados.png',
        text: 'Blusas de manga longa ou bufante com babados, fitas de cetim e punhos ajustados para sobreposições.'
      },
      {
        title: 'Saias & Detalhes',
        image: 'assets/images/prod-saia-piano.png',
        text: 'Saias temáticas com estampas musicais, tiaras com laços, meias 7/8 e sapatos boneca plataforma.'
      }
    ]
  },
  {
    slug: 'streetwear',
    name: 'Streetwear',
    cardImage: 'assets/images/style-card-streetwear.png',
    bannerImage: 'assets/images/banner-streetwear.png',
    description:
      'O Streetwear urbano mistura conforto máximo, modelagens oversized, referências do skate e do hip-hop dos anos 90/2000 com peças statement cheias de atitude.',
    accent: '#FF6A00',
    essentials: [
      {
        title: 'Modelagens Baggy',
        image: 'assets/images/prod-baggy-jorts.png',
        text: 'Jorts longline, calças cargo amplas e lavagens escuras com bandanas e correntes como detalhe.'
      },
      {
        title: 'Camisas & Tops',
        image: 'assets/images/prod-camisa-manga-curta-rosa.png',
        text: 'Camisas boxy de manga curta, camisetas gráficas pesadas e sobreposições com manga dupla.'
      },
      {
        title: 'Calçados Plataforma',
        image: 'assets/images/prod-botas-camurca.png',
        text: 'Botas utilitárias com bolsos laterais, tênis chunky e solados tratorados marcantes.'
      }
    ]
  },
  {
    slug: 'frutiger-aero',
    name: 'Frutiger Aero',
    cardImage: 'assets/images/style-card-frutiger-aero.png',
    homeImage: 'assets/images/style-home-frutiger-aero.png',
    bannerImage: 'assets/images/style-home-frutiger-aero.png',
    description:
      'Inspirado no otimismo tecnológico dos anos 2004–2013, o Frutiger Aero traz aquários, bolhas brilhantes, peixinhos dourados, tons de azul-ciano, verde-limão e acabamentos futuristas translúcidos.',
    accent: '#00B8D4',
    essentials: [
      {
        title: 'Tops Aquáticos',
        image: 'assets/images/prod-regata-peixinho-amarela.png',
        text: 'Regatas frente única com estampas de peixinhos dourados, bolhas, estrelas e cores solares vibrantes.'
      },
      {
        title: 'Blusas Tech-Retro',
        image: 'assets/images/prod-blusa-frutiger.png',
        text: 'Polos e blusas com recortes esportivos em azul-turquesa, prata e detalhes de nós chineses.'
      },
      {
        title: 'Camadas & Brilho',
        image: 'assets/images/prod-camisa-shangai-boxy.png',
        text: 'Peças leves, fones over-ear retrô, óculos coloridos e acessórios translúcidos.'
      }
    ]
  },
  {
    slug: 'decora-kei',
    name: 'Decora Kei',
    cardImage: 'assets/images/style-home-decora-kei.png',
    homeImage: 'assets/images/style-home-decora-kei.png',
    bannerImage: 'assets/images/style-home-decora-kei.png',
    description:
      'Maximalismo puro! O Decora Kei aposta em arco-íris vibrantes, dezenas de presilhas, sobreposições neon, estampas divertidas e zero medo de misturar cores e texturas.',
    accent: '#FF1684',
    essentials: [
      {
        title: 'Cores & Estampas',
        image: 'assets/images/prod-regata-peixinho-rosa.png',
        text: 'Peças em tons doces e saturados, estampas ilustradas e combinações de alto contraste.'
      },
      {
        title: 'Saias Divertidas',
        image: 'assets/images/prod-saia-piano.png',
        text: 'Saias de camadas com babados, estampas gráficas e muito volume.'
      },
      {
        title: 'Sobreposições',
        image: 'assets/images/prod-blusa-manga-dupla-caveira.png',
        text: 'Mangas xadrez, luvas sem dedos, pulseiras empilhadas e pins por toda parte.'
      }
    ]
  },
  {
    slug: 'y2k',
    name: 'Y2K',
    cardImage: 'assets/images/banner-y2k.png',
    bannerImage: 'assets/images/banner-y2k.png',
    description:
      'A energia pop da virada do milênio: baby tees, estampas gráficas retrô, jeans de cintura baixa, rosa chiclete, brilho metálico e atitude punk-pop dos anos 2000.',
    accent: '#E61E7A',
    essentials: [
      {
        title: 'Manga Dupla & Pop-Punk',
        image: 'assets/images/prod-blusa-manga-dupla-caveira.png',
        text: 'Blusas de manga longa sobreposta com estampas de caveira, xadrez roxo e estética mall-goth/Y2K.'
      },
      {
        title: 'Rosa Mean Girls',
        image: 'assets/images/prod-camisa-manga-curta-rosa.png',
        text: 'Nas quartas usamos rosa! Camisas boxy, cardigãs fofos e detalhes que roubam a cena.'
      },
      {
        title: 'Denim & Plataforma',
        image: 'assets/images/prod-baggy-jorts.png',
        text: 'Jeans amplos, jorts statement e botas plataforma para finalizar o look.'
      }
    ]
  }
];

export const PRODUCTS = [
  {
    id: 'regata-peixinho-dourado',
    name: 'Regata de bolhas com peixinho dourado',
    price: 123.67,
    oldPrice: 273.71,
    discount: 55,
    image: 'assets/images/prod-regata-peixinho-amarela.png',
    gallery: [
      'assets/images/prod-regata-dupla.png',
      'assets/images/prod-regata-peixinho-azul.png',
      'assets/images/prod-regata-peixinho-amarela.png',
      'assets/images/prod-regata-peixinho-rosa.png'
    ],
    colors: [
      { name: 'Amarelo Pálido', hex: '#F7F07A', galleryIndex: 2 },
      { name: 'Azul Celeste', hex: '#8EC6F7', galleryIndex: 1 },
      { name: 'Rosa Chiclete', hex: '#FA88B6', galleryIndex: 3 }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    styles: ['frutiger-aero', 'decora-kei', 'y2k'],
    isNew: true,
    isOffer: true,
    isPinkOffer: false,
    section: 'featured',
    stock: 18,
    rating: 4.9,
    reviewsCount: 42,
    description:
      'Esta blusa regata bolhas com peixinho dourado apresenta elementos de peixinhos dourados, estrelas e bolhas por toda a sua estampa, modelagem regata e tecido de algodão confortável.',
    features: [
      'Ilustração de peixinho dourado na frente;',
      'Top estilo camisola com decote halter;',
      'Fecho autoamarrado no pescoço;',
      'Esquema de cores em amarelo pálido, azul celeste ou rosa;',
      'Tecido 46% algodão macio com elastano para caimento perfeito.'
    ]
  },
  {
    id: 'blusa-manga-longa-babados',
    name: 'Blusa manga longa com Babados',
    price: 95.99,
    oldPrice: 199.99,
    discount: 52,
    image: 'assets/images/prod-blusa-babados.png',
    gallery: ['assets/images/prod-blusa-babados.png'],
    colors: [
      { name: 'Off-White Creme', hex: '#F4EAE4' },
      { name: 'Rosa Bebê', hex: '#F7D4E0' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    styles: ['lolita-fashion', 'juminocore'],
    isNew: true,
    isOffer: true,
    isPinkOffer: false,
    section: 'novidades',
    stock: 12,
    rating: 4.8,
    reviewsCount: 29,
    description:
      'Blusa romântica de manga longa confeccionada em tecido leve fluido, com babados frontais estruturados, gola delicada com fita de amarração e punhos com laços.',
    features: [
      'Gola com laço delicado removível;',
      'Babados verticais estilo vitoriano/Lolita;',
      'Punhos com acabamento em fita ajustável;',
      'Botões perolados frontais;',
      'Ideal para sobreposições com vestidos JSK e saias rodadas.'
    ]
  },
  {
    id: 'baggy-longline-jorts',
    name: 'Baggy Longline Jorts',
    price: 210.90,
    oldPrice: null,
    discount: null,
    image: 'assets/images/prod-baggy-jorts.png',
    gallery: ['assets/images/prod-baggy-jorts.png'],
    colors: [
      { name: 'Preto Lavado', hex: '#232326' },
      { name: 'Denim Índigo', hex: '#374863' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    styles: ['streetwear', 'y2k', 'fairy-grunge'],
    isNew: true,
    isOffer: false,
    isPinkOffer: false,
    section: 'novidades',
    stock: 9,
    rating: 4.9,
    reviewsCount: 37,
    description:
      'Bermuda jeans baggy longline com corte amplo abaixo do joelho, lavagem estonada escura e lenço xadrez removível preso ao passante para um toque autêntico de streetwear.',
    features: [
      'Denim 100% algodão encorpado (12 oz);',
      'Modelagem ultra ampla com comprimento longline;',
      'Acompanha lenço xadrez estilizado removível;',
      'Bolsos fundos frontais e traseiros;',
      'Costura contrastante reforçada.'
    ]
  },
  {
    id: 'botas-camurca-plataforma-bolsos',
    name: 'Botas camurça plataforma com bolsos',
    price: 85.90,
    oldPrice: 190.90,
    discount: 55,
    image: 'assets/images/prod-botas-camurca.png',
    gallery: ['assets/images/prod-botas-camurca.png'],
    colors: [
      { name: 'Marrom Café', hex: '#4B362A' },
      { name: 'Preto Fosco', hex: '#1F1F23' }
    ],
    sizes: ['35', '36', '37', '38', '39', '40'],
    styles: ['streetwear', 'fairy-grunge', 'y2k'],
    isNew: true,
    isOffer: true,
    isPinkOffer: false,
    section: 'novidades',
    stock: 7,
    rating: 5.0,
    reviewsCount: 64,
    description:
      'Botas de cano médio em camurça sintética vegana com bolsos utilitários cargo funcionais nas laterais, fivela no topo e solado tratorado plataforma ultra confortável.',
    features: [
      'Bolsos cargo laterais funcionais com lapela;',
      'Solado plataforma tratorado de 5,5 cm;',
      'Material camurça vegana macia e resistente;',
      'Palmilha anatômica acolchoada;',
      'Visual marcante para looks Fairy Grunge e Streetwear.'
    ]
  },
  {
    id: 'saia-teclado-de-piano',
    name: 'Saia de teclado de piano',
    price: 70.90,
    oldPrice: 120.90,
    discount: 41,
    image: 'assets/images/prod-saia-piano.png',
    gallery: ['assets/images/prod-saia-piano.png'],
    colors: [
      { name: 'Rosa Pastel & Piano', hex: '#F6B8CE' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    styles: ['juminocore', 'lolita-fashion', 'decora-kei'],
    isNew: true,
    isOffer: true,
    isPinkOffer: true,
    section: 'novidades',
    stock: 14,
    rating: 4.9,
    reviewsCount: 51,
    description:
      'Saia rodada em camadas de babados rosa pastel combinados com estampa criativa de teclas de piano em preto e branco. Cintura elástica confortável com forro interno.',
    features: [
      'Três camadas volumosas com babados;',
      'Estampa exclusiva de teclado de piano;',
      'Cintura elástica adaptável;',
      'Shortinho interno embutido para segurança;',
      'Peça destaque da Promoção Mean Girls.'
    ]
  },
  {
    id: 'blusa-social-com-pins',
    name: 'Blusa social com pins',
    price: 156.90,
    oldPrice: 240.87,
    discount: 35,
    image: 'assets/images/prod-blusa-social-pins.png',
    gallery: ['assets/images/prod-blusa-social-pins.png'],
    colors: [
      { name: 'Listrado Rosa Claro', hex: '#E8C5CC' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    styles: ['juminocore', 'y2k', 'streetwear'],
    isNew: true,
    isOffer: true,
    isPinkOffer: true,
    section: 'novidades',
    stock: 11,
    rating: 4.7,
    reviewsCount: 19,
    description:
      'Camisa social de manga curta listrada em rosa suave com gravatinha xadrez removível e kit de pins fofos aplicados no peito. Modelagem boxy moderna.',
    features: [
      'Acompanha gravata curta estilizada removível;',
      'Inclui broches/pins colecionáveis exclusivos;',
      'Tecido tricoline leve com listras finas;',
      'Modelagem boxy unissex;',
      'Perfeita para estética JuminoCore e Preppy alternativo.'
    ]
  },
  {
    id: 'blusa-frutiger-aero-nos-chineses',
    name: 'Blusa Frutiger Aero com nós chineses',
    price: 79.90,
    oldPrice: null,
    discount: null,
    image: 'assets/images/prod-blusa-frutiger.png',
    gallery: ['assets/images/prod-blusa-frutiger.png'],
    colors: [
      { name: 'Cinza & Turquesa', hex: '#2EB7B0' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    styles: ['frutiger-aero', 'streetwear', 'y2k'],
    isNew: false,
    isOffer: false,
    isPinkOffer: false,
    section: 'featured',
    stock: 16,
    rating: 4.8,
    reviewsCount: 23,
    description:
      'Blusa polo esportiva de inspiração futurista anos 2000 com recortes em azul-turquesa vibrante e fechamento frontal diferenciado em nós chineses tradicionais.',
    features: [
      'Fechamento diagonal com nós chineses artesanais;',
      'Recortes laterais em tom turquesa Frutiger Aero;',
      'Gola mandarim estruturada;',
      'Tecido respirável com toque gelado;',
      'Caimento solto e confortável.'
    ]
  },
  {
    id: 'camiseta-oversized-fairy-grunge',
    name: 'Camiseta Oversized Kill Your Demons',
    price: 85.90,
    oldPrice: 159.90,
    discount: 46,
    image: 'assets/images/prod-camiseta-fairy-grunge.png',
    gallery: ['assets/images/prod-camiseta-fairy-grunge.png'],
    colors: [
      { name: 'Verde Musgo Lavado', hex: '#6E7354' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    styles: ['fairy-grunge', 'streetwear'],
    isNew: false,
    isOffer: true,
    isPinkOffer: false,
    section: 'featured',
    stock: 22,
    rating: 4.9,
    reviewsCount: 48,
    description:
      'Camiseta oversized em verde musgo estonado com ilustração gótica-fantasiosa em serigrafia de alta durabilidade. Peça essencial para compor visuais Fairy Grunge.',
    features: [
      'Malha 100% algodão fio 30.1 penteado;',
      'Lavagem estonada vintage verde musgo;',
      'Estampa frontal exclusiva em silk screen;',
      'Gola ribana reforçada e ombros deslocados;',
      'Modelagem oversized super confortável.'
    ]
  },
  {
    id: 'vestido-azul-bebe-babados-lacos',
    name: 'Vestido azul bebê com babados e laços',
    price: 259.90,
    oldPrice: 450.90,
    discount: 42,
    image: 'assets/images/prod-vestido-azul-bebe.png',
    gallery: ['assets/images/prod-vestido-azul-bebe.png'],
    colors: [
      { name: 'Azul Bebê', hex: '#BDD9F2' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    styles: ['lolita-fashion', 'juminocore'],
    isNew: false,
    isOffer: true,
    isPinkOffer: false,
    section: 'featured',
    stock: 5,
    rating: 5.0,
    reviewsCount: 31,
    description:
      'Vestido estilo Sweet Lolita em azul bebê com múltiplos laços na barra, rendas delicadas em branco puro, mangas bufantes e cintura marcada com amarração traseira.',
    features: [
      'Rendas delicadas aplicadas no busto e barra;',
      'Laços estruturados ao redor de toda a saia;',
      'Faixa traseira para ajuste perfeito na cintura;',
      'Forro duplo leve e respirável;',
      'Compatível com anáguas para volume extra.'
    ]
  },
  {
    id: 'blusa-manga-dupla-caveira',
    name: 'Blusa manga dupla com caveira',
    price: 156.90,
    oldPrice: null,
    discount: null,
    image: 'assets/images/prod-blusa-manga-dupla-caveira.png',
    gallery: ['assets/images/prod-blusa-manga-dupla-caveira.png'],
    colors: [
      { name: 'Branco, Roxo & Rosa', hex: '#7A289B' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    styles: ['y2k', 'decora-kei', 'streetwear'],
    isNew: false,
    isOffer: false,
    isPinkOffer: false,
    section: 'featured',
    stock: 13,
    rating: 4.8,
    reviewsCount: 27,
    description:
      'Blusa efeito sobreposição (manga dupla) com corpo branco estampado com caveira pop-punk rosa e mangas longas em estampa xadrez roxo e preto.',
    features: [
      'Efeito 2-em-1 com mangas longas xadrez costuradas;',
      'Estampa vibrante em rosa choque, preto e branco;',
      'Malha macia de algodão com toque suave;',
      'Ideal para estética Y2K, Scene e Decora;',
      'Costura reforçada e estampa que não craquela.'
    ]
  },
  {
    id: 'camisa-manga-curta-rosa',
    name: 'Camisa manga curta',
    price: 194.90,
    oldPrice: 230.57,
    discount: 15,
    image: 'assets/images/prod-camisa-manga-curta-rosa.png',
    gallery: ['assets/images/prod-camisa-manga-curta-rosa.png'],
    colors: [
      { name: 'Rosa & Marrom', hex: '#F3B7C6' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    styles: ['y2k', 'streetwear'],
    isNew: false,
    isOffer: true,
    isPinkOffer: true,
    section: 'ofertas',
    stock: 10,
    rating: 4.7,
    reviewsCount: 15,
    description:
      'Camisa bowling de manga curta em rosa suave com painéis laterais marrons e bordado retrô no peito. Destaque da campanha Oferta Mean Girls.',
    features: [
      'Contraste bicolor rosa pastel e marrom chocolate;',
      'Bordado retrô minimalista no peito;',
      'Tecido sarja leve estruturada;',
      'Botões frontais combinando;',
      'Modelagem confortável estilo bowling.'
    ]
  },
  {
    id: 'camisa-shangai-boxy',
    name: 'Camisa shangai boxy',
    price: 150.00,
    oldPrice: 230.57,
    discount: 35,
    image: 'assets/images/prod-camisa-shangai-boxy.png',
    gallery: ['assets/images/prod-camisa-shangai-boxy.png'],
    colors: [
      { name: 'Rosa Claro', hex: '#FAD6E3' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    styles: ['y2k', 'juminocore', 'frutiger-aero'],
    isNew: false,
    isOffer: true,
    isPinkOffer: true,
    section: 'ofertas',
    stock: 8,
    rating: 4.9,
    reviewsCount: 21,
    description:
      'Camisa de corte boxy moderno em rosa claro com fechamento delicado em nós shangai e gola clássica. Leve, estilosa e perfeita para o dia a dia.',
    features: [
      'Fechamento frontal em nós shangai cor-de-rosa;',
      'Corte boxy levemente cropped;',
      'Tecido 100% algodão respirável;',
      'Acabamento premium nas costuras;',
      'Parte da coleção Oferta Mean Girls.'
    ]
  },
  {
    id: 'cardigan-trico-morango',
    name: 'Cardigan de tricô com estampa de morango',
    price: 197.80,
    oldPrice: 397.67,
    discount: 50,
    image: 'assets/images/prod-cardigan-morango.png',
    gallery: ['assets/images/prod-cardigan-morango.png'],
    colors: [
      { name: 'Rosa Morango', hex: '#F9B4C9' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    styles: ['juminocore', 'lolita-fashion', 'y2k'],
    isNew: false,
    isOffer: true,
    isPinkOffer: true,
    section: 'ofertas',
    stock: 6,
    rating: 5.0,
    reviewsCount: 44,
    description:
      'Cardigã aconchegante de tricô macio em rosa pastel com bordados de morango, listras verticais delicadas e laços brancos aplicados ao longo das mangas.',
    features: [
      'Tricô encorpado macio que não pinica;',
      'Aplicações bordadas de morangos e flores;',
      'Laços delicados nas mangas;',
      'Botões em formato de coração;',
      '50% OFF na Oferta Mean Girls!'
    ]
  },
  {
    id: 'saia-fluida-marrom-fairy',
    name: 'Saia fluida em camadas marrom',
    price: 129.90,
    oldPrice: 179.90,
    discount: 28,
    image: 'assets/images/prod-saia-longa-marrom.png',
    gallery: ['assets/images/prod-saia-longa-marrom.png'],
    colors: [
      { name: 'Marrom Terra', hex: '#543527' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    styles: ['fairy-grunge'],
    isNew: false,
    isOffer: true,
    isPinkOffer: false,
    section: 'styles',
    stock: 15,
    rating: 4.8,
    reviewsCount: 18,
    description:
      'Saia longa fluida em camadas com caimento leve e cintura elástica, trazendo movimento suave e estética orgânica essencial do Fairy Grunge.',
    features: [
      'Tecido leve com movimento fluido em camadas;',
      'Cintura elástica super confortável;',
      'Forro interno macio;',
      'Combina perfeitamente com botas de combate e camisetas oversized.'
    ]
  },
  {
    id: 'botas-combate-camurca-fairy',
    name: 'Botas de combate camurça vintage',
    price: 189.90,
    oldPrice: 249.90,
    discount: 24,
    image: 'assets/images/prod-botas-combate-marrom.png',
    gallery: ['assets/images/prod-botas-combate-marrom.png'],
    colors: [
      { name: 'Marrom Envelhecido', hex: '#433329' }
    ],
    sizes: ['35', '36', '37', '38', '39', '40'],
    styles: ['fairy-grunge', 'streetwear'],
    isNew: false,
    isOffer: true,
    isPinkOffer: false,
    section: 'styles',
    stock: 9,
    rating: 4.9,
    reviewsCount: 33,
    description:
      'Coturno de combate com cadarço longo, acabamento camurça estonado vintage e solado tratorado resistente. O toque rebelde perfeito para o Fairy Grunge.',
    features: [
      'Acabamento camurça com efeito desgastado;',
      'Amarração frontal com ilhós metálicos;',
      'Solado antiderrapante de alta durabilidade;',
      'Forro interno têxtil confortável.'
    ]
  }
];

export const COUPONS = {
  QUARTAROSA: { code: 'QUARTAROSA', type: 'percent', value: 15, label: '15% OFF - Quarta Rosa' },
  KORITA10: { code: 'KORITA10', type: 'percent', value: 10, label: '10% OFF - Bem-vindo à Korita' },
  FRETEGRATIS: { code: 'FRETEGRATIS', type: 'shipping', value: 100, label: 'Frete Grátis' }
};

export const SHIPPING_METHODS = [
  { id: 'pac', name: 'Correios PAC', days: '6 a 9 dias úteis', price: 18.90, badge: 'Econômico' },
  { id: 'sedex', name: 'SEDEX Expresso', days: '2 a 4 dias úteis', price: 32.50, badge: 'Mais rápido' },
  { id: 'retirada', name: 'Korita Express (Motoboy SP)', days: 'Até amanhã', price: 24.90, badge: '24h' }
];
