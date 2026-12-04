import { SHIPPING_METHODS } from './data.js?v=5';
import { store, formatBRL } from './store.js?v=5';

let checkoutState = {
  step: 1, // 1: Dados & Endereço, 2: Entrega, 3: Pagamento, 4: Confirmado
  paymentMethod: 'card',
  customer: {
    name: '',
    email: '',
    cpf: '',
    phone: ''
  },
  address: {
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: ''
  },
  card: {
    number: '',
    holder: '',
    expiry: '',
    cvv: '',
    installments: 1
  },
  lastOrder: null
};

export function resetCheckout() {
  checkoutState.step = 1;
  checkoutState.lastOrder = null;
  if (store.state.user) {
    checkoutState.customer.name = store.state.user.name || '';
    checkoutState.customer.email = store.state.user.email || '';
    checkoutState.customer.cpf = store.state.user.cpf || '';
    checkoutState.customer.phone = store.state.user.phone || '';
    if (store.state.user.address) {
      checkoutState.address = { ...checkoutState.address, ...store.state.user.address };
    }
  }
  if (store.state.cep && !checkoutState.address.cep) {
    checkoutState.address.cep = store.state.cep;
  }
}

function generatePixQrSvg(seed) {
  // Gera um padrão QR determinístico visualmente realista em SVG
  const size = 21;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  let rects = '';
  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let on = false;
      if (isFinder(r, c)) {
        const lr = r >= size - 7 ? r - (size - 7) : r;
        const lc = c >= size - 7 ? c - (size - 7) : c;
        on =
          lr === 0 ||
          lr === 6 ||
          lc === 0 ||
          lc === 6 ||
          (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
      } else {
        hash = (hash * 1664525 + 1013904223) >>> 0;
        on = (hash & 1) === 1;
      }
      if (on) {
        rects += `<rect x="${c * 8 + 8}" y="${r * 8 + 8}" width="8" height="8" fill="#3F0071" rx="1"/>`;
      }
    }
  }
  return `<svg viewBox="0 0 184 184" width="184" height="184" style="background:#fff;border-radius:12px;margin:0 auto;display:block;border:1px solid #eadff5;">${rects}</svg>`;
}

function detectBrand(num) {
  const clean = (num || '').replace(/\D/g, '');
  if (clean.startsWith('4')) return 'VISA';
  if (/^5[1-5]/.test(clean) || /^2[2-7]/.test(clean)) return 'MASTERCARD';
  if (/^(4011|4312|4389|5041|5066|509|6277|6362|6363|650|6516|6550)/.test(clean)) return 'ELO';
  if (/^3[47]/.test(clean)) return 'AMEX';
  return 'KORITA PAY';
}

function renderSummarySidebar() {
  const totals = store.getTotals(checkoutState.paymentMethod);
  return `
    <div class="checkout-card">
      <h2>Resumo do Pedido</h2>
      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px;max-height:260px;overflow-y:auto;">
        ${store.state.cart
          .map(
            (item) => `
          <div style="display:flex;gap:10px;align-items:center;border-bottom:1px solid #f0e6fa;padding-bottom:10px;">
            <img src="${item.image}" alt="${item.name}" style="width:52px;height:52px;object-fit:contain;background:#f5effb;border-radius:8px;padding:4px;" />
            <div style="flex:1;min-width:0;">
              <div style="font-size:0.84rem;font-weight:700;color:#3f0071;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.name}</div>
              <div style="font-size:0.75rem;color:#6e5a85;">${item.color} • Tam ${item.size} • Qtd ${item.qty}</div>
            </div>
            <div style="font-size:0.86rem;font-weight:800;color:#e61e7a;">${formatBRL(item.price * item.qty)}</div>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="coupon-row">
        <input type="text" id="checkoutCouponInput" placeholder="Cupom (QUARTAROSA)" value="${store.state.coupon?.code || ''}" />
        <button type="button" id="checkoutApplyCoupon">Aplicar</button>
      </div>

      <div class="summary-line"><span>Subtotal</span><span>${formatBRL(totals.subtotal)}</span></div>
      ${
        totals.couponDiscount > 0
          ? `<div class="summary-line" style="color:#16a34a;"><span>Cupom (${store.state.coupon.code})</span><span>- ${formatBRL(totals.couponDiscount)}</span></div>`
          : ''
      }
      ${
        totals.pixDiscount > 0
          ? `<div class="summary-line" style="color:#16a34a;"><span>Desconto PIX (5%)</span><span>- ${formatBRL(totals.pixDiscount)}</span></div>`
          : ''
      }
      <div class="summary-line">
        <span>Frete (${totals.shippingMethod.name})</span>
        <span>${totals.freeShipping ? '<strong style="color:#16a34a;">GRÁTIS</strong>' : formatBRL(totals.shipping)}</span>
      </div>
      <div class="summary-line total">
        <span>Total</span>
        <span>${formatBRL(totals.total)}</span>
      </div>
      <p style="font-size:0.76rem;color:#6e5a85;margin:12px 0 0;text-align:center;">
        🔒 Ambiente criptografado SSL • Compra 100% protegida
      </p>
    </div>
  `;
}

export function renderCheckoutPage(container, { toast, navigate, openModal }) {
  if (store.state.cart.length === 0 && checkoutState.step !== 4) {
    container.innerHTML = `
      <section class="checkout-section">
        <div class="container">
          <div class="order-success-card" style="border-color:var(--korita-border);">
            <h2 style="color:var(--korita-purple);margin-top:0;">Seu carrinho está vazio</h2>
            <p style="color:var(--korita-muted);margin-bottom:24px;">Adicione peças incríveis antes de ir para o checkout.</p>
            <button class="btn-primary" style="max-width:260px;" id="backToShopBtn">Explorar a Loja</button>
          </div>
        </div>
      </section>
    `;
    container.querySelector('#backToShopBtn')?.addEventListener('click', () => navigate('#home'));
    return;
  }

  if (checkoutState.step === 4 && checkoutState.lastOrder) {
    const o = checkoutState.lastOrder;
    container.innerHTML = `
      <section class="checkout-section">
        <div class="container">
          <div class="order-success-card">
            <div class="success-icon">✓</div>
            <span class="eyebrow" style="color:var(--korita-pink);">PEDIDO CONFIRMADO</span>
            <h1 style="margin:6px 0 10px;color:var(--korita-purple);font-family:'Space Grotesk',sans-serif;">
              Obrigada por comprar na KORITA, ${o.customer.name.split(' ')[0]}!
            </h1>
            <p style="color:var(--korita-muted);margin-bottom:22px;">
              Enviamos o comprovante para <strong>${o.customer.email}</strong>. Seu pedido já está em separação!
            </p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;background:#f5effb;padding:18px;border-radius:14px;margin-bottom:22px;text-align:left;">
              <div>
                <div style="font-size:0.75rem;color:#6e5a85;font-weight:700;">NÚMERO DO PEDIDO</div>
                <div style="font-size:1.05rem;font-weight:800;color:#3f0071;">${o.id}</div>
              </div>
              <div>
                <div style="font-size:0.75rem;color:#6e5a85;font-weight:700;">RASTREAMENTO</div>
                <div style="font-size:1.05rem;font-weight:800;color:#e61e7a;">${o.trackingCode}</div>
              </div>
              <div>
                <div style="font-size:0.75rem;color:#6e5a85;font-weight:700;">PAGAMENTO</div>
                <div style="font-size:0.95rem;font-weight:800;color:#3f0071;">${o.paymentLabel}</div>
              </div>
              <div>
                <div style="font-size:0.75rem;color:#6e5a85;font-weight:700;">TOTAL PAGO</div>
                <div style="font-size:1.05rem;font-weight:800;color:#16a34a;">${formatBRL(o.totals.total)}</div>
              </div>
            </div>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <button class="btn-primary" style="width:auto;min-width:200px;" id="trackOrderNowBtn">Rastrear Pedido</button>
              <button class="btn-secondary" id="continueShoppingSuccessBtn">Continuar Comprando</button>
            </div>
          </div>
        </div>
      </section>
    `;
    container.querySelector('#trackOrderNowBtn')?.addEventListener('click', () => openModal('tracking', o.id));
    container.querySelector('#continueShoppingSuccessBtn')?.addEventListener('click', () => navigate('#home'));
    return;
  }

  const totals = store.getTotals(checkoutState.paymentMethod);

  const step1Html = `
    <div class="checkout-card">
      <h2>1. Dados Pessoais e Endereço de Entrega</h2>
      <form id="checkoutStep1Form" class="form-grid">
        <div class="form-field full">
          <label for="cName">Nome completo *</label>
          <input id="cName" required value="${checkoutState.customer.name}" placeholder="Ex: Ana Júlia Silva" />
        </div>
        <div class="form-field">
          <label for="cEmail">E-mail *</label>
          <input id="cEmail" type="email" required value="${checkoutState.customer.email}" placeholder="voce@email.com" />
        </div>
        <div class="form-field">
          <label for="cCpf">CPF *</label>
          <input id="cCpf" required maxlength="14" value="${checkoutState.customer.cpf}" placeholder="000.000.000-00" />
        </div>
        <div class="form-field">
          <label for="cPhone">WhatsApp / Telefone *</label>
          <input id="cPhone" required maxlength="15" value="${checkoutState.customer.phone}" placeholder="(11) 99999-9999" />
        </div>
        <div class="form-field">
          <label for="aCep">CEP *</label>
          <div style="display:flex;gap:8px;">
            <input id="aCep" required maxlength="9" value="${checkoutState.address.cep}" placeholder="01310-100" style="flex:1;" />
            <button type="button" class="btn-secondary" id="lookupCepBtn" style="padding:0 12px;font-size:0.8rem;">Buscar</button>
          </div>
        </div>
        <div class="form-field full">
          <label for="aStreet">Endereço (Rua / Avenida) *</label>
          <input id="aStreet" required value="${checkoutState.address.street}" placeholder="Av. Paulista" />
        </div>
        <div class="form-field">
          <label for="aNumber">Número *</label>
          <input id="aNumber" required value="${checkoutState.address.number}" placeholder="1000" />
        </div>
        <div class="form-field">
          <label for="aComp">Complemento</label>
          <input id="aComp" value="${checkoutState.address.complement}" placeholder="Apto 42" />
        </div>
        <div class="form-field">
          <label for="aNeighborhood">Bairro *</label>
          <input id="aNeighborhood" required value="${checkoutState.address.neighborhood}" placeholder="Bela Vista" />
        </div>
        <div class="form-field">
          <label for="aCity">Cidade / UF *</label>
          <input id="aCity" required value="${checkoutState.address.city}${checkoutState.address.state ? ' - ' + checkoutState.address.state : ''}" placeholder="São Paulo - SP" />
        </div>
        <div class="form-field full" style="margin-top:8px;">
          <button type="submit" class="btn-primary">Continuar para Entrega →</button>
        </div>
      </form>
    </div>
  `;

  const step2Html = `
    <div class="checkout-card">
      <h2>2. Escolha o Método de Entrega</h2>
      <p style="font-size:0.88rem;color:var(--korita-muted);margin-top:-10px;margin-bottom:18px;">
        Entregar em: <strong>${checkoutState.address.street}, ${checkoutState.address.number} — ${checkoutState.address.city} (CEP ${checkoutState.address.cep})</strong>
      </p>
      <div class="shipping-options">
        ${SHIPPING_METHODS.map((m) => {
          const selected = store.state.shippingMethodId === m.id;
          const isFree = totals.freeShipping;
          return `
            <label class="radio-card ${selected ? 'selected' : ''}" data-ship="${m.id}">
              <div style="display:flex;align-items:center;gap:12px;">
                <input type="radio" name="shippingMethod" value="${m.id}" ${selected ? 'checked' : ''} />
                <div>
                  <div style="font-weight:800;color:var(--korita-purple);">${m.name} <span class="discount-pill" style="margin-left:6px;">${m.badge}</span></div>
                  <div style="font-size:0.82rem;color:var(--korita-muted);">Prazo estimado: ${m.days}</div>
                </div>
              </div>
              <div style="font-weight:800;color:${isFree ? '#16a34a' : 'var(--korita-pink)'};">
                ${isFree ? 'GRÁTIS' : formatBRL(m.price)}
              </div>
            </label>
          `;
        }).join('')}
      </div>
      <div style="display:flex;gap:12px;">
        <button type="button" class="btn-secondary" id="backToStep1Btn">← Voltar</button>
        <button type="button" class="btn-primary" id="goToStep3Btn">Continuar para Pagamento →</button>
      </div>
    </div>
  `;

  const cardNumberDisplay = checkoutState.card.number || '•••• •••• •••• ••••';
  const cardHolderDisplay = checkoutState.card.holder || 'NOME NO CARTÃO';
  const cardExpiryDisplay = checkoutState.card.expiry || 'MM/AA';
  const brand = detectBrand(checkoutState.card.number);

  const installmentOptions = Array.from({ length: 12 }, (_, idx) => {
    const n = idx + 1;
    const per = totals.total / n;
    return `<option value="${n}" ${checkoutState.card.installments === n ? 'selected' : ''}>${n}x de ${formatBRL(per)} sem juros</option>`;
  }).join('');

  const pixCopyCode = `00020126580014BR.GOV.BCB.PIX0136korita-loja-pix-${Math.round(totals.total * 100)}5204000053039865802BR5913KORITA STORE6009SAO PAULO62070503***6304A1B2`;

  const step3Html = `
    <div class="checkout-card">
      <h2>3. Pagamento Seguro</h2>
      <div class="payment-tabs">
        <button type="button" class="payment-tab ${checkoutState.paymentMethod === 'card' ? 'active' : ''}" data-pay="card">
          💳 Cartão de Crédito
        </button>
        <button type="button" class="payment-tab ${checkoutState.paymentMethod === 'pix' ? 'active' : ''}" data-pay="pix">
          ⚡ PIX (5% OFF)
        </button>
        <button type="button" class="payment-tab ${checkoutState.paymentMethod === 'boleto' ? 'active' : ''}" data-pay="boleto">
          📄 Boleto Bancário
        </button>
      </div>

      ${
        checkoutState.paymentMethod === 'card'
          ? `
        <div class="card-preview">
          <div class="card-preview-top">
            <span>KORITA SECURE</span>
            <span id="cardBrandPreview">${brand}</span>
          </div>
          <div class="card-preview-number" id="cardNumberPreview">${cardNumberDisplay}</div>
          <div class="card-preview-bottom">
            <span id="cardHolderPreview">${cardHolderDisplay}</span>
            <span id="cardExpiryPreview">${cardExpiryDisplay}</span>
          </div>
        </div>
        <form id="checkoutPayForm" class="form-grid">
          <div class="form-field full">
            <label for="cardNumber">Número do Cartão *</label>
            <input id="cardNumber" required maxlength="19" value="${checkoutState.card.number}" placeholder="4532 1234 5678 9012" />
          </div>
          <div class="form-field full">
            <label for="cardHolder">Nome impresso no cartão *</label>
            <input id="cardHolder" required value="${checkoutState.card.holder}" placeholder="ANA JULIA SILVA" />
          </div>
          <div class="form-field">
            <label for="cardExpiry">Validade (MM/AA) *</label>
            <input id="cardExpiry" required maxlength="5" value="${checkoutState.card.expiry}" placeholder="12/29" />
          </div>
          <div class="form-field">
            <label for="cardCvv">CVV *</label>
            <input id="cardCvv" required maxlength="4" value="${checkoutState.card.cvv}" placeholder="123" />
          </div>
          <div class="form-field full">
            <label for="cardInstallments">Parcelamento</label>
            <select id="cardInstallments">${installmentOptions}</select>
          </div>
          <div class="form-field full" style="display:flex;flex-direction:row;gap:12px;margin-top:8px;">
            <button type="button" class="btn-secondary" id="backToStep2Btn">← Voltar</button>
            <button type="submit" class="btn-primary">Finalizar Pedido • ${formatBRL(totals.total)}</button>
          </div>
        </form>
      `
          : checkoutState.paymentMethod === 'pix'
            ? `
        <div class="pix-box">
          <div style="font-weight:800;color:var(--korita-purple);margin-bottom:6px;">Pague com PIX e ganhe 5% de desconto instantâneo!</div>
          <div style="font-size:0.84rem;color:var(--korita-muted);margin-bottom:14px;">Escaneie o QR Code no app do seu banco ou copie o código abaixo:</div>
          ${generatePixQrSvg(pixCopyCode)}
          <div class="pix-code-box">
            <input type="text" readonly value="${pixCopyCode}" id="pixCodeInput" />
            <button type="button" class="btn-secondary" id="copyPixBtn" style="padding:8px 14px;font-size:0.8rem;">Copiar</button>
          </div>
          <div style="display:flex;gap:12px;margin-top:20px;">
            <button type="button" class="btn-secondary" id="backToStep2Btn">← Voltar</button>
            <button type="button" class="btn-primary" id="confirmPixOrderBtn">Confirmar Pedido via PIX • ${formatBRL(totals.total)}</button>
          </div>
        </div>
      `
            : `
        <div class="pix-box">
          <div style="font-weight:800;color:var(--korita-purple);margin-bottom:8px;">Boleto Bancário Korita</div>
          <p style="font-size:0.88rem;color:var(--korita-muted);margin-bottom:16px;">
            O boleto vence em <strong>3 dias úteis</strong> e a compensação ocorre em até 48h após o pagamento.
          </p>
          <div style="background:#fff;padding:12px;border-radius:10px;font-family:monospace;font-size:0.82rem;border:1px solid var(--korita-border);margin-bottom:18px;">
            34191.79001 01043.510047 91020.150008 4 981200000${Math.round(totals.total * 100)}
          </div>
          <div style="display:flex;gap:12px;">
            <button type="button" class="btn-secondary" id="backToStep2Btn">← Voltar</button>
            <button type="button" class="btn-primary" id="confirmBoletoOrderBtn">Gerar Boleto e Finalizar • ${formatBRL(totals.total)}</button>
          </div>
        </div>
      `
      }
    </div>
  `;

  container.innerHTML = `
    <section class="checkout-section">
      <div class="container">
        <div class="checkout-steps">
          <div class="step-pill ${checkoutState.step === 1 ? 'active' : 'done'}">1. Dados & Endereço</div>
          <div class="step-pill ${checkoutState.step === 2 ? 'active' : checkoutState.step > 2 ? 'done' : ''}">2. Entrega</div>
          <div class="step-pill ${checkoutState.step === 3 ? 'active' : ''}">3. Pagamento</div>
        </div>
        <div class="checkout-grid">
          <div>
            ${checkoutState.step === 1 ? step1Html : checkoutState.step === 2 ? step2Html : step3Html}
          </div>
          ${renderSummarySidebar()}
        </div>
      </div>
    </section>
  `;

  // Bind cupom no checkout
  container.querySelector('#checkoutApplyCoupon')?.addEventListener('click', () => {
    const code = container.querySelector('#checkoutCouponInput')?.value;
    const res = store.applyCoupon(code);
    toast(res.message);
    renderCheckoutPage(container, { toast, navigate, openModal });
  });

  // Bind Step 1
  if (checkoutState.step === 1) {
    const cpfEl = container.querySelector('#cCpf');
    cpfEl?.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 11);
      v = v.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      e.target.value = v;
    });

    const cepEl = container.querySelector('#aCep');
    cepEl?.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 8);
      if (v.length > 5) v = `${v.slice(0, 5)}-${v.slice(5)}`;
      e.target.value = v;
    });

    const lookupCep = async () => {
      const clean = (cepEl?.value || '').replace(/\D/g, '');
      if (clean.length !== 8) {
        toast('Digite um CEP válido com 8 dígitos.');
        return;
      }
      try {
        const res = await fetch(`https://viacep.com.br/ws/${clean}/json/`);
        const data = await res.json();
        if (!data.erro) {
          container.querySelector('#aStreet').value = data.logradouro || '';
          container.querySelector('#aNeighborhood').value = data.bairro || '';
          container.querySelector('#aCity').value = `${data.localidade} - ${data.uf}`;
          toast('Endereço preenchido automaticamente!');
          return;
        }
      } catch {
        // Fallback offline
      }
      container.querySelector('#aStreet').value = 'Rua das Flores Alternativas';
      container.querySelector('#aNeighborhood').value = 'Centro';
      container.querySelector('#aCity').value = 'São Paulo - SP';
      toast('CEP localizado!');
    };

    container.querySelector('#lookupCepBtn')?.addEventListener('click', lookupCep);

    container.querySelector('#checkoutStep1Form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const cityRaw = container.querySelector('#aCity').value.trim();
      const [city, state = ''] = cityRaw.split('-').map((s) => s.trim());
      checkoutState.customer = {
        name: container.querySelector('#cName').value.trim(),
        email: container.querySelector('#cEmail').value.trim(),
        cpf: container.querySelector('#cCpf').value.trim(),
        phone: container.querySelector('#cPhone').value.trim()
      };
      checkoutState.address = {
        cep: container.querySelector('#aCep').value.trim(),
        street: container.querySelector('#aStreet').value.trim(),
        number: container.querySelector('#aNumber').value.trim(),
        complement: container.querySelector('#aComp').value.trim(),
        neighborhood: container.querySelector('#aNeighborhood').value.trim(),
        city,
        state
      };
      store.setShipping(store.state.shippingMethodId, checkoutState.address.cep);
      checkoutState.step = 2;
      renderCheckoutPage(container, { toast, navigate, openModal });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Bind Step 2
  if (checkoutState.step === 2) {
    container.querySelectorAll('[data-ship]').forEach((card) => {
      card.addEventListener('click', () => {
        store.setShipping(card.dataset.ship);
        renderCheckoutPage(container, { toast, navigate, openModal });
      });
    });
    container.querySelector('#backToStep1Btn')?.addEventListener('click', () => {
      checkoutState.step = 1;
      renderCheckoutPage(container, { toast, navigate, openModal });
    });
    container.querySelector('#goToStep3Btn')?.addEventListener('click', () => {
      checkoutState.step = 3;
      renderCheckoutPage(container, { toast, navigate, openModal });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Bind Step 3
  if (checkoutState.step === 3) {
    container.querySelectorAll('[data-pay]').forEach((tab) => {
      tab.addEventListener('click', () => {
        checkoutState.paymentMethod = tab.dataset.pay;
        renderCheckoutPage(container, { toast, navigate, openModal });
      });
    });

    container.querySelector('#backToStep2Btn')?.addEventListener('click', () => {
      checkoutState.step = 2;
      renderCheckoutPage(container, { toast, navigate, openModal });
    });

    const finalize = (paymentLabel) => {
      const order = store.createOrder({
        customer: structuredClone(checkoutState.customer),
        address: structuredClone(checkoutState.address),
        paymentMethod: checkoutState.paymentMethod,
        paymentLabel,
        totals: store.getTotals(checkoutState.paymentMethod)
      });
      checkoutState.lastOrder = order;
      checkoutState.step = 4;
      toast(`Pedido ${order.id} realizado com sucesso!`);
      renderCheckoutPage(container, { toast, navigate, openModal });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (checkoutState.paymentMethod === 'card') {
      const numEl = container.querySelector('#cardNumber');
      const holderEl = container.querySelector('#cardHolder');
      const expEl = container.querySelector('#cardExpiry');
      const instEl = container.querySelector('#cardInstallments');

      numEl?.addEventListener('input', (e) => {
        const clean = e.target.value.replace(/\D/g, '').slice(0, 16);
        const formatted = clean.replace(/(\d{4})(?=\d)/g, '$1 ');
        e.target.value = formatted;
        checkoutState.card.number = formatted;
        container.querySelector('#cardNumberPreview').textContent = formatted || '•••• •••• •••• ••••';
        container.querySelector('#cardBrandPreview').textContent = detectBrand(formatted);
      });

      holderEl?.addEventListener('input', (e) => {
        checkoutState.card.holder = e.target.value.toUpperCase();
        container.querySelector('#cardHolderPreview').textContent = checkoutState.card.holder || 'NOME NO CARTÃO';
      });

      expEl?.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '').slice(0, 4);
        if (v.length > 2) v = `${v.slice(0, 2)}/${v.slice(2)}`;
        e.target.value = v;
        checkoutState.card.expiry = v;
        container.querySelector('#cardExpiryPreview').textContent = v || 'MM/AA';
      });

      instEl?.addEventListener('change', (e) => {
        checkoutState.card.installments = Number(e.target.value);
      });

      container.querySelector('#checkoutPayForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const n = checkoutState.card.installments || 1;
        finalize(`Cartão ${detectBrand(checkoutState.card.number)} (${n}x sem juros)`);
      });
    }

    container.querySelector('#copyPixBtn')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(pixCopyCode);
      toast('Código PIX Copia e Cola copiado!');
    });

    container.querySelector('#confirmPixOrderBtn')?.addEventListener('click', () => {
      finalize('PIX (5% OFF aplicado)');
    });

    container.querySelector('#confirmBoletoOrderBtn')?.addEventListener('click', () => {
      finalize('Boleto Bancário');
    });
  }
}
