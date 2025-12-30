// Admin Panel JavaScript

// API URL - production yoki localhost
const API_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:5000/api' 
  : '/api';

// Token olish
function getToken() {
  return localStorage.getItem('adminToken');
}

// Token saqlash
function setToken(token) {
  localStorage.setItem('adminToken', token);
}

// Token o'chirish
function removeToken() {
  localStorage.removeItem('adminToken');
}

// Auth tekshirish
function checkAuth() {
  const token = getToken();
  if (!token && !window.location.href.includes('login.html')) {
    window.location.href = 'login.html';
  }
}

// Logout
function logout() {
  removeToken();
  window.location.href = 'login.html';
}

// API so'rov yuborish (GET)
async function fetchAPI(endpoint) {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        'Authorization': `Bearer ${getToken()}`
      }
    });
    return await response.json();
  } catch (error) {
    console.error('API xatosi:', error);
    return { success: false, data: [] };
  }
}

// API so'rov yuborish (POST/PUT/DELETE)
async function sendAPI(endpoint, method, body = null, isFormData = false) {
  try {
    const headers = {
      'Authorization': `Bearer ${getToken()}`
    };
    
    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    }
    
    const options = {
      method,
      headers
    };
    
    if (body) {
      options.body = isFormData ? body : JSON.stringify(body);
    }
    
    const response = await fetch(`${API_URL}${endpoint}`, options);
    return await response.json();
  } catch (error) {
    console.error('API xatosi:', error);
    return { success: false, message: 'Server xatosi' };
  }
}

// Login
async function login(e) {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const errorDiv = document.getElementById('login-error');
  
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    
    const data = await response.json();
    
    if (data.success) {
      setToken(data.data.token);
      window.location.href = 'dashboard.html';
    } else {
      errorDiv.textContent = data.message;
      errorDiv.style.display = 'block';
    }
  } catch (error) {
    errorDiv.textContent = 'Server xatosi';
    errorDiv.style.display = 'block';
  }
}

// Narxni formatlash
function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// Kategoriya badge
function getCategoryBadge(category) {
  const badges = {
    hair: '<span class="badge badge-hair">Soch</span>',
    makeup: '<span class="badge badge-makeup">Make-up</span>',
    nails: '<span class="badge badge-nails">Tirnoq</span>'
  };
  return badges[category] || category;
}

// ===== XIZMATLAR =====

// Xizmatlarni yuklash
async function loadServices() {
  const tbody = document.getElementById('services-tbody');
  if (!tbody) return;
  
  tbody.innerHTML = '<tr><td colspan="6" class="text-center">Yuklanmoqda...</td></tr>';
  
  const result = await fetchAPI('/services');
  
  if (result.success && result.data.length > 0) {
    tbody.innerHTML = result.data.map(service => `
      <tr>
        <td>${service.name}</td>
        <td>${getCategoryBadge(service.category)}</td>
        <td>${service.description.substring(0, 50)}...</td>
        <td>${formatPrice(service.price)} so'm</td>
        <td>
          <button class="btn btn-sm btn-edit" onclick="editService('${service._id}')">
            <i class="bi bi-pencil"></i>
          </button>
          <button class="btn btn-sm btn-delete" onclick="deleteService('${service._id}')">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');
  } else {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">Xizmatlar topilmadi</td></tr>';
  }
}

// Xizmat qo'shish
async function addService(e) {
  e.preventDefault();
  
  const form = e.target;
  const data = {
    name: form.name.value,
    category: form.category.value,
    description: form.description.value,
    price: parseInt(form.price.value)
  };
  
  const result = await sendAPI('/services', 'POST', data);
  
  if (result.success) {
    alert('Xizmat qo\'shildi!');
    form.reset();
    loadServices();
  } else {
    alert(result.message || 'Xatolik yuz berdi');
  }
}

// Xizmatni tahrirlash
async function editService(id) {
  const result = await fetchAPI(`/services/${id}`);
  
  if (result.success) {
    const service = result.data;
    document.getElementById('edit-id').value = service._id;
    document.getElementById('edit-name').value = service.name;
    document.getElementById('edit-category').value = service.category;
    document.getElementById('edit-description').value = service.description;
    document.getElementById('edit-price').value = service.price;
    
    new bootstrap.Modal(document.getElementById('editModal')).show();
  }
}

// Xizmatni yangilash
async function updateService(e) {
  e.preventDefault();
  
  const id = document.getElementById('edit-id').value;
  const data = {
    name: document.getElementById('edit-name').value,
    category: document.getElementById('edit-category').value,
    description: document.getElementById('edit-description').value,
    price: parseInt(document.getElementById('edit-price').value)
  };
  
  const result = await sendAPI(`/services/${id}`, 'PUT', data);
  
  if (result.success) {
    alert('Xizmat yangilandi!');
    bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
    loadServices();
  } else {
    alert(result.message || 'Xatolik yuz berdi');
  }
}

// Xizmatni o'chirish
async function deleteService(id) {
  if (!confirm('Rostdan ham o\'chirmoqchimisiz?')) return;
  
  const result = await sendAPI(`/services/${id}`, 'DELETE');
  
  if (result.success) {
    alert('Xizmat o\'chirildi!');
    loadServices();
  } else {
    alert(result.message || 'Xatolik yuz berdi');
  }
}

// ===== KELIN KO'YLAKLARI =====

// Ko'ylaklarni yuklash
async function loadDresses() {
  const tbody = document.getElementById('dresses-tbody');
  if (!tbody) return;
  
  tbody.innerHTML = '<tr><td colspan="5" class="text-center">Yuklanmoqda...</td></tr>';
  
  const result = await fetchAPI('/wedding-dresses');
  
  if (result.success && result.data.length > 0) {
    tbody.innerHTML = result.data.map(dress => `
      <tr>
        <td><img src="/uploads/${dress.image}" alt="${dress.name}"></td>
        <td>${dress.name}</td>
        <td>${dress.description || '-'}</td>
        <td>${formatPrice(dress.price)} so'm</td>
        <td>
          <button class="btn btn-sm btn-edit" onclick="editDress('${dress._id}')">
            <i class="bi bi-pencil"></i>
          </button>
          <button class="btn btn-sm btn-delete" onclick="deleteDress('${dress._id}')">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');
  } else {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center">Ko\'ylaklar topilmadi</td></tr>';
  }
}

// Ko'ylak qo'shish
async function addDress(e) {
  e.preventDefault();
  
  const form = e.target;
  const formData = new FormData();
  formData.append('name', form.name.value);
  formData.append('description', form.description.value);
  formData.append('price', form.price.value);
  formData.append('image', form.image.files[0]);
  
  const result = await sendAPI('/wedding-dresses', 'POST', formData, true);
  
  if (result.success) {
    alert('Ko\'ylak qo\'shildi!');
    form.reset();
    loadDresses();
  } else {
    alert(result.message || 'Xatolik yuz berdi');
  }
}

// Ko'ylakni tahrirlash
async function editDress(id) {
  const result = await fetchAPI(`/wedding-dresses/${id}`);
  
  if (result.success) {
    const dress = result.data;
    document.getElementById('edit-dress-id').value = dress._id;
    document.getElementById('edit-dress-name').value = dress.name;
    document.getElementById('edit-dress-description').value = dress.description || '';
    document.getElementById('edit-dress-price').value = dress.price;
    
    new bootstrap.Modal(document.getElementById('editDressModal')).show();
  }
}

// Ko'ylakni yangilash
async function updateDress(e) {
  e.preventDefault();
  
  const id = document.getElementById('edit-dress-id').value;
  const formData = new FormData();
  formData.append('name', document.getElementById('edit-dress-name').value);
  formData.append('description', document.getElementById('edit-dress-description').value);
  formData.append('price', document.getElementById('edit-dress-price').value);
  
  const imageFile = document.getElementById('edit-dress-image').files[0];
  if (imageFile) {
    formData.append('image', imageFile);
  }
  
  const result = await sendAPI(`/wedding-dresses/${id}`, 'PUT', formData, true);
  
  if (result.success) {
    alert('Ko\'ylak yangilandi!');
    bootstrap.Modal.getInstance(document.getElementById('editDressModal')).hide();
    loadDresses();
  } else {
    alert(result.message || 'Xatolik yuz berdi');
  }
}

// Ko'ylakni o'chirish
async function deleteDress(id) {
  if (!confirm('Rostdan ham o\'chirmoqchimisiz?')) return;
  
  const result = await sendAPI(`/wedding-dresses/${id}`, 'DELETE');
  
  if (result.success) {
    alert('Ko\'ylak o\'chirildi!');
    loadDresses();
  } else {
    alert(result.message || 'Xatolik yuz berdi');
  }
}

// ===== GALEREYA =====

// Galereya yuklash
async function loadGallery() {
  const container = document.getElementById('gallery-container');
  if (!container) return;
  
  container.innerHTML = '<p class="text-center">Yuklanmoqda...</p>';
  
  const result = await fetchAPI('/gallery');
  
  if (result.success && result.data.length > 0) {
    container.innerHTML = result.data.map(image => `
      <div class="col-md-3 mb-4">
        <div class="card">
          <img src="/uploads/${image.image}" class="card-img-top" style="height: 200px; object-fit: cover;">
          <div class="card-body text-center">
            <p class="card-text">${image.title}</p>
            <button class="btn btn-sm btn-delete" onclick="deleteGalleryImage('${image._id}')">
              <i class="bi bi-trash"></i> O'chirish
            </button>
          </div>
        </div>
      </div>
    `).join('');
  } else {
    container.innerHTML = '<p class="text-center">Rasmlar topilmadi</p>';
  }
}

// Galereya rasm qo'shish
async function addGalleryImage(e) {
  e.preventDefault();
  
  const form = e.target;
  const formData = new FormData();
  formData.append('title', form.title.value);
  formData.append('image', form.image.files[0]);
  
  const result = await sendAPI('/gallery', 'POST', formData, true);
  
  if (result.success) {
    alert('Rasm qo\'shildi!');
    form.reset();
    loadGallery();
  } else {
    alert(result.message || 'Xatolik yuz berdi');
  }
}

// Galereya rasmini o'chirish
async function deleteGalleryImage(id) {
  if (!confirm('Rostdan ham o\'chirmoqchimisiz?')) return;
  
  const result = await sendAPI(`/gallery/${id}`, 'DELETE');
  
  if (result.success) {
    alert('Rasm o\'chirildi!');
    loadGallery();
  } else {
    alert(result.message || 'Xatolik yuz berdi');
  }
}

// ===== DASHBOARD STATS =====

async function loadDashboardStats() {
  const servicesCount = document.getElementById('services-count');
  const dressesCount = document.getElementById('dresses-count');
  const galleryCount = document.getElementById('gallery-count');
  const contactsCount = document.getElementById('contacts-count');
  
  if (!servicesCount) return;
  
  const [services, dresses, gallery, contacts] = await Promise.all([
    fetchAPI('/services'),
    fetchAPI('/wedding-dresses'),
    fetchAPI('/gallery'),
    fetchAPI('/contact')
  ]);
  
  servicesCount.textContent = services.count || 0;
  dressesCount.textContent = dresses.count || 0;
  galleryCount.textContent = gallery.count || 0;
  contactsCount.textContent = contacts.count || 0;
}

// Sahifa yuklanganda
document.addEventListener('DOMContentLoaded', () => {
  // Login sahifasi emas bo'lsa auth tekshirish
  if (!window.location.href.includes('login.html')) {
    checkAuth();
  }
  
  // Login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', login);
  }
  
  // Dashboard
  if (document.getElementById('services-count')) {
    loadDashboardStats();
  }
  
  // Xizmatlar sahifasi
  if (document.getElementById('services-tbody')) {
    loadServices();
    document.getElementById('add-service-form')?.addEventListener('submit', addService);
    document.getElementById('edit-service-form')?.addEventListener('submit', updateService);
  }
  
  // Ko'ylaklar sahifasi
  if (document.getElementById('dresses-tbody')) {
    loadDresses();
    document.getElementById('add-dress-form')?.addEventListener('submit', addDress);
    document.getElementById('edit-dress-form')?.addEventListener('submit', updateDress);
  }
  
  // Galereya sahifasi
  if (document.getElementById('gallery-container')) {
    loadGallery();
    document.getElementById('add-gallery-form')?.addEventListener('submit', addGalleryImage);
  }
});
