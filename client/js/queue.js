// Navbat JavaScript

// Xizmatlarni yuklash
async function loadServicesForQueue() {
  const select = document.getElementById('service-select');
  if (!select) return;
  
  const result = await fetchData('/services');
  
  if (result.success && result.data.length > 0) {
    result.data.forEach(service => {
      const option = document.createElement('option');
      option.value = service.name;
      option.textContent = service.name;
      select.appendChild(option);
    });
  }
}

// Hozirgi holatni yuklash
async function loadCurrentStatus() {
  const result = await fetchData('/queue/current');
  
  if (result.success) {
    document.getElementById('current-serving').textContent = result.data.currentServing || '-';
    document.getElementById('waiting-count').textContent = result.data.waitingCount || 0;
  }
}

// Navbat ro'yxatini yuklash
async function loadQueueList() {
  const container = document.getElementById('queue-list');
  if (!container) return;
  
  const result = await fetchData('/queue/today');
  
  if (result.success && result.data.length > 0) {
    container.innerHTML = result.data.map(item => `
      <div class="queue-item ${item.status}">
        <div class="queue-number">${item.queueNumber}</div>
        <div class="queue-info">
          <div class="queue-name">${item.name}</div>
          <div class="queue-service">${item.service}</div>
        </div>
        <div class="queue-status-badge">
          ${getStatusBadge(item.status)}
        </div>
      </div>
    `).join('');
  } else {
    container.innerHTML = `
      <div class="text-center text-muted py-5">
        <i class="bi bi-inbox" style="font-size: 3rem;"></i>
        <p class="mt-3">Hozircha navbat yo'q</p>
      </div>
    `;
  }
}

function getStatusBadge(status) {
  const badges = {
    waiting: '<span class="badge bg-warning">Kutmoqda</span>',
    serving: '<span class="badge bg-success">Xizmat ko\'rsatilmoqda</span>',
    completed: '<span class="badge bg-secondary">Tugallandi</span>',
    cancelled: '<span class="badge bg-danger">Bekor qilindi</span>'
  };
  return badges[status] || status;
}

// Navbatga yozilish
async function submitQueue(e) {
  e.preventDefault();
  
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Yuklanmoqda...';
  
  const formData = {
    name: form.name.value,
    phone: form.phone.value,
    service: form.service.value
  };
  
  const result = await postData('/queue', formData);
  
  submitBtn.disabled = false;
  submitBtn.innerHTML = originalText;
  
  if (result.success) {
    // Modal ko'rsatish
    document.getElementById('my-queue-number').textContent = result.data.queueNumber;
    document.getElementById('wait-time-text').textContent = `Taxminiy kutish vaqti: ${result.data.estimatedWait} daqiqa`;
    
    const modal = new bootstrap.Modal(document.getElementById('myQueueModal'));
    modal.show();
    
    form.reset();
    loadQueueList();
    loadCurrentStatus();
  } else {
    alert(result.message || 'Xatolik yuz berdi');
  }
}

// Sahifa yuklanganda
document.addEventListener('DOMContentLoaded', () => {
  loadServicesForQueue();
  loadCurrentStatus();
  loadQueueList();
  
  const queueForm = document.getElementById('queue-form');
  if (queueForm) {
    queueForm.addEventListener('submit', submitQueue);
  }
  
  // Har 10 sekundda yangilash
  setInterval(() => {
    loadCurrentStatus();
    loadQueueList();
  }, 10000);
});
