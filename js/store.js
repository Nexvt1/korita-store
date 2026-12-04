import { PRODUCTS, COUPONS, SHIPPING_METHODS } from './data.js?v=5';

const STORAGE_KEY = 'korita_store_state_v1';
const USERS_STORAGE_KEY = 'korita_users_v1';

async function hashPassword(password) {
  const input = `korita_salt::${password}`;
  if (window.crypto?.subtle) {
    const data = new TextEncoder().encode(input);
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback determinístico caso não esteja em contexto seguro
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv_${(h >>> 0).toString(16)}`;
}

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch {
    // ignore
  }
}

const defaultState = {
  cart: [],
  wishlist: [],
  coupon: null,
  cep: '',
  shippingMethodId: 'pac',
  user: null,
  orders: []
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    return { ...structuredClone(defaultState), ...JSON.parse(raw) };
  } catch {
    return structuredClone(defaultState);
  }
}

class KoritaStore {
  constructor() {
    this.state = loadState();
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // ignore quota errors
    }
    this.listeners.forEach((fn) => fn(this.state));
  }

  getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  addToCart(productId, options = {}) {
    const product = this.getProduct(productId);
    if (!product) return null;

    const color = options.color || product.colors[0]?.name || 'Padrão';
    const size =
      options.size ||
      (product.sizes.length > 0 ? product.sizes[Math.min(2, product.sizes.length - 1)] : 'Único');
    const qty = Math.max(1, options.qty || 1);
    const key = `${productId}__${color}__${size}`;

    const existing = this.state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      this.state.cart.push({
        key,
        productId,
        name: product.name,
        price: product.price,
        oldPrice: product.oldPrice,
        image: options.image || product.image,
        color,
        size,
        qty
      });
    }
    this.save();
    return product;
  }

  updateCartQty(key, delta) {
    const item = this.state.cart.find((i) => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      this.state.cart = this.state.cart.filter((i) => i.key !== key);
    }
    this.save();
  }

  removeFromCart(key) {
    this.state.cart = this.state.cart.filter((i) => i.key !== key);
    this.save();
  }

  clearCart() {
    this.state.cart = [];
    this.state.coupon = null;
    this.save();
  }

  toggleWishlist(productId) {
    const exists = this.state.wishlist.includes(productId);
    if (exists) {
      this.state.wishlist = this.state.wishlist.filter((id) => id !== productId);
    } else {
      this.state.wishlist.push(productId);
    }
    this.save();
    return !exists;
  }

  isWishlisted(productId) {
    return this.state.wishlist.includes(productId);
  }

  applyCoupon(rawCode) {
    const code = (rawCode || '').trim().toUpperCase();
    if (!code) {
      this.state.coupon = null;
      this.save();
      return { ok: true, message: 'Cupom removido.' };
    }
    const found = COUPONS[code];
    if (!found) {
      return { ok: false, message: 'Cupom inválido. Tente QUARTAROSA, KORITA10 ou FRETEGRATIS.' };
    }
    this.state.coupon = found;
    this.save();
    return { ok: true, message: `Cupom ${found.code} aplicado (${found.label})!` };
  }

  setShipping(methodId, cep) {
    if (methodId) this.state.shippingMethodId = methodId;
    if (cep !== undefined) this.state.cep = cep;
    this.save();
  }

  getCartCount() {
    return this.state.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  getTotals(paymentMethod = 'card') {
    const subtotal = this.state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shippingMethod =
      SHIPPING_METHODS.find((m) => m.id === this.state.shippingMethodId) || SHIPPING_METHODS[0];

    // Frete grátis acima de R$ 299 ou cupom FRETEGRATIS
    const freeShipping = subtotal >= 299 || this.state.coupon?.type === 'shipping';
    const shipping = subtotal === 0 ? 0 : freeShipping ? 0 : shippingMethod.price;

    let couponDiscount = 0;
    if (this.state.coupon?.type === 'percent') {
      couponDiscount = subtotal * (this.state.coupon.value / 100);
    }

    const pixDiscount = paymentMethod === 'pix' ? (subtotal - couponDiscount) * 0.05 : 0;
    const total = Math.max(0, subtotal - couponDiscount - pixDiscount + shipping);

    return {
      subtotal,
      shipping,
      freeShipping,
      shippingMethod,
      couponDiscount,
      pixDiscount,
      total
    };
  }

  async registerAccount({ name, email, cpf = '', phone = '', password }) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanName = (name || '').trim();
    if (!cleanName || !cleanEmail || !password) {
      return { ok: false, message: 'Preencha todos os campos obrigatórios.' };
    }
    if (password.length < 6) {
      return { ok: false, message: 'A senha precisa ter pelo menos 6 caracteres.' };
    }
    const users = loadUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, message: 'Já existe uma conta cadastrada com este e-mail.' };
    }

    const passwordHash = await hashPassword(password);
    const newUser = {
      id: `usr_${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      cpf: cpf.trim(),
      phone: phone.trim(),
      address: null,
      passwordHash,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveUsers(users);

    const { passwordHash: _, ...publicUser } = newUser;
    this.state.user = publicUser;
    this.save();
    return { ok: true, user: publicUser, message: `Conta criada! Bem-vinda, ${cleanName.split(' ')[0]}!` };
  }

  async authenticate({ email, password }) {
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { ok: false, message: 'Informe seu e-mail e senha.' };
    }
    const users = loadUsers();
    const found = users.find((u) => u.email === cleanEmail);
    if (!found) {
      return { ok: false, message: 'E-mail não encontrado. Crie uma conta primeiro.' };
    }
    const passwordHash = await hashPassword(password);
    if (found.passwordHash !== passwordHash) {
      return { ok: false, message: 'Senha incorreta. Tente novamente.' };
    }
    const { passwordHash: _, ...publicUser } = found;
    this.state.user = publicUser;
    this.save();
    return { ok: true, user: publicUser, message: `Bem-vinda de volta, ${publicUser.name.split(' ')[0]}!` };
  }

  updateProfile(updates) {
    if (!this.state.user) return { ok: false, message: 'Nenhum usuário logado.' };
    const users = loadUsers();
    const idx = users.findIndex((u) => u.email === this.state.user.email);
    const updatedPublic = {
      ...this.state.user,
      name: updates.name?.trim() || this.state.user.name,
      cpf: updates.cpf !== undefined ? updates.cpf.trim() : this.state.user.cpf,
      phone: updates.phone !== undefined ? updates.phone.trim() : this.state.user.phone,
      address: updates.address !== undefined ? updates.address : this.state.user.address
    };
    if (idx >= 0) {
      users[idx] = { ...users[idx], ...updatedPublic };
      saveUsers(users);
    }
    this.state.user = updatedPublic;
    this.save();
    return { ok: true, message: 'Dados da conta atualizados!' };
  }

  async changePassword(currentPassword, newPassword) {
    if (!this.state.user) return { ok: false, message: 'Faça login primeiro.' };
    if (!newPassword || newPassword.length < 6) {
      return { ok: false, message: 'A nova senha precisa ter no mínimo 6 caracteres.' };
    }
    const users = loadUsers();
    const idx = users.findIndex((u) => u.email === this.state.user.email);
    if (idx < 0) return { ok: false, message: 'Conta não encontrada.' };
    const currentHash = await hashPassword(currentPassword);
    if (users[idx].passwordHash !== currentHash) {
      return { ok: false, message: 'Senha atual incorreta.' };
    }
    users[idx].passwordHash = await hashPassword(newPassword);
    saveUsers(users);
    return { ok: true, message: 'Senha alterada com sucesso!' };
  }

  getUserOrders() {
    if (!this.state.user) return [];
    const email = this.state.user.email.toLowerCase();
    return this.state.orders.filter(
      (o) => o.userEmail?.toLowerCase() === email || o.customer?.email?.toLowerCase() === email
    );
  }

  logout() {
    this.state.user = null;
    this.save();
  }

  createOrder(orderPayload) {
    const orderNumber = `KRT-${Math.floor(100000 + Math.random() * 900000)}`;
    const trackingCode = `BR${Math.floor(100000000 + Math.random() * 899999999)}KR`;
    const order = {
      id: orderNumber,
      trackingCode,
      userEmail: this.state.user?.email || orderPayload.customer?.email || null,
      createdAt: new Date().toISOString(),
      status: orderPayload.paymentMethod === 'card' ? 'Pagamento aprovado' : 'Aguardando pagamento',
      items: structuredClone(this.state.cart),
      ...orderPayload
    };
    this.state.orders.unshift(order);
    if (this.state.user && orderPayload.address) {
      this.updateProfile({
        cpf: orderPayload.customer?.cpf || this.state.user.cpf,
        phone: orderPayload.customer?.phone || this.state.user.phone,
        address: orderPayload.address
      });
    }
    this.state.cart = [];
    this.state.coupon = null;
    this.save();
    return order;
  }
}

export const store = new KoritaStore();

export function formatBRL(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}
