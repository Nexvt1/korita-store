import { HERO_SLIDES, STYLES, PRODUCTS, CLOTHING_CATEGORIES } from './data.js?v=5';
import { store, formatBRL } from './store.js?v=5';
import { renderCheckoutPage, resetCheckout } from './checkout.js?v=5';

const appMain = document.getElementById('appMain');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartBadge = document.getElementById('cartBadge');
const drawerCount = document.getElementById('drawerCount');
const cartItemsList = document.getElementById('cartItemsList');
const cartDrawerFooter = document.getElementById('cartDrawerFooter');
const freeShippingBar = document.getElementById('freeShippingBar');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalBody = document.getElementById('modalBody');
const toastContainer = document.getElementById('toastContainer');
const searchInput = document.getElementById('headerSearchInput');

let heroInterval = null;
let heroIndex = 0;

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function navigate(hash) {
  if (window.location.hash === hash) {
    renderRoute();
  } else {
    window.location.hash = hash;
  }
}

function cartIconSvg() {
  return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 9h2V6h3V4h-3V1h-2v3H8v2h3v3zm-4 9c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zm-9.83-3.25.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.86-7.01L19.42 4h-.01l-1.1 2-2.76 5H8.53l-.13-.27L6.16 6l-.95-2-.94-2H1v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.13 0-.25-.11-.25-.25z"/></svg>`;
}

function heartIconSvg(filled = false) {
  return filled
    ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`
    : `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
}

function renderProductCard(product) {
  const wished = store.isWishlisted(product.id);
  return `
    <article class="product-card" data-product-card="${product.id}">
      <button class="product-card-wish ${wished ? 'active' : ''}" data-wish="${product.id}" aria-label="Favoritar ${product.name}">
        ${heartIconSvg(wished)}
      </button>
      <div class="product-thumb" data-open-product="${product.id}">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <h3 class="product-name" data-open-product="${product.id}">${product.name}</h3>
      <div class="product-pricing">
        <div class="price-row">
          <span class="price-current">${formatBRL(product.price)}</span>
          ${product.discount ? `<span class="discount-pill">-${product.discount}%</span>` : ''}
        </div>
        <span class="price-old">${product.oldPrice ? formatBRL(product.oldPrice) : ''}</span>
      </div>
      <button class="btn-add-cart" data-quick-add="${product.id}">
        ${cartIconSvg()}
        Adicionar ao carrinho
      </button>
    </article>
  `;
}

function bindProductCardEvents(root) {
  root.querySelectorAll('[data-open-product]').forEach((el) => {
    el.addEventListener('click', () => navigate(`#produto/${el.dataset.openProduct}`));
  });
  root.querySelectorAll('[data-quick-add]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const prod = store.addToCart(btn.dataset.quickAdd);
      if (prod) {
        toast(`"${prod.name}" adicionado ao carrinho!`);
        openCart();
      }
    });
  });
  root.querySelectorAll('[data-wish]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const added = store.toggleWishlist(btn.dataset.wish);
      btn.classList.toggle('active', added);
      btn.innerHTML = heartIconSvg(added);
      toast(added ? 'Adicionado aos favoritos 💜' : 'Removido dos favoritos');
    });
  });
}

/* ==================== VIEWS ==================== */

function renderHome() {
  const novidades = PRODUCTS.filter((p) => p.section === 'novidades').slice(0, 5);
  const destaques = PRODUCTS.filter((p) => p.section === 'featured').slice(0, 5);

  appMain.innerHTML = `
    <section class="hero-carousel" id="heroCarousel">
      <div class="hero-track" id="heroTrack">
        ${HERO_SLIDES.map(
          (slide) => `
          <div class="hero-slide" data-route="${slide.route}">
            <img src="${slide.image}" alt="${slide.alt}" />
          </div>
        `
        ).join('')}
      </div>
      <button class="hero-arrow prev" id="heroPrev" aria-label="Slide anterior">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      <button class="hero-arrow next" id="heroNext" aria-label="Próximo slide">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button>
      <div class="hero-dots">
        ${HERO_SLIDES.map(
          (_, idx) => `<button class="hero-dot ${idx === 0 ? 'active' : ''}" data-hero-dot="${idx}" aria-label="Slide ${idx + 1}"></button>`
        ).join('')}
      </div>
    </section>

    <section class="section-block">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Novidades</h2>
          <a href="#novidades" class="section-link">Ver todos os lançamentos →</a>
        </div>
        <div class="product-grid">
          ${novidades.map(renderProductCard).join('')}
        </div>
      </div>
    </section>

    <section class="home-styles-trio" aria-label="Explore nossas estéticas">
      <div class="trio-tile" data-route="#estilo/juminocore">
        <img src="assets/images/style-home-juminocore.png" alt="JuminoCore" />
        <div class="trio-overlay"><span class="trio-cta">Explorar JuminoCore →</span></div>
      </div>
      <div class="trio-tile" data-route="#estilo/decora-kei">
        <img src="assets/images/style-home-decora-kei.png" alt="Decora Kei" />
        <div class="trio-overlay"><span class="trio-cta">Explorar Decora Kei →</span></div>
      </div>
      <div class="trio-tile" data-route="#estilo/frutiger-aero">
        <img src="assets/images/style-home-frutiger-aero.png" alt="Frutiger Aero" />
        <div class="trio-overlay"><span class="trio-cta">Explorar Frutiger Aero →</span></div>
      </div>
    </section>

    <section class="section-block">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Destaques da Korita</h2>
          <a href="#ofertas" class="section-link">Ver Ofertas Mean Girls →</a>
        </div>
        <div class="product-grid">
          ${destaques.map(renderProductCard).join('')}
        </div>
      </div>
    </section>
  `;

  bindProductCardEvents(appMain);

  // Hero carousel logic
  heroIndex = 0;
  const track = document.getElementById('heroTrack');
  const dots = appMain.querySelectorAll('[data-hero-dot]');

  const goSlide = (idx) => {
    heroIndex = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
    if (track) track.style.transform = `translateX(-${heroIndex * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === heroIndex));
  };

  document.getElementById('heroPrev')?.addEventListener('click', () => goSlide(heroIndex - 1));
  document.getElementById('heroNext')?.addEventListener('click', () => goSlide(heroIndex + 1));
  dots.forEach((d) => d.addEventListener('click', () => goSlide(Number(d.dataset.heroDot))));

  clearInterval(heroInterval);
  heroInterval = setInterval(() => goSlide(heroIndex + 1), 5500);

  appMain.querySelectorAll('[data-route]').forEach((el) => {
    el.addEventListener('click', () => navigate(el.dataset.route));
  });
}

function renderEstilos() {
  const mainPosters = STYLES.slice(0, 5);
  const extraStyles = STYLES.slice(5);

  appMain.innerHTML = `
    <section class="styles-hero">
      <div class="container">
        <span class="eyebrow">DESCUBRA SEU ESTILO</span>
        <h1>Seu estilo, suas regras.</h1>
        <p>Conheça estéticas, explore combinações e descubra novas formas de expressar quem você é.</p>
      </div>
    </section>

    <section class="styles-strip-grid">
      ${mainPosters
        .map(
          (st) => `
        <div class="style-poster-card" data-style-slug="${st.slug}">
          <img src="${st.cardImage}" alt="${st.name}" />
          <span class="style-poster-badge">Conhecer ${st.name} →</span>
        </div>
      `
        )
        .join('')}
    </section>

    <section class="section-block">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Mais Estéticas Korita</h2>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;">
          ${extraStyles
            .map(
              (st) => `
            <div class="product-card" style="cursor:pointer;padding:0;overflow:hidden;" data-style-slug="${st.slug}">
              <img src="${st.cardImage}" alt="${st.name}" style="height:240px;width:100%;object-fit:cover;" />
              <div style="padding:20px;">
                <h3 style="margin:0 0 8px;color:var(--korita-purple);font-family:'Space Grotesk',sans-serif;font-size:1.35rem;">${st.name}</h3>
                <p style="margin:0 0 14px;font-size:0.9rem;color:var(--korita-muted);">${st.description}</p>
                <span class="section-link">Explorar estética →</span>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;

  appMain.querySelectorAll('[data-style-slug]').forEach((card) => {
    card.addEventListener('click', () => navigate(`#estilo/${card.dataset.styleSlug}`));
  });
}

function renderStyleDetail(slug) {
  const style = STYLES.find((s) => s.slug === slug) || STYLES[0];
  const styleProducts = PRODUCTS.filter((p) => p.styles.includes(style.slug));

  appMain.innerHTML = `
    <section class="style-detail-banner">
      <img src="${style.bannerImage}" alt="${style.name}" />
    </section>

    <section class="style-detail-info">
      <div class="container">
        <div class="style-detail-grid">
          <div>
            <h2>Conheça o estilo</h2>
            <p class="style-detail-desc">${style.description}</p>
            <div style="margin-top:24px;">
              <a href="#estilos" class="btn-secondary" style="border-color:#fff;color:#fff;display:inline-block;">← Ver todos os estilos</a>
            </div>
          </div>
          <div>
            <h2>Peças essenciais</h2>
            <div class="essentials-grid">
              ${style.essentials
                .map(
                  (es) => `
                <div class="essential-card">
                  <div class="essential-img-box">
                    <img src="${es.image}" alt="${es.title}" />
                  </div>
                  <p>${es.text}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Peças ${style.name} na Korita</h2>
          <span style="color:var(--korita-muted);font-weight:700;">${styleProducts.length} produtos encontrados</span>
        </div>
        <div class="product-grid">
          ${styleProducts.map(renderProductCard).join('')}
        </div>
      </div>
    </section>
  `;

  bindProductCardEvents(appMain);
}

function renderNovidades() {
  const newProducts = PRODUCTS.filter((p) => p.isNew);
  const rest = PRODUCTS.filter((p) => !p.isNew).slice(0, 5);

  appMain.innerHTML = `
    <section class="novidades-banner">
      <img src="assets/images/banner-novidades.png" alt="Viva o Novo" class="novidades-banner-bg" />
      <div class="container">
        <div class="novidades-banner-content">
          <span class="eyebrow">NOVIDADES</span>
          <h1>Viva o Novo</h1>
          <p>Peças que acabaram de chegar pra você se expressar do seu jeito.</p>
        </div>
      </div>
    </section>

    <section class="novidades-lavender-band">
      <div class="container">
        <span class="eyebrow">LANÇAMENTOS</span>
        <div class="section-header">
          <h2 class="section-title">Peças que acabaram de chegar</h2>
        </div>
        <div class="product-grid">
          ${newProducts.map(renderProductCard).join('')}
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Você também pode amar</h2>
        </div>
        <div class="product-grid">
          ${rest.map(renderProductCard).join('')}
        </div>
      </div>
    </section>
  `;

  bindProductCardEvents(appMain);
}

function renderOfertas() {
  const pinkOffers = PRODUCTS.filter((p) => p.isPinkOffer);
  const otherOffers = PRODUCTS.filter((p) => p.isOffer && !p.isPinkOffer);

  appMain.innerHTML = `
    <section class="ofertas-banner">
      <img src="assets/images/banner-ofertas-meangirls.png" alt="Oferta Mean Girls - Até 50% off nas roupas Rosas" />
    </section>

    <section class="ofertas-pink-band">
      <div class="container">
        <span class="eyebrow">ROSA É A COR DO MOMENTO!</span>
        <div class="section-header">
          <h2 class="section-title">Peças em ofertas</h2>
          <button class="btn-secondary" id="applyQuartaRosaBtn" style="border-color:#fff;color:#fff;">
            🎟️ Aplicar cupom QUARTAROSA (+15% OFF)
          </button>
        </div>
        <div class="product-grid">
          ${pinkOffers.map(renderProductCard).join('')}
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Mais Ofertas Imperdíveis</h2>
        </div>
        <div class="product-grid">
          ${otherOffers.map(renderProductCard).join('')}
        </div>
      </div>
    </section>
  `;

  bindProductCardEvents(appMain);
  document.getElementById('applyQuartaRosaBtn')?.addEventListener('click', () => {
    const res = store.applyCoupon('QUARTAROSA');
    toast(res.message);
  });
}

function renderAcessorios() {
  const acessorios = PRODUCTS.filter((p) => p.category === 'acessorios');
  const highlights = acessorios.slice(0, 5);
  const others = acessorios.slice(5);

  appMain.innerHTML = `
    <section class="novidades-banner">
      <img src="assets/images/banner-novidades.png" alt="Acessórios Korita" class="novidades-banner-bg" />
      <div class="container">
        <div class="novidades-banner-content">
          <span class="eyebrow">NOVIDADES</span>
          <h1>Viva o Novo</h1>
          <p>Peças que acabaram de chegar pra você se expressar do seu jeito.</p>
        </div>
      </div>
    </section>

    <section class="novidades-lavender-band">
      <div class="container">
        <span class="eyebrow">ACESSÓRIOS</span>
        <div class="section-header">
          <h2 class="section-title">Estilize seus looks</h2>
        </div>
        <div class="product-grid">
          ${highlights.map(renderProductCard).join('')}
        </div>
      </div>
    </section>

    ${
      others.length > 0
        ? `
      <section class="section-block">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Todos os Acessórios Korita</h2>
            <span style="color:var(--korita-muted);font-weight:700;">${acessorios.length} itens</span>
          </div>
          <div class="product-grid">
            ${others.map(renderProductCard).join('')}
          </div>
        </div>
      </section>
    `
        : ''
    }
  `;

  bindProductCardEvents(appMain);
}

function renderRoupas(activeCat = 'all', sortBy = 'relevance') {
  const allClothes = PRODUCTS.filter((p) => p.category !== 'acessorios');
  const sortList = (items) => {
    if (sortBy === 'price-asc') return [...items].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...items].sort((a, b) => b.price - a.price);
    if (sortBy === 'discount') return [...items].sort((a, b) => (b.discount || 0) - (a.discount || 0));
    return items;
  };

  const categoriesToShow =
    activeCat === 'all'
      ? CLOTHING_CATEGORIES.filter((c) => c.id !== 'all')
      : CLOTHING_CATEGORIES.filter((c) => c.id === activeCat);

  appMain.innerHTML = `
    <section class="roupas-purple-page">
      <div class="container">
        <span class="eyebrow">CATÁLOGO COMPLETO</span>
        <div class="section-header">
          <h1 class="section-title">Roupas & Calçados KORITA</h1>
          <span style="color:var(--korita-lavender-light);font-weight:700;">${allClothes.length} peças</span>
        </div>

        <div class="catalog-toolbar">
          <div class="filter-chips">
            ${CLOTHING_CATEGORIES.map(
              (cat) => `<button class="filter-chip ${activeCat === cat.id ? 'active' : ''}" data-cat-filter="${cat.id}">${cat.label}</button>`
            ).join('')}
          </div>
          <select class="sort-select" id="roupasSortSelect">
            <option value="relevance" ${sortBy === 'relevance' ? 'selected' : ''}>Ordenar: Relevância</option>
            <option value="price-asc" ${sortBy === 'price-asc' ? 'selected' : ''}>Menor preço</option>
            <option value="price-desc" ${sortBy === 'price-desc' ? 'selected' : ''}>Maior preço</option>
            <option value="discount" ${sortBy === 'discount' ? 'selected' : ''}>Maior desconto</option>
          </select>
        </div>

        ${categoriesToShow
          .map((cat) => {
            const list = sortList(allClothes.filter((p) => p.category === cat.id));
            if (list.length === 0) return '';
            return `
              <h2 class="roupas-category-heading">${cat.label}</h2>
              <div class="product-grid">
                ${list.map(renderProductCard).join('')}
              </div>
            `;
          })
          .join('')}
      </div>
    </section>
  `;

  bindProductCardEvents(appMain);

  appMain.querySelectorAll('[data-cat-filter]').forEach((btn) => {
    btn.addEventListener('click', () => renderRoupas(btn.dataset.catFilter, sortBy));
  });
  document.getElementById('roupasSortSelect')?.addEventListener('change', (e) => {
    renderRoupas(activeCat, e.target.value);
  });
}

function renderProductDetail(productId) {
  const product = store.getProduct(productId) || PRODUCTS[0];
  let activeImageIdx = 0;
  let selectedColor = product.colors[0]?.name || 'Padrão';
  let selectedSize =
    product.sizes.length > 0 ? (product.sizes.includes('M') ? 'M' : product.sizes[0]) : 'Único';

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.styles.some((s) => product.styles.includes(s))
  ).slice(0, 5);

  const renderPdp = () => {
    const wished = store.isWishlisted(product.id);
    const currentImage = product.gallery[activeImageIdx] || product.image;

    appMain.innerHTML = `
      <section class="pdp-wrapper">
        <div class="container">
          <nav class="pdp-breadcrumb">
            <a href="#home">Home</a> ›
            <a href="#estilo/${product.styles[0]}">${STYLES.find((s) => s.slug === product.styles[0])?.name || 'Estilos'}</a> ›
            <span>${product.name}</span>
          </nav>

          <div class="pdp-main">
            <div>
              <div class="pdp-gallery">
                <div class="pdp-thumbs">
                  ${product.gallery
                    .map(
                      (img, idx) => `
                    <button class="pdp-thumb-btn ${idx === activeImageIdx ? 'active' : ''}" data-thumb-idx="${idx}">
                      <img src="${img}" alt="${product.name} ${idx + 1}" />
                    </button>
                  `
                    )
                    .join('')}
                </div>
                <div class="pdp-stage">
                  <img src="${currentImage}" alt="${product.name}" />
                  ${
                    product.gallery.length > 1
                      ? `<div class="pdp-dots">
                          ${product.gallery
                            .map(
                              (_, idx) => `<button class="pdp-dot ${idx === activeImageIdx ? 'active' : ''}" data-thumb-idx="${idx}"></button>`
                            )
                            .join('')}
                        </div>`
                      : ''
                  }
                </div>
              </div>

              <div class="pdp-details-box">
                <h3>O que é:</h3>
                <p>${product.description}</p>
                <h3>Recursos:</h3>
                <ul>
                  ${product.features.map((f) => `<li>${f}</li>`).join('')}
                </ul>
              </div>
            </div>

            <div class="pdp-info">
              <h1>${product.name}</h1>
              <div class="pdp-meta-row">
                <span>★ ${product.rating.toFixed(1)} (${product.reviewsCount} avaliações)</span>
                <span>•</span>
                <span>${product.stock} em estoque</span>
              </div>

              ${product.oldPrice ? `<div class="pdp-old-price">${formatBRL(product.oldPrice)}</div>` : ''}
              <div class="pdp-price">${formatBRL(product.price)}</div>
              <div class="pdp-installments">
                ou até <strong>6x de ${formatBRL(product.price / 6)} sem juros</strong> • 5% OFF no PIX (${formatBRL(product.price * 0.95)})
              </div>

              <div class="pdp-option-label">
                <span>Cor: <strong style="color:#fff;">${selectedColor}</strong></span>
              </div>
              <div class="color-swatches">
                ${product.colors
                  .map(
                    (c) => `
                  <button
                    class="color-swatch ${c.name === selectedColor ? 'active' : ''}"
                    style="background:${c.hex};"
                    title="${c.name}"
                    data-color-name="${c.name}"
                    data-gallery-index="${c.galleryIndex ?? 0}"
                  ></button>
                `
                  )
                  .join('')}
              </div>

              ${
                product.sizes.length > 0
                  ? `
                <div class="pdp-option-label">
                  <span>Tamanho: <strong style="color:#fff;">${selectedSize}</strong></span>
                  <a href="#" id="openSizeGuidePdp" style="color:#ff85c0;text-decoration:underline;">Tabela de tamanhos</a>
                </div>
                <div class="size-pills">
                  ${product.sizes
                    .map(
                      (sz) => `
                    <button class="size-pill ${sz === selectedSize ? 'active' : ''}" data-size="${sz}">${sz}</button>
                  `
                    )
                    .join('')}
                </div>
              `
                  : ''
              }

              <div class="pdp-cta-row">
                <button class="btn-pdp-add" id="pdpAddCart">+ Adicionar ao carrinho</button>
                <button class="btn-pdp-wish" id="pdpWishBtn" aria-label="Favoritar">
                  ${heartIconSvg(wished)}
                </button>
              </div>
              <button class="btn-pdp-buy" id="pdpBuyNow">Comprar Agora</button>

              <div class="pdp-shipping-calc">
                <div style="font-size:0.85rem;font-weight:700;">🚚 Calcule o frete e prazo</div>
                <form class="pdp-shipping-form" id="pdpCepForm">
                  <input type="text" id="pdpCepInput" maxlength="9" placeholder="Digite seu CEP (ex: 01310-100)" value="${store.state.cep || ''}" />
                  <button type="submit">Calcular</button>
                </form>
                <div id="pdpCepResult" style="margin-top:10px;font-size:0.82rem;color:#e9d5ff;"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Combina com este estilo</h2>
          </div>
          <div class="product-grid">
            ${related.map(renderProductCard).join('')}
          </div>
        </div>
      </section>
    `;

    bindProductCardEvents(appMain);

    appMain.querySelectorAll('[data-thumb-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeImageIdx = Number(btn.dataset.thumbIdx);
        renderPdp();
      });
    });

    appMain.querySelectorAll('[data-color-name]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.dataset.colorName;
        const gIdx = Number(btn.dataset.galleryIndex);
        if (!Number.isNaN(gIdx) && product.gallery[gIdx]) {
          activeImageIdx = gIdx;
        }
        renderPdp();
      });
    });

    appMain.querySelectorAll('[data-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.size;
        renderPdp();
      });
    });

    document.getElementById('openSizeGuidePdp')?.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('sizeguide');
    });

    document.getElementById('pdpWishBtn')?.addEventListener('click', () => {
      const added = store.toggleWishlist(product.id);
      toast(added ? 'Salvo nos seus favoritos 💜' : 'Removido dos favoritos');
      renderPdp();
    });

    document.getElementById('pdpAddCart')?.addEventListener('click', () => {
      store.addToCart(product.id, {
        color: selectedColor,
        size: selectedSize,
        image: product.gallery[activeImageIdx] || product.image
      });
      toast(`"${product.name}" (${selectedSize}) adicionado ao carrinho!`);
      openCart();
    });

    document.getElementById('pdpBuyNow')?.addEventListener('click', () => {
      store.addToCart(product.id, {
        color: selectedColor,
        size: selectedSize,
        image: product.gallery[activeImageIdx] || product.image
      });
      resetCheckout();
      navigate('#checkout');
    });

    document.getElementById('pdpCepForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const cep = document.getElementById('pdpCepInput').value.replace(/\D/g, '');
      const resultEl = document.getElementById('pdpCepResult');
      if (cep.length !== 8) {
        resultEl.textContent = 'Informe um CEP válido com 8 dígitos.';
        return;
      }
      store.setShipping(store.state.shippingMethodId, `${cep.slice(0, 5)}-${cep.slice(5)}`);
      resultEl.innerHTML = `
        <div>• <strong>Correios PAC:</strong> 6 a 9 dias úteis — ${product.price >= 299 ? 'GRÁTIS' : 'R$ 18,90'}</div>
        <div>• <strong>SEDEX Expresso:</strong> 2 a 4 dias úteis — R$ 32,50</div>
      `;
    });
  };

  renderPdp();
}

function renderSearchPage(query = '', activeStyle = 'all', sortBy = 'relevance') {
  const q = query.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchesQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.styles.some((s) => s.includes(q));
    const matchesStyle = activeStyle === 'all' || p.styles.includes(activeStyle);
    return matchesQ && matchesStyle;
  });

  if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  if (sortBy === 'discount') list = [...list].sort((a, b) => (b.discount || 0) - (a.discount || 0));

  appMain.innerHTML = `
    <section class="section-block">
      <div class="container">
        <div class="section-header">
          <h1 class="section-title">${q ? `Resultados para "${query}"` : 'Catálogo Completo Korita'}</h1>
          <span style="color:var(--korita-muted);font-weight:700;">${list.length} peças</span>
        </div>

        <div class="catalog-toolbar">
          <div class="filter-chips">
            <button class="filter-chip ${activeStyle === 'all' ? 'active' : ''}" data-filter="all">Todos</button>
            ${STYLES.map(
              (st) => `<button class="filter-chip ${activeStyle === st.slug ? 'active' : ''}" data-filter="${st.slug}">${st.name}</button>`
            ).join('')}
          </div>
          <select class="sort-select" id="searchSortSelect">
            <option value="relevance" ${sortBy === 'relevance' ? 'selected' : ''}>Ordenar: Relevância</option>
            <option value="price-asc" ${sortBy === 'price-asc' ? 'selected' : ''}>Menor preço</option>
            <option value="price-desc" ${sortBy === 'price-desc' ? 'selected' : ''}>Maior preço</option>
            <option value="discount" ${sortBy === 'discount' ? 'selected' : ''}>Maior desconto</option>
          </select>
        </div>

        ${
          list.length > 0
            ? `<div class="product-grid">${list.map(renderProductCard).join('')}</div>`
            : `<div class="empty-state">
                <h3>Nenhuma peça encontrada</h3>
                <p>Tente buscar por "regata", "saia", "botas", "lolita" ou "fairy".</p>
              </div>`
        }
      </div>
    </section>
  `;

  bindProductCardEvents(appMain);

  appMain.querySelectorAll('[data-filter]').forEach((chip) => {
    chip.addEventListener('click', () => renderSearchPage(query, chip.dataset.filter, sortBy));
  });
  document.getElementById('searchSortSelect')?.addEventListener('change', (e) => {
    renderSearchPage(query, activeStyle, e.target.value);
  });
}

/* ==================== CART DRAWER ==================== */

function openCart() {
  renderCartDrawer();
  cartBackdrop.hidden = false;
  cartDrawer.hidden = false;
}

function closeCart() {
  cartBackdrop.hidden = true;
  cartDrawer.hidden = true;
}

function renderCartDrawer() {
  const count = store.getCartCount();
  const totals = store.getTotals('card');

  cartBadge.textContent = count;
  cartBadge.hidden = count === 0;
  drawerCount.textContent = `(${count})`;

  const missingForFree = Math.max(0, 299 - totals.subtotal);
  const progress = Math.min(100, (totals.subtotal / 299) * 100);
  freeShippingBar.innerHTML =
    missingForFree === 0 && totals.subtotal > 0
      ? `🎉 <strong>Parabéns! Você ganhou Frete Grátis!</strong><div class="shipping-progress"><div class="shipping-progress-fill" style="width:100%;"></div></div>`
      : `Faltam <strong>${formatBRL(missingForFree)}</strong> para ganhar <strong>Frete Grátis</strong>!<div class="shipping-progress"><div class="shipping-progress-fill" style="width:${progress}%;"></div></div>`;

  if (store.state.cart.length === 0) {
    cartItemsList.innerHTML = `
      <div class="empty-state">
        <p style="font-size:2rem;margin:0 0 8px;">🛍️</p>
        <p><strong>Seu carrinho está vazio</strong></p>
        <p style="font-size:0.86rem;">Explore as estéticas e adicione suas peças favoritas.</p>
      </div>
    `;
    cartDrawerFooter.innerHTML = `<button class="btn-primary" id="drawerExploreBtn">Continuar comprando</button>`;
    document.getElementById('drawerExploreBtn')?.addEventListener('click', closeCart);
    return;
  }

  cartItemsList.innerHTML = store.state.cart
    .map(
      (item) => `
    <div class="cart-item">
      <div class="cart-item-img">
        <img src="${item.image}" alt="${item.name}" />
      </div>
      <div>
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-variant">Cor: ${item.color} • Tam: ${item.size}</div>
        <div class="cart-item-controls">
          <div class="qty-box">
            <button data-qty-minus="${item.key}">−</button>
            <span>${item.qty}</span>
            <button data-qty-plus="${item.key}">+</button>
          </div>
          <div style="text-align:right;">
            <div style="font-weight:800;color:var(--korita-pink);">${formatBRL(item.price * item.qty)}</div>
            <button data-remove-item="${item.key}" style="border:none;background:none;color:#8c7aa3;font-size:0.74rem;cursor:pointer;text-decoration:underline;">Remover</button>
          </div>
        </div>
      </div>
    </div>
  `
    )
    .join('');

  cartDrawerFooter.innerHTML = `
    <div class="coupon-row">
      <input type="text" id="drawerCouponInput" placeholder="Cupom (QUARTAROSA)" value="${store.state.coupon?.code || ''}" />
      <button type="button" id="drawerApplyCoupon">Aplicar</button>
    </div>
    <div class="summary-line"><span>Subtotal</span><span>${formatBRL(totals.subtotal)}</span></div>
    ${
      totals.couponDiscount > 0
        ? `<div class="summary-line" style="color:#16a34a;"><span>Cupom (${store.state.coupon.code})</span><span>- ${formatBRL(totals.couponDiscount)}</span></div>`
        : ''
    }
    <div class="summary-line"><span>Frete estimado</span><span>${totals.freeShipping ? 'GRÁTIS' : formatBRL(totals.shipping)}</span></div>
    <div class="summary-line total"><span>Total</span><span>${formatBRL(totals.total)}</span></div>
    <button class="btn-primary" id="goToCheckoutBtn" style="margin-top:12px;">Finalizar Compra →</button>
  `;

  cartItemsList.querySelectorAll('[data-qty-minus]').forEach((b) =>
    b.addEventListener('click', () => store.updateCartQty(b.dataset.qtyMinus, -1))
  );
  cartItemsList.querySelectorAll('[data-qty-plus]').forEach((b) =>
    b.addEventListener('click', () => store.updateCartQty(b.dataset.qtyPlus, 1))
  );
  cartItemsList.querySelectorAll('[data-remove-item]').forEach((b) =>
    b.addEventListener('click', () => store.removeFromCart(b.dataset.removeItem))
  );

  document.getElementById('drawerApplyCoupon')?.addEventListener('click', () => {
    const res = store.applyCoupon(document.getElementById('drawerCouponInput').value);
    toast(res.message);
  });

  document.getElementById('goToCheckoutBtn')?.addEventListener('click', () => {
    closeCart();
    resetCheckout();
    navigate('#checkout');
  });
}

/* ==================== MODALS (CONTA, RASTREIO, INFO) ==================== */

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'K';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function renderAccountHeaderButton() {
  const btn = document.getElementById('openAccountBtn');
  if (!btn) return;
  const user = store.state.user;
  if (user) {
    btn.title = `Logado como ${user.name}`;
    btn.innerHTML = `<span class="account-avatar-chip">${getInitials(user.name)}</span>`;
  } else {
    btn.title = 'Entrar ou criar conta';
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v3h20v-3c0-3.33-6.67-5-10-5z"/></svg>`;
  }
}

function renderAccountModal(authTab = 'login', loggedTab = 'orders', alertMsg = null) {
  const user = store.state.user;

  if (!user) {
    modalBody.innerHTML = `
      <h2 style="margin:0 0 6px;color:var(--korita-purple);">Acesse sua conta KORITA</h2>
      <p style="margin:0 0 18px;font-size:0.88rem;color:var(--korita-muted);">
        Salve seus favoritos, acompanhe pedidos e finalize compras mais rápido.
      </p>

      <div class="auth-tabs">
        <button type="button" class="auth-tab ${authTab === 'login' ? 'active' : ''}" data-auth-tab="login">Entrar</button>
        <button type="button" class="auth-tab ${authTab === 'register' ? 'active' : ''}" data-auth-tab="register">Criar Conta</button>
      </div>

      ${alertMsg ? `<div class="auth-alert ${alertMsg.type}">${alertMsg.text}</div>` : ''}

      ${
        authTab === 'login'
          ? `
        <form id="loginForm" class="form-grid">
          <div class="form-field full">
            <label for="loginEmail">E-mail *</label>
            <input id="loginEmail" type="email" required autocomplete="email" placeholder="seu@email.com" />
          </div>
          <div class="form-field full">
            <label for="loginPassword">Senha *</label>
            <input id="loginPassword" type="password" required autocomplete="current-password" placeholder="••••••••" />
          </div>
          <div class="form-field full" style="margin-top:6px;">
            <button type="submit" class="btn-primary">Entrar na Conta</button>
          </div>
        </form>
        <p style="text-align:center;font-size:0.84rem;color:var(--korita-muted);margin:16px 0 0;">
          Ainda não tem conta? <a href="#" id="switchToRegister" style="color:var(--korita-pink);font-weight:800;">Criar conta grátis</a>
        </p>
      `
          : `
        <form id="registerForm" class="form-grid">
          <div class="form-field full">
            <label for="regName">Nome completo *</label>
            <input id="regName" required autocomplete="name" placeholder="Ex: Ana Júlia Silva" />
          </div>
          <div class="form-field full">
            <label for="regEmail">E-mail *</label>
            <input id="regEmail" type="email" required autocomplete="email" placeholder="seu@email.com" />
          </div>
          <div class="form-field">
            <label for="regCpf">CPF</label>
            <input id="regCpf" maxlength="14" placeholder="000.000.000-00" />
          </div>
          <div class="form-field">
            <label for="regPhone">WhatsApp</label>
            <input id="regPhone" maxlength="15" placeholder="(11) 99999-9999" />
          </div>
          <div class="form-field">
            <label for="regPassword">Senha (mín. 6 caracteres) *</label>
            <input id="regPassword" type="password" required minlength="6" autocomplete="new-password" placeholder="••••••" />
          </div>
          <div class="form-field">
            <label for="regPasswordConfirm">Confirmar senha *</label>
            <input id="regPasswordConfirm" type="password" required minlength="6" autocomplete="new-password" placeholder="••••••" />
          </div>
          <div class="form-field full" style="margin-top:6px;">
            <button type="submit" class="btn-primary">Criar Minha Conta</button>
          </div>
        </form>
        <p style="text-align:center;font-size:0.84rem;color:var(--korita-muted);margin:16px 0 0;">
          Já possui conta? <a href="#" id="switchToLogin" style="color:var(--korita-pink);font-weight:800;">Fazer login</a>
        </p>
      `
      }
    `;

    modalBody.querySelectorAll('[data-auth-tab]').forEach((btn) => {
      btn.addEventListener('click', () => renderAccountModal(btn.dataset.authTab));
    });
    document.getElementById('switchToRegister')?.addEventListener('click', (e) => {
      e.preventDefault();
      renderAccountModal('register');
    });
    document.getElementById('switchToLogin')?.addEventListener('click', (e) => {
      e.preventDefault();
      renderAccountModal('login');
    });

    const regCpfEl = document.getElementById('regCpf');
    regCpfEl?.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 11);
      v = v.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      e.target.value = v;
    });

    document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;
      const res = await store.authenticate({ email, password });
      if (!res.ok) {
        renderAccountModal('login', 'orders', { type: 'error', text: res.message });
        return;
      }
      toast(res.message);
      renderAccountModal('login', 'orders', { type: 'success', text: res.message });
    });

    document.getElementById('registerForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const password = document.getElementById('regPassword').value;
      const confirm = document.getElementById('regPasswordConfirm').value;
      if (password !== confirm) {
        renderAccountModal('register', 'orders', { type: 'error', text: 'As senhas não coincidem.' });
        return;
      }
      const res = await store.registerAccount({
        name: document.getElementById('regName').value,
        email: document.getElementById('regEmail').value,
        cpf: document.getElementById('regCpf').value,
        phone: document.getElementById('regPhone').value,
        password
      });
      if (!res.ok) {
        renderAccountModal('register', 'orders', { type: 'error', text: res.message });
        return;
      }
      toast(res.message);
      renderAccountModal('login', 'orders', { type: 'success', text: res.message });
    });
    return;
  }

  // Usuário logado
  const userOrders = store.getUserOrders();
  const wishProducts = PRODUCTS.filter((p) => store.state.wishlist.includes(p.id));

  modalBody.innerHTML = `
    <div style="background:var(--korita-lavender-soft);padding:16px;border-radius:14px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
      <div style="display:flex;align-items:center;gap:12px;">
        <span class="account-avatar-chip" style="width:44px;height:44px;font-size:0.95rem;">${getInitials(user.name)}</span>
        <div>
          <div style="font-weight:800;color:var(--korita-purple);font-size:1rem;">${user.name}</div>
          <div style="font-size:0.84rem;color:var(--korita-muted);">${user.email}</div>
        </div>
      </div>
      <button class="btn-secondary" id="logoutBtn" style="padding:7px 14px;font-size:0.8rem;">Sair</button>
    </div>

    ${alertMsg ? `<div class="auth-alert ${alertMsg.type}">${alertMsg.text}</div>` : ''}

    <div class="account-nav-tabs">
      <button type="button" class="account-nav-btn ${loggedTab === 'orders' ? 'active' : ''}" data-logged-tab="orders">
        Meus Pedidos (${userOrders.length})
      </button>
      <button type="button" class="account-nav-btn ${loggedTab === 'wishlist' ? 'active' : ''}" data-logged-tab="wishlist">
        Favoritos (${wishProducts.length})
      </button>
      <button type="button" class="account-nav-btn ${loggedTab === 'profile' ? 'active' : ''}" data-logged-tab="profile">
        Meus Dados
      </button>
    </div>

    ${
      loggedTab === 'orders'
        ? userOrders.length === 0
          ? `<p style="font-size:0.9rem;color:var(--korita-muted);padding:12px 0;">Você ainda não realizou pedidos nesta conta.</p>`
          : userOrders
              .map(
                (o) => `
            <div style="border:1px solid var(--korita-border);border-radius:12px;padding:13px 15px;margin-bottom:10px;">
              <div style="display:flex;justify-content:space-between;font-weight:800;color:var(--korita-purple);">
                <span>${o.id}</span>
                <span style="color:var(--korita-pink);">${formatBRL(o.totals.total)}</span>
              </div>
              <div style="font-size:0.8rem;color:var(--korita-muted);margin:4px 0 8px;">
                ${o.status} • Rastreio: <strong>${o.trackingCode}</strong>
              </div>
              <button type="button" class="btn-secondary" data-track-order="${o.id}" style="padding:5px 12px;font-size:0.76rem;">
                Rastrear entrega
              </button>
            </div>
          `
              )
              .join('')
        : loggedTab === 'wishlist'
          ? wishProducts.length === 0
            ? `<p style="font-size:0.9rem;color:var(--korita-muted);padding:12px 0;">Nenhuma peça favoritada ainda.</p>`
            : `<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">
                ${wishProducts
                  .map(
                    (p) => `
                  <div style="display:flex;gap:8px;align-items:center;border:1px solid var(--korita-border);padding:8px;border-radius:10px;cursor:pointer;" data-modal-prod="${p.id}">
                    <img src="${p.image}" alt="${p.name}" style="width:44px;height:44px;object-fit:contain;" />
                    <div style="font-size:0.8rem;">
                      <div style="font-weight:700;color:var(--korita-purple);">${p.name}</div>
                      <div style="color:var(--korita-pink);font-weight:800;">${formatBRL(p.price)}</div>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>`
          : `
        <form id="profileUpdateForm" class="form-grid" style="margin-bottom:20px;">
          <div class="form-field full">
            <label for="profName">Nome completo</label>
            <input id="profName" required value="${user.name || ''}" />
          </div>
          <div class="form-field">
            <label for="profCpf">CPF</label>
            <input id="profCpf" maxlength="14" value="${user.cpf || ''}" placeholder="000.000.000-00" />
          </div>
          <div class="form-field">
            <label for="profPhone">WhatsApp</label>
            <input id="profPhone" maxlength="15" value="${user.phone || ''}" placeholder="(11) 99999-9999" />
          </div>
          <div class="form-field full">
            <button type="submit" class="btn-primary">Salvar Alterações</button>
          </div>
        </form>

        <h4 style="margin:0 0 10px;color:var(--korita-purple);">Alterar Senha</h4>
        <form id="changePasswordForm" class="form-grid">
          <div class="form-field">
            <label for="curPass">Senha atual</label>
            <input id="curPass" type="password" required />
          </div>
          <div class="form-field">
            <label for="newPass">Nova senha (mín. 6)</label>
            <input id="newPass" type="password" required minlength="6" />
          </div>
          <div class="form-field full">
            <button type="submit" class="btn-secondary">Atualizar Senha</button>
          </div>
        </form>
      `
    }
  `;

  modalBody.querySelectorAll('[data-logged-tab]').forEach((btn) => {
    btn.addEventListener('click', () => renderAccountModal('login', btn.dataset.loggedTab));
  });

  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    store.logout();
    toast('Você saiu da sua conta.');
    renderAccountModal('login', 'orders', { type: 'success', text: 'Sessão encerrada com segurança.' });
  });

  modalBody.querySelectorAll('[data-track-order]').forEach((btn) => {
    btn.addEventListener('click', () => openModal('tracking', btn.dataset.trackOrder));
  });

  modalBody.querySelectorAll('[data-modal-prod]').forEach((el) => {
    el.addEventListener('click', () => {
      closeModal();
      navigate(`#produto/${el.dataset.modalProd}`);
    });
  });

  document.getElementById('profileUpdateForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = store.updateProfile({
      name: document.getElementById('profName').value,
      cpf: document.getElementById('profCpf').value,
      phone: document.getElementById('profPhone').value
    });
    toast(res.message);
    renderAccountModal('login', 'profile', { type: 'success', text: res.message });
  });

  document.getElementById('changePasswordForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await store.changePassword(
      document.getElementById('curPass').value,
      document.getElementById('newPass').value
    );
    renderAccountModal('login', 'profile', { type: res.ok ? 'success' : 'error', text: res.message });
  });
}

function openModal(type, param = '') {
  modalBackdrop.hidden = false;

  if (type === 'account') {
    renderAccountModal('login', 'orders');
    return;
  }

  if (type === 'tracking') {
    modalBody.innerHTML = `
      <h2 style="margin-top:0;color:var(--korita-purple);">Rastrear Pedido</h2>
      <p style="color:var(--korita-muted);font-size:0.9rem;">Digite o número do pedido (ex: KRT-123456) ou código de rastreio:</p>
      <form id="trackForm" style="display:flex;gap:8px;margin-bottom:18px;">
        <input id="trackCodeInput" value="${param}" placeholder="KRT-000000" style="flex:1;padding:11px;border-radius:10px;border:1.5px solid var(--korita-border);" />
        <button type="submit" class="btn-primary" style="width:auto;">Rastrear</button>
      </form>
      <div id="trackResult"></div>
    `;
    const runTrack = (val) => {
      const target = (val || '').trim().toUpperCase();
      const found = store.state.orders.find(
        (o) => o.id.toUpperCase() === target || o.trackingCode.toUpperCase() === target
      );
      const res = document.getElementById('trackResult');
      if (!target) return;
      if (found) {
        res.innerHTML = `
          <div style="background:var(--korita-lavender-soft);padding:16px;border-radius:12px;">
            <div style="font-weight:800;color:var(--korita-purple);">Pedido ${found.id} • ${found.status}</div>
            <div style="font-size:0.84rem;color:var(--korita-muted);margin:6px 0 12px;">Código Correios: <strong>${found.trackingCode}</strong></div>
            <div style="font-size:0.85rem;display:flex;flex-direction:column;gap:6px;">
              <div>✅ Pedido confirmado na KORITA</div>
              <div>✅ Em separação no centro de distribuição SP</div>
              <div>⏳ Aguardando coleta da transportadora (${found.totals.shippingMethod.name})</div>
            </div>
          </div>
        `;
      } else {
        res.innerHTML = `<p style="color:var(--danger);font-size:0.88rem;">Pedido não encontrado. Finalize uma compra para gerar um código real de rastreamento.</p>`;
      }
    };
    document.getElementById('trackForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      runTrack(document.getElementById('trackCodeInput').value);
    });
    if (param) runTrack(param);
    return;
  }

  if (type === 'sizeguide') {
    modalBody.innerHTML = `
      <h2 style="margin-top:0;color:var(--korita-purple);">Tabela de Tamanhos KORITA</h2>
      <p style="font-size:0.88rem;color:var(--korita-muted);">Medidas aproximadas do corpo em centímetros (cm):</p>
      <table class="size-table">
        <thead><tr><th>Tamanho</th><th>Busto</th><th>Cintura</th><th>Quadril</th></tr></thead>
        <tbody>
          <tr><td><strong>XS</strong></td><td>78 – 83</td><td>60 – 65</td><td>86 – 91</td></tr>
          <tr><td><strong>S</strong></td><td>84 – 89</td><td>66 – 71</td><td>92 – 97</td></tr>
          <tr><td><strong>M</strong></td><td>90 – 96</td><td>72 – 78</td><td>98 – 104</td></tr>
          <tr><td><strong>L</strong></td><td>97 – 104</td><td>79 – 86</td><td>105 – 112</td></tr>
          <tr><td><strong>XL</strong></td><td>105 – 114</td><td>87 – 96</td><td>113 – 122</td></tr>
        </tbody>
      </table>
    `;
    return;
  }

  const infoMap = {
    faq: ['Perguntas Frequentes (FAQ)', '• <strong>Prazo de envio:</strong> Postamos em até 24h úteis após aprovação.<br><br>• <strong>Cupons ativos:</strong> Use <strong>QUARTAROSA</strong> (15% OFF), <strong>KORITA10</strong> (10% OFF) ou <strong>FRETEGRATIS</strong>.<br><br>• <strong>Trocas:</strong> Primeira troca grátis em até 30 dias.'],
    about: ['Sobre a KORITA', 'A KORITA nasceu para celebrar a autenticidade da moda alternativa e das estéticas digitais — do Streetwear e Y2K ao Fairy Grunge, JuminoCore, Lolita Fashion, Decora Kei e Frutiger Aero.'],
    mission: ['Nossa Missão', 'Democratizar o acesso à moda alternativa com curadoria criativa, qualidade real e liberdade total de expressão: seu estilo, suas regras.'],
    returns: ['Trocas e Devoluções', 'Você tem até 7 dias corridos após o recebimento para devolução gratuita e até 30 dias para troca de tamanho sem custo adicional.'],
    contact: ['Atendimento KORITA', 'Fale com nossa equipe pelo e-mail <strong>oi@koritastore.com.br</strong> ou WhatsApp <strong>(11) 98888-7766</strong>, de segunda a sábado das 9h às 19h.'],
    privacy: ['Portal da Privacidade', 'Seus dados são utilizados exclusivamente para processamento de pedidos e entregas, em total conformidade com a LGPD (Lei 13.709/2018).'],
    cookies: ['Preferências de Cookies', 'Utilizamos armazenamento local apenas para manter seu carrinho, favoritos e histórico de pedidos salvos no navegador.'],
    ethics: ['Canal Interno de Denúncias', 'Compromisso com ética, diversidade e respeito em toda a nossa cadeia criativa e logística.'],
    terms: ['Termos e Condições de Uso', 'Ao comprar na KORITA você concorda com nossas políticas de entrega, troca garantida e proteção ao consumidor.']
  };

  const [title, html] = infoMap[type] || ['KORITA', 'Conteúdo informativo.'];
  modalBody.innerHTML = `<h2 style="margin-top:0;color:var(--korita-purple);">${title}</h2><p style="line-height:1.65;color:var(--korita-text);">${html}</p>`;
}

function closeModal() {
  modalBackdrop.hidden = true;
}

/* ==================== ROUTER ==================== */

function updateActiveNav(route) {
  document.querySelectorAll('.nav-link').forEach((link) => {
    const key = link.dataset.nav;
    const isActive =
      (key === 'home' && (route === '' || route === '#home')) ||
      (key === 'estilos' && (route.startsWith('#estilos') || route.startsWith('#estilo/'))) ||
      (key === 'novidades' && route.startsWith('#novidades')) ||
      (key === 'ofertas' && route.startsWith('#ofertas')) ||
      (key === 'acessorios' && route.startsWith('#acessorios')) ||
      (key === 'roupas' && route.startsWith('#roupas'));
    link.classList.toggle('active', isActive);
  });
}

function renderRoute() {
  clearInterval(heroInterval);
  const hash = window.location.hash || '#home';
  updateActiveNav(hash);

  if (hash === '#home' || hash === '') {
    renderHome();
  } else if (hash === '#estilos') {
    renderEstilos();
  } else if (hash.startsWith('#estilo/')) {
    renderStyleDetail(hash.replace('#estilo/', ''));
  } else if (hash === '#novidades') {
    renderNovidades();
  } else if (hash === '#ofertas') {
    renderOfertas();
  } else if (hash === '#acessorios') {
    renderAcessorios();
  } else if (hash === '#roupas') {
    renderRoupas();
  } else if (hash.startsWith('#produto/')) {
    renderProductDetail(hash.replace('#produto/', ''));
  } else if (hash.startsWith('#busca')) {
    const q = decodeURIComponent(hash.split('?q=')[1] || '');
    renderSearchPage(q);
  } else if (hash === '#checkout') {
    renderCheckoutPage(appMain, { toast, navigate, openModal });
  } else {
    renderHome();
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ==================== INIT ==================== */

document.getElementById('openCartBtn')?.addEventListener('click', openCart);
document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
cartBackdrop?.addEventListener('click', closeCart);

document.getElementById('openAccountBtn')?.addEventListener('click', () => openModal('account'));
document.getElementById('closeModalBtn')?.addEventListener('click', closeModal);
modalBackdrop?.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

document.querySelectorAll('[data-modal]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(el.dataset.modal);
  });
});

document.getElementById('headerSearchForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  navigate(`#busca?q=${encodeURIComponent(searchInput.value.trim())}`);
});

store.subscribe(() => {
  renderCartDrawer();
  renderAccountHeaderButton();
});

window.addEventListener('hashchange', renderRoute);

renderAccountHeaderButton();
renderCartDrawer();
renderRoute();
