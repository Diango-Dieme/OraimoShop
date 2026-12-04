// =============================================
//  ORAIMO SN — Logique (v8 — Carrousel mis à jour)
// =============================================

// ✅ Numéros business
const WHATSAPP_NUMBER = "221776853433";
const WAVE_NUMBER     = "+221 77 685 34 33";
const OM_NUMBER       = "+221 77 685 34 33";

// Frais de livraison (FCFA)
const DELIVERY_FEES   = { dakar: 1500, regions: 3000, retrait: 0 };
const DELIVERY_LABELS = { dakar: "Dakar", regions: "Autres régions", retrait: "Retrait sur place" };

// Réseaux sociaux (⚠️ À COMPLÉTER)
const SOCIAL_LINKS = { facebook: "#", instagram: "#", tiktok: "#" };

// Analytics (désactivés par défaut)
const ANALYTICS_ID = "";
const META_PIXEL_ID = "";
const TIKTOK_PIXEL_ID = "";

// Fallback local (SVG inline) pour éviter les 404
const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><rect width='200' height='200' fill='#0A0A0A'/><text x='100' y='105' fill='#34D399' font-family='sans-serif' font-size='16' text-anchor='middle'>Oraimo</text></svg>`
);
window.FALLBACK_IMG = FALLBACK_IMG;

// ✅ MARQUEE : Tes affiches publicitaires exactes
const AD_CARDS = [
  { src: "autres affiche pub (1).jpg", title: "SpaceBuds Pro.", sub: "L'expérience audio ultime.", alt: "Oraimo SpaceBuds" },
  { src: "autres affiche pub (2).jpg", title: "Design primé.", sub: "Un boîtier interactif unique.", alt: "Oraimo SpaceBuds Pack" },
  { src: "autres affiche pub (4).jpg", title: "Technologie ANC.", sub: "Isolez-vous du bruit.", alt: "Oraimo SpaceBuds Tech" },
  { src: "pub deco  (5).jpg", title: "Son. Style. Âme.", sub: "L'expérience Oraimo.", alt: "Oraimo Style" },
  { src: "pub deco  (6).jpg", title: "La gamme complète.", sub: "Écouteurs et enceintes.", alt: "Oraimo Gamme" },
  { src: "pub deco  (7).jpg", title: "True Wireless.", sub: "La liberté sans fil.", alt: "Oraimo TWS" },
  { src: "pub oraimo (1).jpg", title: "Puissance maximale.", sub: "L'enceinte SpaceBox.", alt: "Oraimo SpaceBox" },
  { src: "pub oraimo (2).jpg", title: "À votre poignet.", sub: "Suivez votre santé.", alt: "Oraimo Watch Sport" },
  { src: "pub oraimo (3).jpg", title: "Confort absolu.", sub: "Écouteurs tour de cou.", alt: "Oraimo Neckband" },
  { src: "pub oraimo (4).jpg", title: "Intelligent. Élégant.", sub: "La nouvelle génération.", alt: "Oraimo Watch Connect" },
  { src: "pub oraimo (5).jpg", title: "Design remarquable.", sub: "Montre connectée.", alt: "Oraimo Watch Design" },
  { src: "pub affiche (2).jpg", title: "N°1 en Afrique.", sub: "La marque de confiance.", alt: "Oraimo N1" },
  { src: "pub deco  (1).jpg", title: "AirPods Style.", sub: "Une qualité audio pure.", alt: "Oraimo Airpods" },
  { src: "pub deco  (2).jpg", title: "Casque Premium.", sub: "Un son immersif.", alt: "Oraimo Casque" },
  { src: "pub deco  (3).jpg", title: "82h d'autonomie.", sub: "Le casque BoomPop Pro.", alt: "Oraimo BoomPop" }
];

// Pages d'information (Modales)
const INFO_PAGES = {
  livraison: {
    title: "Livraison & Retours",
    html: `<h3>Zones et délais</h3>
      <ul><li><strong>Dakar</strong> : livraison en 24h ouvrées — 1 500 FCFA.</li>
      <li><strong>Autres régions</strong> : 48 à 72h — 3 000 FCFA.</li>
      <li><strong>Retrait sur place</strong> : gratuit, sur rendez-vous à Dakar.</li></ul>
      <h3>Retours</h3><p>Un produit défectueux peut être retourné sous 7 jours, dans son emballage d'origine, avec la preuve d'achat.</p>`
  },
  garantie: {
    title: "Garantie",
    html: `<h3>Garantie 12 mois</h3><p>Tous les produits Oraimo bénéficient d'une garantie de <strong>12 mois</strong> contre les défauts de fabrication.</p>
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
    html: `<h3>Éditeur</h3><p>Oraimo SN — boutique en ligne à Dakar. Contact : ${WHATSAPP_NUMBER}.</p>
      <h3>Produits</h3><p>Accessoires Oraimo. Visuels non contractuels. Prix FCFA TTC.</p>
      <h3>Commande</h3><p>Via WhatsApp. Paiement : Cash, Wave ou Orange Money.</p>`
  }
};

// --- État ---
let cart = [];
let orders = [];
let currentCategory = 'all';
let searchQuery = '';
let currentSort = 'default';
let currentPriceFilter = 'all';
let currentVariant = null;
let currentProductId = null;
let currentOrderId = null;
let lastFocusedEl = null;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const formatPrice = n => Number(n).toLocaleString('fr-FR') + ' FCFA';
const $ = id => document.getElementById(id);

// --- DIAGNOSTIC VISIBLE ---
function showFatalError(msg) {
  const grid = $('product-grid');
  if (!grid) return;
  grid.innerHTML = `<div style="grid-column:1/-1;padding:24px;background:#FEE;color:#B91C1C;border-radius:16px;border:2px solid #EF4444;font-family:monospace;font-size:13px;line-height:1.6;">
    <strong style="display:block;font-size:15px;margin-bottom:8px;">⚠️ Erreur détectée</strong>
    ${msg}
    <br><br><small style="opacity:.8;">Ouvre la console (F12) pour plus de détails.</small>
  </div>`;
}

// --- Chargement sécurisé du panier ---
try {
  const rawCart = localStorage.getItem('oraimo_cart');
  cart = rawCart ? JSON.parse(rawCart) : [];
  if (!Array.isArray(cart)) cart = [];
  cart = cart.map(i => i.key ? i : { key: i.id, id: i.id, variant: '', qty: i.qty || 1 });
} catch (e) {
  console.warn('Panier corrompu, réinitialisé.', e);
  cart = [];
  localStorage.removeItem('oraimo_cart');
}

try {
  const rawOrders = localStorage.getItem('oraimo_orders');
  orders = rawOrders ? JSON.parse(rawOrders) : [];
  if (!Array.isArray(orders)) orders = [];
} catch (e) {
  orders = [];
  localStorage.removeItem('oraimo_orders');
}

function enrichProducts() {
  if (!Array.isArray(window.ORAIMO_PRODUCTS)) return;
  ORAIMO_PRODUCTS.forEach(p => {
    if (p.components && p.components.length) {
      const sum = p.components.reduce((s, id) => {
        const c = ORAIMO_PRODUCTS.find(x => x.id === id);
        return s + (c ? c.price : 0);
      }, 0);
      p.originalPrice = sum;
      p.savings = sum - p.price;
      p.badge = `ÉCONOMISEZ ${p.savings.toLocaleString('fr-FR')} F`;
    }
  });
}

function showToast(msg) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('active');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('active'), 2600);
}

function router() {
  const hash = window.location.hash;
  try { closeCart(); closeOrders(); closeInfo(); } catch(e) {}
  if (hash.startsWith('#/produit/')) {
    const id = hash.split('/')[2];
    renderProductPage(id);
    if ($('catalog-view')) $('catalog-view').style.display = 'none';
    if ($('product-view')) $('product-view').style.display = 'block';
    window.scrollTo(0, 0);
  } else {
    if ($('catalog-view')) $('catalog-view').style.display = 'block';
    if ($('product-view')) $('product-view').style.display = 'none';
    document.title = 'Oraimo Sénégal — Boutique Oraimo au Sénégal';
    removeJSONLD();
  }
}
window.addEventListener('hashchange', router);

function updateMeta(title, desc, image) {
  document.title = title;
  const set = (sel, attr, val) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
  set('meta[name="description"]', 'content', desc);
  set('meta[property="og:title"]', 'content', title);
  set('meta[property="og:description"]', 'content', desc);
  if (image) set('meta[property="og:image"]', 'content', image);
}

function injectJSONLD(p) {
  removeJSONLD();
  const el = document.createElement('script');
  el.type = 'application/ld+json';
  el.id = 'product-jsonld';
  el.textContent = JSON.stringify({
    "@context": "https://schema.org/", "@type": "Product",
    "name": p.name, "image": [p.image], "description": p.description,
    "sku": p.sku, "brand": { "@type": "Brand", "name": "Oraimo" },
    "offers": { "@type": "Offer", "priceCurrency": "XOF", "price": p.price,
      "availability": p.stock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "url": window.location.href }
  });
  document.head.appendChild(el);
}
function removeJSONLD() { const el = document.getElementById('product-jsonld'); if (el) el.remove(); }

// --- INITIALISATION ---
document.addEventListener('DOMContentLoaded', () => {
  if (typeof ORAIMO_PRODUCTS === 'undefined' || !Array.isArray(ORAIMO_PRODUCTS)) {
    showFatalError("Le fichier <code>products.js</code> n'a pas chargé, ou il est vide. Vérifie qu'il est bien enregistré dans le même dossier que <code>index.html</code>, et que son encodage est <strong>UTF-8</strong>.");
    return;
  }
  if (ORAIMO_PRODUCTS.length === 0) {
    showFatalError("Le fichier <code>products.js</code> est chargé mais le tableau <code>ORAIMO_PRODUCTS</code> est vide.");
    return;
  }

  enrichProducts();

  try {
    renderCategories();
    renderProducts();
    updateCartUI();
    renderOrders();
    renderMarquee();
    initHeroCarousel();
    setupScrollEffects();
    initSocialLinks();
    initWhatsAppFloat();
    initAnalytics();
    router();
  } catch (e) {
    console.error(e);
    showFatalError("Erreur d'initialisation : <br><br><code>" + (e.message || e) + "</code>");
    return;
  }

  const bind = (id, ev, fn) => { const el = $(id); if (el) el.addEventListener(ev, fn); };
  bind('search-input', 'input', e => { searchQuery = e.target.value.toLowerCase().trim(); renderProducts(); });
  bind('sort-select', 'change', e => { currentSort = e.target.value; renderProducts(); });
  bind('price-filter', 'change', e => { currentPriceFilter = e.target.value; renderProducts(); });
  bind('btn-cart', 'click', openCart);
  bind('close-cart', 'click', closeCart);
  bind('cart-overlay', 'click', closeCart);
  bind('btn-orders', 'click', openOrders);
  bind('close-orders', 'click', closeOrders);
  bind('orders-overlay', 'click', closeOrders);
  bind('close-info', 'click', closeInfo);
  bind('info-overlay', 'click', closeInfo);
  bind('mobile-bar', 'click', openCart);
  bind('btn-go-to-checkout', 'click', () => {
    if (cart.length === 0) return;
    currentOrderId = generateOrderId();
    $('cart-step-1').style.display = 'none';
    $('cart-step-2').style.display = 'flex';
    $('cart-step-title').textContent = 'Finaliser';
    updateCheckoutRecap();
    updatePaymentInstructions();
  });
  bind('btn-back-to-cart', 'click', () => {
    $('cart-step-1').style.display = 'flex';
    $('cart-step-2').style.display = 'none';
    $('cart-step-title').textContent = 'Votre sélection';
  });
  bind('delivery-zone', 'change', () => {
    updateCheckoutRecap();
    const zone = $('delivery-zone').value;
    $('address-label').textContent = zone === 'retrait' ? 'Ville / Quartier (optionnel)' : 'Ville / Quartier';
  });
  document.querySelectorAll('input[name="payment"]').forEach(r => r.addEventListener('change', updatePaymentInstructions));
  bind('btn-checkout', 'click', processWhatsAppCheckout);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); closeOrders(); closeInfo(); }
  });
});

function setupScrollEffects() {
  const header = $('header'); const progress = $('scroll-progress');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 40);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && docH > 0) progress.style.width = (y / docH * 100) + '%';
      ticking = false;
    });
  }, { passive: true });
}

function renderMarquee() {
  const track = $('ad-track');
  if (!track) return;
  const makeTile = (c) => `
    <div class="ad-tile">
      <img src="${c.src}" alt="${c.alt}" loading="lazy" width="300" height="400" onerror="this.onerror=null;this.src=window.FALLBACK_IMG">
      <div class="ad-tile-content"><h3>${c.title}</h3><p>${c.sub}</p></div>
    </div>`;
  track.innerHTML = AD_CARDS.map(makeTile).join('') + AD_CARDS.map(makeTile).join('');
  if (reduceMotion) track.style.animation = 'none';
}

function renderCategories() {
  const cats = [['all','Tout'],['packs','Packs Promos'],['earbuds','Écouteurs'],['powerbanks','Powerbanks'],['watches','Montres'],['chargers','Chargeurs'],['audio','Audio'],['cables','Câbles']];
  const pills = $('category-pills');
  if (!pills) return;
  pills.innerHTML = cats.map(([k,l]) => `
    <button class="cat-btn ${k === currentCategory ? 'active' : ''}" onclick="filterCategory('${k}')">${l}</button>
  `).join('');
}
window.filterCategory = (cat) => { currentCategory = cat; renderCategories(); renderProducts(); };

function productCardHTML(p) {
  const isPack = p.category === 'packs' ? 'pack-card' : '';
  const oldPriceHTML = p.originalPrice ? `<span class="old-price">${formatPrice(p.originalPrice)}</span>` : '';
  const savingsHTML = p.savings > 0 ? `<span class="savings">Économisez ${p.savings.toLocaleString('fr-FR')} F</span>` : '';
  return `
    <div class="product-card ${isPack}" role="link" tabindex="0" data-id="${p.id}"
         onclick="window.location.hash='#/produit/${p.id}'"
         onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();window.location.hash='#/produit/${p.id}'}">
      <div class="product-image-container">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <img src="${p.image}" alt="${p.name}" loading="lazy" width="400" height="400" onerror="this.onerror=null;this.src=window.FALLBACK_IMG">
      </div>
      <div class="product-info">
        <div class="product-category">${p.categoryLabel}</div>
        <div class="product-title">${p.name}</div>
        <div class="product-tags">${p.tags ? p.tags.map(t => `<span class="product-tag">${t}</span>`).join('') : ''}</div>
        <div class="product-bottom">
          <div class="price-group">
            <div class="price">${formatPrice(p.price)} ${oldPriceHTML}</div>
            ${savingsHTML}
          </div>
          <button class="btn-add" aria-label="Ajouter ${p.name} au panier" onclick="event.stopPropagation(); addToCart('${p.id}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>
      </div>
    </div>`;
}

function renderProducts() {
  const grid = $('product-grid');
  if (!grid) return;
  let filtered = ORAIMO_PRODUCTS.filter(p => {
    const inCat = currentCategory === 'all' || p.category === currentCategory;
    if (!inCat) return false;
    if (searchQuery) {
      const hay = `${p.name} ${p.sku}`.toLowerCase();
      if (!hay.includes(searchQuery)) return false;
    }
    if (currentPriceFilter !== 'all') {
      const [min, max] = currentPriceFilter.split('-').map(Number);
      if (p.price < min || p.price > max) return false;
    }
    return true;
  });
  if (currentSort === 'price-asc') filtered.sort((a,b) => a.price - b.price);
  else if (currentSort === 'price-desc') filtered.sort((a,b) => b.price - a.price);

  const rc = $('results-count');
  if (rc) rc.textContent = filtered.length + ' produit' + (filtered.length > 1 ? 's' : '');
  if (filtered.length === 0) {
    grid.innerHTML = '<p class="empty-msg" style="grid-column:1/-1;">Aucun produit trouvé.</p>';
    return;
  }
  grid.innerHTML = filtered.map(productCardHTML).join('');
}

function renderProductPage(id) {
  const p = ORAIMO_PRODUCTS.find(x => x.id === id);
  if (!p) { window.location.hash = ''; return; }
  currentProductId = id; currentVariant = null;
  updateMeta(`${p.name} — Oraimo SN`, (p.description || '').slice(0, 160), p.image);
  injectJSONLD(p);
  const gallery = p.gallery && p.gallery.length ? p.gallery : [p.image];
  const gs = $('gallery-scroll'); if (!gs) return;
  gs.innerHTML = gallery.map(img => `<img src="${img}" class="gallery-img" alt="${p.name}" width="400" height="400" onerror="this.onerror=null;this.src=window.FALLBACK_IMG">`).join('');
  const dots = $('gallery-dots');
  if (dots) {
    dots.innerHTML = gallery.map((_, i) => `<span class="g-dot ${i === 0 ? 'active' : ''}"></span>`).join('');
    dots.style.display = gallery.length > 1 ? 'flex' : 'none';
  }
  gs.onscroll = () => {
    if (!dots) return;
    const index = Math.round(gs.scrollLeft / gs.clientWidth);
    dots.querySelectorAll('.g-dot').forEach((d, i) => d.classList.toggle('active', i === index));
  };
  if ($('pd-category')) $('pd-category').textContent = p.categoryLabel;
  if ($('pd-title')) $('pd-title').textContent = p.name;
  const oldPriceHTML = p.originalPrice ? `<span class="old-price">${formatPrice(p.originalPrice)}</span>` : '';
  const savingsHTML = p.savings > 0 ? `<div class="pd-savings">Vous économisez ${p.savings.toLocaleString('fr-FR')} F</div>` : '';
  if ($('pd-price')) $('pd-price').innerHTML = `<div class="pd-price-main">${formatPrice(p.price)} ${oldPriceHTML}</div>${savingsHTML}`;
  if ($('pd-tags')) $('pd-tags').innerHTML = p.tags ? p.tags.map(t => `<span>${t}</span>`).join('') : '';
  if ($('pd-stock')) $('pd-stock').innerHTML = p.stock ? '<span class="pd-stock in">● En stock — expédition sous 24h</span>' : '<span class="pd-stock out">● Rupture de stock</span>';
  const vContainer = $('pd-variants');
  if (vContainer) {
    if (p.variants && p.variants.length) {
      vContainer.innerHTML = `<div class="variant-group"><span class="variant-label">Choisir une variante</span><div class="variant-options">${
        p.variants.map(v => `<button class="variant-btn" onclick="selectVariant('${v.replace(/'/g,"\\'")}')">${v}</button>`).join('')
      }</div></div>`;
    } else vContainer.innerHTML = '';
  }
  if ($('pd-variant-error')) $('pd-variant-error').style.display = 'none';
  if ($('pd-description')) $('pd-description').textContent = p.description || "Aucune description.";
  if ($('pd-benefits')) $('pd-benefits').innerHTML = p.benefits ? p.benefits.map(b => `<li>✅ ${b}</li>`).join('') : '';
  if ($('pd-specs')) $('pd-specs').innerHTML = p.specs ? p.specs.map(s => `<li>${s}</li>`).join('') : '';
  const reviewsSection = $('pd-reviews-section');
  if (reviewsSection) {
    if (p.reviews && p.reviews.length > 0) {
      reviewsSection.style.display = 'block';
      $('pd-reviews').innerHTML = p.reviews.map(r => `<div class="review-card"><div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div><div class="review-author">${r.name}</div><div class="review-text">"${r.text}"</div></div>`).join('');
    } else { reviewsSection.style.display = 'none'; $('pd-reviews').innerHTML = ''; }
  }
  const btn = $('pd-add-to-cart');
  if (btn) {
    btn.disabled = !p.stock;
    btn.onclick = () => {
      if (!p.stock) return;
      if (p.variants && p.variants.length && !currentVariant) { $('pd-variant-error').style.display = 'block'; return; }
      addToCart(p.id, currentVariant); openCart();
    };
    btn.textContent = p.stock ? `Ajouter au panier — ${formatPrice(p.price)}` : 'Rupture de stock';
  }
  const related = ORAIMO_PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 3);
  if ($('pd-related-grid')) $('pd-related-grid').innerHTML = related.map(productCardHTML).join('');
}

window.selectVariant = (v) => {
  currentVariant = v;
  document.querySelectorAll('.variant-btn').forEach(b => b.classList.toggle('selected', b.textContent === v));
  const err = $('pd-variant-error'); if (err) err.style.display = 'none';
};

function addToCart(id, variant = null) {
  const key = `${id}::${variant || ''}`;
  const existing = cart.find(c => c.key === key);
  if (existing) existing.qty += 1;
  else cart.push({ key, id, variant: variant || '', qty: 1 });
  saveCart(); updateCartUI();
  showToast('Article ajouté au panier');
}

function updateCartUI() {
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  if ($('cart-count')) $('cart-count').textContent = totalItems;
  const subtotal = cart.reduce((s, i) => {
    const p = ORAIMO_PRODUCTS.find(x => x.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  if ($('mobile-bar-total')) $('mobile-bar-total').textContent = formatPrice(subtotal);
  if ($('mobile-bar')) $('mobile-bar').classList.toggle('active', cart.length > 0);
  const container = $('cart-items-container');
  if (container) {
    if (cart.length === 0) {
      container.innerHTML = '<p class="empty-msg">Votre panier est vide.</p>';
      const b = $('btn-go-to-checkout'); if (b) { b.disabled = true; b.style.opacity = '0.5'; }
    } else {
      container.innerHTML = cart.map(item => {
        const p = ORAIMO_PRODUCTS.find(x => x.id === item.id);
        if (!p) return '';
        return `<div class="cart-item">
          <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src=window.FALLBACK_IMG">
          <div class="cart-item-info">
            <div class="cart-item-title">${p.name}</div>
            ${item.variant ? `<div class="cart-item-variant">Variante : ${item.variant}</div>` : ''}
            <div class="cart-item-price">${formatPrice(p.price)}</div>
            <div class="cart-item-qty">
              <button onclick="updateQty('${item.key}', -1)" aria-label="Retirer">−</button>
              <span>${item.qty}</span>
              <button onclick="updateQty('${item.key}', 1)" aria-label="Ajouter">+</button>
            </div>
          </div>
        </div>`;
      }).join('');
      const b = $('btn-go-to-checkout'); if (b) { b.disabled = false; b.style.opacity = '1'; }
    }
  }
  if ($('cart-total-price')) $('cart-total-price').textContent = formatPrice(subtotal);
  updateCheckoutRecap();
}

window.updateQty = (key, delta) => {
  const item = cart.find(c => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.key !== key);
  saveCart(); updateCartUI();
};

function saveCart() { try { localStorage.setItem('oraimo_cart', JSON.stringify(cart)); } catch(e){} }
function lockScroll(lock) { document.body.classList.toggle('no-scroll', lock); }

function openCart() {
  lastFocusedEl = document.activeElement;
  if ($('cart-step-1')) $('cart-step-1').style.display = 'flex';
  if ($('cart-step-2')) $('cart-step-2').style.display = 'none';
  if ($('cart-step-title')) $('cart-step-title').textContent = 'Votre sélection';
  if ($('cart-drawer')) { $('cart-drawer').classList.add('active'); $('cart-drawer').setAttribute('aria-hidden', 'false'); }
  if ($('cart-overlay')) $('cart-overlay').classList.add('active');
  lockScroll(true);
  if ($('close-cart')) $('close-cart').focus();
}
function closeCart() {
  if ($('cart-drawer')) { $('cart-drawer').classList.remove('active'); $('cart-drawer').setAttribute('aria-hidden', 'true'); }
  if ($('cart-overlay')) $('cart-overlay').classList.remove('active');
  lockScroll(false);
}
function openOrders() { renderOrders(); lastFocusedEl = document.activeElement; if ($('orders-modal')) { $('orders-modal').classList.add('active'); $('orders-modal').setAttribute('aria-hidden','false'); } if ($('orders-overlay')) $('orders-overlay').classList.add('active'); lockScroll(true); if ($('close-orders')) $('close-orders').focus(); }
function closeOrders() { if ($('orders-modal')) { $('orders-modal').classList.remove('active'); $('orders-modal').setAttribute('aria-hidden','true'); } if ($('orders-overlay')) $('orders-overlay').classList.remove('active'); lockScroll(false); }

window.openInfo = (page) => {
  const data = INFO_PAGES[page]; if (!data) return;
  lastFocusedEl = document.activeElement;
  if ($('info-title')) $('info-title').textContent = data.title;
  if ($('info-content')) $('info-content').innerHTML = data.html;
  if ($('info-modal')) { $('info-modal').classList.add('active'); $('info-modal').setAttribute('aria-hidden','false'); }
  if ($('info-overlay')) $('info-overlay').classList.add('active');
  lockScroll(true);
  if ($('close-info')) $('close-info').focus();
};
function closeInfo() {
  if ($('info-modal')) { $('info-modal').classList.remove('active'); $('info-modal').setAttribute('aria-hidden','true'); }
  if ($('info-overlay')) $('info-overlay').classList.remove('active');
  lockScroll(false);
}

function generateOrderId() {
  const d = new Date(); const pad = n => String(n).padStart(2, '0');
  return `CMD-${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}-${Math.floor(Math.random()*9000)+1000}`;
}

function getSubtotal() {
  return cart.reduce((s, i) => { const p = ORAIMO_PRODUCTS.find(x => x.id === i.id); return s + (p ? p.price * i.qty : 0); }, 0);
}

function updateCheckoutRecap() {
  const recap = $('checkout-recap'); if (!recap) return;
  const sub = getSubtotal();
  const zone = $('delivery-zone') ? $('delivery-zone').value : 'dakar';
  const fee = DELIVERY_FEES[zone] || 0;
  recap.innerHTML = `
    <div class="row"><span>Sous-total</span><span>${formatPrice(sub)}</span></div>
    <div class="row"><span>Livraison (${DELIVERY_LABELS[zone]})</span><span>${fee ? formatPrice(fee) : 'Gratuit'}</span></div>
    <div class="row total"><span>Total</span><span>${formatPrice(sub + fee)}</span></div>`;
}

function updatePaymentInstructions() {
  const payment = document.querySelector('input[name="payment"]:checked');
  const box = $('payment-instructions'); if (!payment || !box) return;
  const v = payment.value;
  if (v === 'Wave' || v === 'Orange Money') {
    const num = v === 'Wave' ? WAVE_NUMBER : OM_NUMBER;
    box.style.display = 'block';
    box.innerHTML = `<strong>${v}</strong> : envoyez le montant total au <strong>${num}</strong> en indiquant la référence <strong>${currentOrderId || '—'}</strong>. Envoyez ensuite la capture sur WhatsApp.`;
  } else { box.style.display = 'none'; box.innerHTML = ''; }
}

function normalizePhone(raw) {
  let p = raw.replace(/[\s\-\.]/g, '');
  if (p.startsWith('+221')) p = p.slice(4);
  else if (p.startsWith('221') && p.length > 9) p = p.slice(3);
  return p;
}
function isValidSenegalPhone(raw) { return /^(70|75|76|77|78|33)\d{7}$/.test(normalizePhone(raw)); }
function toInternational(raw) { return '+221' + normalizePhone(raw); }
function showFieldError(id, msg) { const el = $(id); if (el) { el.textContent = msg; el.style.display = msg ? 'block' : 'none'; } }
function clearFieldErrors() { ['err-name','err-phone','err-address'].forEach(id => showFieldError(id, '')); }

function processWhatsAppCheckout() {
  clearFieldErrors();
  const name = $('client-name').value.trim();
  const phoneRaw = $('client-phone').value.trim();
  const address = $('client-address').value.trim();
  const zone = $('delivery-zone').value;
  const contact = document.querySelector('input[name="contact"]:checked').value;
  const payment = document.querySelector('input[name="payment"]:checked').value;
  let valid = true;
  if (!name) { showFieldError('err-name', 'Veuillez indiquer votre nom.'); valid = false; }
  if (!phoneRaw) { showFieldError('err-phone', 'Veuillez indiquer votre téléphone.'); valid = false; }
  else if (!isValidSenegalPhone(phoneRaw)) { showFieldError('err-phone', 'Numéro invalide. Ex. 77 123 45 67.'); valid = false; }
  if (zone !== 'retrait' && !address) { showFieldError('err-address', 'Veuillez indiquer votre ville / quartier.'); valid = false; }
  if (cart.length === 0) { showToast('Votre panier est vide.'); return; }
  if (!valid) return;
  if (!currentOrderId) currentOrderId = generateOrderId();
  const sub = getSubtotal(); const fee = DELIVERY_FEES[zone] || 0; const total = sub + fee;
  let msg = `🛍️ *NOUVELLE COMMANDE - ORAIMO SN*\nRéf : *${currentOrderId}*\n───────────────\n`;
  cart.forEach(i => { const p = ORAIMO_PRODUCTS.find(x => x.id === i.id); if (p) msg += `• ${i.qty}x ${p.name}${i.variant ? ` (${i.variant})` : ''} — ${formatPrice(p.price * i.qty)}\n`; });
  msg += `───────────────\nSous-total : ${formatPrice(sub)}\nLivraison (${DELIVERY_LABELS[zone]}) : ${fee ? formatPrice(fee) : 'Gratuit'}\n💰 *TOTAL : ${formatPrice(total)}*\n\n`;
  msg += `👤 Client : ${name}\n📞 Téléphone : ${toInternational(phoneRaw)}\n`;
  if (zone !== 'retrait') msg += `📍 Adresse : ${address}\n`;
  msg += `🚚 Zone : ${DELIVERY_LABELS[zone]}\n💬 Contact : ${contact}\n💳 Paiement : ${payment}`;
  if (payment === 'Wave' || payment === 'Orange Money') msg += `\nRéf ${payment} : ${currentOrderId}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  const win = window.open(url, '_blank');
  if (win) {
    orders.push({ id: currentOrderId, date: new Date().toLocaleDateString('fr-FR'), client: name, total, zone: DELIVERY_LABELS[zone], payment, items: cart.map(i => ({ ...i })), status: 'Envoyée sur WhatsApp — en attente de confirmation' });
    try { localStorage.setItem('oraimo_orders', JSON.stringify(orders)); } catch(e){}
  }
  cart = []; saveCart(); updateCartUI(); closeCart();
  $('client-name').value = ''; $('client-phone').value = ''; $('client-address').value = '';
  const lastId = currentOrderId; currentOrderId = null;
  showToast(`Commande envoyée ! Réf ${lastId}`);
  setTimeout(() => { renderOrders(); openOrders(); }, 600);
}

function renderOrders() {
  const container = $('orders-list-container'); if (!container) return;
  if (orders.length === 0) { container.innerHTML = '<p class="empty-msg">Aucune commande passée.</p>'; return; }
  container.innerHTML = [...orders].reverse().map(o => `
    <div class="order-card">
      <div class="order-card-head"><span>#${o.id}</span><span class="order-status">${o.status || 'Envoyée sur WhatsApp'}</span></div>
      <div class="order-meta">Le ${o.date} · ${formatPrice(o.total)}${o.zone ? ' · ' + o.zone : ''}</div>
      <a class="order-link" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour, je souhaite avoir des nouvelles de ma commande ' + o.id)}" target="_blank" rel="noopener">Contacter le vendeur</a>
    </div>`).join('');
}

let currentSlide = 0;
function initHeroCarousel() {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.c-dot');
  if (slides.length === 0) return;
  window.setHeroSlide = (index) => {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  };
  if (!reduceMotion) setInterval(() => window.setHeroSlide((currentSlide + 1) % slides.length), 5000);
}

function initSocialLinks() {
  const f = $('social-facebook'), i = $('social-instagram'), t = $('social-tiktok');
  if (f) f.href = SOCIAL_LINKS.facebook;
  if (i) i.href = SOCIAL_LINKS.instagram;
  if (t) t.href = SOCIAL_LINKS.tiktok;
}
function initWhatsAppFloat() {
  const el = $('whatsapp-float');
  if (el) el.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Bonjour, j'ai une question sur les produits Oraimo.")}`;
}
function initAnalytics() {}