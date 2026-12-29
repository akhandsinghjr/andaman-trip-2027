// ===== DAY-WISE ROUTE DATA =====
const DAY_COLORS = {
  1: '#0B4F5C',
  2: '#D95D39',
  3: '#1E7A6E',
  4: '#C48B28',
  5: '#4B5D67',
};

const STOPS = [
  // Day 1 — Port Blair
  {
    id: 'ixz-arrive',
    day: 1,
    order: 1,
    name: 'Veer Savarkar Airport (IXZ)',
    time: 'Day 1 · 08:50 AM',
    desc: 'Direct morning flight arrival from Hyderabad (HYD).',
    coords: [11.6412, 92.7297],
    gmap: 'https://maps.google.com/?q=Veer+Savarkar+International+Airport+Port+Blair',
  },
  {
    id: 'phoenix-bay',
    day: 1,
    order: 2,
    name: 'Phoenix Bay / Aberdeen Bazaar Stay',
    time: 'Day 1 · 09:30 AM',
    desc: 'Hotel check-in (e.g., TSG Emerald View / SeaShell) & early lunch.',
    coords: [11.6713, 92.7393],
    gmap: 'https://maps.google.com/?q=Phoenix+Bay+Port+Blair',
  },
  {
    id: 'ross-island',
    day: 1,
    order: 3,
    name: 'Netaji Subhash Chandra Bose Island (Ross)',
    time: 'Day 1 · 12:30 – 3:00 PM',
    desc: '15-min jetty boat ride to banyan-draped colonial ruins & spotted deer.',
    coords: [11.6772, 92.7627],
    gmap: 'https://maps.google.com/?q=Netaji+Subhas+Chandra+Bose+Island+Ross+Island+Andaman',
  },
  {
    id: 'cellular-jail',
    day: 1,
    order: 4,
    name: 'Cellular Jail & Light Show',
    time: 'Day 1 · 3:30 – 6:45 PM',
    desc: 'Historic museum & cells followed by the 5:45 PM Light & Sound Show.',
    coords: [11.6740, 92.7478],
    gmap: 'https://maps.google.com/?q=Cellular+Jail+Port+Blair',
  },

  // Day 2 — Ferry to Havelock
  {
    id: 'haddo-jetty',
    day: 2,
    order: 1,
    name: 'Haddo Jetty (Port Blair)',
    time: 'Day 2 · 07:00 AM',
    desc: 'Board 8:00 AM Makruzz / Nautika high-speed catamaran to Havelock.',
    coords: [11.6826, 92.7222],
    gmap: 'https://maps.google.com/?q=Haddo+Jetty+Port+Blair',
  },
  {
    id: 'havelock-jetty',
    day: 2,
    order: 2,
    name: 'Havelock Jetty (Swaraj Dweep)',
    time: 'Day 2 · 09:30 AM',
    desc: 'Arrive on Swaraj Dweep after a 90-minute catamaran crossing.',
    coords: [12.0330, 92.9990],
    gmap: 'https://maps.google.com/?q=Havelock+Jetty+Swaraj+Dweep',
  },
  {
    id: 'govind-nagar',
    day: 2,
    order: 3,
    name: 'Govind Nagar / Vijay Nagar Resort',
    time: 'Day 2 · 10:00 AM',
    desc: 'Check into beachfront resort, rent scooter (~₹500/day) & café lunch.',
    coords: [12.0120, 93.0090],
    gmap: 'https://maps.google.com/?q=Govind+Nagar+Beach+Havelock+Island',
  },
  {
    id: 'radhanagar',
    day: 2,
    order: 4,
    name: 'Radhanagar Beach (Beach No. 7)',
    time: 'Day 2 · 3:00 – 5:30 PM',
    desc: 'Turquoise swim and one of Asia’s best sunsets (~5:30 PM).',
    coords: [11.9845, 92.9510],
    gmap: 'https://maps.google.com/?q=Radhanagar+Beach+Havelock+Island',
  },

  // Day 3 — Scuba & Kala Pathar
  {
    id: 'elephant-reef',
    day: 3,
    order: 1,
    name: 'Havelock Scuba Reefs / Elephant Beach',
    time: 'Day 3 · 06:30 – 11:00 AM',
    desc: 'Discovery Scuba Dive (PADI/SSI) or boat trip to Elephant Beach for coral snorkeling.',
    coords: [12.0085, 92.9445],
    gmap: 'https://maps.google.com/?q=Elephant+Beach+Havelock+Island',
  },
  {
    id: 'kala-pathar',
    day: 3,
    order: 2,
    name: 'Kala Pathar Beach',
    time: 'Day 3 · 3:30 – 5:30 PM',
    desc: 'Peaceful eastern coastal drive to dark basalt boulders & rainforest golden hour.',
    coords: [11.9690, 93.0125],
    gmap: 'https://maps.google.com/?q=Kala+Pathar+Beach+Havelock+Island',
  },

  // Day 4 — Neil Island
  {
    id: 'neil-jetty',
    day: 4,
    order: 1,
    name: 'Neil Island Jetty (Shaheed Dweep)',
    time: 'Day 4 · 11:00 AM',
    desc: '45–60 min catamaran hop from Havelock; rent scooter & check in.',
    coords: [11.8390, 93.0405],
    gmap: 'https://maps.google.com/?q=Neil+Island+Jetty+Shaheed+Dweep',
  },
  {
    id: 'bharatpur',
    day: 4,
    order: 2,
    name: 'Bharatpur Beach Lagoon',
    time: 'Day 4 · 1:30 – 3:30 PM',
    desc: 'Shallow glassy turquoise lagoon & glass-bottom boat rides over coral gardens.',
    coords: [11.8398, 93.0470],
    gmap: 'https://maps.google.com/?q=Bharatpur+Beach+Neil+Island',
  },
  {
    id: 'natural-bridge',
    day: 4,
    order: 3,
    name: 'Natural Coral Bridge (Laxmanpur No. 2)',
    time: 'Day 4 · Low-Tide Walk',
    desc: 'Walk across coral rock flats at low tide to the natural arch.',
    coords: [11.8422, 93.0195],
    gmap: 'https://maps.google.com/?q=Natural+Bridge+Neil+Island',
  },
  {
    id: 'laxmanpur',
    day: 4,
    order: 4,
    name: 'Laxmanpur Beach No. 1',
    time: 'Day 4 · 4:00 – 5:30 PM',
    desc: 'Wide white sands, shell hunting, and tranquil island sunset.',
    coords: [11.8415, 93.0170],
    gmap: 'https://maps.google.com/?q=Laxmanpur+Beach+Neil+Island',
  },

  // Day 5 — Return
  {
    id: 'sagarika',
    day: 5,
    order: 1,
    name: 'Sagarika Emporium & Lunch (Port Blair)',
    time: 'Day 5 · 1:15 – 2:30 PM',
    desc: 'Arrive on 11:20 AM ferry from Neil; lunch & local spice/handicraft shopping.',
    coords: [11.6685, 92.7385],
    gmap: 'https://maps.google.com/?q=Sagarika+Government+Emporium+Port+Blair',
  },
  {
    id: 'ixz-depart',
    day: 5,
    order: 2,
    name: 'Departure: Veer Savarkar Airport (IXZ)',
    time: 'Day 5 · 4:00 PM+',
    desc: 'Return flight to Hyderabad (booked after 3:30 PM for ferry buffer).',
    coords: [11.6412, 92.7297],
    gmap: 'https://maps.google.com/?q=Veer+Savarkar+International+Airport+Port+Blair',
  },
];

const ROUTES = [
  // Day 1 local
  { day: 1, ferry: false, pts: [[11.6412, 92.7297], [11.6713, 92.7393], [11.6772, 92.7627], [11.6740, 92.7478]] },
  // Day 2 ferry PB -> Havelock
  { day: 2, ferry: true, pts: [[11.6826, 92.7222], [11.86, 92.87], [12.0330, 92.9990]] },
  // Day 2 Havelock roads
  { day: 2, ferry: false, pts: [[12.0330, 92.9990], [12.0120, 93.0090], [11.9845, 92.9510]] },
  // Day 3 Havelock
  { day: 3, ferry: false, pts: [[12.0120, 93.0090], [12.0085, 92.9445], [12.0120, 93.0090], [11.9690, 93.0125]] },
  // Day 4 ferry Havelock -> Neil
  { day: 4, ferry: true, pts: [[12.0330, 92.9990], [11.93, 93.035], [11.8390, 93.0405]] },
  // Day 4 Neil roads
  { day: 4, ferry: false, pts: [[11.8390, 93.0405], [11.8398, 93.0470], [11.8422, 93.0195], [11.8415, 93.0170]] },
  // Day 5 ferry Neil -> PB
  { day: 5, ferry: true, pts: [[11.8390, 93.0405], [11.75, 92.88], [11.6826, 92.7222]] },
  // Day 5 PB road
  { day: 5, ferry: false, pts: [[11.6826, 92.7222], [11.6685, 92.7385], [11.6412, 92.7297]] },
];

// ===== INITIALIZE LEAFLET MAP =====
const map = L.map('tripMap', { scrollWheelZoom: false }).setView([11.84, 92.89], 10);
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; OpenStreetMap &copy; CARTO',
  maxZoom: 18,
}).addTo(map);

let activeLayer = L.layerGroup().addTo(map);
const markerById = {};

function renderMap(selectedDay) {
  activeLayer.clearLayers();
  Object.keys(markerById).forEach((k) => delete markerById[k]);

  const filteredStops = selectedDay === 'all'
    ? STOPS
    : STOPS.filter((s) => s.day === Number(selectedDay));

  const filteredRoutes = selectedDay === 'all'
    ? ROUTES
    : ROUTES.filter((r) => r.day === Number(selectedDay));

  // Draw routes
  filteredRoutes.forEach((r) => {
    L.polyline(r.pts, {
      color: r.ferry ? '#D95D39' : DAY_COLORS[r.day],
      weight: r.ferry ? 3 : 3.5,
      opacity: r.ferry ? 0.88 : 0.85,
      dashArray: r.ferry ? '8, 8' : null,
    }).addTo(activeLayer);
  });

  // Draw markers
  const boundsPts = [];
  filteredStops.forEach((s, idx) => {
    const label = selectedDay === 'all' ? `D${s.day}` : `${s.order}`;
    const icon = L.divIcon({
      className: '',
      html: `<div class="custom-pin" style="background:${DAY_COLORS[s.day]}">${label}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -14],
    });
    const marker = L.marker(s.coords, { icon }).addTo(activeLayer);
    marker.bindPopup(`
      <div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:190px">
        <div style="font-size:11px;font-weight:700;color:${DAY_COLORS[s.day]};margin-bottom:2px">${s.time}</div>
        <strong style="font-size:14px;display:block;margin-bottom:4px">${s.name}</strong>
        <p style="margin:0 0 8px;font-size:12px;color:#52636A;line-height:1.4">${s.desc}</p>
        <a href="${s.gmap}" target="_blank" rel="noopener" style="font-size:12px;font-weight:700;color:#0B4F5C">Open in Google Maps &rarr;</a>
      </div>
    `);
    markerById[s.id] = marker;
    boundsPts.push(s.coords);
  });

  if (boundsPts.length > 0) {
    map.fitBounds(boundsPts, { padding: [44, 44], maxZoom: selectedDay === 'all' ? 10 : 13 });
  }

  // Render sidebar list
  const sidebar = document.getElementById('mapStopList');
  sidebar.innerHTML = filteredStops.map((s) => `
    <button type="button" class="stop-item" data-stop="${s.id}">
      <span class="stop-num" style="background:${DAY_COLORS[s.day]}">${selectedDay === 'all' ? 'D' + s.day : s.order}</span>
      <span class="stop-info">
        <strong>${s.name}</strong>
        <span class="stop-meta">${s.time} &middot; ${s.desc}</span>
        <a class="stop-gmap" href="${s.gmap}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Google Maps &rarr;</a>
      </span>
    </button>
  `).join('');

  sidebar.querySelectorAll('.stop-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = markerById[btn.dataset.stop];
      if (m) {
        map.panTo(m.getLatLng(), { animate: true });
        m.openPopup();
      }
    });
  });
}

document.querySelectorAll('.map-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.map-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderMap(tab.dataset.day);
  });
});

renderMap('all');

// ===== INTERACTIVE BUDGET TIERS =====
const BUDGET_TIERS = {
  budget: {
    total: '₹60,000 – ₹72,000',
    perPerson: '₹30,000 – ₹36,000',
    rows: [
      { cat: 'Round-Trip Flights (HYD ↔ IXZ)', pp: '₹16,500 – ₹19,000', total: '₹33,000 – ₹38,000', pct: 53, note: 'Book 6+ weeks ahead on IndiGo direct fares.' },
      { cat: 'Inter-Island Ferries (3 Legs)', pp: '₹3,600 – ₹4,200', total: '₹7,200 – ₹8,400', pct: 12, note: 'Economy / Deluxe seats on Makruzz or Green Ocean.' },
      { cat: 'Hotels (4 Nights, Twin-Sharing)', pp: '₹4,000 – ₹5,500', total: '₹8,000 – ₹11,000', pct: 14, note: 'Clean AC homestays & guesthouses (~₹2,000–₹2,750/night).' },
      { cat: 'Activities & Entry Tickets', pp: '₹1,800 – ₹2,500', total: '₹3,600 – ₹5,000', pct: 6, note: 'Elephant Beach snorkeling instead of scuba + Ross & Cellular Jail.' },
      { cat: 'Local Transport', pp: '₹1,600 – ₹2,000', total: '₹3,200 – ₹4,000', pct: 6, note: 'Scooters on Havelock & Neil + shared/auto rides in Port Blair.' },
      { cat: 'Food & Cafés (5 Days)', pp: '₹2,500 – ₹2,800', total: '₹5,000 – ₹5,600', pct: 9, note: 'Local eateries, island thalis & casual beach shacks.' },
    ],
  },
  midrange: {
    total: '₹75,000 – ₹1,03,000',
    perPerson: '₹37,500 – ₹51,500',
    rows: [
      { cat: 'Round-Trip Flights (HYD ↔ IXZ)', pp: '₹16,500 – ₹21,000', total: '₹33,000 – ₹42,000', pct: 42, note: 'Book 5–6 weeks out for best IndiGo direct fares.' },
      { cat: 'Hotels (4 Nights, Twin-Sharing)', pp: '₹7,000 – ₹11,000', total: '₹14,000 – ₹22,000', pct: 20, note: '~₹3,500–₹5,500/night per room (3-star / boutique AC resorts).' },
      { cat: 'Activities & Entry Tickets', pp: '₹4,500 – ₹6,500', total: '₹9,000 – ₹13,000', pct: 12, note: '1 Discovery Scuba Dive each (~₹3.5k–₹5.5k) + Ross boat + Cellular Jail.' },
      { cat: 'Inter-Island Ferries (3 Legs)', pp: '₹4,200 – ₹5,500', total: '₹8,400 – ₹11,000', pct: 11, note: 'Port Blair → Havelock → Neil → Port Blair (Makruzz / Nautika Premium).' },
      { cat: 'Food & Cafés (5 Days)', pp: '₹3,500 – ₹5,000', total: '₹7,000 – ₹10,000', pct: 10, note: 'Mix of beachside cafés, fresh seafood & casual restaurants.' },
      { cat: 'Local Transport', pp: '₹1,800 – ₹2,500', total: '₹3,600 – ₹5,000', pct: 5, note: 'Scooter rentals on Havelock & Neil + airport/jetty cabs.' },
    ],
  },
  luxury: {
    total: '₹1,30,000 – ₹1,80,000+',
    perPerson: '₹65,000 – ₹90,000+',
    rows: [
      { cat: 'Hotels (4 Nights, Beachfront)', pp: '₹28,000 – ₹44,000', total: '₹56,000 – ₹88,000', pct: 46, note: '4–5 star beachfront resorts (SeaShell / Barefoot / Taj Exotica).' },
      { cat: 'Round-Trip Flights (HYD ↔ IXZ)', pp: '₹18,000 – ₹22,000', total: '₹36,000 – ₹44,000', pct: 26, note: 'Direct flights with preferred seats & meal combos.' },
      { cat: 'Inter-Island Ferries (Royal Class)', pp: '₹6,000 – ₹7,500', total: '₹12,000 – ₹15,000', pct: 9, note: 'Royal / upper-deck cabin seats on Makruzz & Nautika.' },
      { cat: 'Food & Fine Dining (5 Days)', pp: '₹6,000 – ₹8,000', total: '₹12,000 – ₹16,000', pct: 9, note: 'Resort beachfront dining, candlelit dinners & curated seafood.' },
      { cat: 'Activities & Private Scuba', pp: '₹4,500 – ₹5,500', total: '₹9,000 – ₹11,000', pct: 6, note: 'Boat scuba dive + private glass-bottom boat & guided tours.' },
      { cat: 'Private AC Cabs & Transfers', pp: '₹2,500 – ₹3,000', total: '₹5,000 – ₹6,000', pct: 4, note: 'Private AC cabs across all 3 islands.' },
    ],
  },
};

function renderBudget(tierKey) {
  const t = BUDGET_TIERS[tierKey];
  document.getElementById('tierTotal').textContent = t.total;
  document.getElementById('tierPerPerson').textContent = t.perPerson;
  document.getElementById('budgetRows').innerHTML = t.rows.map((r) => `
    <tr>
      <td><strong>${r.cat}</strong></td>
      <td class="num">${r.pp}</td>
      <td class="num">${r.total}</td>
      <td class="bar-cell">
        <div class="bar-track" title="${r.pct}% of budget">
          <div class="bar-fill" style="width:${r.pct}%"></div>
        </div>
      </td>
      <td>${r.note}</td>
    </tr>
  `).join('');
}

document.querySelectorAll('.tier-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tier-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderBudget(btn.dataset.tier);
  });
});

renderBudget('midrange');

// ===== PERSISTENT CHECKLIST =====
const STORAGE_KEY = 'andaman_2027_checklist_v1';
const checkboxes = Array.from(document.querySelectorAll('.check-item input[type="checkbox"]'));

function loadChecklist() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    checkboxes.forEach((cb) => {
      if (saved[cb.dataset.id]) cb.checked = true;
    });
  } catch (_) {}
  updateProgress();
}

function updateProgress() {
  const done = checkboxes.filter((cb) => cb.checked).length;
  const total = checkboxes.length;
  document.getElementById('progressText').textContent = `${done} / ${total} completed`;
  document.getElementById('progressFill').style.width = `${Math.round((done / total) * 100)}%`;
}

checkboxes.forEach((cb) => {
  cb.addEventListener('change', () => {
    const state = {};
    checkboxes.forEach((item) => { state[item.dataset.id] = item.checked; });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    updateProgress();
  });
});

loadChecklist();

// ===== MOBILE NAV & SHARE BUTTON =====
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
navToggle.addEventListener('click', () => {
  const open = mobileMenu.hidden;
  mobileMenu.hidden = !open;
  navToggle.setAttribute('aria-expanded', String(open));
});
mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

const shareBtn = document.getElementById('shareBtn');
const toast = document.getElementById('toast');
shareBtn.addEventListener('click', async () => {
  const url = window.location.href;
  try {
    if (navigator.share) {
      await navigator.share({ title: 'Andaman & Nicobar 2027 Itinerary', url });
      return;
    }
    await navigator.clipboard.writeText(url);
  } catch (_) {}
  toast.hidden = false;
  setTimeout(() => { toast.hidden = true; }, 2200);
});
