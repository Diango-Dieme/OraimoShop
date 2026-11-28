// =============================================
//  ORAIMO SN — Logique applicative (Version Sécurisée)
// =============================================

// ⚠️ ATTENTION : REMPLACE CE NUMÉRO PAR LE TIEN (Format: 221XXXXXXXXX)
const WHATSAPP_NUMBER = "221770000000"; 

let cart = JSON.parse(localStorage.getItem('oraimo_cart')) || []; 
let orders = JSON.parse(localStorage.getItem('oraimo_orders')) || [];
let currentCategory = 'all';
let searchQuery = '';
let currentModalProductId = null;

// Nettoyage du panier pour ne garder que l'ID et la quantité (Sécurité)
cart = cart.map(item => ({ id: item.id, qty: item.qty })).filter(item => item.id);

const formatPrice = n => n.toLocaleString('fr-FR') + ' FCFA';
const $ = id => document.getElementById(id);

// Fonction pour échapper le HTML (Sécurité XSS)
const escapeHTML = (str) => String(str).replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag]));

document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderProducts();
    renderBestSellers();
    updateCartUI();
    renderOrders();
    setupScrollEffects();
    
    // Initialisation du carrousel Hero
    initHeroCarousel();

    $('search-input').addEventListener('input', e => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderProducts();
    });

    $('btn-cart').addEventListener('click', openCart);
    $('close-cart').addEventListener('click', closeCart);
    $('cart-overlay').addEventListener('click', closeCart);

    $('btn-orders').addEventListener('click', openOrdersModal);
    $('close-orders-modal').addEventListener('click', closeOrdersModal);
    $('orders-modal-overlay').addEventListener('click', closeOrdersModal);

    $('close-product-modal').addEventListener('click', closeProductModal);
    $('product-modal-overlay').addEventListener('click', closeProductModal);

    $('modal-add-to-cart').addEventListener('click', () => {
        if (currentModalProductId) {
            addToCart(currentModalProductId);
            closeProductModal();
            setTimeout(openCart, 200);
        }
    });

    $('btn-checkout').addEventListener('click', processWhatsAppCheckout);
});

// ---------- HERO CAROUSEL LOGIC ----------
let currentHeroSlide = 0;
let heroSlides = [];
let heroDots = [];
let heroInterval;

function initHeroCarousel() {
    heroSlides = document.querySelectorAll('.carousel-slide');
    heroDots = document.querySelectorAll('.c-dot');
    if(heroSlides.length > 0) {
        resetHeroTimer();
        const carousel = document.getElementById('hero-carousel');
        if(carousel) {
            carousel.addEventListener('mouseenter', () => clearInterval(heroInterval));
            carousel.addEventListener('mouseleave', resetHeroTimer);
        }
    }
}

window.setHeroSlide = (index) => {
    if(!heroSlides.length) return;
    heroSlides.forEach(s => s.classList.remove('active'));
    heroDots.forEach(d => d.classList.remove('active'));
    heroSlides[index].classList.add('active');
    if(heroDots[index]) heroDots[index].classList.add('active');
    currentHeroSlide = index;
    resetHeroTimer();
};

function nextHeroSlide() {
    let next = (currentHeroSlide + 1) % heroSlides.length;
    setHeroSlide(next);
}

function resetHeroTimer() {
    clearInterval(heroInterval);
    heroInterval = setInterval(nextHeroSlide, 4000); // Change toutes les 4 secondes
}

// ---------- SCROLL EFFECTS ----------
function setupScrollEffects() {
    const header = $('header');
    const progress = $('scroll-progress');

    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        if(y > 40) header.classList.add('scrolled');
        else header.classList.remove('scrolled');

        const docH = document.documentElement.scrollHeight - window.innerHeight;
        if(docH > 0) progress.style.width = (y / docH * 100) + '%';
    }, { passive: true });
}

// ---------- CATÉGORIES ----------
function renderCategories() {
    const cats = [
        ['all', 'Tout'], ['earbuds', 'Écouteurs'], ['powerbanks', 'Powerbanks'],
        ['watches', 'Montres'], ['chargers', 'Chargeurs'], ['cables', 'Câbles'], ['audio', 'Enceintes']
    ];
    const container = $('category-pills');
    if(!container) return;
    container.innerHTML = cats.map(([k, l]) => `
        <button class="cat-btn ${k === currentCategory ? 'active' : ''}" onclick="filterCategory('${k}')">${l}</button>
    `).join('');
}

window.filterCategory = (cat) => {
    currentCategory = cat;
    renderCategories();
    renderProducts();
};

// ---------- PRODUITS ----------
function renderProducts() {
    const grid = $('product-grid');
    if (!grid) return;

    let filtered = ORAIMO_PRODUCTS.filter(p => {
        const inCat = currentCategory === 'all' || p.category === currentCategory;
        if (!searchQuery) return inCat;
        const haystack = `${p.name} ${p.sku} ${p.categoryLabel}`.toLowerCase();
        return inCat && haystack.includes(searchQuery);
    });

    if (!filtered.length) {
        grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:20px;">Aucun produit trouvé.</p>`;
        $('results-count').textContent = '0 produit';
        return;
    }

    grid.innerHTML = filtered.map(p => generateCard(p)).join('');
    $('results-count').textContent = filtered.length + ' produits';
}

function renderBestSellers() {
    const container = $('best-sellers-container');
    if (!container) return;

    let best = ORAIMO_PRODUCTS.filter(p => p.badge === 'Best-Seller').slice(0, 8);
    if (best.length < 4) {
        ORAIMO_PRODUCTS.slice(0, 8).forEach(p => {
            if (!best.find(b => b.id === p.id)) best.push(p);
        });
    }
    container.innerHTML = best.map(p => generateCard(p)).join('');
}

function generateCard(p) {
    const inCart = cart.find(c => c.id === p.id);
    const action = inCart 
        ? `<div class="card-qty-selector">
             <button onclick="event.stopPropagation(); updateQty('${p.id}', -1)">−</button>
             <span>${inCart.qty}</span>
             <button onclick="event.stopPropagation(); updateQty('${p.id}', 1)">+</button>
           </div>`
        : `<button class="btn-add" onclick="event.stopPropagation(); addToCart('${p.id}')" aria-label="Ajouter">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
           </button>`;

    // Image de secours (Encodée proprement pour éviter les bugs de syntaxe)
    const fallbackImage = "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#1A1A1A'/><text x='50' y='54' font-size='10' text-anchor='middle' fill='#8A8A8A' font-family='sans-serif'>Oraimo</text></svg>");

    return `
        <div class="product-card" data-id="${p.id}" onclick="openProductModal('${p.id}')">
            <div class="product-image-container">
                ${p.badge ? `<span class="product-badge">${escapeHTML(p.badge)}</span>` : ''}
                <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy" width="200" height="200" onerror="this.onerror=null; this.src='${fallbackImage}'">
            </div>
            <div class="product-info">
                <div class="product-category">${escapeHTML(p.categoryLabel)}</div>
                <div class="product-title">${escapeHTML(p.name)}</div>
                <div class="product-tags">
                    ${p.tags ? p.tags.map(t => `<span class="product-tag">${escapeHTML(t)}</span>`).join('') : ''}
                </div>
                <div class="product-bottom">
                    <div class="price">${formatPrice(p.price)}</div>
                    ${action}
                </div>
            </div>
        </div>
    `;
}

// ---------- PANIER SÉCURISÉ ----------
function addToCart(id) {
    const existing = cart.find(c => c.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id: id, qty: 1 }); 
    
    saveCart(); 
    updateCartUI(); 
    updateCardUI(id); 
    showToast('Ajouté au panier');
}

function updateQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
        saveCart(); 
        updateCartUI();
        updateCardUI(id);
    }
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    saveCart(); 
    updateCartUI();
    updateCardUI(id);
}

// Met à jour UNIQUEMENT le bouton de la carte cliquée (Perf)
function updateCardUI(id) {
    const product = ORAIMO_PRODUCTS.find(p => p.id === id);
    if (!product) return;
    const inCart = cart.find(c => c.id === id);
    
    const action = inCart 
        ? `<div class="card-qty-selector">
             <button onclick="event.stopPropagation(); updateQty('${id}', -1)">−</button>
             <span>${inCart.qty}</span>
             <button onclick="event.stopPropagation(); updateQty('${id}', 1)">+</button>
           </div>`
        : `<button class="btn-add" onclick="event.stopPropagation(); addToCart('${id}')" aria-label="Ajouter"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg></button>`;
    
    const newBottom = `<div class="price">${formatPrice(product.price)}</div>${action}`;

    // Mise à jour dans la grille principale
    const card = document.querySelector(`.product-grid .product-card[data-id="${id}"]`);
    if (card) {
        const bottomZone = card.querySelector('.product-bottom');
        if(bottomZone) bottomZone.innerHTML = newBottom;
    }

    // Mise à jour dans les best-sellers
    const bsCard = document.querySelector(`#best-sellers-container .product-card[data-id="${id}"]`);
    if (bsCard) {
        const bottomZone = bsCard.querySelector('.product-bottom');
        if(bottomZone) bottomZone.innerHTML = newBottom;
    }
}

function saveCart() { localStorage.setItem('oraimo_cart', JSON.stringify(cart)); }

// ---------- UI PANIER ----------
function updateCartUI() {
    const totalItems = cart.reduce((s, i) => s + i.qty, 0);
    $('cart-count').textContent = totalItems;

    const container = $('cart-items-container');
    if (!cart.length) {
        container.innerHTML = '';
    } else {
        container.innerHTML = cart.map(item => {
            const p = ORAIMO_PRODUCTS.find(x => x.id === item.id);
            if (!p) return '';
            return `
                <div class="cart-item">
                    <img src="${p.image}" onerror="this.onerror=null; this.style.display='none'">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${escapeHTML(p.name)}</div>
                        <div class="cart-item-price">${formatPrice(p.price)}</div>
                        <div class="cart-item-qty">
                            <button onclick="updateQty('${p.id}', -1)">−</button>
                            <span>${item.qty}</span>
                            <button onclick="updateQty('${p.id}', 1)">+</button>
                        </div>
                    </div>
                    <button class="delete-item" onclick="removeFromCart('${p.id}')">🗑</button>
                </div>
            `;
        }).join('');
    }

    const total = cart.reduce((s, i) => {
        const p = ORAIMO_PRODUCTS.find(x => x.id === i.id);
        return s + (p ? p.price * i.qty : 0);
    }, 0);

    $('cart-total-price').textContent = formatPrice(total);
    
    const sticky = $('sticky-cart-bar');
    if (cart.length) {
        sticky.classList.add('active');
        $('sticky-count').textContent = totalItems;
        $('sticky-total').textContent = formatPrice(total);
    } else {
        sticky.classList.remove('active');
    }
}

// ---------- MODALES ----------
function openCart() { $('cart-drawer').classList.add('active'); $('cart-overlay').classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeCart() { $('cart-drawer').classList.remove('active'); $('cart-overlay').classList.remove('active'); document.body.style.overflow = ''; }

window.openProductModal = (id) => {
    const p = ORAIMO_PRODUCTS.find(x => x.id === id);
    if (!p) return;
    currentModalProductId = id;

    $('modal-product-image').src = p.image;
    $('modal-product-image').onerror = function() { this.onerror=null; this.style.display='none'; };
    $('modal-product-category').textContent = p.categoryLabel;
    $('modal-product-title').textContent = p.name;
    $('modal-product-price').textContent = formatPrice(p.price);
    $('modal-product-tags').innerHTML = p.tags ? p.tags.map(t => `<span>${escapeHTML(t)}</span>`).join('') : '';
    $('modal-product-specs').innerHTML = p.specs ? p.specs.map(s => `<li>${escapeHTML(s)}</li>`).join('') : '';
    $('modal-add-to-cart').textContent = `Ajouter au panier · ${formatPrice(p.price)}`;

    $('product-modal').classList.add('active');
    $('product-modal-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() { $('product-modal').classList.remove('active'); $('product-modal-overlay').classList.remove('active'); document.body.style.overflow = ''; currentModalProductId = null; }

function openOrdersModal() { renderOrders(); $('orders-modal').classList.add('active'); $('orders-modal-overlay').classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeOrdersModal() { $('orders-modal').classList.remove('active'); $('orders-modal-overlay').classList.remove('active'); document.body.style.overflow = ''; }

// ---------- WHATSAPP (Anti-Bloqueur de Popup) ----------
function processWhatsAppCheckout() {
    const name = $('client-name').value.trim();
    const phone = $('client-phone').value.trim();
    const address = $('client-address').value.trim();
    const payment = document.querySelector('input[name="payment"]:checked').value;

    if (!name || !phone || !address) { showToast('Veuillez remplir tous les champs'); return; }
    if (!cart.length) { showToast('Votre panier est vide'); return; }

    const now = new Date();
    const dateStr = now.getFullYear() + ('0'+(now.getMonth()+1)).slice(-2) + ('0'+now.getDate()).slice(-2);
    const timeStr = ('0'+now.getHours()).slice(-2) + ('0'+now.getMinutes()).slice(-2);
    const orderId = `CMD-${dateStr}-${timeStr}`;

    let msg = `🛍️ *NOUVELLE COMMANDE ORAIMO*\nRéf : *${orderId}*\n───────────────\n`;
    
    let totalOrder = 0;
    cart.forEach(i => {
        const p = ORAIMO_PRODUCTS.find(x => x.id === i.id);
        if(p) {
            msg += `• ${i.qty}x ${p.name} — ${formatPrice(p.price * i.qty)}\n`;
            totalOrder += p.price * i.qty;
        }
    });
    
    msg += `───────────────\n💰 *TOTAL : ${formatPrice(totalOrder)}*\n\n👤 ${name}\n📞 ${phone}\n📍 ${address}\n💳 ${payment}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

    orders.push({ id: orderId, date: now.toLocaleDateString('fr-FR'), client: name, phone, address, payment, items: [...cart], total: totalOrder, statusStep: 1 });
    localStorage.setItem('oraimo_orders', JSON.stringify(orders));

    // Création d'un lien temporaire pour contourner le bloqueur de popup
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    cart = []; 
    saveCart(); 
    updateCartUI(); 
    closeCart();
    
    $('client-name').value = ''; $('client-phone').value = ''; $('client-address').value = '';
    
    showToast(`Commande ${orderId} envoyée !`);
    setTimeout(openOrdersModal, 500);
}

function renderOrders() {
    const container = $('orders-list-container');
    if (!container || !orders.length) return;

    const steps = ['Envoyée', 'Confirmée', 'Livraison', 'Livrée'];
    container.innerHTML = [...orders].reverse().map(o => {
        const items = o.items.map(i => {
            const p = ORAIMO_PRODUCTS.find(x => x.id === i.id);
            return p ? `${i.qty}× ${p.name}` : '';
        }).join(' · ');
        const stepsHtml = steps.map((s, i) => {
            const active = o.statusStep >= i + 1;
            return `<div class="step ${active ? 'active' : ''}"><div class="step-dot">${active ? '✓' : i + 1}</div>${s}</div>`;
        }).join('');

        return `<div class="order-card">
            <div class="order-header"><span>#${o.id}</span><span class="order-status">${steps[o.statusStep - 1]}</span></div>
            <div class="order-meta">Le ${o.date} · ${formatPrice(o.total)}</div>
            <div class="order-items-summary">${items}</div>
            <div class="progress-bar">${stepsHtml}</div>
        </div>`;
    }).join('');
}

let toastTimer;
function showToast(text) {
    const t = $('toast');
    if(!t) return;
    t.querySelector('span').textContent = text;
    t.classList.add('active');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('active'), 2500);
}

window.openCart = openCart;