// =============================================
//  DIANGO TECH — Logique (v16 — Bento categories)
// =============================================

const WHATSAPP_NUMBER = "221776853433";
const WAVE_NUMBER     = "+221 77 685 34 33";
const OM_NUMBER       = "+221 77 685 34 33";

const DELIVERY_FEES   = { dakar: 1500, regions: 3000, retrait: 0 };
const DELIVERY_LABELS = { dakar: "Dakar", regions: "Autres régions", retrait: "Retrait sur place" };

const SOCIAL_LINKS = { facebook: "#", instagram: "#", tiktok: "#" };

const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><rect width='200' height='200' fill='#0A0A0A'/><text x='100' y='105' fill='#34D399' font-family='sans-serif' font-size='16' text-anchor='middle'>DT</text></svg>`
);
window.FALLBACK_IMG = FALLBACK_IMG;

const AD_CARDS = [
  { src: "autres affiche pub (1).jpg", title: "SpaceBuds Pro.",       sub: "L'expérience audio ultime.",       alt: "SpaceBuds" },
  { src: "autres affiche pub (2).jpg", title: "Design primé.",        sub: "Un boîtier interactif unique.",    alt: "SpaceBuds Pack" },
  { src: "autres affiche pub (4).jpg", title: "Technologie ANC.",     sub: "Isolez-vous du bruit.",            alt: "SpaceBuds Tech" },
  { src: "pub deco  (5).jpg",          title: "Son. Style. Âme.",     sub: "L'expérience ultime.",             alt: "Style" },
  { src: "pub deco  (6).jpg",          title: "La gamme complète.",   sub: "Écouteurs et enceintes.",          alt: "Gamme" },
  { src: "pub deco  (7).jpg",          title: "True Wireless.",       sub: "La liberté sans fil.",             alt: "TWS" },
  { src: "pub oraimo (1).jpg",         title: "Puissance maximale.",  sub: "L'enceinte SpaceBox.",             alt: "SpaceBox" },
  { src: "pub oraimo (2).jpg",         title: "À votre poignet.",     sub: "Suivez votre santé.",              alt: "Watch Sport" },
  { src: "pub oraimo (3).jpg",         title: "Confort absolu.",      sub: "Écouteurs tour de cou.",           alt: "Neckband" },
  { src: "pub oraimo (4).jpg",         title: "Intelligent. Élégant.",sub: "La nouvelle génération.",          alt: "Watch Connect" },
  { src: "pub oraimo (5).jpg",         title: "Design remarquable.",  sub: "Montre connectée.",                alt: "Watch Design" },
  { src: "pub affiche (2).jpg",        title: "Gamme oraimo.",        sub: "Authentique et garantie.",         alt: "oraimo" },
  { src: "pub deco  (1).jpg",          title: "AirPods Style.",       sub: "Une qualité audio pure.",          alt: "Airpods" },
  { src: "pub deco  (2).jpg",          title: "Casque Premium.",      sub: "Un son immersif.",                 alt: "Casque" },
  { src: "pub deco  (3).jpg",          title: "82h d'autonomie.",     sub: "Le casque BoomPop Pro.",           alt: "BoomPop" }
];

const INFO_PAGES = {
  livraison: {
    title: "Livraison & Retours",
    html: `<h3>Zones et délais</h3>
      <ul>
        <li><strong>Dakar</strong> : livraison en 24h ouvrées — 1 500 FCFA.</li>
        <li><strong>Autres régions</strong> : 48 à 72h — 3 000 FCFA.</li>
        <li><strong>Retrait sur place</strong> : gratuit, sur rendez-vous à Dakar.</li>
      </ul>
      <h3>Retours</h3>
      <p>Un produit défectueux peut être retourné sous 7 jours, dans son emballage d'origine, avec la preuve d'achat.</p>`
  },
  garantie: {
    title: "Garantie",
    html: `<h3>Garantie 12 mois</h3>
      <p>Tous les produits vendus par DIANGO TECH bénéficient d'une garantie de <strong>12 mois</strong> contre les défauts de fabrication.</p>
      <h3>Couvert</h3><ul><li>Défauts de fabrication.</li></ul>
      <h3>Non couvert</h3><ul><li>Chute, eau (hors IPX), mauvaise utilisation.</li></ul>`
  },
  contact: {
    title: "Contact",
    html: `<h3>WhatsApp</h3><p>Écrivez-nous au <strong>${WHATSAPP_NUMBER}</strong>.</p>
      <h3>Horaires</h3><p>Lundi – Samedi, 9h – 19h (GMT).</p>
      <h3>Adresse</h3><p>Dakar, Sénégal. Retrait sur place sur rendez-vous.</p>`
  },
  cgv: {
    title: "CGV & Mentions légales",
    html: `<h3>Éditeur</h3><p>DIANGO TECH — boutique en ligne à Dakar. Contact : ${WHATSAPP_NUMBER}.</p>
      <h3>Produits</h3><p>Accessoires high-tech. Visuels non contractuels. Prix FCFA TTC.</p>
      <h3>Commande</h3><p>Via notre site. Paiement : Cash, Wave ou Orange Money.</p>`
  }
};

const CATEGORIES = [
  { key: 'all',        label: 'Tous' },
  { key: 'packs',      label: 'Packs Promo' },
  { key: 'earbuds',    label: 'Écouteurs' },
  { key: 'powerbanks', label: 'Powerbanks' },
  { key: 'watches',    label: 'Montres' },
  { key: 'chargers',   label: 'Chargeurs' },
  { key: 'cables',     label: 'Câbles & Auto' },
  { key: 'audio',      label: 'Audio' }
];

// ---- NOUVEAU : icônes pour tuiles bento ----
const CATEGORY_ICONS = {
  all: '✦',
  packs: '🔥',
  earbuds: '🎧',
  powerbanks: '⚡',
  watches: '⌚',
  chargers: '🔌',
  cables: '🔗',
  audio: '🔊'
};

let cart = [];
let currentCategory = 'all';
let searchQuery = '';
let currentSort = 'default';
let currentPriceFilter = 'all';
let currentVariant = null;
let currentProductId = null;
let heroSlideIndex = 0;
let heroTimer = null;
let toastTimer = null;
let invoicePollTimer = null;
let catalogScrollY = 0;
let originalCartStep1HTML = null;

let sbClient = null;
let realtimeInvoiceChannel = null;
let currentInvoiceRef = null;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const formatPrice = n => Number(n || 0).toLocaleString('fr-FR') + ' FCFA';
const $ = id => document.getElementById(id);
const normalize = s => String(s ?? '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().trim();

function ensureSupabase() {
  if (sbClient) return sbClient;
  if (!window.supabase || !window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) return null;
  try {
    sbClient = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
    return sbClient;
  } catch (e) { console.warn('Supabase init failed', e); return null; }
}

try {
  const rawCart = localStorage.getItem('oraimo_cart');
  cart = rawCart ? JSON.parse(rawCart) : [];
  if (!Array.isArray(cart)) cart = [];
  cart = cart.map(i => i.key ? i : { key: i.id, id: i.id, variant: i.variant || '', qty: i.qty || 1 });
} catch (e) {
  cart = [];
  localStorage.removeItem('oraimo_cart');
}

function persistCart() {
  try { localStorage.setItem('oraimo_cart', JSON.stringify(cart)); }
  catch (e) { console.warn('persistCart failed', e); }
}

function showToast(msg) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('active');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('active'), 2400);
}

function initScrollProgress() {
  const bar = $('scroll-progress');
  const header = $('header');
  let ticking = false;
  const update = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
    if (bar) bar.style.width = pct + '%';
    if (header) header.classList.toggle('scrolled', window.scrollY > 20);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
}

window.setHeroSlide = (n) => {
  heroSlideIndex = n;
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.c-dot');
  slides.forEach((s, i) => s.classList.toggle('active', i === n));
  dots.forEach((d, i) => d.classList.toggle('active', i === n));
};

function startHeroAutoRotate() {
  const slides = document.querySelectorAll('.carousel-slide');
  if (!slides.length) return;
  const total = slides.length;
  if (reduceMotion) return;
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    heroSlideIndex = (heroSlideIndex + 1) % total;
    window.setHeroSlide(heroSlideIndex);
  }, 5000);
}

function initAdMarquee() {
  const track = $('ad-track');
  if (!track) return;
  const html = AD_CARDS.map(card => `
    <div class="ad-tile">
      <img src="${card.src}" alt="${card.alt}" loading="lazy" onerror="this.src=window.FALLBACK_IMG">
      <div class="ad-tile-content">
        <h3>${card.title}</h3>
        <p>${card.sub}</p>
      </div>
    </div>
  `).join('');
  track.innerHTML = html + html;
}

// ---- MODIFIÉ : tuiles bento au lieu de pills ----
function renderCategories() {
  const container = $('category-pills');
  if (!container) return;

  container.classList.add('bento-cats');

  container.innerHTML = CATEGORIES.map(c =>
    `<button class="cat-btn cat-tile ${c.key === currentCategory ? 'active' : ''}" data-cat="${c.key}" type="button">
      <span class="cat-tile-icon" aria-hidden="true">${CATEGORY_ICONS[c.key] || '•'}</span>
      <span class="cat-tile-label">${c.label}</span>
    </button>`
  ).join('');

  container.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.cat;
      renderCategories();
      renderProducts();
    });
  });
}

window.filterCategory = (cat) => {
  currentCategory = cat;
  renderCategories();
  renderProducts();
  setTimeout(() => {
    const shop = $('shop');
    if (shop) shop.scrollIntoView({ behavior: 'smooth' });
  }, 50);
};

function getFilteredProducts() {
  let list = [...ORAIMO_PRODUCTS];
  if (currentCategory !== 'all') list = list.filter(p => p.category === currentCategory);
  if (searchQuery) {
    const q = normalize(searchQuery);
    list = list.filter(p =>
      normalize(p.name).includes(q) ||
      normalize(p.categoryLabel).includes(q) ||
      normalize(p.description).includes(q) ||
      (p.tags || []).some(t => normalize(t).includes(q))
    );
  }
  if (currentPriceFilter !== 'all') {
    const [min, max] = currentPriceFilter.split('-').map(Number);
    list = list.filter(p => p.price >= min && p.price <= max);
  }
  if (currentSort === 'price-asc')       list.sort((a, b) => a.price - b.price);
  else if (currentSort === 'price-desc') list.sort((a, b) => b.price - a.price);
  return list;
}

function productCardHtml(p) {
  const isPack = p.category === 'packs';
  return `
    <div class="product-card ${isPack ? 'pack-card' : ''}" onclick="openProduct('${p.id}')" role="button" tabindex="0">
      <div class="product-image-container">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src=window.FALLBACK_IMG">
      </div>
      <div class="product-info">
        <span class="product-category">${p.categoryLabel || p.category}</span>
        <h3 class="product-title">${p.name}</h3>
        <div class="product-tags">${(p.tags || []).map(t => `<span class="product-tag">${t}</span>`).join('')}</div>
        <div class="product-bottom">
          <div class="price-group"><span class="price">${formatPrice(p.price)}</span></div>
          <button class="btn-add" onclick="event.stopPropagation();quickAdd('${p.id}')" aria-label="Ajouter au panier">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderProducts() {
  const grid = $('product-grid');
  const count = $('results-count');
  if (!grid) return;
  const products = getFilteredProducts();
  if (count) count.textContent = `${products.length} produit${products.length > 1 ? 's' : ''}`;
  if (!products.length) {
    grid.innerHTML = '<p class="empty-msg" style="grid-column:1/-1;padding:32px;text-align:center;color:#999">Aucun produit ne correspond à votre recherche.</p>';
    return;
  }
  grid.innerHTML = products.map(productCardHtml).join('');
}

window.openProduct = (id) => { window.location.hash = 'product/' + id; };

window.quickAdd = (id) => {
  const p = ORAIMO_PRODUCTS.find(x => x.id === id);
  if (!p) return;
  if (p.variants && p.variants.length > 0) { window.openProduct(id); return; }
  addToCart(id, null);
};

function showProductView(id) {
  const p = ORAIMO_PRODUCTS.find(x => x.id === id);
  if (!p) { window.location.hash = ''; return; }

  const catalogEl = $('catalog-view');
  if (catalogEl && catalogEl.style.display !== 'none') {
    catalogScrollY = window.scrollY;
  }

  $('catalog-view').style.display = 'none';
  $('product-view').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'instant' });

  const images = (p.gallery && p.gallery.length) ? p.gallery : [p.image];
  const scroll = $('gallery-scroll');
  scroll.innerHTML = images.map(img =>
    `<img src="${img}" alt="${p.name}" class="gallery-img" onerror="this.src=window.FALLBACK_IMG">`
  ).join('');

  const dots = $('gallery-dots');
  dots.innerHTML = images.length > 1
    ? images.map((_, i) => `<span class="g-dot ${i === 0 ? 'active' : ''}" data-idx="${i}"></span>`).join('')
    : '';

  scroll.onscroll = () => {
    if (images.length < 2) return;
    const idx = Math.round(scroll.scrollLeft / scroll.clientWidth);
    dots.querySelectorAll('.g-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  };

  $('pd-category').textContent = p.categoryLabel || p.category;
  $('pd-title').textContent = p.name;
  $('pd-price').innerHTML = `<div class="pd-price-main">${formatPrice(p.price)}</div>`;
  $('pd-tags').innerHTML = (p.tags || []).map(t => `<span>${t}</span>`).join('');

  const stockEl = $('pd-stock');
  stockEl.textContent = p.stock ? '✓ En stock' : '✕ Rupture de stock';
  stockEl.className = 'pd-stock ' + (p.stock ? 'in' : 'out');

  currentVariant = null;
  currentProductId = id;
  const variantsEl = $('pd-variants');
  const errEl = $('pd-variant-error');
  if (errEl) errEl.style.display = 'none';

  if (p.variants && p.variants.length > 0) {
    variantsEl.innerHTML = `
      <div class="variant-group">
        <span class="variant-label">Choisir une variante</span>
        <div class="variant-options">
          ${p.variants.map(v => `<button class="variant-btn" data-variant="${v}">${v}</button>`).join('')}
        </div>
      </div>`;
    variantsEl.querySelectorAll('.variant-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentVariant = btn.dataset.variant;
        variantsEl.querySelectorAll('.variant-btn').forEach(b =>
          b.classList.toggle('selected', b.dataset.variant === currentVariant)
        );
        if (errEl) errEl.style.display = 'none';
      });
    });
  } else {
    variantsEl.innerHTML = '';
  }

  const addBtn = $('pd-add-to-cart');
  addBtn.disabled = !p.stock;
  addBtn.textContent = p.stock ? 'Ajouter au panier' : 'Indisponible';

  $('pd-description').textContent = p.description || '';
  $('pd-benefits').innerHTML = (p.benefits || []).map(b => `<li>✓ ${b}</li>`).join('');
  $('pd-specs').innerHTML = (p.specs || []).map(s => `<li>${s}</li>`).join('');

  const reviewsSection = $('pd-reviews-section');
  if (p.reviews && p.reviews.length > 0) {
    reviewsSection.style.display = 'block';
    $('pd-reviews').innerHTML = p.reviews.map(r => `
      <div class="review-card">
        <div class="review-stars">${'★'.repeat(r.rating || 5)}</div>
        <div class="review-author">${r.author || 'Client'}</div>
        <div class="review-text">${r.text || ''}</div>
      </div>
    `).join('');
  } else {
    reviewsSection.style.display = 'none';
  }

  const related = ORAIMO_PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  const relGrid = $('pd-related-grid');
  if (relGrid) {
    if (related.length === 0) {
      relGrid.parentElement.style.display = 'none';
    } else {
      relGrid.parentElement.style.display = 'block';
      relGrid.innerHTML = related.map(productCardHtml).join('');
    }
  }
}

function hideProductView() {
  const pv = $('product-view');
  const cv = $('catalog-view');
  const wasShowingProduct = pv && pv.style.display !== 'none';
  if (pv) pv.style.display = 'none';
  if (cv) cv.style.display = 'block';
  if (wasShowingProduct && catalogScrollY > 0) {
    requestAnimationFrame(() => window.scrollTo({ top: catalogScrollY, behavior: 'instant' }));
  }
}

function handleRoute() {
  const hash = window.location.hash;
  if (hash.startsWith('#product/')) showProductView(hash.replace('#product/', ''));
  else hideProductView();
}

function addToCart(productId, variant) {
  const p = ORAIMO_PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  if (!p.stock) { showToast('Produit indisponible'); return; }
  if (p.variants && p.variants.length > 0 && !variant) {
    showToast('Veuillez choisir une variante'); return;
  }
  const key = productId + (variant ? '::' + variant : '');
  const existing = cart.find(i => i.key === key);
  if (existing) existing.qty += 1;
  else cart.push({ key, id: productId, variant: variant || '', qty: 1 });
  persistCart();
  updateCartUI();
  showToast('Ajouté au panier ✓');
}

window.changeQty = (idx, delta) => {
  if (!cart[idx]) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  persistCart();
  updateCartUI();
  updateCheckoutRecap();
};

function cartSubtotal() {
  return cart.reduce((s, i) => {
    const p = ORAIMO_PRODUCTS.find(x => x.id === i.id);
    return s + (p?.price || 0) * i.qty;
  }, 0);
}

function updateCartUI() {
  cart = cart.filter(i => ORAIMO_PRODUCTS.some(p => p.id === i.id));
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const badge = $('cart-count');
  if (badge) badge.textContent = count;

  const container = $('cart-items-container');
  if (container) {
    if (!cart.length) {
      container.innerHTML = '<p class="empty-msg">Votre panier est vide.</p>';
    } else {
      container.innerHTML = cart.map((item, idx) => {
        const p = ORAIMO_PRODUCTS.find(x => x.id === item.id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" onerror="this.src=window.FALLBACK_IMG">
            <div class="cart-item-info">
              <div class="cart-item-title">${p.name}</div>
              ${item.variant ? `<div class="cart-item-variant">${item.variant}</div>` : ''}
              <div class="cart-item-price">${formatPrice(p.price * item.qty)}</div>
              <div class="cart-item-qty">
                <button onclick="changeQty(${idx}, -1)" aria-label="Moins">−</button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${idx}, 1)" aria-label="Plus">+</button>
              </div>
            </div>
          </div>`;
      }).join('');
    }
  }

  const sub = cartSubtotal();
  const totalEl = $('cart-total-price');
  if (totalEl) totalEl.textContent = formatPrice(sub);

  if (totalEl && totalEl.parentElement) {
    let feeEl = $('cart-delivery-fee');
    if (!feeEl) {
      feeEl = document.createElement('div');
      feeEl.id = 'cart-delivery-fee';
      feeEl.style.cssText = 'margin-top:10px;padding-top:10px;border-top:1px solid #eee;font-size:14px;color:#555';
      totalEl.insertAdjacentElement('afterend', feeEl);
    }
    if (cart.length) {
      const zone = $('delivery-zone')?.value || 'dakar';
      const fee = DELIVERY_FEES[zone] ?? 0;
      feeEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;margin-bottom:4px">
          <span>Livraison (${DELIVERY_LABELS[zone] || zone})</span>
          <span>${formatPrice(fee)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-weight:700;color:#0A0A0A;font-size:15px">
          <span>Total estimé</span>
          <span>${formatPrice(sub + fee)}</span>
        </div>`;
    } else {
      feeEl.innerHTML = '';
    }
  }

  const checkoutBtn = $('btn-go-to-checkout');
  if (checkoutBtn) checkoutBtn.disabled = !cart.length;
  const mobileTotal = $('mobile-bar-total');
  if (mobileTotal) mobileTotal.textContent = formatPrice(sub);
  const mobileBar = $('mobile-bar');
  if (mobileBar) mobileBar.classList.toggle('active', cart.length > 0);
}

function openCart() {
  const drawer = $('cart-drawer');
  const overlay = $('cart-overlay');
  if (!drawer || !overlay) return;
  drawer.classList.add('active');
  overlay.classList.add('active');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  backToCart();
}

function closeCart() {
  const drawer = $('cart-drawer');
  const overlay = $('cart-overlay');
  if (!drawer || !overlay) return;
  drawer.classList.remove('active');
  overlay.classList.remove('active');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');

  const step1 = $('cart-step-1');
  if (step1 && step1.dataset.success === '1') {
    delete step1.dataset.success;
    if (originalCartStep1HTML) {
      step1.innerHTML = originalCartStep1HTML;
      $('btn-go-to-checkout')?.addEventListener('click', goToCheckout);
      updateCartUI();
    }
    backToCart();
    const titleEl = $('cart-step-title');
    if (titleEl) titleEl.textContent = 'Votre sélection';
  }
}

function goToCheckout() {
  if (!cart.length) { showToast('Votre panier est vide'); return; }
  $('cart-step-1').style.display = 'none';
  $('cart-step-2').style.display = 'flex';
  $('cart-step-title').textContent = 'Vos informations';
  updateCheckoutRecap();
}

function backToCart() {
  $('cart-step-1').style.display = 'flex';
  $('cart-step-2').style.display = 'none';
  $('cart-step-title').textContent = 'Votre sélection';
}

function updateCheckoutRecap() {
  const recap = $('checkout-recap');
  if (!recap) return;
  const sub = cartSubtotal();
  const zone = $('delivery-zone')?.value || 'dakar';
  const fee = DELIVERY_FEES[zone] ?? 0;
  const total = sub + fee;
  recap.innerHTML = `
    <div class="row"><span>Sous-total</span><span>${formatPrice(sub)}</span></div>
    <div class="row"><span>Livraison (${DELIVERY_LABELS[zone] || zone})</span><span>${formatPrice(fee)}</span></div>
    <div class="row total"><span>Total</span><span>${formatPrice(total)}</span></div>
  `;
  const label = $('address-label');
  const input = $('client-address');
  if (label && input) {
    if (zone === 'retrait') {
      label.textContent = 'Note (optionnel)';
      input.placeholder = 'Note pour le retrait';
    } else {
      label.textContent = 'Ville / Quartier';
      input.placeholder = 'Ex. Dakar, Plateau';
    }
  }
}

function updatePaymentInstructions() {
  const el = $('payment-instructions');
  if (!el) return;
  const payment = document.querySelector('input[name="payment"]:checked')?.value;
  if (payment === 'Wave') {
    el.style.display = 'block';
    el.innerHTML = `<strong>Wave :</strong> envoyez le montant au <strong>${WAVE_NUMBER}</strong>. Mentionnez votre référence de commande.`;
  } else if (payment === 'Orange Money') {
    el.style.display = 'block';
    el.innerHTML = `<strong>Orange Money :</strong> envoyez le montant au <strong>${OM_NUMBER}</strong>. Mentionnez votre référence de commande.`;
  } else {
    el.style.display = 'none';
  }
}

async function placeOrderToSupabase({ name, phone, zone, address, contact, payment }) {
  if (!window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) {
    throw new Error("Supabase non configuré");
  }
  const items = cart.map(it => {
    const p = ORAIMO_PRODUCTS.find(x => x.id === it.id);
    return { id: it.id, name: p?.name || "Produit", variant: it.variant || null, qty: it.qty, price: p?.price || 0 };
  });
  const subtotal     = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery_fee = DELIVERY_FEES[zone] ?? 0;
  const total        = subtotal + delivery_fee;

  const res = await fetch(`${window.SUPABASE_URL}/rest/v1/rpc/create_order`, {
    method: "POST",
    headers: { "apikey": window.SUPABASE_ANON_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      p_client_name: name, p_client_phone: phone, p_delivery_zone: zone,
      p_delivery_address: address || "", p_contact_pref: contact, p_payment_method: payment,
      p_items: items, p_subtotal: subtotal, p_delivery_fee: delivery_fee, p_total: total
    })
  });
  if (!res.ok) { const err = await res.text(); throw new Error("Erreur enregistrement : " + err); }
  const json = await res.json();
  return Object.assign({}, json, { subtotal, delivery_fee });
}

function showOrderSuccess(order) {
  $('cart-step-2').style.display = 'none';
  const step1 = $('cart-step-1');
  step1.style.display = 'flex';
  step1.dataset.success = '1';
  step1.innerHTML = `
    <div style="text-align:center;padding:32px 16px;overflow-y:auto;">
      <div style="font-size:64px;margin-bottom:12px;">✅</div>
      <h2 style="font-size:24px;margin-bottom:8px;font-weight:800;">Commande enregistrée</h2>
      <p style="color:#555;margin-bottom:24px;line-height:1.5;">Votre commande a bien été transmise.<br>Notre équipe vous contacte sous peu.</p>
      <div style="background:#F5F4F0;padding:16px 24px;border-radius:12px;display:inline-block;margin-bottom:20px;">
        <div style="font-size:11px;color:#888;text-transform:uppercase;letter-spacing:.1em;margin-bottom:4px;">Référence</div>
        <div style="font-size:24px;font-weight:800;letter-spacing:.05em;">${order.order_ref}</div>
      </div>
      <div style="font-size:13px;color:#555;margin-bottom:24px;line-height:1.6;">
        Total : <strong>${formatPrice(order.total)}</strong><br>
        ${DELIVERY_LABELS[order.delivery_zone] || order.delivery_zone} · Paiement ${order.payment_method}
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:12px;">
        <button onclick="openInvoice('${order.order_ref}')"
          style="background:#0A0A0A;color:white;padding:14px 24px;border-radius:999px;font-weight:700;border:none;cursor:pointer;font-size:14px;">
          🧾 Voir ma facture
        </button>
        <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour, je viens de passer la commande ' + order.order_ref)}"
           target="_blank" rel="noopener"
           style="display:inline-block;background:#25D366;color:white;padding:14px 24px;border-radius:999px;font-weight:700;text-decoration:none;">
          💬 Contacter sur WhatsApp
        </a>
      </div>
      <div style="font-size:12px;color:#888;margin-top:8px;">Conservez cette référence pour tout suivi.</div>
    </div>`;
  $('cart-step-title').textContent = 'Commande confirmée';
}

async function handleCheckout() {
  const name    = $('client-name').value.trim();
  const phone   = $('client-phone').value.trim();
  const zone    = $('delivery-zone').value;
  const address = $('client-address').value.trim();
  const contact = document.querySelector('input[name="contact"]:checked')?.value || 'WhatsApp';
  const payment = document.querySelector('input[name="payment"]:checked')?.value || 'Cash';

  let ok = true;
  $('err-name').textContent = '';
  $('err-phone').textContent = '';
  $('err-address').textContent = '';
  if (name.length < 2) { $('err-name').textContent = 'Nom requis'; ok = false; }
  if (!/^[+\d][\d\s]{7,}$/.test(phone)) { $('err-phone').textContent = 'Numéro invalide (min 9 chiffres)'; ok = false; }
  if (zone !== 'retrait' && !address) { $('err-address').textContent = 'Adresse requise'; ok = false; }
  if (!cart.length) { showToast('Panier vide'); ok = false; }
  if (!ok) return;

  const btn = $('btn-checkout');
  const originalHTML = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = 'Enregistrement…';

  try {
    const order = await placeOrderToSupabase({ name, phone, zone, address, contact, payment });
    try {
      const raw = localStorage.getItem('oraimo_orders');
      const localOrders = raw ? JSON.parse(raw) : [];
      localOrders.unshift({
        ref: order.order_ref, order_ref: order.order_ref,
        client_name: name, client_phone: phone,
        delivery_zone: zone, delivery_address: address,
        payment_method: payment, contact_pref: contact,
        subtotal: order.subtotal, delivery_fee: order.delivery_fee,
        total: order.total, items: order.items,
        status: 'pending',
        date: new Date().toISOString(),
        created_at: new Date().toISOString()
      });
      localStorage.setItem('oraimo_orders', JSON.stringify(localOrders.slice(0, 30)));
    } catch (e) { console.warn(e); }

    cart = [];
    persistCart();
    updateCartUI();
    showOrderSuccess(order);
  } catch (err) {
    console.error(err);
    showToast("⚠️ Enregistrement impossible. Réessayez ou contactez-nous sur WhatsApp.");
  } finally {
    btn.disabled = false;
    btn.innerHTML = originalHTML;
  }
}

async function fetchOrder(query) {
  const q = (query || '').trim();
  if (!q) return null;
  if (window.SUPABASE_URL && window.SUPABASE_ANON_KEY) {
    try {
      const res = await fetch(`${window.SUPABASE_URL}/rest/v1/rpc/track_order`, {
        method: 'POST',
        headers: { apikey: window.SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_query: q })
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length) return data[0];
      }
    } catch (e) { console.warn('RPC track_order indisponible :', e); }
  }
  try {
    const list = JSON.parse(localStorage.getItem('oraimo_orders') || '[]');
    const qLow = q.toLowerCase().replace(/\s/g, '');
    return list.find(o =>
      (o.order_ref || o.ref || '').toLowerCase() === qLow ||
      (o.client_phone || '').replace(/\s/g, '').includes(qLow)
    ) || null;
  } catch { return null; }
}

async function deleteOrderClient(ref, phone) {
  if (!window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) throw new Error('Supabase non configuré');
  const res = await fetch(`${window.SUPABASE_URL}/rest/v1/rpc/client_delete_order`, {
    method: 'POST',
    headers: { apikey: window.SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_ref: ref, p_phone: phone })
  });
  if (!res.ok) throw new Error('Erreur suppression');
  return res.json();
}

function removeFromLocalHistory(ref) {
  try {
    const raw = localStorage.getItem('oraimo_orders') || '[]';
    const list = JSON.parse(raw);
    localStorage.setItem('oraimo_orders', JSON.stringify(list.filter(o => (o.ref || o.order_ref) !== ref)));
  } catch {}
}

window.deleteTrackedOrder = async (ref, phone) => {
  if (!confirm('Supprimer définitivement cette commande ?')) return;
  try {
    await deleteOrderClient(ref, phone);
    removeFromLocalHistory(ref);
    showToast('🗑 Commande supprimée');
    const results = $('track-results');
    if (results) results.innerHTML = '<p style="text-align:center;padding:16px;color:#888">Commande supprimée.</p>';
  } catch (err) {
    showToast('Erreur : ' + err.message);
  }
};

window.deleteLocalOrder = async (ref) => {
  if (!confirm('Supprimer cette commande ?')) return;
  const raw = localStorage.getItem('oraimo_orders') || '[]';
  const list = JSON.parse(raw);
  const order = list.find(o => (o.ref || o.order_ref) === ref);
  if (order) {
    try { await deleteOrderClient(ref, order.client_phone || ''); }
    catch (e) { console.warn('Delete server failed, removing local only', e); }
  }
  removeFromLocalHistory(ref);
  renderLocalOrders();
  showToast('🗑 Commande supprimée');
};

function startInvoiceRealtime(ref) {
  const client = ensureSupabase();
  if (!client) return;
  stopInvoiceRealtime();
  currentInvoiceRef = ref;
  try {
    realtimeInvoiceChannel = client
      .channel('order:' + ref)
      .on('broadcast', { event: 'order_update' }, (payload) => {
        const modal = $('invoice-modal');
        if (modal && modal.classList.contains('active')) {
          refreshInvoice(ref);
        }
      })
      .subscribe();
  } catch (e) { console.warn('Realtime subscribe failed', e); }
}

function stopInvoiceRealtime() {
  if (realtimeInvoiceChannel && sbClient) {
    try { sbClient.removeChannel(realtimeInvoiceChannel); } catch {}
  }
  realtimeInvoiceChannel = null;
  currentInvoiceRef = null;
}

async function refreshInvoice(ref) {
  try {
    const fresh = await fetchOrder(ref);
    if (!fresh) return;
    const content = $('invoice-content');
    if (!content) return;
    const scrollTop = content.scrollTop;
    const pill = content.querySelector('.inv-status-pill');
    if (!pill) return;
    const expectedClass = 'inv-status-pill inv-status-' + ({
      pending: 'pending', confirmed: 'confirmed', delivered: 'delivered', cancelled: 'cancelled'
    }[fresh.status] || 'pending');
    if (pill.className !== expectedClass) {
      renderInvoice(content, fresh);
      content.scrollTop = scrollTop;
      const labels = { pending: 'En attente', confirmed: 'Confirmée', delivered: 'Livrée', cancelled: 'Annulée' };
      showToast('🔄 Statut mis à jour : ' + (labels[fresh.status] || fresh.status));
      if ('vibrate' in navigator) navigator.vibrate(80);
    }
  } catch (e) {}
}

function startInvoicePoll(ref) {
  stopInvoicePoll();
  invoicePollTimer = setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    const modal = $('invoice-modal');
    if (!modal || !modal.classList.contains('active')) { stopInvoicePoll(); return; }
    refreshInvoice(ref);
  }, 20000);
}

function stopInvoicePoll() {
  if (invoicePollTimer) clearInterval(invoicePollTimer);
  invoicePollTimer = null;
}

async function openInvoice(ref) {
  const modal = $('invoice-modal');
  const overlay = $('invoice-overlay');
  const content = $('invoice-content');
  if (!modal || !overlay || !content) return;
  content.innerHTML = '<p style="text-align:center;padding:40px;color:#888">Chargement…</p>';
  modal.classList.add('active');
  overlay.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  try {
    const order = await fetchOrder(ref);
    if (!order) {
      content.innerHTML = '<p style="text-align:center;padding:40px;color:#DC2626">Commande introuvable.</p>';
      return;
    }
    renderInvoice(content, order);
    startInvoiceRealtime(ref);
    startInvoicePoll(ref);
  } catch (e) {
    content.innerHTML = `<p style="text-align:center;padding:40px;color:#DC2626">Erreur : ${e.message}</p>`;
  }
}
window.openInvoice = openInvoice;

function closeInvoice() {
  stopInvoicePoll();
  stopInvoiceRealtime();
  $('invoice-modal')?.classList.remove('active');
  $('invoice-overlay')?.classList.remove('active');
  document.body.classList.remove('no-scroll');
}
window.closeInvoice = closeInvoice;

function renderInvoice(el, o) {
  const dateStr = o.created_at || o.date || new Date().toISOString();
  const date = new Date(dateStr).toLocaleString('fr-FR', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
  });
  const ref = o.order_ref || o.ref;

  const statusMap = {
    pending:   { label: 'En attente', cls: 'pending' },
    confirmed: { label: 'Confirmée',  cls: 'confirmed' },
    delivered: { label: 'Livrée',     cls: 'delivered' },
    cancelled: { label: 'Annulée',    cls: 'cancelled' }
  };
  const st = statusMap[o.status] || { label: o.status, cls: 'pending' };
  const idx = { pending: 0, confirmed: 1, delivered: 2, cancelled: -1 }[o.status] ?? 0;
  const cancelled = o.status === 'cancelled';

  const itemsHtml = (o.items || []).map(i => `
    <div class="inv-item-line">
      <span class="inv-item-name">${i.name}${i.variant ? `<span class="inv-variant">${i.variant}</span>` : ''}</span>
      <span class="inv-item-qty">×${i.qty}</span>
      <span class="inv-item-price">${Number(i.price * i.qty).toLocaleString('fr-FR')} F</span>
    </div>`).join('');

  el.innerHTML = `
    <div class="inv-compact">
      <div class="inv-header-compact">
        <div class="inv-ref-large">${ref}</div>
        <span class="inv-status-pill inv-status-${st.cls}">${st.label}</span>
        <span class="inv-live-badge">En direct</span>
        <button class="inv-copy-mini" id="inv-copy-btn">📋</button>
      </div>

      <div class="inv-mini-timeline">
        <span class="inv-mini-step ${!cancelled && idx >= 0 ? 'done' : ''}">📥<br>Reçue</span>
        <span class="inv-mini-arrow">▶</span>
        <span class="inv-mini-step ${!cancelled && idx >= 1 ? 'done' : ''}">✅<br>Confirmée</span>
        <span class="inv-mini-arrow">▶</span>
        <span class="inv-mini-step ${!cancelled && idx >= 2 ? 'done' : ''}">📦<br>Livrée</span>
      </div>

      <div class="inv-info-grid">
        <div><span class="inv-lbl">Client</span><span class="inv-val">${o.client_name || '—'}</span></div>
        <div><span class="inv-lbl">Téléphone</span><span class="inv-val">${o.client_phone || '—'}</span></div>
        <div><span class="inv-lbl">Paiement</span><span class="inv-val">${o.payment_method || '—'}</span></div>
        <div><span class="inv-lbl">Date</span><span class="inv-val">${date}</span></div>
      </div>

      ${o.delivery_address ? `<div class="inv-address">📍 ${o.delivery_address} — <strong>${DELIVERY_LABELS[o.delivery_zone] || o.delivery_zone}</strong></div>` : (o.delivery_zone ? `<div class="inv-address">📍 ${DELIVERY_LABELS[o.delivery_zone] || o.delivery_zone}</div>` : '')}

      <div class="inv-items-compact">
        ${itemsHtml || '<p style="color:#888;font-size:12px;margin:0">—</p>'}
      </div>

      <div class="inv-total-compact">
        <span>Total à payer</span>
        <strong>${Number(o.total).toLocaleString('fr-FR')} FCFA</strong>
      </div>

      <p class="inv-footnote">
        Présentez cette référence au livreur · Support ${WHATSAPP_NUMBER}
      </p>
    </div>`;

  const copyBtn = document.getElementById('inv-copy-btn');
  if (copyBtn) copyBtn.onclick = async () => {
    try { await navigator.clipboard.writeText(ref); showToast('📋 Référence copiée'); }
    catch { showToast(ref); }
  };
}

function openOrders() {
  const modal = $('orders-modal');
  const overlay = $('orders-overlay');
  if (!modal || !overlay) return;
  modal.classList.add('active');
  overlay.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  renderLocalOrders();
}

function closeOrders() {
  $('orders-modal')?.classList.remove('active');
  $('orders-overlay')?.classList.remove('active');
  document.body.classList.remove('no-scroll');
}

function renderLocalOrders() {
  const container = $('orders-list-container');
  if (!container) return;
  let list = [];
  try { list = JSON.parse(localStorage.getItem('oraimo_orders') || '[]'); }
  catch { list = []; }
  if (!list.length) {
    container.innerHTML = '<p class="empty-msg" style="text-align:center;padding:30px;color:#888;line-height:1.6">Aucune commande enregistrée sur cet appareil.<br>Utilisez la recherche ci-dessus avec votre référence ou téléphone.</p>';
    return;
  }
  container.innerHTML = list.map(o => `
    <div class="order-card">
      <div class="order-card-head">
        <span>${o.ref}</span>
        <span class="order-status">${o.status === 'pending' ? 'En attente' : o.status}</span>
      </div>
      <div class="order-meta">${new Date(o.date).toLocaleDateString('fr-FR')} · ${formatPrice(o.total)}</div>
      <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
        <button onclick="openInvoice('${o.ref}')"
          style="background:#0A0A0A;color:white;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer;font-size:12px">
          🧾 Voir ma facture
        </button>
        <a class="order-link"
           href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour, ma commande ' + o.ref)}"
           target="_blank" rel="noopener">💬 WhatsApp →</a>
        <button onclick="deleteLocalOrder('${o.ref}')"
          title="Supprimer cette commande"
          style="background:transparent;color:#DC2626;border:1px solid #DC2626;padding:8px 10px;border-radius:8px;font-weight:700;cursor:pointer;font-size:12px;margin-left:auto">
          🗑
        </button>
      </div>
    </div>
  `).join('');
}

window.openInfo = (key) => {
  const page = INFO_PAGES[key];
  if (!page) return;
  const modal = $('info-modal');
  const overlay = $('info-overlay');
  $('info-title').textContent = page.title;
  $('info-content').innerHTML = page.html;
  modal.classList.add('active');
  overlay.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
};

function closeInfo() {
  $('info-modal')?.classList.remove('active');
  $('info-overlay')?.classList.remove('active');
  document.body.classList.remove('no-scroll');
}

function initAdminAccess() {
  document.addEventListener('keydown', e => {
    const isMac = navigator.platform.toUpperCase().includes('MAC');
    const modifier = isMac ? e.metaKey : e.ctrlKey;
    if (modifier && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      window.location.href = 'admin.html';
    }
  });
}

function initSearch() {
  const input = $('search-input');
  const sugg = $('search-suggestions');
  if (!input || !sugg) return;

  let debounceTimer;

  function renderSuggestions() {
    const q = normalize(searchQuery);
    if (!q) { sugg.classList.remove('active'); sugg.innerHTML = ''; return; }
    const matches = ORAIMO_PRODUCTS.filter(p =>
      normalize(p.name).includes(q) ||
      normalize(p.categoryLabel).includes(q) ||
      normalize(p.description).includes(q) ||
      (p.tags || []).some(t => normalize(t).includes(q))
    ).slice(0, 6);

    if (!matches.length) {
      sugg.innerHTML = '<div class="suggestion-empty">Aucun produit trouvé</div>';
    } else {
      sugg.innerHTML = matches.map(p => `
        <div class="suggestion-item" data-id="${p.id}">
          <img src="${p.image}" alt="" onerror="this.src=window.FALLBACK_IMG">
          <div>
            <div class="sn">${p.name}</div>
            <div class="sp">${formatPrice(p.price)}</div>
          </div>
        </div>
      `).join('');
      sugg.querySelectorAll('.suggestion-item').forEach(el => {
        const go = (e) => {
          if (e) { e.preventDefault(); e.stopPropagation(); }
          const id = el.dataset.id;
          sugg.classList.remove('active');
          sugg.innerHTML = '';
          input.value = '';
          searchQuery = '';
          renderProducts();
          setTimeout(() => window.openProduct(id), 10);
        };
        el.addEventListener('pointerdown', e => e.preventDefault());
        el.addEventListener('click', go);
      });
    }
    sugg.classList.add('active');
  }

  input.addEventListener('input', () => {
    searchQuery = input.value.trim();
    renderProducts();
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(renderSuggestions, 120);
  });

  input.addEventListener('focus', () => {
    if (input.value.trim()) renderSuggestions();
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      searchQuery = input.value.trim();
      renderProducts();
      sugg.classList.remove('active');
      const shop = $('shop');
      if (shop) shop.scrollIntoView({ behavior: 'smooth' });
    }
    if (e.key === 'Escape') {
      sugg.classList.remove('active');
      input.blur();
    }
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrapper')) sugg.classList.remove('active');
  });
}

function initSort() {
  const sel = $('sort-select');
  if (!sel) return;
  sel.addEventListener('change', () => { currentSort = sel.value; renderProducts(); });
}

function initPriceFilter() {
  const sel = $('price-filter');
  if (!sel) return;
  sel.addEventListener('change', () => { currentPriceFilter = sel.value; renderProducts(); });
}

function initButtons() {
  $('btn-cart')?.addEventListener('click', openCart);
  $('btn-orders')?.addEventListener('click', openOrders);
  $('close-cart')?.addEventListener('click', closeCart);
  $('cart-overlay')?.addEventListener('click', closeCart);
  $('close-orders')?.addEventListener('click', closeOrders);
  $('orders-overlay')?.addEventListener('click', closeOrders);
  $('close-info')?.addEventListener('click', closeInfo);
  $('info-overlay')?.addEventListener('click', closeInfo);
  $('btn-go-to-checkout')?.addEventListener('click', goToCheckout);
  $('btn-back-to-cart')?.addEventListener('click', backToCart);
  $('btn-checkout')?.addEventListener('click', handleCheckout);

  $('btn-track')?.addEventListener('click', async () => {
    const q = $('track-input')?.value.trim();
    const results = $('track-results');
    if (!results) return;
    if (!q) { showToast('Entrez une référence ou un téléphone'); return; }
    results.innerHTML = '<p style="text-align:center;padding:16px;color:#888">Recherche…</p>';
    try {
      const order = await fetchOrder(q);
      if (!order) {
        results.innerHTML = '<p style="text-align:center;padding:16px;color:#DC2626">Aucune commande trouvée.</p>';
        return;
      }
      const ref = order.order_ref || order.ref;
      const phone = order.client_phone || '';
      const statusLabel = order.status === 'pending' ? 'En attente'
                        : order.status === 'confirmed' ? 'Confirmée'
                        : order.status === 'delivered' ? 'Livrée'
                        : order.status === 'cancelled' ? 'Annulée' : order.status;
      results.innerHTML = `<div class="order-card">
        <div class="order-card-head"><span>${ref}</span><span class="order-status">${statusLabel}</span></div>
        <div class="order-meta">${formatPrice(order.total)}</div>
        <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
          <button onclick="openInvoice('${ref}')"
            style="background:#10B981;color:white;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer;font-size:12px">
            🧾 Voir la facture
          </button>
          <button onclick="deleteTrackedOrder('${ref}', '${phone.replace(/'/g, "\\'")}')"
            title="Supprimer cette commande"
            style="background:transparent;color:#DC2626;border:1px solid #DC2626;padding:8px 10px;border-radius:8px;font-weight:700;cursor:pointer;font-size:12px;margin-left:auto">
            🗑
          </button>
        </div>
      </div>`;
    } catch (e) {
      results.innerHTML = `<p style="text-align:center;padding:16px;color:#DC2626">Erreur : ${e.message}</p>`;
    }
  });
  $('track-input')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') $('btn-track')?.click();
  });
  $('close-invoice')?.addEventListener('click', closeInvoice);
  $('invoice-overlay')?.addEventListener('click', closeInvoice);

  $('pd-add-to-cart')?.addEventListener('click', () => {
    if (!currentProductId) return;
    const p = ORAIMO_PRODUCTS.find(x => x.id === currentProductId);
    if (p?.variants?.length && !currentVariant) {
      const errEl = $('pd-variant-error');
      if (errEl) errEl.style.display = 'block';
      return;
    }
    addToCart(currentProductId, currentVariant);
  });
}

function initMobileBar() {
  const bar = $('mobile-bar');
  if (!bar) return;
  bar.addEventListener('click', openCart);
  bar.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCart(); }
  });
}

function initWhatsAppFloat() {
  const link = $('whatsapp-float');
  if (!link) return;
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour, je voudrais des informations.')}`;
}

function initSocials() {
  ['facebook', 'instagram', 'tiktok'].forEach(k => {
    const el = $('social-' + k);
    if (el) el.href = SOCIAL_LINKS[k];
  });
}

function initDeliveryZone() {
  const sel = $('delivery-zone');
  if (!sel) return;
  sel.addEventListener('change', () => {
    updateCheckoutRecap();
    updateCartUI();
  });
}

function initPayment() {
  document.querySelectorAll('input[name="payment"]').forEach(r => {
    r.addEventListener('change', updatePaymentInstructions);
  });
}

function ensureCartStep1Saved() {
  if (originalCartStep1HTML) return;
  const step1 = $('cart-step-1');
  if (step1) originalCartStep1HTML = step1.innerHTML;
}

function init() {
  ensureCartStep1Saved();
  initScrollProgress();
  startHeroAutoRotate();
  initAdMarquee();
  renderCategories();
  renderProducts();
  updateCartUI();
  initSearch();
  initSort();
  initPriceFilter();
  initButtons();
  initMobileBar();
  initWhatsAppFloat();
  initSocials();
  initDeliveryZone();
  initPayment();
  initAdminAccess();
  handleRoute();
  window.addEventListener('hashchange', handleRoute);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}