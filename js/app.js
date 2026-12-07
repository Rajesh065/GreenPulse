/**
 * GreenPulse AI - Core Application Logic
 * Modern vanilla JS with ES modules style, state management, UI interactions
 * Domain: AI-powered Carbon Footprint Tracking & Sustainability Platform
 */

// ============== STATE ==============
const AppState = {
  theme: localStorage.getItem('gp-theme') || 'light',
  user: {
    name: 'Alex Rivera',
    email: 'alex@greenpulse.ai',
    company: 'EcoNova Labs',
    plan: 'Pro',
    carbonGoal: 2000, // kg CO2e / year
    currentFootprint: 1847,
    offsetsPurchased: 320,
    streak: 14
  },
  activities: [],
  offsets: [],
  notifications: []
};

// ============== THEME ==============
function initTheme() {
  document.documentElement.setAttribute('data-theme', AppState.theme);
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', toggleTheme);
    updateThemeIcon();
  }
}

function toggleTheme() {
  AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', AppState.theme);
  localStorage.setItem('gp-theme', AppState.theme);
  updateThemeIcon();
  showToast(`Switched to ${AppState.theme} mode`, 'info');
}

function updateThemeIcon() {
  const icon = document.querySelector('#theme-toggle .theme-icon');
  if (icon) {
    icon.innerHTML = AppState.theme === 'dark'
      ? '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>'
      : '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  }
}

// ============== NAVIGATION ==============
function initNav() {
  // Highlight active page
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .sidebar-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html') || (path === 'index.html' && href === './index.html')) {
      link.classList.add('active');
    }
  });

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    if (navLinks && navLinks.classList.contains('open') && !navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// ============== TOAST NOTIFICATIONS ==============
function showToast(message, type = 'info', duration = 3500) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = {
    success: '✓',
    error: '✕',
    info: 'ℹ'
  };
  toast.innerHTML = `
    <span style="font-weight:700;font-size:1.1rem">${icons[type] || 'ℹ'}</span>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ============== MODALS ==============
function openModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function initModals() {
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-modal');
      openModal(id);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-close-modal');
      closeModal(id);
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(o => {
        o.classList.remove('open');
        document.body.style.overflow = '';
      });
    }
  });
}

// ============== MOCK DATA GENERATORS ==============
const CATEGORIES = [
  { id: 'transport', name: 'Transport', icon: '🚗', factor: 0.21 }, // kg CO2 / km
  { id: 'energy', name: 'Energy', icon: '⚡', factor: 0.45 },
  { id: 'food', name: 'Food', icon: '🥗', factor: 2.5 },
  { id: 'waste', name: 'Waste', icon: '🗑️', factor: 0.5 },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', factor: 1.2 },
  { id: 'travel', name: 'Air Travel', icon: '✈️', factor: 0.255 }
];

const AI_TIPS = [
  "Switching to a plant-based meal 3 times a week can reduce your food-related emissions by up to 25%.",
  "Your electricity usage peaks on weekdays between 6-9 PM. Consider shifting high-power appliances to off-peak hours.",
  "Based on your commute data, switching 2 days to remote work would save approximately 180 kg CO2e annually.",
  "Public transport for your daily commute would cut transport emissions by 68% compared to solo driving.",
  "Your heating system is 15% less efficient than average. A smart thermostat could save 220 kg CO2e/year.",
  "Offsetting your remaining footprint with verified reforestation projects costs less than $12/month at current rates.",
  "LED lighting upgrades in your office could reduce lighting-related emissions by 75%.",
  "Your recent flight to Berlin generated 410 kg CO2e. Consider train for short-haul trips under 800km.",
  "AI analysis shows your shopping carbon intensity is 18% above peer average. Focus on durable goods.",
  "Installing a home EV charger and switching to an electric vehicle would reduce your transport footprint by ~70%.",
  "Your waste diversion rate is excellent at 62%. Aim for 75% to unlock the next achievement badge.",
  "Seasonal local produce in your region currently has 40% lower carbon intensity than imported alternatives.",
  "The AI model predicts a 12% rise in energy emissions next month due to colder forecasts. Preemptive efficiency actions recommended.",
  "Collaborating with your building management on shared renewable energy procurement could lower rates by 22%.",
  "Your carbon intensity per revenue (if business) ranks in the top 15% of similar-sized companies in the database."
];

const OFFSET_PROJECTS = [
  {
    id: 'op-1',
    title: 'Amazon Rainforest Conservation',
    location: 'Brazil',
    type: 'REDD+',
    pricePerTon: 18,
    verified: true,
    rating: 4.9,
    impact: 'Protects 12,000 hectares of primary forest and supports 40 indigenous families.',
    image: 'forest'
  },
  {
    id: 'op-2',
    title: 'Wind Farm Expansion - Gujarat',
    location: 'India',
    type: 'Renewable Energy',
    pricePerTon: 12,
    verified: true,
    rating: 4.7,
    impact: 'Adds 50 MW clean capacity, powering 35,000 homes annually.',
    image: 'wind'
  },
  {
    id: 'op-3',
    title: 'Mangrove Restoration Project',
    location: 'Indonesia',
    type: 'Blue Carbon',
    pricePerTon: 22,
    verified: true,
    rating: 4.8,
    impact: 'Restores coastal ecosystems, sequesters carbon, and protects communities from storms.',
    image: 'mangrove'
  },
  {
    id: 'op-4',
    title: 'Clean Cookstoves Initiative',
    location: 'Kenya',
    type: 'Community',
    pricePerTon: 9,
    verified: true,
    rating: 4.6,
    impact: 'Distributes efficient stoves, reducing deforestation and indoor air pollution for 8,000 households.',
    image: 'cookstove'
  },
  {
    id: 'op-5',
    title: 'Solar Microgrids - Rural Electrification',
    location: 'Nigeria',
    type: 'Renewable Energy',
    pricePerTon: 14,
    verified: true,
    rating: 4.5,
    impact: 'Brings reliable solar power to 15 off-grid villages, displacing diesel generators.',
    image: 'solar'
  },
  {
    id: 'op-6',
    title: 'Soil Carbon Sequestration Program',
    location: 'USA Midwest',
    type: 'Agriculture',
    pricePerTon: 16,
    verified: true,
    rating: 4.4,
    impact: 'Supports regenerative farming practices across 25,000 acres of cropland.',
    image: 'soil'
  }
];

function generateMockActivities(count = 24) {
  const activities = [];
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    const cat = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const amount = Math.round((Math.random() * 80 + 5) * 10) / 10;
    const co2 = Math.round(amount * cat.factor * 10) / 10;
    activities.push({
      id: `act-${i + 1}`,
      category: cat.id,
      categoryName: cat.name,
      icon: cat.icon,
      description: getActivityDescription(cat.id, amount),
      amount,
      unit: getUnit(cat.id),
      co2,
      date: new Date(now - i * 86400000 * (0.5 + Math.random())).toISOString(),
      source: Math.random() > 0.6 ? 'manual' : 'auto'
    });
  }
  return activities.sort((a, b) => new Date(b.date) - new Date(a.date));
}

function getActivityDescription(cat, amount) {
  const map = {
    transport: [`Drove ${amount} km`, `Commute ${amount} km`, `Taxi ride ${amount} km`],
    energy: [`Used ${amount} kWh`, `Home electricity ${amount} kWh`, `Office energy ${amount} kWh`],
    food: [`Meal with ${amount} kg CO2e`, `Groceries impact ${amount}`, `Restaurant visit`],
    waste: [`Disposed ${amount} kg`, `Recycling ${amount} kg diverted`],
    shopping: [`Purchased goods ~${amount} kg CO2e`, `Online order impact`],
    travel: [`Flight distance ${amount} km`, `Air travel segment`]
  };
  const opts = map[cat] || [`Activity ${amount}`];
  return opts[Math.floor(Math.random() * opts.length)];
}

function getUnit(cat) {
  const units = {
    transport: 'km',
    energy: 'kWh',
    food: 'meals',
    waste: 'kg',
    shopping: 'items',
    travel: 'km'
  };
  return units[cat] || 'units';
}

// ============== AI INSIGHT ENGINE (simulated) ==============
function getAIInsight() {
  return AI_TIPS[Math.floor(Math.random() * AI_TIPS.length)];
}

function getPersonalizedRecommendation(footprint, goal) {
  const ratio = footprint / goal;
  if (ratio > 1.2) {
    return {
      level: 'critical',
      title: 'Action Needed',
      message: `You are ${Math.round((ratio - 1) * 100)}% above your annual goal. Focus on transport and energy first — they typically account for 55-65% of individual footprints.`
    };
  } else if (ratio > 0.9) {
    return {
      level: 'warning',
      title: 'Approaching Limit',
      message: `You have used ${Math.round(ratio * 100)}% of your carbon budget. Small weekly reductions of 8-10 kg will keep you on track.`
    };
  } else {
    return {
      level: 'success',
      title: 'On Track',
      message: `Great progress! You are ${Math.round((1 - ratio) * 100)}% under your goal. Consider directing surplus budget toward high-quality offsets.`
    };
  }
}

// ============== DASHBOARD CHARTS (Chart.js) ==============
let emissionsChart = null;
let categoryChart = null;

function initDashboardCharts() {
  if (typeof Chart === 'undefined') return;

  // Emissions trend
  const ctx1 = document.getElementById('emissionsChart');
  if (ctx1) {
    const labels = [];
    const data = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      labels.push(d.toLocaleString('default', { month: 'short' }));
      data.push(Math.round(120 + Math.random() * 80 + (11 - i) * 3));
    }
    emissionsChart = new Chart(ctx1, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'kg CO₂e',
          data,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 3,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: false,
            grid: { color: 'rgba(148, 163, 184, 0.15)' },
            ticks: { color: '#94a3b8' }
          },
          x: {
            grid: { display: false },
            ticks: { color: '#94a3b8' }
          }
        }
      }
    });
  }

  // Category breakdown
  const ctx2 = document.getElementById('categoryChart');
  if (ctx2) {
    categoryChart = new Chart(ctx2, {
      type: 'doughnut',
      data: {
        labels: ['Transport', 'Energy', 'Food', 'Travel', 'Shopping', 'Waste'],
        datasets: [{
          data: [32, 28, 18, 12, 7, 3],
          backgroundColor: [
            '#10b981', '#0ea5e9', '#8b5cf6', '#f59e0b', '#ef4444', '#64748b'
          ],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#94a3b8', padding: 12, usePointStyle: true }
          }
        },
        cutout: '65%'
      }
    });
  }
}

// ============== TRACKING FORM ==============
function initTrackingForm() {
  const form = document.getElementById('track-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const category = form.category.value;
    const amount = parseFloat(form.amount.value);
    const note = form.note.value.trim();

    if (!category || isNaN(amount) || amount <= 0) {
      showToast('Please fill in valid category and amount', 'error');
      return;
    }

    const cat = CATEGORIES.find(c => c.id === category);
    const co2 = Math.round(amount * cat.factor * 10) / 10;

    const activity = {
      id: `act-${Date.now()}`,
      category,
      categoryName: cat.name,
      icon: cat.icon,
      description: note || getActivityDescription(category, amount),
      amount,
      unit: getUnit(category),
      co2,
      date: new Date().toISOString(),
      source: 'manual'
    };

    // Persist to localStorage for demo
    const stored = JSON.parse(localStorage.getItem('gp-activities') || '[]');
    stored.unshift(activity);
    localStorage.setItem('gp-activities', JSON.stringify(stored.slice(0, 100)));

    showToast(`Logged ${co2} kg CO₂e from ${cat.name}`, 'success');
    form.reset();

    // Update UI if on dashboard
    renderRecentActivities();
  });
}

function renderRecentActivities() {
  const container = document.getElementById('recent-activities');
  if (!container) return;

  let activities = JSON.parse(localStorage.getItem('gp-activities') || '[]');
  if (activities.length === 0) {
    activities = generateMockActivities(8);
  }

  container.innerHTML = activities.slice(0, 8).map(a => `
    <div class="activity-item">
      <div class="activity-icon">${a.icon}</div>
      <div style="flex:1">
        <div class="flex justify-between items-center">
          <span class="font-medium">${a.description}</span>
          <span class="font-semibold" style="color:var(--accent)">${a.co2} kg</span>
        </div>
        <div class="text-sm" style="color:var(--text-muted)">
          ${a.categoryName} · ${formatRelativeDate(a.date)} · ${a.source}
        </div>
      </div>
    </div>
  `).join('');
}

function formatRelativeDate(iso) {
  const d = new Date(iso);
  const now = new Date();
  const diff = Math.floor((now - d) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return `${diff} days ago`;
  return d.toLocaleDateString();
}

// ============== MARKETPLACE ==============
function renderMarketplace() {
  const container = document.getElementById('offset-grid');
  if (!container) return;

  container.innerHTML = OFFSET_PROJECTS.map(p => `
    <div class="offset-card">
      <div style="height:140px;background:linear-gradient(135deg,var(--accent-light),#0ea5e920);display:flex;align-items:center;justify-content:center;font-size:3rem">
        ${p.image === 'forest' ? '🌳' : p.image === 'wind' ? '💨' : p.image === 'mangrove' ? '🌿' : p.image === 'cookstove' ? '🔥' : p.image === 'solar' ? '☀️' : '🌾'}
      </div>
      <div class="content">
        <div class="flex justify-between items-center mb-2">
          <span class="badge badge-success">${p.type}</span>
          <span class="text-sm font-medium">★ ${p.rating}</span>
        </div>
        <h3 class="font-semibold mb-1" style="font-size:1.05rem">${p.title}</h3>
        <p class="text-sm mb-3" style="color:var(--text-muted)">${p.location}</p>
        <p class="text-sm mb-4">${p.impact}</p>
        <div class="flex justify-between items-center">
          <div>
            <span class="font-bold" style="color:var(--accent);font-size:1.25rem">$${p.pricePerTon}</span>
            <span class="text-sm" style="color:var(--text-muted)"> / ton</span>
          </div>
          <button class="btn btn-primary btn-sm" onclick="purchaseOffset('${p.id}')">Offset Now</button>
        </div>
      </div>
    </div>
  `).join('');
}

function purchaseOffset(id) {
  const project = OFFSET_PROJECTS.find(p => p.id === id);
  if (!project) return;
  openModal('purchase-modal');
  const modalBody = document.querySelector('#purchase-modal .modal-body');
  if (modalBody) {
    modalBody.innerHTML = `
      <p class="mb-4">You are about to purchase carbon offsets from:</p>
      <h4 class="font-semibold mb-2">${project.title}</h4>
      <p class="text-sm mb-4" style="color:var(--text-muted)">${project.location} · ${project.type}</p>
      <div class="form-group">
        <label class="form-label">Tons to offset</label>
        <input type="number" id="offset-tons" class="form-input" value="1" min="0.1" step="0.1">
      </div>
      <div class="flex justify-between items-center mt-4 p-3" style="background:var(--bg-tertiary);border-radius:0.5rem">
        <span>Estimated cost</span>
        <span class="font-bold" id="offset-cost">$${project.pricePerTon}</span>
      </div>
    `;
    const tonsInput = document.getElementById('offset-tons');
    const costEl = document.getElementById('offset-cost');
    tonsInput.addEventListener('input', () => {
      const tons = parseFloat(tonsInput.value) || 0;
      costEl.textContent = `$${(tons * project.pricePerTon).toFixed(2)}`;
    });
  }

  // Store current project for confirm
  window._currentOffset = project;
}

function confirmPurchase() {
  const project = window._currentOffset;
  if (!project) return;
  const tons = parseFloat(document.getElementById('offset-tons')?.value) || 1;
  const cost = (tons * project.pricePerTon).toFixed(2);
  closeModal('purchase-modal');
  showToast(`Successfully offset ${tons} ton(s) via ${project.title} for $${cost}`, 'success');
  AppState.user.offsetsPurchased += tons * 1000; // rough kg
}

// ============== INSIGHTS PAGE ==============
function renderInsights() {
  const tipEl = document.getElementById('ai-tip');
  if (tipEl) {
    tipEl.textContent = getAIInsight();
  }

  const rec = getPersonalizedRecommendation(AppState.user.currentFootprint, AppState.user.carbonGoal);
  const recEl = document.getElementById('ai-recommendation');
  if (recEl) {
    recEl.innerHTML = `
      <div class="ai-label">🤖 AI Recommendation · ${rec.level.toUpperCase()}</div>
      <h3 class="mb-2">${rec.title}</h3>
      <p>${rec.message}</p>
    `;
    recEl.className = 'ai-card';
  }

  // Progress toward goal
  const progress = Math.min(100, Math.round((AppState.user.currentFootprint / AppState.user.carbonGoal) * 100));
  const bar = document.getElementById('goal-progress');
  if (bar) {
    bar.style.width = `${progress}%`;
  }
  const progressText = document.getElementById('goal-progress-text');
  if (progressText) {
    progressText.textContent = `${AppState.user.currentFootprint} / ${AppState.user.carbonGoal} kg CO₂e (${progress}%)`;
  }
}

// ============== INIT ==============
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNav();
  initModals();
  initTrackingForm();
  renderRecentActivities();
  renderMarketplace();
  renderInsights();

  // Delay charts slightly for Chart.js load
  setTimeout(initDashboardCharts, 200);

  // Demo buttons
  document.querySelectorAll('[data-action="refresh-insight"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tipEl = document.getElementById('ai-tip');
      if (tipEl) {
        tipEl.style.opacity = '0.5';
        setTimeout(() => {
          tipEl.textContent = getAIInsight();
          tipEl.style.opacity = '1';
          showToast('New AI insight generated', 'success');
        }, 400);
      }
    });
  });
});

// Expose for inline onclick
window.purchaseOffset = purchaseOffset;
window.confirmPurchase = confirmPurchase;
window.openModal = openModal;
window.closeModal = closeModal;
window.showToast = showToast;
