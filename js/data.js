// Catálogo oficial KORITA atualizado (17 páginas do protótipo)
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
  },
  {
    id: 'lolita',
    image: 'assets/images/banner-lolita-hero.png',
    alt: 'Coleção Lolita Fashion Korita',
    route: '#estilo/lolita-fashion',
    cta: 'Explorar Lolita Fashion'
  }
];

export const CLOTHING_CATEGORIES = [
  { id: 'all', label: 'Todas as Roupas' },
  { id: 'saias', label: 'Saias' },
  { id: 'calcas', label: 'Calças' },
  { id: 'shorts', label: 'Shorts' },
  { id: 'camisas', label: 'Camisas' },
  { id: 'vestidos', label: 'Vestidos' },
  { id: 'sapatos', label: 'Sapatos' },
  { id: 'casacos', label: 'Casacos' }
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
        text: 'A parte de cima tem muito de camisas oversized, cardigãs curtos, boleros de tricô, entre outros.'
      },
      {
        title: 'Parte de baixo',
        image: 'assets/images/prod-saia-longa-marrom.png',
        text: 'A parte de baixo tem muito de saias fluidas com barra assimétrica, saias cargo, entre outros.'
      },
      {
        title: 'Calçados e acessórios',
        image: 'assets/images/prod-botas-combate-marrom.png',
        text: 'Os calçados e acessórios têm muito de botas de combate, luvas sem dedos, colares de estrelas, entre outros.'
      }
    ]
  },
  {
    slug: 'frutiger-aero',
    name: 'Frutiger Aero',
    cardImage: 'assets/images/style-card-frutiger-aero.png',
    homeImage: 'assets/images/style-home-frutiger-aero.png',
    bannerImage: 'assets/images/banner-frutiger-aero.png',
    description:
      'O Frutiger Aero é uma estética inspirada na tecnologia e na natureza dos anos 2000. Sua identidade visual combina elementos futuristas com referências naturais, como água, céu, plantas e transparências, criando uma aparência colorida, brilhante e tecnológica.',
    accent: '#00B8D4',
    essentials: [
      {
        title: 'Parte de cima',
        image: 'assets/images/prod-blusa-frutiger.png',
        text: 'Camisetas estampadas, blusas esportivas, jaquetas leves, peças com detalhes futuristas e da natureza, entre outros.'
      },
      {
        title: 'Parte de baixo',
        image: 'assets/images/prod-calca-verde-amarela.png',
        text: 'Calças cargo, jeans largos, saias esportivas, calças de nylon, peças em tons de azul e verde, entre outros.'
      },
      {
        title: 'Acessórios',
        image: 'assets/images/prod-oculos-azul.png',
        text: 'Fones com fio, câmeras digitais prateadas, CD players ou itens retrô de tecnologia, entre outros.'
      }
    ]
  },
  {
    slug: 'decora-kei',
    name: 'Decora Kei',
    cardImage: 'assets/images/style-home-decora-kei.png',
    homeImage: 'assets/images/style-home-decora-kei.png',
    bannerImage: 'assets/images/banner-decora-kei.png',
    description:
      'O Decora Kei é um estilo de moda japonesa conhecido pelo excesso de cores e acessórios. Surgido na cultura de rua japonesa, especialmente em Harajuku, combina roupas divertidas, estampas variadas e muitos enfeites, criando um visual chamativo, alegre e criativo.',
    accent: '#FF1684',
    essentials: [
      {
        title: 'Parte de cima',
        image: 'assets/images/prod-casaco-coelho-colorido.png',
        text: 'Blusas com várias cores, moletons, cardigãs e sobreposições com diferentes estampas, entre outros.'
      },
      {
        title: 'Parte de baixo',
        image: 'assets/images/prod-jorts-rosa-decoracoes.png',
        text: 'Saias coloridas, shorts, calças estampadas e meias em camadas, saias sobre leggings, entre outros.'
      },
      {
        title: 'Acessórios',
        image: 'assets/images/prod-boina-rosa-arcoiris.png',
        text: 'Tênis coloridos, meias altas, presilhas, laços, pulseiras, colares, anéis, muitos acessórios de cabelo, entre outros.'
      }
    ]
  },
  {
    slug: 'lolita-fashion',
    name: 'Lolita Fashion',
    cardImage: 'assets/images/style-card-lolita.png',
    bannerImage: 'assets/images/banner-lolita-detail.png',
    description:
      'O Lolita Fashion é um estilo de moda japonesa inspirado nas roupas da era vitoriana e rococó. Caracteriza-se por peças delicadas, volumosas e elaboradas, com uma aparência romântica e elegante. Valoriza rendas, laços, babados e estampas florais, podendo apresentar diferentes variações, como Sweet Lolita, Gothic Lolita e Classic Lolita, entre outros.',
    accent: '#C46D85',
    essentials: [
      {
        title: 'Parte de cima',
        image: 'assets/images/prod-blusa-babados.png',
        text: 'Mangas bufantes, camisas com golas decoradas, corsets, cardigãs, peças com rendas e babados, entre outros.'
      },
      {
        title: 'Vestidos & Saias',
        image: 'assets/images/prod-vestido-azul-bebe.png',
        text: 'Vestidos rodados, saias volumosas, anáguas, saias com estampas florais e detalhes de renda, entre outros.'
      },
      {
        title: 'Calçados e acessórios',
        image: 'assets/images/prod-mary-jane-preta.png',
        text: 'Sapatos Mary Jane, botas, meias altas, laços, tiaras, chapéus, bolsas decoradas, sombrinhas, entre outros.'
      }
    ]
  },
  {
    slug: 'juminocore',
    name: 'JuminoCore',
    cardImage: 'assets/images/style-card-juminocore.png',
    homeImage: 'assets/images/style-home-juminocore.png',
    bannerImage: 'assets/images/banner-juminocore.png',
    description:
      'O Juminocore é uma estética inspirada na nostalgia, na fofura e no universo dos objetos colecionáveis. Combina referências de brinquedos, acessórios divertidos e elementos coloridos, criando um visual aconchegante, criativo e cheio de personalidade.',
    accent: '#E66BA8',
    essentials: [
      {
        title: 'Parte de cima',
        image: 'assets/images/prod-cardigan-offwhite-bordados.png',
        text: 'Camisetas estampadas, blusas coloridas, cardigãs, suéteres, peças com desenhos fofos, entre outros.'
      },
      {
        title: 'Parte de baixo',
        image: 'assets/images/prod-shorts-jeans-bordados.png',
        text: 'Saias plissadas, shorts, calças largas, jeans decorados, peças em tons pastel, entre outros.'
      },
      {
        title: 'Acessórios',
        image: 'assets/images/prod-chaveiro-korita.png',
        text: 'Tênis coloridos, meias estampadas, chaveiros, presilhas, bolsas decoradas, acessórios de personagens, entre outros.'
      }
    ]
  },
  {
    slug: 'streetwear',
    name: 'Streetwear',
    cardImage: 'assets/images/style-card-streetwear.png',
    bannerImage: 'assets/images/banner-streetwear-detail.png',
    description:
      'O Streetwear é um estilo de moda urbana influenciado pela cultura do skate, do hip-hop e da música. Valoriza o conforto, a liberdade de expressão e a personalidade, combinando peças largas, estampas gráficas e referências da cultura das ruas.',
    accent: '#FF6A00',
    essentials: [
      {
        title: 'Parte de cima',
        image: 'assets/images/prod-blusa-oversized-progetto.png',
        text: 'Camisetas oversized, moletons, casacos, jaquetas esportivas, camisetas estampadas, entre outros.'
      },
      {
        title: 'Parte de baixo',
        image: 'assets/images/prod-jorts-militar.png',
        text: 'Calças cargo, jeans largos, calças baggy, bermudas, calças de moletom, entre outros.'
      },
      {
        title: 'Calçados e acessórios',
        image: 'assets/images/prod-bone-progetto.png',
        text: 'Tênis esportivos, bonés, gorros, correntes, mochilas, bolsas transversais, entre outros.'
      }
    ]
  },
  {
    slug: 'y2k',
    name: 'Y2K',
    cardImage: 'assets/images/banner-y2k.png',
    bannerImage: 'assets/images/banner-y2k-detail.png',
    description:
      'O Y2K é uma estética inspirada na moda do final dos anos 90 e início dos anos 2000. Seu nome faz referência ao período da virada do milênio. Combina elementos futuristas, tecnológicos e referências da cultura pop da época, com peças brilhantes, cores vibrantes e modelagens marcantes.',
    accent: '#E61E7A',
    essentials: [
      {
        title: 'Parte de cima',
        image: 'assets/images/prod-regata-borboletas.png',
        text: 'Baby tees, tops curtos, blusas de alças finas, jaquetas metalizadas, camisetas estampadas, entre outros.'
      },
      {
        title: 'Parte de baixo',
        image: 'assets/images/prod-calca-skinny-cintura-baixa.png',
        text: 'Calças de cintura baixa, jeans largos, calças cargo, minissaias, saias plissadas, entre outros.'
      },
      {
        title: 'Calçados e acessórios',
        image: 'assets/images/prod-boina-marrom-estrela.png',
        text: 'Plataformas, tênis robustos, bolsas pequenas, óculos coloridos, cintos largos, presilhas, acessórios metálicos, entre outros.'
      }
    ]
  }
];

function makeProduct(p) {
  const isAccessory = p.category === 'acessorios';
  const isShoe = p.category === 'sapatos';
  return {
    oldPrice: null,
    discount: null,
    gallery: [p.image],
    colors: p.colors || [{ name: 'Padrão', hex: '#7A289B' }],
    sizes: p.sizes !== undefined ? p.sizes : isAccessory ? [] : isShoe ? ['35', '36', '37', '38', '39', '40'] : ['XS', 'S', 'M', 'L', 'XL'],
    isNew: false,
    isOffer: Boolean(p.discount),
    isPinkOffer: false,
    section: 'catalog',
    stock: 14,
    rating: 4.8,
    reviewsCount: 24,
    description: p.description || `${p.name} da coleção oficial KORITA, selecionada para expressar sua estética com conforto, caimento impecável e acabamento premium.`,
    features: p.features || [
      'Design autoral da curadoria KORITA;',
      'Acabamento reforçado e toque confortável;',
      'Combina facilmente com diferentes estéticas alternativas.'
    ],
    ...p
  };
}

export const PRODUCTS = [
  /* ==================== DESTAQUES & NOVIDADES ==================== */
  makeProduct({
    id: 'regata-peixinho-dourado',
    name: 'Regata de bolhas com peixinho dourado',
    category: 'camisas',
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
    styles: ['frutiger-aero', 'decora-kei', 'y2k'],
    isNew: true,
    isOffer: true,
    section: 'featured',
    stock: 18,
    rating: 4.9,
    reviewsCount: 42,
    description:
      'Esta blusa regata bolhas com peixinho dourado apresenta elementos de peixinhos dourados, estrelas e bolhas por toda a sua estampa, modelagem regata e tecido de algodão confortável.',
    features: [
      'Ilustração de peixinho dourado na frente;',
      'Top estilo camisola com decote halter;',
      'Fecho autoamarrado;',
      'Esquema de cores em amarelo pálido e laranja;',
      'Tecido 46% algodão.'
    ]
  }),
  makeProduct({
    id: 'cordao-korita',
    name: 'Cordão Korita Prata',
    category: 'acessorios',
    price: 59.90,
    image: 'assets/images/prod-cordao-korita-prata.png',
    gallery: [
      'assets/images/prod-cordao-korita-modelo.png',
      'assets/images/prod-cordao-korita-prata.png',
      'assets/images/prod-cordao-korita-esmaltado.png'
    ],
    colors: [
      { name: 'Prata Monocromático', hex: '#9E9E9E', galleryIndex: 1 },
      { name: 'Esmaltado Rosa e Roxo', hex: '#E61E7A', galleryIndex: 2 }
    ],
    sizes: [],
    styles: ['juminocore', 'y2k', 'decora-kei', 'fairy-grunge'],
    isNew: true,
    section: 'acessorios',
    stock: 25,
    rating: 5.0,
    reviewsCount: 53,
    description:
      'Este colar de camaleão apresenta um pingente delicado em formato de camaleão estilizado, com cauda enrolada e olho em espiral. Acompanha uma corrente de elos finos com acabamento prateado, trazendo um visual criativo e diferenciado. O pingente está disponível em uma versão esmaltada ou completamente prata.',
    features: [
      'Corrente de elos finos com acabamento prateado;',
      'Pingente disponível em versão colorida ou monocromática;',
      'Versão colorida com detalhes em esmalte rosa e roxo;',
      'Fecho tipo lagosta para fechamento;',
      'Design delicado e temático, ideal para complementar diferentes estilos.'
    ]
  }),
  makeProduct({
    id: 'cordao-korita-esmaltado',
    name: 'Cordão Korita',
    category: 'acessorios',
    price: 69.90,
    image: 'assets/images/prod-cordao-korita-esmaltado.png',
    gallery: [
      'assets/images/prod-cordao-korita-esmaltado.png',
      'assets/images/prod-cordao-korita-modelo.png',
      'assets/images/prod-cordao-korita-prata.png'
    ],
    colors: [
      { name: 'Esmaltado Rosa e Roxo', hex: '#E61E7A', galleryIndex: 0 },
      { name: 'Prata Monocromático', hex: '#9E9E9E', galleryIndex: 2 }
    ],
    sizes: [],
    styles: ['juminocore', 'y2k', 'decora-kei', 'fairy-grunge'],
    isNew: true,
    section: 'acessorios',
    stock: 20,
    rating: 5.0,
    reviewsCount: 41,
    description:
      'Versão esmaltada colorida (rosa e roxo) do colar oficial de camaleão KORITA, com cauda enrolada, olho em espiral e corrente de elos finos com acabamento prateado.',
    features: [
      'Corrente de elos finos com acabamento prateado;',
      'Pingente esmaltado com detalhes em rosa e roxo;',
      'Fecho tipo lagosta para fechamento;',
      'Design exclusivo da marca KORITA.'
    ]
  }),
  makeProduct({
    id: 'blusa-manga-longa-babados',
    name: 'Blusa manga longa com Babados',
    category: 'camisas',
    price: 95.99,
    oldPrice: 199.99,
    discount: 52,
    image: 'assets/images/prod-blusa-babados.png',
    colors: [{ name: 'Off-White Creme', hex: '#F4EAE4' }],
    styles: ['lolita-fashion', 'juminocore'],
    isNew: true,
    isOffer: true,
    section: 'novidades',
    description: 'Blusa romântica de manga longa confeccionada em tecido leve fluido, com babados frontais estruturados, gola delicada com fita de amarração e punhos com laços.'
  }),
  makeProduct({
    id: 'baggy-longline-jorts',
    name: 'Baggy Longline Jorts',
    category: 'shorts',
    price: 210.90,
    image: 'assets/images/prod-baggy-jorts.png',
    colors: [{ name: 'Preto Lavado', hex: '#232326' }],
    styles: ['streetwear', 'y2k', 'fairy-grunge'],
    isNew: true,
    section: 'novidades',
    description: 'Bermuda jeans baggy longline com corte amplo abaixo do joelho, lavagem estonada escura e lenço xadrez removível preso ao passante.'
  }),
  makeProduct({
    id: 'botas-camurca-plataforma-bolsos',
    name: 'Botas camurça plataforma com bolsos',
    category: 'sapatos',
    price: 85.90,
    oldPrice: 190.90,
    discount: 55,
    image: 'assets/images/prod-botas-camurca.png',
    colors: [{ name: 'Marrom Café', hex: '#4B362A' }],
    styles: ['streetwear', 'fairy-grunge', 'y2k'],
    isNew: true,
    isOffer: true,
    section: 'novidades',
    description: 'Botas de cano médio em camurça sintética vegana com bolsos utilitários cargo funcionais nas laterais e solado tratorado plataforma.'
  }),
  makeProduct({
    id: 'saia-teclado-de-piano',
    name: 'Saia de teclado de piano',
    category: 'saias',
    price: 70.90,
    oldPrice: 120.90,
    discount: 41,
    image: 'assets/images/prod-saia-piano.png',
    colors: [{ name: 'Rosa Pastel & Piano', hex: '#F6B8CE' }],
    styles: ['juminocore', 'lolita-fashion', 'decora-kei'],
    isNew: true,
    isOffer: true,
    isPinkOffer: true,
    section: 'novidades',
    description: 'Saia rodada em camadas de babados rosa pastel combinados com estampa criativa de teclas de piano em preto e branco.'
  }),
  makeProduct({
    id: 'blusa-social-com-pins',
    name: 'Blusa social com pins',
    category: 'camisas',
    price: 156.90,
    oldPrice: 240.87,
    discount: 35,
    image: 'assets/images/prod-blusa-social-pins.png',
    colors: [{ name: 'Listrado Rosa Claro', hex: '#E8C5CC' }],
    styles: ['juminocore', 'y2k', 'streetwear'],
    isNew: true,
    isOffer: true,
    isPinkOffer: true,
    section: 'novidades'
  }),
  makeProduct({
    id: 'blusa-frutiger-aero-nos-chineses',
    name: 'Blusa Frutiger Aero com nós chineses',
    category: 'camisas',
    price: 79.90,
    image: 'assets/images/prod-blusa-frutiger.png',
    colors: [{ name: 'Cinza & Turquesa', hex: '#2EB7B0' }],
    styles: ['frutiger-aero', 'streetwear', 'y2k'],
    section: 'featured'
  }),
  makeProduct({
    id: 'camiseta-oversized-fairy-grunge',
    name: 'Camiseta Oversized Kill Your Demons',
    category: 'camisas',
    price: 85.90,
    oldPrice: 159.90,
    discount: 46,
    image: 'assets/images/prod-camiseta-fairy-grunge.png',
    colors: [{ name: 'Verde Musgo Lavado', hex: '#6E7354' }],
    styles: ['fairy-grunge', 'streetwear'],
    isOffer: true,
    section: 'featured'
  }),
  makeProduct({
    id: 'vestido-azul-bebe-babados-lacos',
    name: 'Vestido azul bebê com babados e laços',
    category: 'vestidos',
    price: 259.90,
    oldPrice: 450.90,
    discount: 42,
    image: 'assets/images/prod-vestido-azul-bebe.png',
    colors: [{ name: 'Azul Bebê', hex: '#BDD9F2' }],
    styles: ['lolita-fashion', 'juminocore'],
    isOffer: true,
    section: 'featured'
  }),
  makeProduct({
    id: 'blusa-manga-dupla-caveira',
    name: 'Blusa manga dupla com caveira',
    category: 'camisas',
    price: 156.90,
    image: 'assets/images/prod-blusa-manga-dupla-caveira.png',
    colors: [{ name: 'Branco, Roxo & Rosa', hex: '#7A289B' }],
    styles: ['y2k', 'decora-kei', 'streetwear'],
    section: 'featured'
  }),

  /* ==================== OFERTAS MEAN GIRLS ==================== */
  makeProduct({
    id: 'camisa-manga-curta-rosa',
    name: 'Camisa manga curta',
    category: 'camisas',
    price: 194.90,
    oldPrice: 230.57,
    discount: 15,
    image: 'assets/images/prod-camisa-manga-curta-rosa.png',
    colors: [{ name: 'Rosa & Marrom', hex: '#F3B7C6' }],
    styles: ['y2k', 'streetwear'],
    isOffer: true,
    isPinkOffer: true,
    section: 'ofertas'
  }),
  makeProduct({
    id: 'camisa-shangai-boxy',
    name: 'Camisa shangai boxy',
    category: 'camisas',
    price: 150.00,
    oldPrice: 230.57,
    discount: 35,
    image: 'assets/images/prod-camisa-shangai-boxy.png',
    colors: [{ name: 'Rosa Claro', hex: '#FAD6E3' }],
    styles: ['y2k', 'juminocore', 'frutiger-aero'],
    isOffer: true,
    isPinkOffer: true,
    section: 'ofertas'
  }),
  makeProduct({
    id: 'cardigan-trico-morango',
    name: 'Cardigan de tricô com estampa de morango',
    category: 'casacos',
    price: 197.80,
    oldPrice: 397.67,
    discount: 50,
    image: 'assets/images/prod-cardigan-morango.png',
    colors: [{ name: 'Rosa Morango', hex: '#F9B4C9' }],
    styles: ['juminocore', 'lolita-fashion', 'y2k'],
    isOffer: true,
    isPinkOffer: true,
    section: 'ofertas'
  }),

  /* ==================== ACESSÓRIOS (PÁGINAS 14 & 17) ==================== */
  makeProduct({
    id: 'oculos-azul-transparente',
    name: 'Óculos azul transparente',
    category: 'acessorios',
    price: 47.95,
    image: 'assets/images/prod-oculos-azul.png',
    colors: [{ name: 'Azul Translúcido', hex: '#38BDF8' }],
    styles: ['frutiger-aero', 'y2k'],
    isNew: true,
    section: 'acessorios',
    description: 'Óculos esportivo retrô em acetato azul translúcido com lentes com proteção UV400. Ícone absoluto da estética Frutiger Aero e Y2K.'
  }),
  makeProduct({
    id: 'boina-rosa-arco-iris',
    name: 'Boina rosa com detalhes em arco-íris',
    category: 'acessorios',
    price: 67.90,
    image: 'assets/images/prod-boina-rosa-arcoiris.png',
    colors: [{ name: 'Rosa Arco-íris', hex: '#F472B6' }],
    styles: ['decora-kei', 'juminocore'],
    isNew: true,
    isPinkOffer: true,
    section: 'acessorios',
    description: 'Boina estruturada rosa chiclete com faixa listrada em cores arco-íris e aplicações florais bordadas.'
  }),
  makeProduct({
    id: 'chaveiro-korita',
    name: 'Chaveiro Korita',
    category: 'acessorios',
    price: 25.90,
    oldPrice: 89.90,
    discount: 70,
    image: 'assets/images/prod-chaveiro-korita.png',
    colors: [{ name: 'Roxo & Rosa Korita', hex: '#3F0071' }],
    styles: ['juminocore', 'decora-kei', 'streetwear'],
    isNew: true,
    isOffer: true,
    section: 'acessorios',
    description: 'Chaveiro de pelúcia oficial do mascote camaleão da KORITA! Super macio, com argola metálica reforçada para mochilas, bolsas e chaves.'
  }),
  makeProduct({
    id: 'boina-marrom-estrela',
    name: 'Boina marrom com estrela',
    category: 'acessorios',
    price: 60.90,
    image: 'assets/images/prod-boina-marrom-estrela.png',
    colors: [{ name: 'Marrom Estonado', hex: '#4B3A32' }],
    styles: ['y2k', 'fairy-grunge', 'streetwear'],
    isNew: true,
    section: 'acessorios',
    description: 'Boina estilo newsboy em jeans estonado escuro com aplicação de estrela animal print e tachas metálicas.'
  }),
  makeProduct({
    id: 'bone-vermelho-progetto',
    name: 'Boné vermelho Progetto',
    category: 'acessorios',
    price: 79.90,
    image: 'assets/images/prod-bone-progetto.png',
    colors: [{ name: 'Branco & Vermelho', hex: '#DC2626' }],
    styles: ['streetwear', 'y2k'],
    isNew: true,
    section: 'acessorios',
    description: 'Boné aba curva branco com aba vermelha contrastante e bordado frontal Progetto em alto relevo.'
  }),
  makeProduct({
    id: 'gravata-rosa-linhas',
    name: 'Gravata rosa com linhas',
    category: 'acessorios',
    price: 79.90,
    image: 'assets/images/prod-gravata-rosa.png',
    colors: [{ name: 'Rosa Listrado', hex: '#F3B7C6' }],
    styles: ['juminocore', 'y2k', 'lolita-fashion'],
    section: 'acessorios'
  }),
  makeProduct({
    id: 'chaveiro-rabo-guaxinim',
    name: 'Chaveiro Rabo de Guaxinim',
    category: 'acessorios',
    price: 79.90,
    image: 'assets/images/prod-chaveiro-rabo-guaxinim.png',
    colors: [{ name: 'Marrom Mesclado', hex: '#5C4433' }],
    styles: ['fairy-grunge', 'y2k'],
    section: 'acessorios'
  }),
  makeProduct({
    id: 'corrente-faixa-preta',
    name: 'Corrente com Faixa Preta',
    category: 'acessorios',
    price: 79.90,
    image: 'assets/images/prod-corrente-faixa-preta.png',
    colors: [{ name: 'Prata & Preto', hex: '#1F1F23' }],
    styles: ['streetwear', 'fairy-grunge', 'y2k'],
    section: 'acessorios'
  }),
  makeProduct({
    id: 'cinto-marrom-estrelas',
    name: 'Cinto Marrom com detalhes de estrelas',
    category: 'acessorios',
    price: 79.90,
    image: 'assets/images/prod-cinto-marrom-estrelas.png',
    colors: [{ name: 'Marrom Couro', hex: '#6B3E26' }],
    styles: ['fairy-grunge', 'y2k'],
    section: 'acessorios'
  }),
  makeProduct({
    id: 'touca-cinza-estrela',
    name: 'Touca Cinza estampada de estrela',
    category: 'acessorios',
    price: 79.90,
    image: 'assets/images/prod-touca-cinza-estrela.png',
    colors: [{ name: 'Cinza Mescla', hex: '#71717A' }],
    styles: ['streetwear', 'y2k', 'fairy-grunge'],
    section: 'acessorios'
  }),

  /* ==================== SAIAS (PÁGINA 17) ==================== */
  makeProduct({
    id: 'saia-fluida-marrom-fairy',
    name: 'Saia fluida em camadas marrom',
    category: 'saias',
    price: 129.99,
    image: 'assets/images/prod-saia-longa-marrom.png',
    colors: [{ name: 'Marrom Terra', hex: '#543527' }],
    styles: ['fairy-grunge'],
    description: 'Saia longa fluida em camadas com caimento leve e cintura elástica, peça essencial do Fairy Grunge.'
  }),
  makeProduct({
    id: 'saia-preta-longa-laco',
    name: 'Saia preta longa com laço',
    category: 'saias',
    price: 136.95,
    image: 'assets/images/prod-saia-preta-laco.png',
    colors: [{ name: 'Preto Renda', hex: '#18181B' }],
    styles: ['fairy-grunge', 'lolita-fashion']
  }),

  /* ==================== CALÇAS (PÁGINA 17) ==================== */
  makeProduct({
    id: 'calca-verde-detalhes-amarelos',
    name: 'Calça verde com detalhes amarelos',
    category: 'calcas',
    price: 90.90,
    image: 'assets/images/prod-calca-verde-amarela.png',
    colors: [{ name: 'Verde Limão', hex: '#84CC16' }],
    styles: ['frutiger-aero', 'streetwear']
  }),
  makeProduct({
    id: 'calca-skinny-cintura-baixa',
    name: 'Calça skinny cintura baixa',
    category: 'calcas',
    price: 89.00,
    image: 'assets/images/prod-calca-skinny-cintura-baixa.png',
    colors: [{ name: 'Jeans Azul Médio', hex: '#3B5998' }],
    styles: ['y2k', 'fairy-grunge']
  }),
  makeProduct({
    id: 'calca-baggy-militar',
    name: 'Calça baggy estampa militar desbotada',
    category: 'calcas',
    price: 110.00,
    image: 'assets/images/prod-calca-baggy-militar.png',
    colors: [{ name: 'Camuflado Vintage', hex: '#556B2F' }],
    styles: ['streetwear', 'fairy-grunge']
  }),
  makeProduct({
    id: 'calca-baggy-preta-estrelas',
    name: 'Calça baggy preta com estrelas',
    category: 'calcas',
    price: 110.00,
    image: 'assets/images/prod-calca-baggy-preta-estrelas.png',
    colors: [{ name: 'Preto Estrelas', hex: '#27272A' }],
    styles: ['streetwear', 'y2k']
  }),
  makeProduct({
    id: 'calca-tres-em-uma',
    name: 'Calça três em uma estampada',
    category: 'calcas',
    price: 95.90,
    image: 'assets/images/prod-calca-tres-em-uma.png',
    colors: [{ name: 'Azul Estampado', hex: '#60A5FA' }],
    styles: ['juminocore', 'decora-kei', 'streetwear']
  }),
  makeProduct({
    id: 'calca-branca-varios-cintos',
    name: 'Calça branca com vários cintos',
    category: 'calcas',
    price: 120.85,
    image: 'assets/images/prod-calca-branca-cintos.png',
    colors: [{ name: 'Cinza Claro', hex: '#D4D4D8' }],
    styles: ['streetwear', 'y2k']
  }),
  makeProduct({
    id: 'calca-baggy-vermelha-cruz',
    name: 'Calça baggy vermelha com estampa de cruz',
    category: 'calcas',
    price: 150.90,
    image: 'assets/images/prod-calca-baggy-vermelha-cruz.png',
    colors: [{ name: 'Terracota Vermelho', hex: '#9A3412' }],
    styles: ['streetwear', 'y2k']
  }),

  /* ==================== SHORTS (PÁGINA 17) ==================== */
  makeProduct({
    id: 'jorts-rosa-decoracoes-fofas',
    name: 'Jorts rosa com decorações fofas',
    category: 'shorts',
    price: 125.95,
    image: 'assets/images/prod-jorts-rosa-decoracoes.png',
    colors: [{ name: 'Rosa Chiclete', hex: '#EC4899' }],
    styles: ['decora-kei', 'juminocore'],
    isPinkOffer: true
  }),
  makeProduct({
    id: 'shorts-jeans-bordados-fofos',
    name: 'Shorts jeans com bordados fofos',
    category: 'shorts',
    price: 69.90,
    image: 'assets/images/prod-shorts-jeans-bordados.png',
    colors: [{ name: 'Denim Azul', hex: '#2563EB' }],
    styles: ['juminocore', 'decora-kei']
  }),
  makeProduct({
    id: 'jorts-estampa-militar',
    name: 'Jorts com estampas militar',
    category: 'shorts',
    price: 65.90,
    image: 'assets/images/prod-jorts-militar.png',
    colors: [{ name: 'Camuflado Verde', hex: '#3F6212' }],
    styles: ['streetwear', 'fairy-grunge']
  }),
  makeProduct({
    id: 'jorts-jeans-babados-brancos',
    name: 'Jorts jeans com babados brancos',
    category: 'shorts',
    price: 50.99,
    image: 'assets/images/prod-jorts-jeans-babados.png',
    colors: [{ name: 'Jeans Claro', hex: '#93C5FD' }],
    styles: ['y2k', 'juminocore']
  }),

  /* ==================== CAMISAS EXTRAS (PÁGINA 17) ==================== */
  makeProduct({
    id: 'regata-estampada-borboletas',
    name: 'Regata estampada de borboletas',
    category: 'camisas',
    price: 38.90,
    image: 'assets/images/prod-regata-borboletas.png',
    colors: [{ name: 'Marrom Borboletas', hex: '#785A46' }],
    styles: ['y2k', 'fairy-grunge']
  }),
  makeProduct({
    id: 'blusa-oversized-progetto',
    name: 'Blusa oversized com falsa regata Progetto',
    category: 'camisas',
    price: 98.90,
    image: 'assets/images/prod-blusa-oversized-progetto.png',
    colors: [{ name: 'Branco & Verde Limão', hex: '#A3E635' }],
    styles: ['streetwear', 'frutiger-aero']
  }),

  /* ==================== VESTIDOS (PÁGINA 17) ==================== */
  makeProduct({
    id: 'vestido-azul-laco-preto',
    name: 'Vestido azul desbotado reto com laço preto',
    category: 'vestidos',
    price: 150.99,
    image: 'assets/images/prod-vestido-azul-laco-preto.png',
    colors: [{ name: 'Azul Acinzentado', hex: '#94A3B8' }],
    styles: ['lolita-fashion', 'juminocore']
  }),
  makeProduct({
    id: 'vestido-babado-flores',
    name: 'Vestido com babado e detalhes de flores',
    category: 'vestidos',
    price: 100.98,
    image: 'assets/images/prod-vestido-babado-flores.png',
    colors: [{ name: 'Rosa Floral', hex: '#FBCFE8' }],
    styles: ['lolita-fashion', 'juminocore'],
    isPinkOffer: true
  }),
  makeProduct({
    id: 'vestido-rosa-babados',
    name: 'Vestido rosa com babados',
    category: 'vestidos',
    price: 249.90,
    image: 'assets/images/prod-vestido-rosa-babados.png',
    colors: [{ name: 'Rosa Pastel', hex: '#F9A8D4' }],
    styles: ['lolita-fashion'],
    isPinkOffer: true
  }),
  makeProduct({
    id: 'vestido-formal-nos-chineses',
    name: 'Vestido formal com nós chineses',
    category: 'vestidos',
    price: 123.90,
    image: 'assets/images/prod-vestido-formal-nos-chineses.png',
    colors: [{ name: 'Rosa Antigo', hex: '#D8A39D' }],
    styles: ['lolita-fashion', 'y2k']
  }),
  makeProduct({
    id: 'vestido-preto-amarracao',
    name: 'Vestido preto com amarração em cima',
    category: 'vestidos',
    price: 140.99,
    image: 'assets/images/prod-vestido-preto-amarracao.png',
    colors: [{ name: 'Preto', hex: '#18181B' }],
    styles: ['fairy-grunge', 'y2k']
  }),

  /* ==================== SAPATOS (PÁGINA 17) ==================== */
  makeProduct({
    id: 'botas-combate-camurca-fairy',
    name: 'Bota marrom com cadarço',
    category: 'sapatos',
    price: 100.00,
    image: 'assets/images/prod-botas-combate-marrom.png',
    colors: [{ name: 'Marrom Envelhecido', hex: '#433329' }],
    styles: ['fairy-grunge', 'streetwear']
  }),
  makeProduct({
    id: 'mary-jane-preta',
    name: 'Mary Jane preta',
    category: 'sapatos',
    price: 99.99,
    image: 'assets/images/prod-mary-jane-preta.png',
    colors: [{ name: 'Preto Verniz', hex: '#18181B' }],
    styles: ['lolita-fashion', 'y2k']
  }),
  makeProduct({
    id: 'tenis-vermelho-maca',
    name: 'Tênis vermelho com detalhes de maçã',
    category: 'sapatos',
    price: 109.99,
    image: 'assets/images/prod-tenis-vermelho-maca.png',
    colors: [{ name: 'Creme & Vermelho', hex: '#B91C1C' }],
    styles: ['juminocore', 'decora-kei', 'streetwear']
  }),
  makeProduct({
    id: 'sapato-preto-plataforma-prata',
    name: 'Sapato preto plataforma e detalhes em prata',
    category: 'sapatos',
    price: 100.00,
    image: 'assets/images/prod-sapato-preto-plataforma-prata.png',
    colors: [{ name: 'Preto & Prata', hex: '#111827' }],
    styles: ['fairy-grunge', 'streetwear', 'y2k']
  }),
  makeProduct({
    id: 'mary-jane-detalhes-prata',
    name: 'Mary Jane preta com detalhes em prata',
    category: 'sapatos',
    price: 95.00,
    image: 'assets/images/prod-mary-jane-detalhes-prata.png',
    colors: [{ name: 'Preto Tachas Prata', hex: '#18181B' }],
    styles: ['lolita-fashion', 'fairy-grunge']
  }),
  makeProduct({
    id: 'sapato-salto-estampado',
    name: 'Sapato com salto estampado',
    category: 'sapatos',
    price: 150.90,
    image: 'assets/images/prod-sapato-salto-estampado.png',
    colors: [{ name: 'Patchwork Colorido', hex: '#EC4899' }],
    styles: ['decora-kei', 'juminocore']
  }),

  /* ==================== CASACOS (PÁGINA 17) ==================== */
  makeProduct({
    id: 'casaco-jeans-pelucia-capuz',
    name: 'Casaco jeans com pelúcia no capuz',
    category: 'casacos',
    price: 120.00,
    image: 'assets/images/prod-casaco-jeans-pelucia.png',
    colors: [{ name: 'Marrom Café', hex: '#574337' }],
    styles: ['y2k', 'fairy-grunge']
  }),
  makeProduct({
    id: 'casaco-nos-chineses-listras',
    name: 'Casaco com nós chineses e listras',
    category: 'casacos',
    price: 115.00,
    image: 'assets/images/prod-casaco-nos-chineses-listras.png',
    colors: [{ name: 'Azul Marinho', hex: '#1E3A5F' }],
    styles: ['streetwear', 'frutiger-aero']
  }),
  makeProduct({
    id: 'casaco-pelos-branco',
    name: 'Casaco de pelos branco',
    category: 'casacos',
    price: 120.00,
    image: 'assets/images/prod-casaco-pelos-branco.png',
    colors: [{ name: 'Off-White Pelúcia', hex: '#F5F5F4' }],
    styles: ['juminocore', 'y2k']
  }),
  makeProduct({
    id: 'cardigan-offwhite-bordados',
    name: 'Cardigan off white com diferentes bordados',
    category: 'casacos',
    price: 150.00,
    image: 'assets/images/prod-cardigan-offwhite-bordados.png',
    colors: [{ name: 'Off-White Bordado', hex: '#EFECE6' }],
    styles: ['juminocore', 'decora-kei']
  }),
  makeProduct({
    id: 'casaco-xadrez-estrelas',
    name: 'Casaco estampado xadrez bordado de estrelas',
    category: 'casacos',
    price: 130.00,
    image: 'assets/images/prod-casaco-xadrez-estrelas.png',
    colors: [{ name: 'Xadrez Azul & Branco', hex: '#60A5FA' }],
    styles: ['juminocore', 'streetwear', 'y2k']
  }),
  makeProduct({
    id: 'casaco-sem-capuz-xadrez',
    name: 'Casaco sem capuz estampado com xadrez',
    category: 'casacos',
    price: 120.00,
    image: 'assets/images/prod-casaco-sem-capuz-xadrez.png',
    colors: [{ name: 'Xadrez Marrom', hex: '#8B6F4E' }],
    styles: ['fairy-grunge', 'juminocore']
  }),
  makeProduct({
    id: 'casaco-coelho-colorido',
    name: 'Casaco de coelho seis cores com detalhes coloridos',
    category: 'casacos',
    price: 223.97,
    image: 'assets/images/prod-casaco-coelho-colorido.png',
    colors: [{ name: 'Arco-íris Pastel', hex: '#38BDF8' }],
    styles: ['decora-kei', 'juminocore']
  })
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
