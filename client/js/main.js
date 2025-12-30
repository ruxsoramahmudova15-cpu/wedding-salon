// Beauty Salon - Asosiy JavaScript fayli

// API URL - production yoki localhost
const API_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:5000/api' 
  : '/api';

// ===== SAVAT (CART) FUNKSIYALARI =====

/**
 * Savatni localStorage dan olish
 * @returns {Array} - Savat mahsulotlari
 */
function getCart() {
  const cart = localStorage.getItem('beautyCart');
  return cart ? JSON.parse(cart) : [];
}

/**
 * Savatni localStorage ga saqlash
 * @param {Array} cart - Savat mahsulotlari
 */
function saveCart(cart) {
  localStorage.setItem('beautyCart', JSON.stringify(cart));
  updateCartCount();
}

/**
 * Mahsulotni savatga qo'shish
 * @param {Object} item - Mahsulot ma'lumotlari
 */
function addToCart(item) {
  const cart = getCart();
  
  // Tekshirish: mahsulot allaqachon savatda bormi
  const existingIndex = cart.findIndex(i => i.id === item.id);
  
  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  
  saveCart(cart);
  showCartModal(item.name);
}

/**
 * Savat sonini yangilash (navbar da)
 */
function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountEl = document.getElementById('cart-count');
  
  if (cartCountEl) {
    cartCountEl.textContent = count;
    cartCountEl.style.display = count > 0 ? 'inline-block' : 'none';
  }
}

/**
 * Savatga qo'shildi modal oynasini ko'rsatish
 * @param {string} itemName - Mahsulot nomi
 */
function showCartModal(itemName) {
  // Modal yaratish
  const modalHtml = `
    <div class="modal fade" id="cartSuccessModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-body text-center py-5">
            <div class="mb-4">
              <i class="bi bi-check-circle-fill text-success" style="font-size: 4rem;"></i>
            </div>
            <h4 class="mb-3">Savatga qo'shildi!</h4>
            <p class="text-muted mb-4">"${itemName}" savatga muvaffaqiyatli qo'shildi</p>
            <div class="d-flex justify-content-center gap-3">
              <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">
                Xarid davom ettirish
              </button>
              <button type="button" class="btn btn-primary" onclick="openCartSidebar()" data-bs-dismiss="modal">
                <i class="bi bi-cart"></i> Savatni ko'rish
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Eski modalni o'chirish
  const oldModal = document.getElementById('cartSuccessModal');
  if (oldModal) oldModal.remove();
  
  // Yangi modalni qo'shish
  document.body.insertAdjacentHTML('beforeend', modalHtml);
  
  // Modalni ko'rsatish
  const modal = new bootstrap.Modal(document.getElementById('cartSuccessModal'));
  modal.show();
}

/**
 * Savat sidebar ni ochish
 */
function openCartSidebar() {
  const cart = getCart();
  let cartHtml = '';
  let total = 0;
  
  if (cart.length === 0) {
    cartHtml = '<p class="text-center text-muted py-5">Savat bo\'sh</p>';
  } else {
    cartHtml = '<div class="cart-items">';
    cart.forEach((item, index) => {
      total += item.price * item.quantity;
      cartHtml += `
        <div class="cart-item d-flex align-items-center mb-3 pb-3 border-bottom">
          <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
          <div class="ms-3 flex-grow-1">
            <h6 class="mb-1">${item.name}</h6>
            <p class="mb-0 text-muted small">${formatPrice(item.price)} so'm x ${item.quantity}</p>
          </div>
          <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${index})">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      `;
    });
    cartHtml += '</div>';
    cartHtml += `
      <div class="cart-total mt-4 pt-3 border-top">
        <div class="d-flex justify-content-between mb-3">
          <strong>Jami:</strong>
          <strong class="text-primary">${formatPrice(total)} so'm</strong>
        </div>
        <a href="contact.html" class="btn btn-primary w-100">
          <i class="bi bi-bag-check"></i> Buyurtma berish
        </a>
        <button class="btn btn-outline-danger w-100 mt-2" onclick="clearCart()">
          <i class="bi bi-trash"></i> Savatni tozalash
        </button>
      </div>
    `;
  }
  
  // Sidebar modal
  const sidebarHtml = `
    <div class="offcanvas offcanvas-end" tabindex="-1" id="cartSidebar">
      <div class="offcanvas-header">
        <h5 class="offcanvas-title"><i class="bi bi-cart3"></i> Savat</h5>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas"></button>
      </div>
      <div class="offcanvas-body">
        ${cartHtml}
      </div>
    </div>
  `;
  
  // Eski sidebar ni o'chirish
  const oldSidebar = document.getElementById('cartSidebar');
  if (oldSidebar) oldSidebar.remove();
  
  // Yangi sidebar qo'shish
  document.body.insertAdjacentHTML('beforeend', sidebarHtml);
  
  // Sidebar ni ochish
  const sidebar = new bootstrap.Offcanvas(document.getElementById('cartSidebar'));
  sidebar.show();
}

/**
 * Mahsulotni savatdan o'chirish
 * @param {number} index - Mahsulot indeksi
 */
function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  openCartSidebar(); // Savatni yangilash
}

/**
 * Savatni tozalash
 */
function clearCart() {
  localStorage.removeItem('beautyCart');
  updateCartCount();
  openCartSidebar(); // Savatni yangilash
}

/**
 * API dan ma'lumot olish
 * @param {string} endpoint - API endpoint
 * @returns {Promise} - API javobi
 */
async function fetchData(endpoint) {
  try {
    const response = await fetch(`${API_URL}${endpoint}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API xatosi:', error);
    return { success: false, data: [] };
  }
}

/**
 * API ga ma'lumot yuborish
 * @param {string} endpoint - API endpoint
 * @param {object} body - Yuborilayotgan ma'lumot
 * @returns {Promise} - API javobi
 */
async function postData(endpoint, body) {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API xatosi:', error);
    return { success: false, message: 'Server xatosi' };
  }
}

/**
 * Skidka foizini hisoblash
 * @param {number} oldPrice - Eski narx
 * @param {number} newPrice - Yangi narx
 * @returns {number} - Skidka foizi
 */
function calculateDiscount(oldPrice, newPrice) {
  if (!oldPrice || oldPrice <= newPrice) return 0;
  return Math.round(((oldPrice - newPrice) / oldPrice) * 100);
}

/**
 * Xizmatlarni yuklash va ko'rsatish
 */
async function loadServices() {
  const container = document.getElementById('services-container');
  if (!container) return;

  container.innerHTML = '<div class="spinner"><div class="spinner-border" role="status"></div></div>';

  const result = await fetchData('/services');
  
  if (result.success && result.data.length > 0) {
    // Kategoriyalar bo'yicha guruhlash
    const categories = {
      hair: { name: 'Soch Turmaklari', icon: '💇‍♀️', services: [] },
      makeup: { name: 'Make-up', icon: '💄', services: [] },
      nails: { name: 'Manikyur / Pedikyur', icon: '💅', services: [] }
    };

    result.data.forEach(service => {
      if (categories[service.category]) {
        categories[service.category].services.push(service);
      }
    });

    let html = '';
    
    Object.keys(categories).forEach(key => {
      const cat = categories[key];
      if (cat.services.length > 0) {
        html += `
          <div class="col-12 mb-5">
            <h3 class="mb-4">${cat.icon} ${cat.name}</h3>
            <div class="row g-4">
        `;
        
        cat.services.forEach(service => {
          const discount = calculateDiscount(service.oldPrice, service.price);
          const priceHtml = service.oldPrice && service.oldPrice > service.price
            ? `<p class="price">
                <span class="old-price">${formatPrice(service.oldPrice)} so'm</span>
                <span class="new-price">${formatPrice(service.price)} so'm</span>
                ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ''}
               </p>`
            : `<p class="price">${formatPrice(service.price)} so'm</p>`;
          
          html += `
            <div class="col-md-4 col-lg-3">
              <div class="service-card">
                ${discount > 0 ? '<div class="sale-ribbon">AKSIYA</div>' : ''}
                <div class="icon">${cat.icon}</div>
                <h5>${service.name}</h5>
                <p class="text-muted small">${service.description}</p>
                ${priceHtml}
              </div>
            </div>
          `;
        });
        
        html += '</div></div>';
      }
    });

    container.innerHTML = html;
  } else {
    container.innerHTML = '<p class="text-center text-muted">Xizmatlar topilmadi</p>';
  }
}

/**
 * Kelin ko'ylaklarini yuklash va ko'rsatish
 */
async function loadWeddingDresses() {
  const container = document.getElementById('dresses-container');
  if (!container) return;

  container.innerHTML = '<div class="spinner"><div class="spinner-border" role="status"></div></div>';

  const result = await fetchData('/wedding-dresses');
  
  if (result.success && result.data.length > 0) {
    let html = '<div class="row g-4">';
    
    result.data.forEach(dress => {
      // Rasm URL ni aniqlash
      let imageUrl;
      if (dress.image.startsWith('http')) {
        imageUrl = dress.image;
      } else if (dress.image.startsWith('/images')) {
        imageUrl = dress.image;
      } else {
        imageUrl = `/uploads/${dress.image}`;
      }
      
      const discount = calculateDiscount(dress.oldPrice, dress.price);
      const priceHtml = dress.oldPrice && dress.oldPrice > dress.price
        ? `<div class="price-wrapper">
            <span class="old-price">${formatPrice(dress.oldPrice)} so'm</span>
            <span class="new-price">${formatPrice(dress.price)} so'm</span>
           </div>`
        : `<p class="price">${formatPrice(dress.price)} so'm</p>`;
      
      html += `
        <div class="col-md-4">
          <div class="dress-card">
            ${discount > 0 ? `<div class="discount-label">-${discount}%</div>` : ''}
            <img src="${imageUrl}" alt="Kelin ko'ylagi" onerror="this.src='https://via.placeholder.com/400x500?text=Rasm+topilmadi'">
            <div class="card-body">
              ${priceHtml}
              <button class="btn btn-primary w-100 mt-2" data-dress-id="${dress._id}" data-dress-price="${dress.price}" data-dress-image="${imageUrl}">
                <i class="bi bi-cart-plus"></i> Buyurtma berish
              </button>
            </div>
          </div>
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
    
    // Tugmalarga event listener qo'shish
    container.querySelectorAll('button[data-dress-id]').forEach(btn => {
      btn.addEventListener('click', function() {
        const item = {
          id: this.dataset.dressId,
          name: 'Kelin ko\'ylagi',
          price: parseInt(this.dataset.dressPrice),
          image: this.dataset.dressImage
        };
        addToCart(item);
      });
    });
  } else {
    container.innerHTML = '<p class="text-center text-muted">Ko\'ylaklar topilmadi</p>';
  }
}

/**
 * Galereya rasmlarini yuklash va ko'rsatish
 */
async function loadGallery() {
  const container = document.getElementById('gallery-container');
  if (!container) return;

  container.innerHTML = '<div class="spinner"><div class="spinner-border" role="status"></div></div>';

  const result = await fetchData('/gallery');
  
  if (result.success && result.data.length > 0) {
    let html = '<div class="gallery-grid">';
    
    result.data.forEach(image => {
      // Rasm URL ni aniqlash (tashqi yoki lokal)
      const imageUrl = image.image.startsWith('http') 
        ? image.image 
        : `/uploads/${image.image}`;
      
      html += `
        <div class="gallery-item" onclick="openLightbox('${imageUrl}')">
          <img src="${imageUrl}" alt="${image.title}" onerror="this.src='https://via.placeholder.com/500x400?text=Rasm+topilmadi'">
          <div class="overlay">
            <h6 class="text-white mb-0">${image.title}</h6>
            <i class="bi bi-zoom-in"></i>
          </div>
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
  } else {
    container.innerHTML = '<p class="text-center text-muted">Rasmlar topilmadi</p>';
  }
}

/**
 * Lightbox ochish
 * @param {string} src - Rasm URL
 */
function openLightbox(src) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  
  if (lightbox && lightboxImg) {
    lightboxImg.src = src;
    lightbox.classList.add('active');
  }
}

/**
 * Lightbox yopish
 */
function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.classList.remove('active');
  }
}

/**
 * Aloqa formasini yuborish
 * @param {Event} e - Form event
 */
async function submitContactForm(e) {
  e.preventDefault();
  
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  
  // Loading holati
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Yuborilmoqda...';
  
  const formData = {
    name: form.name.value,
    email: form.email.value,
    phone: form.phone.value,
    message: form.message.value
  };
  
  const result = await postData('/contact', formData);
  
  submitBtn.disabled = false;
  submitBtn.innerHTML = originalText;
  
  if (result.success) {
    alert('Xabaringiz muvaffaqiyatli yuborildi!');
    form.reset();
  } else {
    alert(result.message || 'Xatolik yuz berdi');
  }
}

/**
 * Narxni formatlash
 * @param {number} price - Narx
 * @returns {string} - Formatlangan narx
 */
function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// Sahifa yuklanganda
document.addEventListener('DOMContentLoaded', () => {
  // Savat sonini yangilash
  updateCartCount();
  
  // Navbar ga savat tugmasini qo'shish
  addCartButton();
  
  // Logo double-click - admin panelga o'tish
  setupLogoDoubleClick();
  
  // Xizmatlar sahifasi
  if (document.getElementById('services-container')) {
    loadServices();
  }
  
  // Kelin ko'ylaklari sahifasi
  if (document.getElementById('dresses-container')) {
    loadWeddingDresses();
  }
  
  // Galereya sahifasi
  if (document.getElementById('gallery-container')) {
    loadGallery();
  }
  
  // Aloqa formasi
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', submitContactForm);
  }
  
  // Lightbox yopish
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('close-btn')) {
        closeLightbox();
      }
    });
  }
  
  // ESC tugmasi bilan lightbox yopish
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });
});

/**
 * Logo double-click bilan admin panelga o'tish
 */
function setupLogoDoubleClick() {
  const logo = document.querySelector('.navbar-brand');
  if (logo) {
    logo.addEventListener('dblclick', (e) => {
      e.preventDefault();
      window.location.href = '../admin/login.html';
    });
  }
}

/**
 * Navbar ga savat tugmasini qo'shish
 */
function addCartButton() {
  const navbar = document.querySelector('.navbar-nav');
  if (!navbar) return;
  
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const cartBtn = document.createElement('li');
  cartBtn.className = 'nav-item ms-2';
  cartBtn.innerHTML = `
    <a class="nav-link position-relative" href="#" onclick="openCartSidebar(); return false;">
      <i class="bi bi-cart3" style="font-size: 1.3rem;"></i>
      <span id="cart-count" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style="display: ${count > 0 ? 'inline-block' : 'none'};">
        ${count}
      </span>
    </a>
  `;
  
  navbar.appendChild(cartBtn);
}


// ===== DARK MODE =====

/**
 * Dark mode ni yoqish/o'chirish
 */
function toggleDarkMode() {
  document.documentElement.classList.toggle('dark-mode');
  const isDark = document.documentElement.classList.contains('dark-mode');
  localStorage.setItem('darkMode', isDark);
  updateDarkModeButton(isDark);
}

/**
 * Dark mode tugmasini yangilash
 */
function updateDarkModeButton(isDark) {
  const btn = document.getElementById('dark-mode-btn');
  if (btn) {
    btn.innerHTML = isDark ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-fill"></i>';
  }
}

/**
 * Dark mode tugmasini qo'shish
 */
function addDarkModeButton() {
  const btn = document.createElement('button');
  btn.id = 'dark-mode-btn';
  btn.className = 'dark-mode-toggle';
  btn.onclick = toggleDarkMode;
  
  const isDark = localStorage.getItem('darkMode') === 'true';
  if (isDark) {
    document.documentElement.classList.add('dark-mode');
  }
  btn.innerHTML = isDark ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-fill"></i>';
  
  document.body.appendChild(btn);
}

/**
 * Social tugmalarni qo'shish (WhatsApp/Telegram)
 */
function addSocialButtons() {
  // Agar booking sahifasida bo'lsa, qo'shmaslik (allaqachon HTML da bor)
  if (document.querySelector('.social-buttons')) return;
  
  const socialHtml = `
    <div class="social-buttons">
      <a href="https://wa.me/998901234567" target="_blank" class="whatsapp-btn" title="WhatsApp">
        <i class="bi bi-whatsapp"></i>
      </a>
      <a href="https://t.me/beautysalon_uz" target="_blank" class="telegram-btn" title="Telegram">
        <i class="bi bi-telegram"></i>
      </a>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', socialHtml);
}

// Dark mode va social buttons ni qo'shish
document.addEventListener('DOMContentLoaded', () => {
  addDarkModeButton();
  addSocialButtons();
});
