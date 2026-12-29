// ===== 4-DAY ROUTE DATA (2N HAVELOCK -> 1N PORT BLAIR) =====
const DAY_COLORS = {
  1: '#0B4F5C',
  2: '#D95D39',
  3: '#1E7A6E',
  4: '#C48B28',
};

const STOPS = [
  // Day 1 — Fly HYD->IXZ + Midday Ferry to Havelock + Radhanagar Sunset
  {
    id: 'ixz-arrive',
    day: 1,
    order: 1,
    name: 'Veer Savarkar Airport (IXZ)',
    time: 'Day 1 · 08:50 AM',
    desc: 'Direct morning flight arrival from Hyderabad (IndiGo 6E 6305).',
    coords: [11.6412, 92.7297],
    gmap: 'https://maps.google.com/?q=Veer+Savarkar+International+Airport+Port+Blair',
  },
  {
    id: 'haddo-jetty',
    day: 1,
    order: 2,
    name: 'Haddo Jetty (Port Blair)',
    time: 'Day 1 · 10:30 AM',
    desc: 'Quick breakfast nearby, then board 11:30 AM / 12:30 PM Makruzz or Nautika catamaran.',
    coords: [11.6826, 92.7222],
    gmap: 'https://maps.google.com/?q=Haddo+Jetty+Port+Blair',
  },
  {
    id: 'havelock-jetty',
    day: 1,
    order: 3,
    name: 'Havelock Jetty (Swaraj Dweep)',
    time: 'Day 1 · 01:00 PM',
    desc: 'Arrive on Swaraj Dweep after a 90-min AC catamaran crossing.',
    coords: [12.0330, 92.9990],
    gmap: 'https://maps.google.com/?q=Havelock+Jetty+Swaraj+Dweep',
  },
  {
    id: 'govind-nagar',
    day: 1,
    order: 4,
    name: 'Govind Nagar / Vijay Nagar Resort',
    time: 'Day 1 · 01:30 PM',
    desc: 'Check into beachfront resort (2N), rent scooter (~₹500/day) & grab café lunch.',
    coords: [12.0120, 93.0090],
    gmap: 'https://maps.google.com/?q=Govind+Nagar+Beach+Havelock+Island',
  },
  {
    id: 'radhanagar',
    day: 1,
    order: 5,
    name: 'Radhanagar Beach (Beach No. 7)',
    time: 'Day 1 · 3:30 – 5:45 PM',
    desc: 'Turquoise swim & one of Asia’s finest sunsets (~5:30 PM).',
    coords: [11.9845, 92.9510],
    gmap: 'https://maps.google.com/?q=Radhanagar+Beach+Havelock+Island',
  },

  // Day 2 — Scuba Diving + Kala Pathar
  {
    id: 'elephant-reef',
    day: 2,
    order: 1,
    name: 'Havelock Scuba Reefs / Elephant Beach',
    time: 'Day 2 · 06:30 – 10:30 AM',
    desc: 'PADI/SSI Discovery Scuba Dive (46h+ no-fly buffer) or Elephant Beach coral snorkeling.',
    coords: [12.0085, 92.9445],
    gmap: 'https://maps.google.com/?q=Elephant+Beach+Havelock+Island',
  },
  {
    id: 'kala-pathar',
    day: 2,
    order: 2,
    name: 'Kala Pathar Beach',
    time: 'Day 2 · 3:30 – 5:30 PM',
    desc: 'Scenic eastern coastal scooter ride to dark basalt boulders & golden hour.',
    coords: [11.9690, 93.0125],
    gmap: 'https://maps.google.com/?q=Kala+Pathar+Beach+Havelock+Island',
  },

  // Day 3 — Morning Return Ferry + Ross Island + Cellular Jail
  {
    id: 'havelock-depart',
    day: 3,
    order: 1,
    name: 'Havelock Jetty Departure',
    time: 'Day 3 · 09:00 AM',
    desc: 'Morning catamaran crossing back to Sri Vijaya Puram (Port Blair).',
    coords: [12.0330, 92.9990],
    gmap: 'https://maps.google.com/?q=Havelock+Jetty+Swaraj+Dweep',
  },
  {
    id: 'phoenix-bay',
    day: 3,
    order: 2,
    name: 'Phoenix Bay / Aberdeen Stay',
    time: 'Day 3 · 11:00 AM',
    desc: 'Hotel check-in (TSG Emerald View / SeaShell) & early lunch.',
    coords: [11.6713, 92.7393],
    gmap: 'https://maps.google.com/?q=Phoenix+Bay+Port+Blair',
  },
  {
    id: 'ross-island',
    day: 3,
    order: 3,
    name: 'Netaji Subhash Chandra Bose Island (Ross)',
    time: 'Day 3 · 1:00 – 3:00 PM',
    desc: '15-min boat ride to banyan-draped colonial ruins & spotted deer (open Sundays).',
    coords: [11.6772, 92.7627],
    gmap: 'https://maps.google.com/?q=Netaji+Subhas+Chandra+Bose+Island+Ross+Island+Andaman',
  },
  {
    id: 'cellular-jail',
    day: 3,
    order: 4,
    name: 'Cellular Jail & Light Show',
    time: 'Day 3 · 3:15 – 6:30 PM',
    desc: 'Historic museum (open Sundays; closed Mon) + 5:30 PM Light & Sound Show.',
    coords: [11.6740, 92.7478],
    gmap: 'https://maps.google.com/?q=Cellular+Jail+Port+Blair',
  },

  // Day 4 — Direct Flight Home
  {
    id: 'sagarika',
    day: 4,
    order: 1,
    name: 'Optional: Sagarika Emporium',
    time: 'Day 4 · If afternoon flight',
    desc: 'Local spices & handicrafts if flying out in the afternoon.',
    coords: [11.6685, 92.7385],
    gmap: 'https://maps.google.com/?q=Sagarika+Government+Emporium+Port+Blair',
  },
  {
    id: 'ixz-depart',
    day: 4,
    order: 2,
    name: 'Departure: Veer Savarkar Airport (IXZ)',
    time: 'Day 4 · 09:45 AM',
    desc: 'Direct IndiGo return flight (6E 6306) to Hyderabad — zero ferry delay risk.',
    coords: [11.6412, 92.7297],
    gmap: 'https://maps.google.com/?q=Veer+Savarkar+International+Airport+Port+Blair',
  },
];

const ROUTES = [
  // Day 1 PB road
  { day: 1, ferry: false, pts: [[11.6412, 92.7297], [11.6826, 92.7222]] },
  // Day 1 ferry PB -> Havelock
  { day: 1, ferry: true, pts: [[11.6826, 92.7222], [11.86, 92.87], [12.0330, 92.9990]] },
  // Day 1 Havelock roads
  { day: 1, ferry: false, pts: [[12.0330, 92.9990], [12.0120, 93.0090], [11.9845, 92.9510]] },
  // Day 2 Havelock
  { day: 2, ferry: false, pts: [[12.0120, 93.0090], [12.0085, 92.9445], [12.0120, 93.0090], [11.9690, 93.0125]] },
  // Day 3 ferry Havelock -> PB
  { day: 3, ferry: true, pts: [[12.0330, 92.9990], [11.85, 92.84], [11.6826, 92.7222]] },
  // Day 3 Port Blair local
  { day: 3, ferry: false, pts: [[11.6826, 92.7222], [11.6713, 92.7393], [11.6772, 92.7627], [11.6740, 92.7478]] },
  // Day 4 Airport transfer
  { day: 4, ferry: false, pts: [[11.6713, 92.7393], [11.6685, 92.7385], [11.6412, 92.7297]] },
];

// ===== INITIALIZE LEAFLET MAP (ZERO API KEY TILES) =====
const map = L.map('tripMap', { scrollWheelZoom: false }).setView([11.84, 92.88], 10);

const esriStreet = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
  { attribution: 'Tiles &copy; Esri', maxZoom: 18 }
);
const osmStandard = L.tileLayer(
  'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  { attribution: '&copy; OpenStreetMap contributors', maxZoom: 18 }
);
esriStreet.addTo(map);
L.control.layers({ 'Island Street Map': esriStreet, 'OpenStreetMap': osmStandard }, null, { position: 'topright' }).addTo(map);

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

  filteredRoutes.forEach((r) => {
    L.polyline(r.pts, {
      color: r.ferry ? '#D95D39' : DAY_COLORS[r.day],
      weight: r.ferry ? 3 : 3.5,
      opacity: r.ferry ? 0.88 : 0.85,
      dashArray: r.ferry ? '8, 8' : null,
    }).addTo(activeLayer);
  });

  const boundsPts = [];
  filteredStops.forEach((s) => {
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

// ===== INTERACTIVE 4-DAY / 3-NIGHT BUDGET TIERS =====
const BUDGET_TIERS = {
  budget: {
    total: '₹52,000 – ₹63,000',
    perPerson: '₹26,000 – ₹31,500',
    rows: [
      { cat: 'Round-Trip Flights (HYD ↔ IXZ)', pp: '₹16,500 – ₹19,000', total: '₹33,000 – ₹38,000', pct: 61, note: 'Book 6+ weeks ahead on IndiGo direct fares.' },
      { cat: 'Hotels (3 Nights, Twin-Sharing)', pp: '₹3,000 – ₹4,200', total: '₹6,000 – ₹8,400', pct: 12, note: '2N Havelock + 1N Port Blair AC guesthouses (~₹2k–₹2.8k/night).' },
      { cat: 'Inter-Island Ferries (2 Legs)', pp: '₹2,600 – ₹3,000', total: '₹5,200 – ₹6,000', pct: 10, note: 'PB → Havelock & Havelock → PB (Economy/Deluxe).' },
      { cat: 'Food & Cafés (4 Days)', pp: '₹1,800 – ₹2,300', total: '₹3,600 – ₹4,600', pct: 7, note: 'Local eateries, island thalis & casual shacks.' },
      { cat: 'Activities & Entry Tickets', pp: '₹1,200 – ₹1,800', total: '₹2,400 – ₹3,600', pct: 6, note: 'Elephant Beach snorkeling + Ross boat + Cellular Jail (₹330).' },
      { cat: 'Local Transport', pp: '₹900 – ₹1,200', total: '₹1,800 – ₹2,400', pct: 4, note: '2 days scooter on Havelock + airport/jetty autos.' },
    ],
  },
  midrange: {
    total: '₹66,000 – ₹88,000',
    perPerson: '₹33,000 – ₹44,000',
    rows: [
      { cat: 'Round-Trip Flights (HYD ↔ IXZ)', pp: '₹16,500 – ₹21,000', total: '₹33,000 – ₹42,000', pct: 49, note: 'IndiGo direct flights (Fri 06:15 AM out / Mon 09:45 AM back).' },
      { cat: 'Hotels (3 Nights, Twin-Sharing)', pp: '₹5,500 – ₹8,500', total: '₹11,000 – ₹17,000', pct: 18, note: '2N Havelock + 1N Port Blair (~₹3,500–₹5,500/night per room).' },
      { cat: 'Activities & Entry Tickets', pp: '₹4,200 – ₹6,000', total: '₹8,400 – ₹12,000', pct: 13, note: '1 Discovery Scuba Dive each (~₹3.5k–₹5k) + Ross boat + Cellular Jail.' },
      { cat: 'Inter-Island Ferries (2 Legs)', pp: '₹3,000 – ₹3,800', total: '₹6,000 – ₹7,600', pct: 9, note: 'Makruzz / Nautika Premium (Port Blair ↔ Havelock).' },
      { cat: 'Food & Cafés (4 Days · Veg)', pp: '₹2,600 – ₹3,500', total: '₹5,200 – ₹7,000', pct: 8, note: 'Pure-veg eateries (Annapurna, Icy Spicy, Shakahaar) + beachfront veg cafés.' },
      { cat: 'Local Transport', pp: '₹1,200 – ₹1,600', total: '₹2,400 – ₹3,200', pct: 3, note: 'Havelock scooter (2 days) + Port Blair airport/jetty cabs.' },
    ],
  },
  luxury: {
    total: '₹1,08,000 – ₹1,48,000+',
    perPerson: '₹54,000 – ₹74,000+',
    rows: [
      { cat: 'Hotels (3 Nights, Beachfront)', pp: '₹21,000 – ₹33,000', total: '₹42,000 – ₹66,000', pct: 42, note: '2N SeaShell/Taj Havelock + 1N SeaShell Port Blair.' },
      { cat: 'Round-Trip Flights (HYD ↔ IXZ)', pp: '₹18,000 – ₹22,000', total: '₹36,000 – ₹44,000', pct: 31, note: 'Direct flights with preferred seats & meal combos.' },
      { cat: 'Food & Fine Dining (4 Days · Veg)', pp: '₹4,800 – ₹6,500', total: '₹9,600 – ₹13,000', pct: 9, note: 'Resort beachfront vegetarian dining, candlelit dinners & artisan cafés.' },
      { cat: 'Inter-Island Ferries (Royal Class)', pp: '₹4,200 – ₹5,200', total: '₹8,400 – ₹10,400', pct: 7, note: 'Royal / upper-deck cabin seats on Makruzz & Nautika.' },
      { cat: 'Activities & Private Scuba', pp: '₹4,200 – ₹5,200', total: '₹8,400 – ₹10,400', pct: 7, note: 'Boat scuba dive + private guided Ross & Cellular Jail tour.' },
      { cat: 'Private AC Cabs & Transfers', pp: '₹1,800 – ₹2,100', total: '₹3,600 – ₹4,200', pct: 4, note: 'Private AC cabs on both islands.' },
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
const STORAGE_KEY = 'andaman_2027_4day_checklist_v1';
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
      await navigator.share({ title: 'Andaman & Nicobar 2027 — 4-Day Itinerary', url });
      return;
    }
    await navigator.clipboard.writeText(url);
  } catch (_) {}
  toast.hidden = false;
  setTimeout(() => { toast.hidden = true; }, 2200);
});
