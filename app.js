// =============================================
//  ORAIMO SN — Logique v5 (UX Panier 2 étapes + Packs Premium)
// =============================================

const WHATSAPP_NUMBER = "221770000000"; // ⚠️ À REMPLACER PAR LE NUMÉRO WHATSAPP BUSINESS

let cart = JSON.parse(localStorage.getItem('oraimo_cart')) || [];
let orders = JSON.parse(localStorage.getItem('oraimo_orders')) || [];
let currentCategory = 'all';
let searchQuery = '';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const formatPrice = n => n.toLocaleString('fr-FR') + ' FCFA';
const $ = id => document.getElementById(id);

// --- ROUTEUR SPA ---
function router() {
    const hash = window.location.hash;
    closeCart(); closeOrders();
    if (hash.startsWith('#/produit/')) {
        const id = hash.split('/')[2];
        renderProductPage(id);
        $('catalog-view').style.display = 'none';
        $('product-view').style.display = 'block';
        window.scrollTo(0, 0);
    } else {
        $('catalog-view').style.display = 'block';
        $('product-view').style.display = 'none';
    }
}
window.addEventListener('hashchange', router);

document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderProducts();
    updateCartUI();
    renderOrders();
    router();
    initHeroCarousel();
    setupScrollEffects();

    $('search-input').addEventListener('input', e => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderProducts();
    });

    $('btn-cart').addEventListener('click', openCart);
    $('close-cart').addEventListener('click', closeCart);
    $('cart-overlay').addEventListener('click', closeCart);

    $('btn-orders').addEventListener('click', openOrders);
    $('close-orders').addEventListener('click', closeOrders);
    $('orders-overlay').addEventListener('click', closeOrders);

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') { closeCart(); closeOrders(); }
    });

    $('mobile-bar').addEventListener('click', openCart);

    // --- LOGIQUE PANIER 2 ÉTAPES ---
    $('btn-go-to-checkout').addEventListener('click', () => {
        if (cart.length === 0) return;
        $('cart-step-1').style.display = 'none';
        $('cart-step-2').style.display = 'block';
        $('cart-step-title').textContent = 'Finaliser';
    });

    $('btn-back-to-cart').addEventListener('click', () => {
        $('cart-step-1').style.display = 'flex';
        $('cart-step-2').style.display = 'none';
        $('cart-step-title').textContent = 'Votre sélection';
    });

    $('btn-checkout').addEventListener('click', processWhatsAppCheckout);
});

// --- SCROLL EFFECTS ---
function setupScrollEffects() {
    const header = $('header');
    const progress = $('scroll-progress');
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const y = window.scrollY;
            header.classList.toggle('scrolled', y > 40);
            const docH = document.documentElement.scrollHeight - window.innerHeight;
            if (docH > 0) progress.style.width = (y / docH * 100) + '%';
            ticking = false;
        });
    }, { passive: true });
}

// --- CATALOGUE ---
function renderCategories() {
    const cats = [['all', 'Tout'], ['packs', 'Packs Promos'], ['earbuds', 'Écouteurs'], ['powerbanks', 'Powerbanks'], ['watches', 'Montres'], ['chargers', 'Chargeurs'], ['audio', 'Audio'], ['cables', 'Câbles']];
    $('category-pills').innerHTML = cats.map(([k, l]) => `
        <button class="cat-btn ${k === currentCategory ? 'active' : ''}" onclick="filterCategory('${k}')">${l}</button>
    `).join('');
}

window.filterCategory = (cat) => {
    currentCategory = cat;
    renderCategories();
    renderProducts();
};

function renderProducts() {
    const grid = $('product-grid');
    if (!grid) return;

    let filtered = ORAIMO_PRODUCTS.filter(p => {
        const inCat = currentCategory === 'all' || p.category === currentCategory;
        if (!searchQuery) return inCat;
        const haystack = `${p.name} ${p.sku}`.toLowerCase();
        return inCat && haystack.includes(searchQuery);
    });

    $('results-count').textContent = filtered.length + ' produit' + (filtered.length > 1 ? 's' : '');

    if (filtered.length === 0) {
        grid.innerHTML = '<p class="empty-msg" style="grid-column:1/-1;">Aucun produit trouvé.</p>';
        return;
    }

    grid.innerHTML = filtered.map(p => {
        // Détection si c'est un pack pour appliquer le style spécial
        const isPack = p.category === 'packs' ? 'pack-card' : '';
        
        // Calcul des économies
        const savings = p.originalPrice ? p.originalPrice - p.price : 0;
        const oldPriceHTML = p.originalPrice ? `<span class="old-price">${formatPrice(p.originalPrice)}</span>` : '';
        const savingsHTML = savings > 0 ? `<span class="savings">Économisez ${formatPrice(savings)}</span>` : '';

        return `
        <div class="product-card ${isPack}" onclick="window.location.hash='#/produit/${p.id}'">
            <div class="product-image-container">
                ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
                <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/200x200/0A0A0A/34D399?text=Oraimo'">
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
                    <button class="btn-add" aria-label="Ajouter" onclick="event.stopPropagation(); addToCart('${p.id}')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                    </button>
                </div>
            </div>
        </div>
        `;
    }).join('');
}

// --- FICHE PRODUIT ---
function renderProductPage(id) {
    const p = ORAIMO_PRODUCTS.find(x => x.id === id);
    if (!p) { window.location.hash = ''; return; }

    const gallery = p.gallery || [p.image];
    $('gallery-scroll').innerHTML = gallery.map(img => `
        <img src="${img}" class="gallery-img" alt="${p.name}" onerror="this.src='https://via.placeholder.com/400x400/0A0A0A/34D399?text=Oraimo'">
    `).join('');

    const dots = $('gallery-dots');
    dots.innerHTML = gallery.map((_, i) => `<span class="g-dot ${i === 0 ? 'active' : ''}"></span>`).join('');
    dots.style.display = gallery.length > 1 ? 'flex' : 'none';

    const scrollEl = $('gallery-scroll');
    scrollEl.addEventListener('scroll', () => {
        const index = Math.round(scrollEl.scrollLeft / scrollEl.clientWidth);
        dots.querySelectorAll('.g-dot').forEach((d, i) => d.classList.toggle('active', i === index));
    }, { passive: true });

    $('pd-category').textContent = p.categoryLabel;
    $('pd-title').textContent = p.name;
    
    // Gestion du prix et des économies sur la fiche produit
    const savings = p.originalPrice ? p.originalPrice - p.price : 0;
    const oldPriceHTML = p.originalPrice ? `<span class="old-price">${formatPrice(p.originalPrice)}</span>` : '';
    const savingsHTML = savings > 0 ? `<div class="pd-savings">Vous économisez ${formatPrice(savings)}</div>` : '';
    
    $('pd-price').innerHTML = `
        <div class="pd-price-main">
            ${formatPrice(p.price)} ${oldPriceHTML}
        </div>
        ${savingsHTML}
    `;
    
    $('pd-tags').innerHTML = p.tags ? p.tags.map(t => `<span>${t}</span>`).join('') : '';

    $('pd-description').textContent = p.description || "Aucune description.";
    $('pd-benefits').innerHTML = p.benefits ? p.benefits.map(b => `<li>✅ ${b}</li>`).join('') : '';
    $('pd-specs').innerHTML = p.specs ? p.specs.map(s => `<li>${s}</li>`).join('') : '';

    const reviewsHTML = p.reviews && p.reviews.length > 0
        ? p.reviews.map(r => `
            <div class="review-card">
                <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
                <div class="review-author">${r.name}</div>
                <div class="review-text">"${r.text}"</div>
            </div>
        `).join('')
        : '<p style="font-size:12px; color:var(--ink-3);">Aucun avis pour le moment.</p>';
    $('pd-reviews').innerHTML = reviewsHTML;

    const btn = $('pd-add-to-cart');
    btn.onclick = () => { addToCart(p.id); openCart(); };
    btn.textContent = `Ajouter au panier — ${formatPrice(p.price)}`;
}

// --- PANIER ---
function addToCart(id) {
    const existing = cart.find(c => c.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id: id, qty: 1 });
    saveCart(); updateCartUI();

    const toast = $('toast');
    toast.classList.add('active');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('active'), 2000);
}

function updateCartUI() {
    const totalItems = cart.reduce((s, i) => s + i.qty, 0);
    $('cart-count').textContent = totalItems;

    const bar = $('mobile-bar');
    const barTotal = $('mobile-bar-total');
    const total = cart.reduce((s, i) => {
        const p = ORAIMO_PRODUCTS.find(x => x.id === i.id);
        return s + (p ? p.price * i.qty : 0);
    }, 0);
    barTotal.textContent = formatPrice(total);
    bar.classList.toggle('active', cart.length > 0);

    const container = $('cart-items-container');
    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-msg">Votre panier est vide.</p>';
        $('btn-go-to-checkout').disabled = true;
        $('btn-go-to-checkout').style.opacity = '0.5';
    } else {
        container.innerHTML = cart.map(item => {
            const p = ORAIMO_PRODUCTS.find(x => x.id === item.id);
            if (!p) return '';
            return `
                <div class="cart-item">
                    <img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${p.name}</div>
                        <div class="cart-item-price">${formatPrice(p.price)}</div>
                        <div class="cart-item-qty">
                            <button onclick="updateQty('${p.id}', -1)" aria-label="Retirer">−</button>
                            <span>${item.qty}</span>
                            <button onclick="updateQty('${p.id}', 1)" aria-label="Ajouter">+</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        $('btn-go-to-checkout').disabled = false;
        $('btn-go-to-checkout').style.opacity = '1';
    }

    $('cart-total-price').textContent = formatPrice(total);
}

function updateQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
        saveCart(); updateCartUI();
    }
}

function saveCart() { localStorage.setItem('oraimo_cart', JSON.stringify(cart)); }

function lockScroll(lock) { document.body.classList.toggle('no-scroll', lock); }
function openCart() {
    $('cart-step-1').style.display = 'flex';
    $('cart-step-2').style.display = 'none';
    $('cart-step-title').textContent = 'Votre sélection';
    $('cart-drawer').classList.add('active');
    $('cart-overlay').classList.add('active');
    lockScroll(true);
}
function closeCart() { $('cart-drawer').classList.remove('active'); $('cart-overlay').classList.remove('active'); lockScroll(false); }
function openOrders() { renderOrders(); $('orders-modal').classList.add('active'); $('orders-overlay').classList.add('active'); lockScroll(true); }
function closeOrders() { $('orders-modal').classList.remove('active'); $('orders-overlay').classList.remove('active'); lockScroll(false); }

// --- WHATSAPP CHECKOUT ---
function processWhatsAppCheckout() {
    const name = $('client-name').value.trim();
    const phone = $('client-phone').value.trim();
    const address = $('client-address').value.trim();
    const contact = document.querySelector('input[name="contact"]:checked').value;
    const payment = document.querySelector('input[name="payment"]:checked').value;

    if (!name || !phone || !address) { alert('Veuillez remplir tous les champs.'); return; }
    if (!/^[0-9+\s]{8,15}$/.test(phone)) { alert('Numéro de téléphone invalide.'); return; }
    if (cart.length === 0) { alert('Votre panier est vide.'); return; }

    const now = new Date();
    const orderId = `CMD-${now.getFullYear()}-${Math.floor(Math.random() * 9000) + 1000}`;

    let msg = `🛍️ *NOUVELLE COMMANDE - ORAIMO SN*\n`;
    msg += `Réf : *${orderId}*\n`;
    msg += `───────────────\n`;

    let totalOrder = 0;
    cart.forEach(i => {
        const p = ORAIMO_PRODUCTS.find(x => x.id === i.id);
        if (p) {
            msg += `• ${i.qty}x ${p.name} — ${formatPrice(p.price * i.qty)}\n`;
            totalOrder += p.price * i.qty;
        }
    });

    msg += `───────────────\n`;
    msg += `💰 *TOTAL : ${formatPrice(totalOrder)}*\n\n`;
    msg += `👤 *Client :* ${name}\n`;
    msg += `📞 *Téléphone :* ${phone}\n`;
    msg += `📍 *Adresse :* ${address}\n`;
    msg += `💬 *Contact préféré :* ${contact}\n`;
    msg += `💳 *Paiement :* ${payment}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

    orders.push({ id: orderId, date: now.toLocaleDateString('fr-FR'), client: name, total: totalOrder, items: [...cart] });
    localStorage.setItem('oraimo_orders', JSON.stringify(orders));

    window.open(url, '_blank');

    cart = []; saveCart(); updateCartUI();
    closeCart();
    $('client-name').value = ''; $('client-phone').value = ''; $('client-address').value = '';

    setTimeout(() => {
        renderOrders();
        openOrders();
        alert(`Commande ${orderId} envoyée !`);
    }, 500);
}

// --- SUIVI COMMANDES ---
function renderOrders() {
    const container = $('orders-list-container');
    if (orders.length === 0) { container.innerHTML = '<p class="empty-msg">Aucune commande passée.</p>'; return; }

    container.innerHTML = [...orders].reverse().map(o => `
        <div class="order-card">
            <div class="order-card-head">
                <span>#${o.id}</span>
                <span class="order-status">Envoyée</span>
            </div>
            <div class="order-meta">Le ${o.date} · ${formatPrice(o.total)}</div>
            <a class="order-link" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour, je souhaite avoir des nouvelles de ma commande ' + o.id)}" target="_blank" rel="noopener">
                Contacter le vendeur
            </a>
        </div>
    `).join('');
}

// --- HERO CAROUSEL ---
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

    if (!reduceMotion) {
        setInterval(() => {
            window.setHeroSlide((currentSlide + 1) % slides.length);
        }, 5000);
    }
}