document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initScrollProgress();
  initNavbarScroll();
  initRevealAnimations();
  initMenuSystem();
  initBrewCalculator();
  initTastingTray();
  initReservationModal();
  initLightbox();
  initMobileNav();
});

function initPreloader() {
  const preloader = document.getElementById('preloader');
  const counter = document.getElementById('preloader-count');
  if (!preloader || !counter) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 14) + 6;
    if (progress >= 100) {
      progress = 100;
      counter.textContent = '100%';
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add('is-done');
        document.body.classList.remove('is-loading');
        triggerHeroEntrance();
      }, 280);
    } else {
      counter.textContent = `${progress}%`;
    }
  }, 45);
}

function triggerHeroEntrance() {
  const heroItems = document.querySelectorAll('.hero-animate');
  heroItems.forEach((el, idx) => {
    setTimeout(() => {
      el.classList.add('is-visible');
    }, idx * 110);
  });
}

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${pct}%`;
  }, { passive: true });
}

function initNavbarScroll() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  const onScroll = () => {
    if (window.scrollY > 60) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

const MENU_ITEMS = [
  {
    id: 'gesha-pour',
    name: 'Boquete Gesha Reserve',
    category: 'pour-over',
    origin: 'Panama · 1,950 MASL',
    process: 'Washed',
    notes: 'Bergamot, Jasmine Blossom, White Peach',
    price: 9.50,
    image: 'http://chemexcoffeemaker.com/cdn/shop/collections/chemex-classic-3cup-detail.png?v=1791890986',
    badge: 'Single Estate'
  },
  {
    id: 'velvet-cortado',
    name: 'Velvet Single-Origin Cortado',
    category: 'espresso',
    origin: 'Ethiopia · Yirgacheffe',
    process: 'Natural',
    notes: 'Dark Cacao, Blood Orange, Toasted Hazelnut',
    price: 5.50,
    image: 'https://perfectdailygrind.com/wp-content/uploads/2016/12/latte5-e1480891181985.jpg',
    badge: 'House Favorite'
  },
  {
    id: 'kyoto-drip',
    name: '14-Hour Kyoto Slow Drip',
    category: 'seasonal',
    origin: 'Kenya · Nyeri AA',
    process: 'Double Washed',
    notes: 'Blackcurrant, Molasses, Crisp Grapefruit',
    price: 7.00,
    image: 'https://cdn.shopify.com/s/files/1/0078/7582/1620/files/pullingespresso-body1-min.jpg?v=1624989808',
    badge: 'Limited Batch'
  },
  {
    id: 'copper-espresso',
    name: 'Vespera Signature Espresso',
    category: 'espresso',
    origin: 'Colombia · Huila',
    process: 'Honey',
    notes: 'Caramelized Fig, Brown Butter, Velvet Finish',
    price: 4.75,
    image: 'https://cdn.shopify.com/s/files/1/0078/7582/1620/files/pullingespresso-body1-min.jpg?v=1624989808',
    badge: 'Dialed Daily'
  },
  {
    id: 'cardamom-tonic',
    name: 'Smoked Cardamom Espresso Tonic',
    category: 'seasonal',
    origin: 'Guatemala · Antigua',
    process: 'Washed',
    notes: 'Botanical Quinine, Green Cardamom, Zest',
    price: 6.75,
    image: 'https://img.magnific.com/premium-photo/still-life-dark-mood-with-flying-coffee-beans_189661-122.jpg?semt=ais_hybrid&w=740&q=80',
    badge: 'Seasonal'
  },
  {
    id: 'kalita-wave',
    name: 'Pink Bourbon Kalita Wave',
    category: 'pour-over',
    origin: 'Colombia · Tolima',
    process: 'Anaerobic Washed',
    notes: 'Hibiscus, Mandarin, Raw Cane Sugar',
    price: 8.25,
    image: 'https://www.zenpack.us/blog/wp-content/uploads/2025/07/coffee-cover-ok-1-1920x1024.jpg',
    badge: 'Micro-Lot'
  }
];

function initMenuSystem() {
  const grid = document.getElementById('menu-grid');
  const filterBtns = document.querySelectorAll('.filter-pill');
  if (!grid) return;

  renderMenu('all');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderMenu(btn.dataset.category);
    });
  });
}

function renderMenu(category) {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;

  const filtered = category === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === category);

  grid.innerHTML = filtered.map((item, index) => `
    <article class="menu-card" style="animation-delay: ${index * 60}ms">
      <div class="menu-card-media">
        <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.style.opacity='0'">
        <span class="menu-badge">${item.badge}</span>
      </div>
      <div class="menu-card-body">
        <div class="menu-meta-row">
          <span class="mono-tag">${item.origin}</span>
          <span class="menu-price">$${item.price.toFixed(2)}</span>
        </div>
        <h3>${item.name}</h3>
        <p class="menu-notes">${item.notes}</p>
        <div class="menu-card-footer">
          <span class="process-label">${item.process} Process</span>
          <button class="btn-add-tray" data-id="${item.id}" aria-label="Add ${item.name} to tasting tray">
            <span>+ Add to Tray</span>
          </button>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.btn-add-tray').forEach(btn => {
    btn.addEventListener('click', () => {
      addToTray(btn.dataset.id);
    });
  });
}

let tray = [];

function initTastingTray() {
  const openBtn = document.getElementById('tray-toggle');
  const closeBtn = document.getElementById('tray-close');
  const backdrop = document.getElementById('tray-backdrop');
  const drawer = document.getElementById('tray-drawer');
  const checkoutBtn = document.getElementById('tray-checkout');

  const toggleDrawer = (open) => {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  openBtn?.addEventListener('click', () => toggleDrawer(true));
  closeBtn?.addEventListener('click', () => toggleDrawer(false));
  backdrop?.addEventListener('click', () => toggleDrawer(false));

  checkoutBtn?.addEventListener('click', () => {
    if (tray.length === 0) return;
    showToast('Tasting flight sent to the bar. Ready in ~6 minutes.');
    tray = [];
    updateTrayUI();
    toggleDrawer(false);
  });

  updateTrayUI();
}

function addToTray(itemId) {
  const item = MENU_ITEMS.find(m => m.id === itemId);
  if (!item) return;

  const existing = tray.find(t => t.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    tray.push({ ...item, qty: 1 });
  }
  updateTrayUI();
  showToast(`Added ${item.name} to your tasting tray.`);
}

function updateTrayQty(itemId, delta) {
  const idx = tray.findIndex(t => t.id === itemId);
  if (idx === -1) return;
  tray[idx].qty += delta;
  if (tray[idx].qty <= 0) {
    tray.splice(idx, 1);
  }
  updateTrayUI();
}

function updateTrayUI() {
  const countBadge = document.getElementById('tray-count');
  const itemsWrap = document.getElementById('tray-items');
  const totalEl = document.getElementById('tray-total');
  const checkoutBtn = document.getElementById('tray-checkout');

  const totalCount = tray.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = tray.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (countBadge) {
    countBadge.textContent = totalCount;
    countBadge.classList.toggle('has-items', totalCount > 0);
  }
  if (totalEl) totalEl.textContent = `$${totalPrice.toFixed(2)}`;
  if (checkoutBtn) checkoutBtn.disabled = tray.length === 0;

  if (!itemsWrap) return;

  if (tray.length === 0) {
    itemsWrap.innerHTML = `
      <div class="tray-empty">
        <p>Your tasting tray is empty.</p>
        <span>Select any single-origin pour or espresso from the menu to curate your flight.</span>
      </div>
    `;
    return;
  }

  itemsWrap.innerHTML = tray.map(item => `
    <div class="tray-item">
      <div class="tray-item-info">
        <h4>${item.name}</h4>
        <span class="mono-tag">$${(item.price * item.qty).toFixed(2)}</span>
      </div>
      <div class="tray-qty-controls">
        <button class="qty-btn" data-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" data-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
      </div>
    </div>
  `).join('');

  itemsWrap.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      updateTrayQty(btn.dataset.id, Number(btn.dataset.delta));
    });
  });
}

const BREW_METHODS = {
  v60: {
    label: 'Hario V60',
    ratio: 16,
    temp: '93°C / 199°F',
    grind: 'Medium-Fine (600μm)',
    time: '2:45 – 3:05',
    bloomMultiplier: 2.5
  },
  chemex: {
    label: 'Chemex Classic',
    ratio: 15.5,
    temp: '94°C / 201°F',
    grind: 'Medium-Coarse (780μm)',
    time: '3:45 – 4:15',
    bloomMultiplier: 2
  },
  espresso: {
    label: 'Modern Espresso',
    ratio: 2.1,
    temp: '93.5°C / 200°F',
    grind: 'Fine (240μm)',
    time: '27 – 31s',
    bloomMultiplier: 0
  },
  aeropress: {
    label: 'AeroPress',
    ratio: 14,
    temp: '90°C / 194°F',
    grind: 'Medium (650μm)',
    time: '1:50 – 2:10',
    bloomMultiplier: 2
  }
};

function initBrewCalculator() {
  const methodBtns = document.querySelectorAll('.brew-method-btn');
  const doseInput = document.getElementById('dose-slider');
  const doseDisplay = document.getElementById('dose-value');
  if (!doseInput) return;

  let activeMethod = 'v60';

  const updateCalc = () => {
    const spec = BREW_METHODS[activeMethod];
    const dose = Number(doseInput.value);
    const water = Math.round(dose * spec.ratio);
    const bloom = spec.bloomMultiplier > 0 ? Math.round(dose * spec.bloomMultiplier) : null;

    if (doseDisplay) doseDisplay.textContent = `${dose}g`;
    document.getElementById('calc-water').textContent = `${water}g`;
    document.getElementById('calc-ratio').textContent = `1 : ${spec.ratio}`;
    document.getElementById('calc-temp').textContent = spec.temp;
    document.getElementById('calc-grind').textContent = spec.grind;
    document.getElementById('calc-time').textContent = spec.time;
    document.getElementById('calc-bloom').textContent = bloom ? `${bloom}g for 40s` : '6s Pre-infusion';
  };

  methodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      methodBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeMethod = btn.dataset.method;
      if (activeMethod === 'espresso') {
        doseInput.min = 16;
        doseInput.max = 22;
        doseInput.value = 19;
      } else {
        doseInput.min = 12;
        doseInput.max = 45;
        if (Number(doseInput.value) < 15) doseInput.value = 20;
      }
      updateCalc();
    });
  });

  doseInput.addEventListener('input', updateCalc);
  updateCalc();
}

function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  if (!modal || !img || !caption) return;

  document.querySelectorAll('.bento-card').forEach(card => {
    card.addEventListener('click', () => {
      const cardImg = card.querySelector('img');
      const title = card.dataset.title || '';
      if (!cardImg) return;
      img.src = cardImg.src;
      img.alt = title;
      caption.textContent = title;
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  const close = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
}

function initReservationModal() {
  const modal = document.getElementById('reserve-modal');
  const openBtns = document.querySelectorAll('[data-open-reserve]');
  const closeBtn = document.getElementById('reserve-close');
  const form = document.getElementById('reserve-form');
  if (!modal) return;

  const setOpen = (open) => {
    modal.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  openBtns.forEach(btn => btn.addEventListener('click', () => setOpen(true)));
  closeBtn?.addEventListener('click', () => setOpen(false));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) setOpen(false);
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const guestName = form.querySelector('#res-name')?.value || 'Guest';
    setOpen(false);
    form.reset();
    showToast(`Table reserved for ${guestName}. Confirmation sent.`);
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3200);
}

function initMobileNav() {
  const toggle = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}
