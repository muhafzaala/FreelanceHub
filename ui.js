// ─── Toast Notifications ─────────────────────────────────
function showToast(message, type = 'default') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'hire' ? 'toast-hire' : type === 'error' ? 'toast-error' : ''}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ─── Modal System ─────────────────────────────────────────
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}
function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
  document.body.style.overflow = '';
}

// ─── Rating Stars ─────────────────────────────────────────
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < full; i++) stars += '★';
  if (half) stars += '☆';
  return `<span class="star">${stars}</span>`;
}

// ─── Image BG Classes ─────────────────────────────────────
function getImageClass(category) {
  const map = {
    'Web Development': 'img-web',
    'Design': 'img-design',
    'Data Science': 'img-data',
    'Mobile': 'img-mobile',
    'Marketing': 'img-marketing',
    'Writing': 'img-writing',
  };
  return map[category] || 'img-default';
}

function getCategoryEmoji(category) {
  const map = {
    'Web Development': '⚡',
    'Design': '🎨',
    'Data Science': '📊',
    'Mobile': '📱',
    'Marketing': '📣',
    'Writing': '✍️',
  };
  return map[category] || '💼';
}

// ─── Navigation ───────────────────────────────────────────
function navigate(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  const link = document.querySelector(`[data-page="${pageId}"]`);
  if (link) link.classList.add('active');
  window.scrollTo(0, 0);
}

// Close modals on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) closeAllModals();
});
// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllModals();
});
