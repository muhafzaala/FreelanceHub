// ─── App State ────────────────────────────────────────────
const state = {
  allServices: [],
  filtered: [],
  searchQuery: '',
  filterCategory: '',
  filterMaxPrice: '',
  filterMinRating: '',
  sortBy: '',
  selectedService: null,
  pendingAction: null,
};

// ─── Service Card Renderer ────────────────────────────────
function renderServiceCard(service) {
  const imgClass = getImageClass(service.category);
  const emoji = getCategoryEmoji(service.category);
  return `
    <div class="service-card" 
         draggable="true"
         data-id="${service.id}"
         ondragstart="handleDragStart(event, ${service.id})">
      <div class="card-image ${imgClass}">
        <span style="position:relative;z-index:1">${emoji}</span>
      </div>
      <div class="card-body">
        <span class="card-category">${service.category}</span>
        <div class="card-title">${service.title}</div>
        <div class="card-seller">by <strong>${service.seller}</strong></div>
        <div class="card-footer">
          <div class="card-rating">
            ${renderStars(service.rating)}
            <span>${service.rating}</span>
            <span style="color:var(--text-muted)">(${service.reviews})</span>
          </div>
          <div class="card-price">$${service.price}<span>/project</span></div>
        </div>
        <div class="card-delivery">🕐 Delivered in ${service.deliveryDays} days</div>
        <div class="card-actions">
          <button class="btn btn-save btn-sm" onclick="handleSave(${service.id})">♡ Save</button>
          <button class="btn btn-primary btn-sm" onclick="openServiceModal(${service.id})">Details</button>
          <button class="btn btn-hire btn-sm" onclick="handleHire(${service.id})">Hire</button>
        </div>
      </div>
    </div>
  `;
}

// ─── Services Grid ────────────────────────────────────────
function renderServicesGrid() {
  const grid = document.getElementById('services-grid');
  const count = document.getElementById('results-count');
  if (!grid) return;

  if (state.filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">🔍</div>
        <div class="empty-text">No services match your filters.</div>
      </div>`;
  } else {
    grid.innerHTML = state.filtered.map(renderServiceCard).join('');
  }
  if (count) count.textContent = `${state.filtered.length} service${state.filtered.length !== 1 ? 's' : ''} found`;
}

// ─── Filter & Sort Logic ──────────────────────────────────
function applyFilters() {
  let results = [...state.allServices];

  // Search
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    results = results.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.seller.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q)
    );
  }

  // Category
  if (state.filterCategory) {
    results = results.filter(s => s.category === state.filterCategory);
  }

  // Max price
  if (state.filterMaxPrice) {
    results = results.filter(s => s.price <= parseInt(state.filterMaxPrice));
  }

  // Min rating
  if (state.filterMinRating) {
    results = results.filter(s => s.rating >= parseFloat(state.filterMinRating));
  }

  // Sort
  if (state.sortBy === 'price-asc') results.sort((a, b) => a.price - b.price);
  else if (state.sortBy === 'price-desc') results.sort((a, b) => b.price - a.price);
  else if (state.sortBy === 'rating-desc') results.sort((a, b) => b.rating - a.rating);
  else if (state.sortBy === 'rating-asc') results.sort((a, b) => a.rating - b.rating);

  state.filtered = results;
  renderServicesGrid();
}

// ─── Populate Category Filter ─────────────────────────────
function populateCategoryFilter() {
  const sel = document.getElementById('filter-category');
  if (!sel) return;
  const cats = [...new Set(state.allServices.map(s => s.category))].sort();
  sel.innerHTML = '<option value="">All Categories</option>' +
    cats.map(c => `<option value="${c}">${c}</option>`).join('');
}

// ─── Load Services ────────────────────────────────────────
async function loadServices() {
  const grid = document.getElementById('services-grid');
  if (grid) grid.innerHTML = '<div class="loading"><div class="spinner"></div> Loading services…</div>';

  try {
    const data = await API.getServices();
    state.allServices = data.data;
    state.filtered = [...state.allServices];
    populateCategoryFilter();
    renderServicesGrid();
    renderHomeCategories();
  } catch (err) {
    if (grid) grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">⚠️</div><div class="empty-text">Failed to load services. Is the server running?</div></div>`;
  }
}

// ─── Home Page Categories ─────────────────────────────────
function renderHomeCategories() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;
  const cats = [...new Set(state.allServices.map(s => s.category))];
  grid.innerHTML = cats.map(c => `
    <div class="cat-card" onclick="goToCategory('${c}')">
      <div class="cat-icon">${getCategoryEmoji(c)}</div>
      <div class="cat-name">${c}</div>
    </div>
  `).join('');
}

function goToCategory(cat) {
  state.filterCategory = cat;
  document.getElementById('filter-category').value = cat;
  applyFilters();
  navigate('services-page');
}

// ─── Service Detail Modal ─────────────────────────────────
async function openServiceModal(id) {
  try {
    const data = await API.getService(id);
    const s = data.data;
    state.selectedService = s;

    document.getElementById('modal-category').textContent = s.category;
    document.getElementById('modal-title').textContent = s.title;
    document.getElementById('modal-desc').textContent = s.description;
    document.getElementById('modal-seller').textContent = s.seller;
    document.getElementById('modal-price').textContent = `$${s.price}`;
    document.getElementById('modal-rating').textContent = `${s.rating} ★ (${s.reviews} reviews)`;
    document.getElementById('modal-delivery').textContent = `${s.deliveryDays} days`;
    document.getElementById('modal-tags').innerHTML = s.tags.map(t => `<span class="tag">${t}</span>`).join('');

    openModal('service-modal');
  } catch (err) {
    showToast('Failed to load service details.', 'error');
  }
}

// ─── Save Service ─────────────────────────────────────────
async function handleSave(id) {
  try {
    await API.saveService(id);
    showToast('Service saved to your list! ♡');
    refreshDashboard();
  } catch (err) {
    showToast(err.message || 'Failed to save service.', 'error');
  }
}

// ─── Hire Service ─────────────────────────────────────────
function handleHire(id) {
  const service = state.allServices.find(s => s.id === id);
  if (!service) return;
  state.pendingAction = { type: 'hire', id };
  document.getElementById('confirm-title').textContent = service.title;
  document.getElementById('confirm-price').textContent = `$${service.price}`;
  openModal('confirm-modal');
}

async function confirmHire() {
  if (!state.pendingAction) return;
  closeModal('confirm-modal');
  try {
    await API.hireService(state.pendingAction.id);
    showToast('Service hired! Check your dashboard. 🎉', 'hire');
    state.pendingAction = null;
    refreshDashboard();
  } catch (err) {
    showToast(err.message || 'Failed to hire service.', 'error');
  }
}

// ─── Dashboard ────────────────────────────────────────────
async function refreshDashboard() {
  try {
    const [savedData, hiredData] = await Promise.all([API.getSaved(), API.getHired()]);
    const saved = savedData.data;
    const hired = hiredData.data;

    // Stats
    document.getElementById('dash-saved-count').textContent = saved.length;
    document.getElementById('dash-hired-count').textContent = hired.length;
    const total = hired.reduce((sum, s) => sum + s.price, 0);
    document.getElementById('dash-total-spend').textContent = `$${total}`;

    // Badge counts
    document.getElementById('saved-badge').textContent = saved.length;
    document.getElementById('hired-badge').textContent = hired.length;

    // Saved list
    const savedList = document.getElementById('saved-list');
    if (saved.length === 0) {
      savedList.innerHTML = `<div class="empty-state"><div class="empty-icon">♡</div><div class="empty-text">No saved services yet.</div></div>`;
    } else {
      savedList.innerHTML = saved.map(s => `
        <div class="dash-item">
          <div class="dash-item-info">
            <div class="dash-item-title">${s.title}</div>
            <div class="dash-item-meta">${s.category} · by ${s.seller}</div>
          </div>
          <div style="display:flex;align-items:center;gap:0.75rem">
            <div class="dash-item-price">$${s.price}</div>
            <button class="btn btn-hire btn-sm" onclick="handleHire(${s.id})">Hire</button>
          </div>
        </div>
      `).join('');
    }

    // Hired list
    const hiredList = document.getElementById('hired-list');
    if (hired.length === 0) {
      hiredList.innerHTML = `<div class="empty-state"><div class="empty-icon">💼</div><div class="empty-text">No hired services yet.</div></div>`;
    } else {
      hiredList.innerHTML = hired.map(s => `
        <div class="dash-item">
          <div class="dash-item-info">
            <div class="dash-item-title">${s.title}</div>
            <div class="dash-item-meta">${s.category} · by ${s.seller} · Hired ${new Date(s.hiredAt).toLocaleDateString()}</div>
          </div>
          <div style="display:flex;align-items:center;gap:0.75rem">
            <div class="dash-item-price">$${s.price}</div>
            <span class="status-badge">${s.status}</span>
          </div>
        </div>
      `).join('');
    }
  } catch (err) {
    console.error('Dashboard refresh failed:', err);
  }
}

// ─── Drag and Drop ────────────────────────────────────────
function handleDragStart(e, id) {
  e.dataTransfer.setData('text/plain', id);
  e.dataTransfer.effectAllowed = 'move';
}

function setupDropZones() {
  const saveZone = document.getElementById('drop-save');
  const hireZone = document.getElementById('drop-hire');

  [saveZone, hireZone].forEach((zone, idx) => {
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('drag-over');
    });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('drag-over');
      const id = parseInt(e.dataTransfer.getData('text/plain'));
      if (isNaN(id)) return;
      if (idx === 0) handleSave(id);
      else handleHire(id);
    });
  });
}

// ─── Event Listeners ──────────────────────────────────────
function setupEventListeners() {
  // Nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const page = link.dataset.page;
      navigate(page);
      if (page === 'dashboard-page') refreshDashboard();
    });
  });

  // Search
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim();
      applyFilters();
    });
  }

  // Filters
  const filterCat = document.getElementById('filter-category');
  if (filterCat) filterCat.addEventListener('change', (e) => { state.filterCategory = e.target.value; applyFilters(); });

  const filterPrice = document.getElementById('filter-price');
  if (filterPrice) filterPrice.addEventListener('change', (e) => { state.filterMaxPrice = e.target.value; applyFilters(); });

  const filterRating = document.getElementById('filter-rating');
  if (filterRating) filterRating.addEventListener('change', (e) => { state.filterMinRating = e.target.value; applyFilters(); });

  const sortSelect = document.getElementById('sort-by');
  if (sortSelect) sortSelect.addEventListener('change', (e) => { state.sortBy = e.target.value; applyFilters(); });

  // Modal: service detail save/hire buttons
  document.getElementById('modal-save-btn').addEventListener('click', () => {
    if (state.selectedService) {
      handleSave(state.selectedService.id);
      closeModal('service-modal');
    }
  });
  document.getElementById('modal-hire-btn').addEventListener('click', () => {
    if (state.selectedService) {
      closeModal('service-modal');
      handleHire(state.selectedService.id);
    }
  });

  // Confirm modal
  document.getElementById('confirm-yes-btn').addEventListener('click', confirmHire);
  document.getElementById('confirm-no-btn').addEventListener('click', () => {
    closeModal('confirm-modal');
    state.pendingAction = null;
  });

  // Hero CTA
  document.getElementById('hero-browse-btn')?.addEventListener('click', () => navigate('services-page'));
  document.getElementById('hero-dashboard-btn')?.addEventListener('click', () => { navigate('dashboard-page'); refreshDashboard(); });
}

// ─── Init ─────────────────────────────────────────────────
async function init() {
  setupEventListeners();
  setupDropZones();
  await loadServices();
}

document.addEventListener('DOMContentLoaded', init);
