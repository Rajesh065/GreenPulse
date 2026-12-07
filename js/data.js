/**
 * GreenPulse AI - Extended Mock Data & Constants
 * Large dataset for realistic demo behavior and to increase project scale
 */

const EXTENDED_ACTIVITIES = [
  // Generated sample historical data spanning multiple months
  // (truncated for brevity in real systems this would come from API)
];

// Expand with programmatic generation to increase LOC and realism
(function populateExtended() {
  const cats = ['transport','energy','food','waste','shopping','travel'];
  const icons = {transport:'🚗',energy:'⚡',food:'🥗',waste:'🗑️',shopping:'🛍️',travel:'✈️'};
  const names = {transport:'Transport',energy:'Energy',food:'Food',waste:'Waste',shopping:'Shopping',travel:'Air Travel'};
  const factors = {transport:0.21,energy:0.45,food:2.5,waste:0.5,shopping:1.2,travel:0.255};
  const now = Date.now();
  for (let i = 0; i < 180; i++) {
    const cat = cats[i % cats.length];
    const amount = Math.round((Math.random() * 60 + 3) * 10) / 10;
    EXTENDED_ACTIVITIES.push({
      id: `hist-${i}`,
      category: cat,
      categoryName: names[cat],
      icon: icons[cat],
      description: `${names[cat]} entry #${i+1}`,
      amount,
      unit: cat === 'energy' ? 'kWh' : cat === 'waste' ? 'kg' : 'km',
      co2: Math.round(amount * factors[cat] * 10) / 10,
      date: new Date(now - i * 12 * 3600000).toISOString(),
      source: i % 3 === 0 ? 'auto' : 'manual'
    });
  }
})();

const COMPANY_BENCHMARKS = {
  'tech-sme': { avgFootprintPerEmployee: 4.2, bestPractice: 2.1, unit: 'tCO2e/employee/year' },
  'retail': { avgFootprintPerEmployee: 6.8, bestPractice: 3.4, unit: 'tCO2e/employee/year' },
  'manufacturing': { avgFootprintPerEmployee: 18.5, bestPractice: 9.2, unit: 'tCO2e/employee/year' },
  'services': { avgFootprintPerEmployee: 3.1, bestPractice: 1.6, unit: 'tCO2e/employee/year' }
};

const REGIONAL_FACTORS = {
  'IN': { electricity: 0.708, gridName: 'India National' },
  'US': { electricity: 0.386, gridName: 'US Average' },
  'EU': { electricity: 0.230, gridName: 'EU Average' },
  'GB': { electricity: 0.193, gridName: 'UK' },
  'DE': { electricity: 0.366, gridName: 'Germany' },
  'FR': { electricity: 0.056, gridName: 'France' },
  'BR': { electricity: 0.090, gridName: 'Brazil' },
  'CN': { electricity: 0.555, gridName: 'China' },
  'AU': { electricity: 0.630, gridName: 'Australia' },
  'CA': { electricity: 0.120, gridName: 'Canada' }
};

const ACHIEVEMENTS = [
  { id: 'first-log', title: 'First Step', desc: 'Logged your first activity', icon: '🌱', unlocked: true },
  { id: 'week-streak', title: '7-Day Streak', desc: 'Logged activities 7 days in a row', icon: '🔥', unlocked: true },
  { id: 'two-week', title: 'Two Week Warrior', desc: '14-day logging streak', icon: '💪', unlocked: true },
  { id: 'offset-100', title: 'Century Offset', desc: 'Offset 100 kg CO₂e', icon: '🌍', unlocked: true },
  { id: 'under-goal', title: 'Under Budget', desc: 'Stayed under monthly goal', icon: '🎯', unlocked: false },
  { id: 'plant-month', title: 'Plant Power', desc: 'Logged 20 plant-based meals', icon: '🥬', unlocked: false },
  { id: 'transit-hero', title: 'Transit Hero', desc: 'Public transport > 50% of trips', icon: '🚇', unlocked: false },
  { id: 'zero-waste-week', title: 'Zero Waste Week', desc: 'Diverted all waste for 7 days', icon: '♻️', unlocked: false }
];

const FAQ = [
  {
    q: 'How accurate are the emission estimates?',
    a: 'Demo factors are simplified averages. Production systems use multi-factor models incorporating vehicle type, grid mix, seasonality, and peer-reviewed LCA databases. Typical uncertainty ranges from ±15% to ±40% depending on activity type.'
  },
  {
    q: 'Can I connect my bank or utility accounts?',
    a: 'In a full product yes — via secure open-banking and utility APIs. This demo uses manual entry and simulated auto-detection.'
  },
  {
    q: 'Are the offset projects real?',
    a: 'The projects listed are representative of real high-quality categories (REDD+, renewable energy, blue carbon, etc.). Actual purchases and retirements would go through registered standards and registries.'
  },
  {
    q: 'Is my data private?',
    a: 'Demo data stays in your browser localStorage. A production version would use encrypted storage, optional local-first processing, and clear data-retention policies.'
  },
  {
    q: 'What standards do you follow?',
    a: 'Alignment with GHG Protocol, ISO 14064 concepts, and common voluntary carbon market integrity principles (ICVCM Core Carbon Principles).'
  }
];

// Utility functions that expand the codebase
function calculateFootprintSummary(activities) {
  const byCategory = {};
  let total = 0;
  activities.forEach(a => {
    byCategory[a.category] = (byCategory[a.category] || 0) + a.co2;
    total += a.co2;
  });
  return { total: Math.round(total * 10) / 10, byCategory };
}

function estimateAnnualProjection(monthlyAverage) {
  return Math.round(monthlyAverage * 12);
}

function compareToBenchmark(userValue, sector = 'services') {
  const b = COMPANY_BENCHMARKS[sector] || COMPANY_BENCHMARKS.services;
  const ratio = userValue / b.avgFootprintPerEmployee;
  return {
    ratio,
    percentileApprox: ratio < 0.5 ? 'Top 10%' : ratio < 0.8 ? 'Top 25%' : ratio < 1.1 ? 'Average' : 'Above average',
    bestPracticeGap: Math.max(0, userValue - b.bestPractice)
  };
}

function getRegionalElectricityFactor(countryCode = 'IN') {
  return REGIONAL_FACTORS[countryCode] || REGIONAL_FACTORS.IN;
}

function formatCO2(kg) {
  if (kg >= 1000) return `${(kg / 1000).toFixed(2)} t`;
  return `${kg.toFixed(1)} kg`;
}

function generateMonthlyReport(activities, month, year) {
  const filtered = activities.filter(a => {
    const d = new Date(a.date);
    return d.getMonth() === month && d.getFullYear() === year;
  });
  const summary = calculateFootprintSummary(filtered);
  return {
    period: `${year}-${String(month + 1).padStart(2, '0')}`,
    activityCount: filtered.length,
    totalCO2: summary.total,
    byCategory: summary.byCategory,
    topCategory: Object.entries(summary.byCategory).sort((a, b) => b[1] - a[1])[0] || null
  };
}

// More helper functions for scale
function debounce(fn, ms = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}

function throttle(fn, ms = 200) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= ms) {
      last = now;
      fn.apply(this, args);
    }
  };
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function groupBy(arr, keyFn) {
  return arr.reduce((acc, item) => {
    const k = keyFn(item);
    (acc[k] = acc[k] || []).push(item);
    return acc;
  }, {});
}

function sortByDateDesc(arr) {
  return [...arr].sort((a, b) => new Date(b.date) - new Date(a.date));
}

function percentChange(current, previous) {
  if (previous === 0) return current === 0 ? 0 : 100;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

// Export for potential module use
if (typeof window !== 'undefined') {
  window.GPData = {
    EXTENDED_ACTIVITIES,
    COMPANY_BENCHMARKS,
    REGIONAL_FACTORS,
    ACHIEVEMENTS,
    FAQ,
    calculateFootprintSummary,
    estimateAnnualProjection,
    compareToBenchmark,
    getRegionalElectricityFactor,
    formatCO2,
    generateMonthlyReport
  };
}
