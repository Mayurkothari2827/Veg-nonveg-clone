// ===== PRODUCT DATA =====
const sneakerProducts = [
  { brand: "Nike", name: "Dunk Low Retro - British Tan", price: "₹8,695", image: "images/sneaker_brown.png", tag: "new" },
  { brand: "Jordan", name: "Air Jordan 1 Low - Triple White", price: "₹10,795", image: "images/sneaker_white.png", tag: "" },
  { brand: "Puma", name: "Suede Classic XXI - Red", price: "₹6,999", image: "images/sneaker_red.png", tag: "pre-order" },
  { brand: "New Balance", name: "550 - Vintage Blue", price: "₹12,999", image: "images/sneaker_blue.png", tag: "" },
  { brand: "Adidas", name: "Samba OG - Core Black", price: "₹11,999", image: "images/sneaker_black.png", tag: "new" },
  { brand: "Nike", name: "Air Force 1 '07 - Gold Metallic", price: "₹9,695", originalPrice: "₹10,795", image: "images/sneaker_yellow.png", tag: "" },
  { brand: "Converse", name: "Chuck 70 Low - Olive Green", price: "₹7,499", image: "images/sneaker_green.png", tag: "" },
  { brand: "Puma", name: "RS-X Soft - Rose Quartz", price: "₹8,999", image: "images/sneaker_pink.png", tag: "new" },
];

const apparelProducts = [
  { brand: "VegNonVeg", name: "Graphic Print Tee - Obsidian", price: "₹2,499", colors: ["#1a1a1a", "#e8d5b7", "#4a6741"], gradient: "linear-gradient(145deg, #2c2c2c 0%, #1a1a1a 100%)", icon: "tshirt", tag: "new" },
  { brand: "Stüssy", name: "Stock Logo Hoodie - Cream", price: "₹8,999", colors: ["#f5e6d3", "#2c2c2c", "#8b7355"], gradient: "linear-gradient(145deg, #f5e6d3 0%, #e8d5b7 100%)", icon: "hoodie", tag: "" },
  { brand: "Carhartt WIP", name: "OG Detroit Jacket - Navy", price: "₹14,999", colors: ["#1a2744", "#2c2c2c"], gradient: "linear-gradient(145deg, #1a2744 0%, #0f1929 100%)", icon: "jacket", tag: "" },
  { brand: "Nike", name: "Tech Fleece Joggers - Grey", price: "₹5,995", originalPrice: "₹7,495", colors: ["#6b6b6b", "#2c2c2c"], gradient: "linear-gradient(145deg, #8a8a8a 0%, #6b6b6b 100%)", icon: "pants", tag: "" },
  { brand: "Jordan", name: "Essentials Fleece Crew - Sail", price: "₹4,995", colors: ["#f5f0e8", "#2c2c2c"], gradient: "linear-gradient(145deg, #f5f0e8 0%, #e8e0d0 100%)", icon: "hoodie", tag: "" },
  { brand: "Adidas", name: "Premium Basics Tee - Olive", price: "₹3,299", colors: ["#4a6741", "#2c2c2c"], gradient: "linear-gradient(145deg, #5a7a51 0%, #4a6741 100%)", icon: "tshirt", tag: "" },
  { brand: "New Balance", name: "Athletics Windbreaker - Black", price: "₹7,999", colors: ["#1a1a1a", "#c41e3a"], gradient: "linear-gradient(145deg, #2c2c2c 0%, #1a1a1a 100%)", icon: "jacket", tag: "new" },
  { brand: "Puma", name: "T7 Track Pants - Burgundy", price: "₹4,499", colors: ["#6b2c3e", "#2c2c2c"], gradient: "linear-gradient(145deg, #7d3450 0%, #6b2c3e 100%)", icon: "pants", tag: "" },
];

const brands = [
  "NIKE", "JORDAN", "ADIDAS", "NEW BALANCE", "PUMA", "CONVERSE", "ASICS",
  "REEBOK", "VANS", "STÜSSY", "CARHARTT WIP", "THE NORTH FACE",
  "NIKE", "JORDAN", "ADIDAS", "NEW BALANCE", "PUMA", "CONVERSE", "ASICS",
  "REEBOK", "VANS", "STÜSSY", "CARHARTT WIP", "THE NORTH FACE"
];

const communityColors = [
  "linear-gradient(135deg, #FF6B6B 0%, #ee5a24 100%)",
  "linear-gradient(135deg, #c41e3a 0%, #8b0000 100%)",
  "linear-gradient(135deg, #4ECDC4 0%, #44a08d 100%)",
  "linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)",
  "linear-gradient(135deg, #fdcb6e 0%, #f39c12 100%)",
  "linear-gradient(135deg, #00b894 0%, #00cec9 100%)",
];

const communityItems = [
  { title: "VNV Stories", subtitle: "Streetwear Culture", gradient: communityColors[0] },
  { title: "Vinyl Sessions", subtitle: "Every Friday & Sunday", gradient: communityColors[1] },
  { title: "VNV Charity", subtitle: "Give Back", gradient: communityColors[2] },
  { title: "Sneaker Fest", subtitle: "Annual Event", gradient: communityColors[3] },
  { title: "Artist Collab", subtitle: "Limited Edition", gradient: communityColors[4] },
  { title: "Community Day", subtitle: "Meet & Greet", gradient: communityColors[5] },
];

const shopLookColors = [
  "linear-gradient(135deg, #2d3436 0%, #636e72 100%)",
  "linear-gradient(135deg, #0f3460 0%, #16213e 100%)",
  "linear-gradient(135deg, #6b2c3e 0%, #2c1320 100%)",
  "linear-gradient(135deg, #4a6741 0%, #2d4a22 100%)",
  "linear-gradient(135deg, #8b7355 0%, #5c4d3c 100%)",
];

// ===== DOM ELEMENTS =====
const loadingScreen = document.getElementById('loadingScreen');
const header = document.getElementById('header');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebarClose = document.getElementById('sidebarClose');
const searchBtn = document.getElementById('searchBtn');
const searchModal = document.getElementById('searchModal');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const heroSlider = document.getElementById('heroSlider');
const heroPrev = document.getElementById('heroPrev');
const heroNext = document.getElementById('heroNext');
const heroDots = document.getElementById('heroDots');
const sneakerGrid = document.getElementById('sneakerGrid');
const apparelGrid = document.getElementById('apparelGrid');
const marqueeTrack = document.getElementById('marqueeTrack');
const communityGrid = document.getElementById('communityGrid');
const shopLookGrid = document.getElementById('shopLookGrid');
const productToast = document.getElementById('productToast');
const toastClose = document.getElementById('toastClose');
const toastImg = document.getElementById('toastImg');
const toastTitle = document.getElementById('toastTitle');
const toastDesc = document.getElementById('toastDesc');
const backToTop = document.getElementById('backToTop');
const newsletterForm = document.getElementById('newsletterForm');

// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
  setTimeout(() => {
    loadingScreen.classList.add('hidden');
  }, 1200);
});

// ===== HEADER SCROLL EFFECT =====
let lastScrollY = 0;
window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;

  // Add shadow on scroll
  if (currentScrollY > 10) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Back to top button
  if (currentScrollY > 600) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }

  lastScrollY = currentScrollY;
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SIDEBAR =====
function openSidebar() {
  sidebar.classList.add('active');
  sidebarOverlay.classList.add('active');
  hamburgerBtn.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  sidebar.classList.remove('active');
  sidebarOverlay.classList.remove('active');
  hamburgerBtn.classList.remove('active');
  document.body.style.overflow = '';
}

hamburgerBtn.addEventListener('click', () => {
  if (sidebar.classList.contains('active')) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

sidebarOverlay.addEventListener('click', closeSidebar);
sidebarClose.addEventListener('click', closeSidebar);

// ===== SEARCH MODAL =====
searchBtn.addEventListener('click', () => {
  searchModal.classList.add('active');
  setTimeout(() => searchInput.focus(), 300);
  document.body.style.overflow = 'hidden';
});

searchClose.addEventListener('click', () => {
  searchModal.classList.remove('active');
  document.body.style.overflow = '';
  searchInput.value = '';
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (searchModal.classList.contains('active')) {
      searchModal.classList.remove('active');
      document.body.style.overflow = '';
    }
    if (sidebar.classList.contains('active')) {
      closeSidebar();
    }
  }
});

// ===== HERO SLIDER =====
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hero-dot');
const totalSlides = slides.length;
let slideInterval;

function goToSlide(index) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');

  currentSlide = (index + totalSlides) % totalSlides;

  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function prevSlide() {
  goToSlide(currentSlide - 1);
}

function startSlideshow() {
  slideInterval = setInterval(nextSlide, 5000);
}

function stopSlideshow() {
  clearInterval(slideInterval);
}

heroNext.addEventListener('click', () => {
  stopSlideshow();
  nextSlide();
  startSlideshow();
});

heroPrev.addEventListener('click', () => {
  stopSlideshow();
  prevSlide();
  startSlideshow();
});

dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    stopSlideshow();
    goToSlide(parseInt(dot.dataset.dot));
    startSlideshow();
  });
});

startSlideshow();

// ===== RENDER SNEAKER PRODUCTS =====
function renderProductCard(product, isApparel = false) {
  const card = document.createElement('div');
  card.className = 'product-card';

  let imageContent;
  if (isApparel) {
    imageContent = `<div style="width:100%;height:100%;background:${product.gradient};display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;">
      <div style="width:60%;height:40%;background:rgba(255,255,255,0.1);border-radius:8px;backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;">
        <span style="color:rgba(255,255,255,0.7);font-size:32px;font-weight:800;letter-spacing:3px;">${product.brand.charAt(0)}</span>
      </div>
      ${product.colors ? `<div style="display:flex;gap:6px;">
        ${product.colors.map(c => `<div style="width:14px;height:14px;border-radius:50%;background:${c};border:2px solid rgba(255,255,255,0.3);"></div>`).join('')}
      </div>` : ''}
    </div>`;
  } else {
    imageContent = `<img src="${product.image}" alt="${product.name}" loading="lazy">`;
  }

  card.innerHTML = `
    <div class="product-image">
      ${product.tag ? `<span class="product-tag ${product.tag}">${product.tag === 'new' ? 'New' : product.tag === 'sold-out' ? 'Sold Out' : 'Pre-Order'}</span>` : ''}
      ${imageContent}
      <div class="product-actions">
        <button class="product-action-btn" title="Wishlist">♡</button>
        <button class="product-action-btn" title="Quick View">⊕</button>
      </div>
    </div>
    <div class="product-info">
      <div class="product-brand">${product.brand}</div>
      <div class="product-name">${product.name}</div>
      <div class="product-price">${product.price}${product.originalPrice ? `<span class="original">${product.originalPrice}</span>` : ''}</div>
    </div>
  `;

  // Add hover animation
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-4px)';
    card.style.boxShadow = '0 12px 40px rgba(0,0,0,0.1)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.boxShadow = '';
  });

  return card;
}

sneakerProducts.forEach(product => {
  sneakerGrid.appendChild(renderProductCard(product));
});

apparelProducts.forEach(product => {
  apparelGrid.appendChild(renderProductCard(product, true));
});

// ===== BRAND MARQUEE =====
function renderMarquee() {
  const html = brands.map(brand => `<span class="marquee-item">${brand}</span>`).join('');
  marqueeTrack.innerHTML = html + html; // Duplicate for seamless loop
}
renderMarquee();

// ===== SHOP THE LOOK =====
function renderShopLook() {
  const looks = [
    { title: "Street Ready", subtitle: "Sneakers + Joggers", isLarge: true },
    { title: "Office Meets Street", subtitle: "Smart Casual Fit" },
    { title: "Weekend Vibes", subtitle: "Relaxed & Bold" },
    { title: "Monochrome", subtitle: "All Black Everything" },
    { title: "Retro Revival", subtitle: "90s Inspired" },
  ];

  looks.forEach((look, i) => {
    const card = document.createElement('div');
    card.className = `shop-look-card${look.isLarge ? ' large' : ''}`;
    card.innerHTML = `
      <div style="width:100%;height:100%;min-height:${look.isLarge ? '500px' : '240px'};background:${shopLookColors[i]};display:flex;align-items:center;justify-content:center;">
        <div style="text-align:center;color:white;">
          <div style="font-size:${look.isLarge ? '48px' : '28px'};font-weight:900;letter-spacing:3px;text-transform:uppercase;margin-bottom:8px;">${look.title}</div>
          <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;opacity:0.7;">${look.subtitle}</div>
        </div>
      </div>
      <div class="shop-look-overlay">
        <span>Shop This Look →</span>
      </div>
    `;
    shopLookGrid.appendChild(card);
  });
}
renderShopLook();

// ===== COMMUNITY SECTION =====
function renderCommunity() {
  communityItems.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'community-card';
    card.innerHTML = `
      <div style="width:100%;height:100%;background:${item.gradient};display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;">
        <div style="font-size:36px;font-weight:900;color:white;letter-spacing:4px;text-transform:uppercase;text-align:center;padding:0 20px;">${item.title}</div>
        <div style="font-size:11px;color:rgba(255,255,255,0.7);letter-spacing:2px;text-transform:uppercase;">${item.subtitle}</div>
      </div>
      <div class="community-overlay">
        <span>View →</span>
      </div>
    `;
    communityGrid.appendChild(card);
  });
}
renderCommunity();

// ===== PRODUCT TOAST =====
let toastTimeout;
function showProductToast() {
  const randomProduct = sneakerProducts[Math.floor(Math.random() * sneakerProducts.length)];
  toastImg.src = randomProduct.image;
  toastTitle.textContent = `${randomProduct.brand} ${randomProduct.name.split(' - ')[0]}`;
  toastDesc.textContent = `${randomProduct.price} — Trending now`;

  productToast.classList.add('visible');

  toastTimeout = setTimeout(() => {
    productToast.classList.remove('visible');
  }, 6000);
}

toastClose.addEventListener('click', (e) => {
  e.stopPropagation();
  productToast.classList.remove('visible');
  clearTimeout(toastTimeout);
});

// Show toast after 8 seconds and then every 30 seconds
setTimeout(showProductToast, 8000);
setInterval(showProductToast, 35000);

// ===== NEWSLETTER =====
newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = newsletterForm.querySelector('input');
  const email = input.value;
  if (email) {
    input.value = '';
    input.placeholder = 'Thank you for subscribing!';
    setTimeout(() => {
      input.placeholder = 'Enter your email address';
    }, 3000);
  }
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeInObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Animate sections on scroll
document.querySelectorAll('.section-header, .product-card, .community-card, .shop-look-card').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ease ${i % 4 * 0.1}s, transform 0.6s ease ${i % 4 * 0.1}s`;
  fadeInObserver.observe(el);
});

// ===== SMOOTH SCROLL LOGO =====
document.getElementById('logoLink').addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== KEYBOARD NAVIGATION FOR HERO =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    stopSlideshow();
    nextSlide();
    startSlideshow();
  } else if (e.key === 'ArrowLeft') {
    stopSlideshow();
    prevSlide();
    startSlideshow();
  }
});

// ===== TOUCH SWIPE FOR HERO =====
let touchStartX = 0;
let touchEndX = 0;

heroSlider.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

heroSlider.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
}, { passive: true });

function handleSwipe() {
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 50) {
    stopSlideshow();
    if (diff > 0) {
      nextSlide();
    } else {
      prevSlide();
    }
    startSlideshow();
  }
}

console.log('🟢❤️ VegNonVeg Clone loaded successfully!');
