// Booking va Reviews JavaScript
// main.js dagi API_URL, fetchData, postData, formatPrice funksiyalaridan foydalanadi

// Tanlangan ko'ylak
let selectedDressData = null;

// Kelin ko'ylaklarini yuklash
async function loadDressesForBooking() {
  const container = document.getElementById('dresses-grid');
  if (!container) return;
  
  container.innerHTML = '<div class="col-12 text-center py-3"><div class="spinner-border text-primary"></div></div>';
  
  const result = await fetchData('/wedding-dresses');
  
  if (result.success && result.data.length > 0) {
    container.innerHTML = result.data.map(dress => {
      let imageUrl;
      if (dress.image.startsWith('http')) {
        imageUrl = dress.image;
      } else if (dress.image.startsWith('/images')) {
        imageUrl = dress.image;
      } else {
        imageUrl = `/uploads/${dress.image}`;
      }
      
      return `
        <div class="col-4 col-md-3">
          <div class="dress-select-card" data-dress-id="${dress._id}" data-dress-price="${dress.price}" onclick="selectDress(this, '${dress._id}', ${dress.price})">
            <img src="${imageUrl}" alt="Kelin ko'ylagi" onerror="this.src='https://via.placeholder.com/150x200?text=Rasm'">
            <div class="dress-price">${formatPrice(dress.price)} so'm</div>
            <div class="dress-check"><i class="bi bi-check-circle-fill"></i></div>
          </div>
        </div>
      `;
    }).join('');
  } else {
    container.innerHTML = '<div class="col-12"><p class="text-muted text-center">Ko\'ylaklar topilmadi</p></div>';
  }
}

// Ko'ylakni tanlash
function selectDress(element, dressId, price) {
  document.querySelectorAll('.dress-select-card').forEach(card => {
    card.classList.remove('selected');
  });
  element.classList.add('selected');
  document.getElementById('selected-dress').value = dressId;
  selectedDressData = { id: dressId, price: price };
}

// Xizmat tanlaganda
function onServiceChange() {
  const serviceSelect = document.getElementById('service-select');
  const dressSection = document.getElementById('dress-selection');
  
  if (!serviceSelect || !dressSection) return;
  
  const selectedService = serviceSelect.value;
  
  if (selectedService === 'Kelin ko\'ylagi ijarasi' || selectedService === 'To\'liq kelin paketi') {
    dressSection.style.display = 'block';
    loadDressesForBooking();
  } else {
    dressSection.style.display = 'none';
    selectedDressData = null;
    const selectedDressInput = document.getElementById('selected-dress');
    if (selectedDressInput) selectedDressInput.value = '';
  }
}

// Bron qilish formasi
async function submitBooking(e) {
  e.preventDefault();
  
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  
  // Validatsiya
  const serviceSelect = document.getElementById('service-select');
  const selectedService = serviceSelect.value;
  
  if ((selectedService === 'Kelin ko\'ylagi ijarasi' || selectedService === 'To\'liq kelin paketi') && !selectedDressData) {
    alert('Iltimos, kelin ko\'ylagini tanlang!');
    return;
  }
  
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Yuborilmoqda...';
  
  let noteText = form.note.value || '';
  
  if (selectedDressData) {
    noteText += `\nTanlangan ko'ylak narxi: ${formatPrice(selectedDressData.price)} so'm`;
  }
  
  const formData = {
    name: form.name.value.trim(),
    phone: form.phone.value.trim(),
    service: form.service.value,
    date: form.date.value,
    time: form.time.value,
    note: noteText.trim()
  };
  
  console.log('Yuborilayotgan ma\'lumot:', formData);
  
  try {
    const result = await postData('/bookings', formData);
    console.log('Server javobi:', result);
    
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
    
    if (result.success) {
      showBookingSuccessModal();
      form.reset();
      const dressSection = document.getElementById('dress-selection');
      if (dressSection) dressSection.style.display = 'none';
      selectedDressData = null;
    } else {
      alert(result.message || 'Xatolik yuz berdi. Qaytadan urinib ko\'ring.');
    }
  } catch (error) {
    console.error('Xatolik:', error);
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
    alert('Server bilan bog\'lanishda xatolik. Qaytadan urinib ko\'ring.');
  }
}

// Success modal
function showBookingSuccessModal() {
  const modalHtml = `
    <div class="modal fade" id="bookingSuccessModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-body text-center py-5">
            <div class="mb-4">
              <i class="bi bi-check-circle-fill text-success" style="font-size: 4rem;"></i>
            </div>
            <h4 class="mb-3">Bron qilindi!</h4>
            <p class="text-muted mb-4">Sizning bronigiz qabul qilindi. Tez orada siz bilan bog'lanamiz.</p>
            <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Yaxshi</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  const oldModal = document.getElementById('bookingSuccessModal');
  if (oldModal) oldModal.remove();
  
  document.body.insertAdjacentHTML('beforeend', modalHtml);
  const modal = new bootstrap.Modal(document.getElementById('bookingSuccessModal'));
  modal.show();
}

// Izohlarni yuklash
async function loadReviews() {
  const container = document.getElementById('reviews-container');
  if (!container) return;
  
  const result = await fetchData('/reviews');
  
  if (result.success && result.data.length > 0) {
    container.innerHTML = result.data.map(review => `
      <div class="col-md-4">
        <div class="review-card">
          <div class="rating">
            ${getStars(review.rating)}
          </div>
          <p class="comment">"${review.comment}"</p>
          <div class="author">
            <strong>${review.name}</strong>
            <small class="text-muted">${new Date(review.createdAt).toLocaleDateString('uz-UZ')}</small>
          </div>
        </div>
      </div>
    `).join('');
  } else {
    container.innerHTML = '<p class="text-center text-muted col-12">Hali izohlar yo\'q</p>';
  }
}

// Yulduzlar
function getStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += `<i class="bi bi-star${i <= rating ? '-fill' : ''} text-warning"></i>`;
  }
  return stars;
}

// Izoh yuborish
async function submitReview(e) {
  e.preventDefault();
  
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Yuborilmoqda...';
  
  const formData = {
    name: form.name.value.trim(),
    rating: parseInt(form.rating.value) || 5,
    comment: form.comment.value.trim()
  };
  
  const result = await postData('/reviews', formData);
  
  submitBtn.disabled = false;
  submitBtn.innerHTML = originalText;
  
  if (result.success) {
    alert('Izohingiz qabul qilindi. Rahmat!');
    form.reset();
    resetRatingStars();
    loadReviews();
  } else {
    alert(result.message || 'Xatolik yuz berdi');
  }
}

// Reyting yulduzlari
function initRatingStars() {
  const stars = document.querySelectorAll('.rating-input i');
  const ratingInput = document.querySelector('input[name="rating"]');
  
  if (!stars.length || !ratingInput) return;
  
  stars.forEach(star => {
    star.addEventListener('click', () => {
      const rating = star.dataset.rating;
      ratingInput.value = rating;
      
      stars.forEach((s, index) => {
        if (index < rating) {
          s.classList.remove('bi-star');
          s.classList.add('bi-star-fill', 'text-warning');
        } else {
          s.classList.remove('bi-star-fill', 'text-warning');
          s.classList.add('bi-star');
        }
      });
    });
  });
}

function resetRatingStars() {
  const stars = document.querySelectorAll('.rating-input i');
  stars.forEach(star => {
    star.classList.remove('bi-star-fill', 'text-warning');
    star.classList.add('bi-star');
  });
}

// Minimal sanani bugungi kunga o'rnatish
function setMinDate() {
  const dateInput = document.querySelector('input[name="date"]');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }
}

// Sahifa yuklanganda
document.addEventListener('DOMContentLoaded', () => {
  console.log('Booking.js yuklandi');
  
  loadReviews();
  initRatingStars();
  setMinDate();
  
  const serviceSelect = document.getElementById('service-select');
  if (serviceSelect) {
    serviceSelect.addEventListener('change', onServiceChange);
  }
  
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    console.log('Booking form topildi');
    bookingForm.addEventListener('submit', submitBooking);
  }
  
  const reviewForm = document.getElementById('review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', submitReview);
  }
});
