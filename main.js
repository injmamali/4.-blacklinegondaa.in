// Optional: Paste your free Firebase Realtime Database URL here (e.g. "https://your-project-default-rtdb.firebaseio.com")
// so offer updates made in the Admin Panel sync live across ALL visitors' phones automatically.
const CLOUD_SYNC_URL = '';

const ADMIN_USER = 'blackline';
const ADMIN_PASS = 'gonda@1716';
const STORAGE_CONFIG_KEY = 'blackline_site_config_v5';
const STORAGE_SYNC_KEY = 'blackline_cloud_sync_url_v2';
const STORAGE_SESSION_KEY = 'blackline_admin_logged_in_v2';
const DEFAULT_REELS_URL = 'https://www.instagram.com/theblacklineautomotive/reels/';

const DEFAULT_CONFIG = {
  enabled: true,
  speed: 24,
  offersText: '🔥 Latest Offer: Essential Wash @ ₹199  •  Signature Wash @ ₹299  •  Elite Wash @ ₹399 (Best Value)  •  Pick & Drop Care @ ₹449 (within 5 km, Gonda City)  •  Graphene, Ceramic & PPF Protection Available  •  WhatsApp: +91 9194230021',
  lineup: [
    { model: 'Maruti Suzuki Invicto', service: 'Full Detailed Premium Foam Wash', reelUrl: DEFAULT_REELS_URL },
    { model: 'Toyota Fortuner', service: 'Full Detailed Elite Wash & Cabin Makeover', reelUrl: DEFAULT_REELS_URL },
    { model: 'Mahindra Scorpio-N', service: 'Premium Snow Foam Wash & Trim Care', reelUrl: DEFAULT_REELS_URL },
    { model: 'Tata Sierra', service: 'Ceramic Coating & Gloss Protection', reelUrl: DEFAULT_REELS_URL },
    { model: 'Ford EcoSport', service: 'Ceramic Wax & Deep Shine', reelUrl: DEFAULT_REELS_URL },
    { model: 'Hyundai Venue & Creta', service: 'Interior & Exterior Detailing', reelUrl: DEFAULT_REELS_URL },
    { model: 'Toyota Hyryder & Innova', service: 'Detailed Foam Wash & Interior Clean', reelUrl: DEFAULT_REELS_URL },
    { model: 'Maruti Baleno & Ciaz', service: 'Paint Correction & Rubbing Polish', reelUrl: DEFAULT_REELS_URL },
    { model: 'TVS Raider & Royal Enfield', service: '2-Wheeler Foam Wash & Polish', reelUrl: DEFAULT_REELS_URL }
  ],
  updatedAt: 1766060000000
};

let activeConfig = structuredClone ? structuredClone(DEFAULT_CONFIG) : JSON.parse(JSON.stringify(DEFAULT_CONFIG));

const servicesData = [
  {
    id: 'foam-wash',
    category: 'wash',
    badge: 'Signature Wash',
    icon: 'droplets',
    title: 'Premium Snow Foam Wash',
    desc: 'Thick pH-neutral snow foam that safely encapsulates dirt, safe for ceramic-coated cars, finished with microfiber drying & tyre polish.',
    serviceValue: 'Premium Snow Foam Wash'
  },
  {
    id: 'elite-wash',
    category: 'wash',
    badge: 'Most Popular',
    icon: 'sparkles',
    title: 'Full Detailed Elite Wash',
    desc: 'Complete exterior & interior refresh including alloy wheel & engine bay cleaning, cabin vacuuming, dashboard shine, and spray wax.',
    serviceValue: 'Full Detailed Elite Wash'
  },
  {
    id: 'graphene-coating',
    category: 'protection',
    badge: '10H Next-Gen',
    icon: 'hexagon',
    title: 'Graphene Coating',
    desc: 'Next-generation 10H paint protection with extreme heat & UV shield, anti-water spotting, superior scratch resistance, and ultra-slick deep mirror gloss.',
    serviceValue: 'Graphene Coating (10H)'
  },
  {
    id: 'ceramic-coating',
    category: 'protection',
    badge: 'Flagship Shield',
    icon: 'shield-check',
    title: 'Ceramic Coating',
    desc: 'Perfect blend of hardness & flexibility with super hydrophobic protection against fading, oxidation, grime, and everyday fallout.',
    serviceValue: 'Ceramic Coating'
  },
  {
    id: 'ppf',
    category: 'protection',
    badge: 'Self-Healing',
    icon: 'layers',
    title: 'Paint Protection Film (PPF)',
    desc: 'Thick transparent film with self-healing technology, stone chip & scratch resistance, UV & yellowing protection — preserves resale value.',
    serviceValue: 'Paint Protection Film (PPF)'
  },
  {
    id: 'paint-correction',
    category: 'protection',
    badge: '3-Stage Studio',
    icon: 'disc',
    title: 'Paint Correction (Rubbing & Polish)',
    desc: 'Inspect, Correct & Refine workflow using dual-action machine polishing to remove swirl marks, haze, and oxidation.',
    serviceValue: 'Paint Correction (Inspect-Correct-Refine)'
  },
  {
    id: 'ceramic-wax',
    category: 'protection',
    badge: 'Gloss Boost',
    icon: 'sun',
    title: 'Ceramic Wax & Instant Gloss',
    desc: 'Quick hydrophobic top-coat for deeper gloss, richer dark reflections, and longer-lasting shine between full coatings.',
    serviceValue: 'Ceramic Wax & Instant Gloss'
  },
  {
    id: 'interior-exterior',
    category: 'wash',
    badge: 'Cabin Refresh',
    icon: 'armchair',
    title: 'Interior & Exterior Detailing',
    desc: 'Spotless cabin deep-cleaning, dry vacuuming, dashboard & trim conditioning, seat care, and fresh studio fragrance.',
    serviceValue: 'Interior & Exterior Detailing'
  },
  {
    id: 'denting-painting',
    category: 'body',
    badge: 'Bodyshop',
    icon: 'paintbrush',
    title: 'Denting & Painting',
    desc: 'Precision dent removal and spray-booth colour matching to bring damaged panels back to showroom life.',
    serviceValue: 'Denting & Painting'
  },
  {
    id: 'bike-detailing',
    category: 'body',
    badge: '2-Wheeler Care',
    icon: 'bike',
    title: 'Bike Foam Wash, Rubbing & Polish',
    desc: 'Dedicated two-wheeler detailing for street bikes & cruisers (TVS Raider, Royal Enfield & more) with tank polish & chain-safe wash.',
    serviceValue: 'Two-Wheeler / Bike Detailing'
  },
  {
    id: 'pick-drop',
    category: 'body',
    badge: 'Gonda City',
    icon: 'truck',
    title: 'Doorstep Pick & Drop Facility',
    desc: 'Zero-hassle pickup & drop within 5 km in Gonda City — convenience right at your doorstep.',
    serviceValue: 'Pick & Drop Care (₹449 Offer)'
  }
];

const packagesData = [
  {
    name: 'Essential Wash',
    price: '₹199',
    tag: 'Quick Refresh',
    highlight: false,
    features: [
      'Snow Foam Wash',
      'Interior Dry Vacuum',
      'Exterior Microfiber Drying',
      'Tyre Polish'
    ],
    selectVal: 'Essential Wash (₹199 Offer)'
  },
  {
    name: 'Signature Wash',
    price: '₹299',
    tag: 'Daily Care',
    highlight: false,
    features: [
      'Snow Foam Wash',
      'Interior Vacuum & Dusting',
      'Dashboard & Trim Shine',
      'Exterior Microfiber Drying & Tyre Polish'
    ],
    selectVal: 'Signature Wash (₹299 Offer)'
  },
  {
    name: 'Elite Wash',
    price: '₹399',
    tag: 'Best Value',
    highlight: true,
    features: [
      'Snow Foam Wash',
      'Interior Vacuum & Dashboard Shine',
      'Alloy Wheel & Engine Bay Cleaning',
      'Instant Gloss Wax / Spray Wax',
      'Tyre Polish & Exterior Drying'
    ],
    selectVal: 'Elite Wash (₹399 Offer)'
  },
  {
    name: 'Pick & Drop Care',
    price: '₹449',
    tag: 'Doorstep 5 KM',
    highlight: false,
    features: [
      'Pick & Drop Facility (up to 5 km Gonda)',
      'Premium Foam Wash',
      'Interior Dry Vacuuming',
      'Dashboard, Tyre Shine & Car Fragrance'
    ],
    selectVal: 'Pick & Drop Care (₹449 Offer)'
  }
];

const loanTabsContent = {
  eligibility: `
    <div class="grid gap-4 sm:grid-cols-2">
      <div class="rounded-xl border border-white/10 bg-[#0c0c10] p-4">
        <div class="flex items-center gap-2 text-sm font-bold text-white">
          <i data-lucide="briefcase" class="h-4 w-4 text-red-500"></i>
          Salaried Individuals
        </div>
        <p class="mt-2 text-xs leading-relaxed text-zinc-400">Fast processing for salaried professionals with regular bank-credited income.</p>
      </div>
      <div class="rounded-xl border border-white/10 bg-[#0c0c10] p-4">
        <div class="flex items-center gap-2 text-sm font-bold text-white">
          <i data-lucide="building-2" class="h-4 w-4 text-red-500"></i>
          Self-Employed &amp; Business Owners
        </div>
        <p class="mt-2 text-xs leading-relaxed text-zinc-400">Tailored used car loan, refinance, and top-up options for entrepreneurs.</p>
      </div>
    </div>
    <ul class="mt-5 space-y-2.5 text-sm text-zinc-300">
      <li class="flex items-center gap-2.5"><i data-lucide="check-circle-2" class="h-4 w-4 shrink-0 text-red-500"></i> Verifiable income &amp; repayment capacity assessment</li>
      <li class="flex items-center gap-2.5"><i data-lucide="check-circle-2" class="h-4 w-4 shrink-0 text-red-500"></i> Vehicle age &amp; physical condition inspection</li>
      <li class="flex items-center gap-2.5"><i data-lucide="check-circle-2" class="h-4 w-4 shrink-0 text-red-500"></i> Credit history review for competitive terms</li>
    </ul>
  `,
  documents: `
    <div class="grid gap-4 sm:grid-cols-2">
      <div class="rounded-xl border border-white/10 bg-[#0c0c10] p-4">
        <div class="text-xs font-bold uppercase tracking-wider text-red-500">1. KYC Documents</div>
        <p class="mt-1.5 text-xs leading-relaxed text-zinc-300">PAN Card, Aadhaar / Address Proof, Passport-size Photo</p>
      </div>
      <div class="rounded-xl border border-white/10 bg-[#0c0c10] p-4">
        <div class="text-xs font-bold uppercase tracking-wider text-red-500">2. Income Proof</div>
        <p class="mt-1.5 text-xs leading-relaxed text-zinc-300">Salaried: Salary Slips &amp; Bank Statements • Self-Employed: 2–3 yrs ITR, Financials &amp; GST</p>
      </div>
      <div class="rounded-xl border border-white/10 bg-[#0c0c10] p-4">
        <div class="text-xs font-bold uppercase tracking-wider text-red-500">3. Vehicle Documents</div>
        <p class="mt-1.5 text-xs leading-relaxed text-zinc-300">Registration Certificate (RC), Valid Insurance, Vehicle Inspection &amp; Photos</p>
      </div>
      <div class="rounded-xl border border-white/10 bg-[#0c0c10] p-4">
        <div class="text-xs font-bold uppercase tracking-wider text-red-500">4. Valuation &amp; Loan</div>
        <p class="mt-1.5 text-xs leading-relaxed text-zinc-300">Valuation Report, Sale Agreement, Foreclosure / NOC (for transfer/refinance)</p>
      </div>
    </div>
  `
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getInstagramAppIntentUrl(webUrl) {
  const clean = sanitizeUrl(webUrl);
  // Strip protocol for Android intent URI; falls back to webUrl if app isn't installed
  const noProto = clean.replace(/^https?:\/\//i, '');
  const encodedFallback = encodeURIComponent(clean);
  return `intent://${noProto}#Intent;package=com.instagram.android;scheme=https;S.browser_fallback_url=${encodedFallback};end`;
}

function isAndroidDevice() {
  return /Android/i.test(navigator.userAgent || '');
}

function sanitizeUrl(url) {
  const clean = String(url || '').trim();
  if (/^https?:\/\//i.test(clean)) return clean;
  return DEFAULT_REELS_URL;
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('opacity-0', 'translate-y-4');
  toast.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-4');
    toast.classList.remove('opacity-100', 'translate-y-0');
  }, 3200);
}

function getLocalStorage(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

function setLocalStorage(key, val) {
  try { localStorage.setItem(key, val); } catch (e) {}
}

function removeLocalStorage(key) {
  try { localStorage.removeItem(key); } catch (e) {}
}

function getActiveCloudUrl() {
  const saved = (getLocalStorage(STORAGE_SYNC_KEY) || '').trim();
  return (saved || CLOUD_SYNC_URL || '').replace(/\/+$/, '');
}

function normalizeConfig(raw) {
  if (!raw || typeof raw !== 'object') return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  const lineup = Array.isArray(raw.lineup) && raw.lineup.length > 0
    ? raw.lineup.map((item, idx) => {
        const fallback = DEFAULT_CONFIG.lineup[idx] || { model: 'Vehicle', service: 'Detailing', reelUrl: DEFAULT_REELS_URL };
        return {
          model: String(item.model || fallback.model),
          service: String(item.service || fallback.service),
          reelUrl: sanitizeUrl(item.reelUrl || fallback.reelUrl)
        };
      })
    : JSON.parse(JSON.stringify(DEFAULT_CONFIG.lineup));

  return {
    enabled: raw.enabled !== false,
    speed: Math.min(60, Math.max(10, Number(raw.speed) || 24)),
    offersText: String(raw.offersText || DEFAULT_CONFIG.offersText).trim(),
    lineup,
    updatedAt: Number(raw.updatedAt) || 0
  };
}

function renderOfferBar() {
  const bar = document.getElementById('offerBar');
  const track = document.getElementById('offerMarqueeTrack');
  if (!bar || !track) return;

  const text = (activeConfig.offersText || '').trim();
  if (!activeConfig.enabled || !text) {
    bar.classList.add('hidden');
    return;
  }

  bar.classList.remove('hidden');
  track.style.setProperty('--marquee-duration', `${activeConfig.speed || 24}s`);

  const segments = text.split('•').map(s => s.trim()).filter(Boolean);
  const items = segments.length > 0 ? segments : [text];

  // Build one full run and duplicate it for a seamless infinite right-to-left loop
  const singlePass = items.map(item =>
    `<span class="offer-marquee-item"><span class="offer-marquee-dot"></span>${escapeHtml(item)}</span>`
  ).join('');
  track.innerHTML = singlePass + singlePass;
}

function selectServiceAndScroll(serviceVal) {
  const sel = document.getElementById('serviceSelect');
  if (sel) sel.value = serviceVal;
  if (serviceVal.includes('Pick & Drop')) {
    const chk = document.getElementById('pickDropCheck');
    if (chk) chk.checked = true;
  }
  const bookingEl = document.getElementById('booking');
  if (bookingEl) bookingEl.scrollIntoView({ behavior: 'smooth' });
  showToast('Selected: ' + serviceVal);
}

function renderServices(filter) {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;
  const items = filter === 'all' ? servicesData : servicesData.filter(s => s.category === filter);
  grid.innerHTML = items.map(s => `
    <div class="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c0c0f] p-6 transition red-border-glow">
      <div>
        <div class="flex items-center justify-between">
          <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600/15 text-red-500">
            <i data-lucide="${s.icon}" class="h-5 w-5"></i>
          </div>
          <span class="rounded-full border border-white/10 bg-zinc-900 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-zinc-300">
            ${s.badge}
          </span>
        </div>
        <h3 class="font-display mt-5 text-2xl font-bold uppercase text-white">${s.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-zinc-400">${s.desc}</p>
      </div>
      <button type="button" data-book-service="${escapeHtml(s.serviceValue)}"
              class="book-service-btn mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-500 transition hover:text-red-400">
        Book This Service <i data-lucide="arrow-right" class="h-4 w-4"></i>
      </button>
    </div>
  `).join('');
  if (window.lucide) lucide.createIcons();
}

function renderPackages() {
  const grid = document.getElementById('packagesGrid');
  if (!grid) return;
  grid.innerHTML = packagesData.map(p => `
    <div class="flex flex-col justify-between rounded-2xl border ${p.highlight ? 'border-red-600 bg-gradient-to-b from-red-950/35 to-[#0c0c0f] red-glow' : 'border-white/10 bg-[#0c0c0f]'} p-6 transition red-border-glow">
      <div>
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold uppercase tracking-wider ${p.highlight ? 'text-red-400' : 'text-zinc-400'}">${p.tag}</span>
          ${p.highlight ? '<span class="rounded bg-red-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Popular</span>' : ''}
        </div>
        <h3 class="font-display mt-2 text-2xl font-bold uppercase text-white">${p.name}</h3>
        <div class="mt-3 font-display text-4xl font-bold text-red-500">${p.price}</div>
        <ul class="mt-5 space-y-2.5 text-xs text-zinc-300">
          ${p.features.map(f => `
            <li class="flex items-start gap-2">
              <i data-lucide="check" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-500"></i>
              <span>${f}</span>
            </li>
          `).join('')}
        </ul>
      </div>
      <button type="button" data-book-service="${escapeHtml(p.selectVal)}"
              class="book-service-btn mt-6 w-full rounded-xl ${p.highlight ? 'bg-red-600 text-white hover:bg-red-500' : 'border border-white/15 bg-zinc-900 text-white hover:border-red-500'} py-3 text-xs font-bold uppercase tracking-wider transition">
        Choose ${p.name}
      </button>
    </div>
  `).join('');
}

function renderLineup() {
  const grid = document.getElementById('lineupGrid');
  if (!grid) return;
  grid.innerHTML = activeConfig.lineup.map(v => `
    <a href="${escapeHtml(sanitizeUrl(v.reelUrl))}" data-reel-url="${escapeHtml(sanitizeUrl(v.reelUrl))}" target="_blank" rel="noopener noreferrer"
       class="lineup-reel-card group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0c0c0f] p-4 transition red-border-glow hover:-translate-y-0.5">
      <div>
        <div class="flex items-center justify-between gap-2">
          <span class="font-display text-lg font-bold uppercase text-white transition group-hover:text-red-400">${escapeHtml(v.model)}</span>
          <i data-lucide="car" class="h-4 w-4 shrink-0 text-red-500"></i>
        </div>
        <p class="mt-1.5 text-xs text-zinc-400">${escapeHtml(v.service)}</p>
      </div>
      <div class="mt-3.5 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] font-bold uppercase tracking-wider text-red-500">
        <span class="inline-flex items-center gap-1.5">
          <i data-lucide="instagram" class="h-3.5 w-3.5"></i>
          Watch Reel
        </span>
        <i data-lucide="arrow-up-right" class="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
      </div>
    </a>
  `).join('');
  if (window.lucide) lucide.createIcons();
}

function setLoanTab(tabKey) {
  document.querySelectorAll('.loan-tab-btn').forEach(btn => {
    if (btn.dataset.loanTab === tabKey) {
      btn.classList.add('tab-active');
      btn.classList.remove('bg-zinc-900', 'text-zinc-300');
    } else {
      btn.classList.remove('tab-active');
      btn.classList.add('bg-zinc-900', 'text-zinc-300');
    }
  });
  const el = document.getElementById('loanTabContent');
  if (el) el.innerHTML = loanTabsContent[tabKey];
  if (window.lucide) lucide.createIcons();
}

function buildWhatsappMessage() {
  const name = document.getElementById('custName').value.trim() || 'Customer';
  const phone = document.getElementById('custPhone').value.trim() || 'Not provided';
  const model = document.getElementById('vehicleModel').value.trim() || 'Vehicle';
  const service = document.getElementById('serviceSelect').value;
  const date = document.getElementById('preferredDate').value || 'Flexible';
  const pickDrop = document.getElementById('pickDropCheck').checked ? 'Yes (within 5 km Gonda)' : 'No (Studio Visit)';
  const notes = document.getElementById('custNotes').value.trim();

  const lines = [
    '*Hi Blackline Automotive! I want to book a service:*',
    '',
    `• Name: *${name}*`,
    `• Phone: *${phone}*`,
    `• Vehicle: *${model}*`,
    `• Service/Package: *${service}*`,
    `• Preferred Date: *${date}*`,
    `• Pick & Drop: *${pickDrop}*`
  ];
  if (notes) {
    lines.push(`• Notes: *${notes}*`);
  }

  const formatted = lines.join('\n');
  return {
    url: `https://wa.me/919194230021?text=${encodeURIComponent(formatted)}`,
    plain: formatted
  };
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast('Copied to clipboard!');
  } catch (err) {
    showToast('Ready to send!');
  }
  document.body.removeChild(ta);
}

// --- Load Live Configuration (Cloud Sync > offers.json > localStorage > defaults) ---
async function loadSiteConfig() {
  let localCfg = null;
  try {
    const rawLocal = getLocalStorage(STORAGE_CONFIG_KEY);
    if (rawLocal) localCfg = normalizeConfig(JSON.parse(rawLocal));
  } catch (e) {}

  let fileCfg = null;
  try {
    const res = await fetch(`offers.json?t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) fileCfg = normalizeConfig(await res.json());
  } catch (e) {}

  let cloudCfg = null;
  const cloudUrl = getActiveCloudUrl();
  if (cloudUrl) {
    try {
      const res = await fetch(`${cloudUrl}/blackline_config.json?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data === 'object') cloudCfg = normalizeConfig(data);
      }
    } catch (e) {}
  }

  // Pick the newest available source
  const candidates = [localCfg, fileCfg, cloudCfg].filter(Boolean);
  if (candidates.length > 0) {
    candidates.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    activeConfig = candidates[0];
  }

  renderOfferBar();
  renderLineup();
}

// --- Admin Panel Logic ---
function openAdminModal() {
  const modal = document.getElementById('adminModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');

  const isLoggedIn = getLocalStorage(STORAGE_SESSION_KEY) === 'true';
  toggleAdminViews(isLoggedIn);
  if (isLoggedIn) populateAdminForm();
  if (window.lucide) lucide.createIcons();
}

function closeAdminModal() {
  const modal = document.getElementById('adminModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  if (window.location.hash === '#admin') {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

function toggleAdminViews(isLoggedIn) {
  const loginView = document.getElementById('adminLoginView');
  const dashView = document.getElementById('adminDashboardView');
  const logoutBtn = document.getElementById('adminLogoutBtn');
  if (!loginView || !dashView) return;

  if (isLoggedIn) {
    loginView.classList.add('hidden');
    dashView.classList.remove('hidden');
    if (logoutBtn) logoutBtn.classList.remove('hidden');
  } else {
    loginView.classList.remove('hidden');
    dashView.classList.add('hidden');
    if (logoutBtn) logoutBtn.classList.add('hidden');
  }
}

function populateAdminForm() {
  document.getElementById('adminOfferEnabled').checked = !!activeConfig.enabled;
  document.getElementById('adminOfferText').value = activeConfig.offersText || '';
  document.getElementById('adminOfferSpeed').value = String(activeConfig.speed || 24);
  document.getElementById('adminCloudUrl').value = getActiveCloudUrl();

  const reelList = document.getElementById('adminReelList');
  reelList.innerHTML = activeConfig.lineup.map((item, idx) => `
    <div class="rounded-xl border border-white/10 bg-black/70 p-3">
      <label for="reelUrl_${idx}" class="mb-1 flex items-center justify-between text-xs font-bold text-white">
        <span>${escapeHtml(item.model)}</span>
        <span class="text-[10px] font-normal text-zinc-400">${escapeHtml(item.service)}</span>
      </label>
      <input id="reelUrl_${idx}" data-reel-index="${idx}" type="url" value="${escapeHtml(item.reelUrl)}"
             placeholder="https://www.instagram.com/reel/..."
             class="w-full rounded-lg border border-white/15 bg-zinc-950 px-3 py-2 text-xs text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none" />
    </div>
  `).join('');
}

function readAdminFormToConfig() {
  const updatedLineup = activeConfig.lineup.map((item, idx) => {
    const input = document.getElementById(`reelUrl_${idx}`);
    return {
      model: item.model,
      service: item.service,
      reelUrl: sanitizeUrl(input ? input.value : item.reelUrl)
    };
  });

  return {
    enabled: document.getElementById('adminOfferEnabled').checked,
    speed: Number(document.getElementById('adminOfferSpeed').value) || 24,
    offersText: document.getElementById('adminOfferText').value.trim(),
    lineup: updatedLineup,
    updatedAt: Date.now()
  };
}

function setAdminStatus(msg, isError) {
  const el = document.getElementById('adminStatusMsg');
  if (!el) return;
  el.textContent = msg;
  el.className = `mt-3 rounded-lg border px-3 py-2 text-xs font-medium ${
    isError
      ? 'border-red-500/60 bg-red-950/50 text-red-200'
      : 'border-emerald-500/50 bg-emerald-950/40 text-emerald-200'
  }`;
  el.classList.remove('hidden');
}

function downloadOffersJson(cfg) {
  const blob = new Blob([JSON.stringify(cfg, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'offers.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(a.href);
}

document.addEventListener('DOMContentLoaded', () => {
  renderServices('all');
  renderPackages();
  renderOfferBar();
  renderLineup();
  setLoanTab('eligibility');
  if (window.lucide) lucide.createIcons();

  // Fetch live config from offers.json / cloud sync
  loadSiteConfig();

  // Open admin modal automatically if URL ends with #admin
  if (window.location.hash === '#admin') {
    openAdminModal();
  }
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#admin') openAdminModal();
  });

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });

  document.getElementById('serviceFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.service-filter-btn');
    if (!btn) return;
    document.querySelectorAll('.service-filter-btn').forEach(b => {
      b.classList.remove('tab-active');
      b.classList.add('bg-zinc-900/80', 'text-zinc-300');
    });
    btn.classList.add('tab-active');
    btn.classList.remove('bg-zinc-900/80', 'text-zinc-300');
    renderServices(btn.dataset.filter);
  });

  document.body.addEventListener('click', (e) => {
    const reelCard = e.target.closest('.lineup-reel-card');
    if (reelCard) {
      const reelUrl = sanitizeUrl(reelCard.dataset.reelUrl || reelCard.getAttribute('href'));
      if (isAndroidDevice() && /instagram\.com/i.test(reelUrl)) {
        e.preventDefault();
        window.location.href = getInstagramAppIntentUrl(reelUrl);
      }
      return;
    }
    const btn = e.target.closest('.book-service-btn');
    if (!btn) return;
    selectServiceAndScroll(btn.dataset.bookService);
  });

  document.querySelectorAll('.loan-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => setLoanTab(btn.dataset.loanTab));
  });

  document.getElementById('loanWhatsappBtn').addEventListener('click', () => {
    selectServiceAndScroll('Used Car Loan Enquiry');
  });

  document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const { url } = buildWhatsappMessage();
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your booking details!');
  });

  document.getElementById('copyMsgBtn').addEventListener('click', () => {
    const { plain } = buildWhatsappMessage();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(plain).then(() => {
        showToast('Booking details copied to clipboard!');
      }).catch(() => fallbackCopy(plain));
    } else {
      fallbackCopy(plain);
    }
  });

  // Admin triggers
  document.getElementById('openAdminBtn').addEventListener('click', openAdminModal);
  document.getElementById('closeAdminBtn').addEventListener('click', closeAdminModal);
  document.getElementById('adminModal').addEventListener('click', (e) => {
    if (e.target.id === 'adminModal') closeAdminModal();
  });

  document.getElementById('adminLogoutBtn').addEventListener('click', () => {
    removeLocalStorage(STORAGE_SESSION_KEY);
    toggleAdminViews(false);
    document.getElementById('adminLoginError').classList.add('hidden');
    showToast('Admin logged out.');
  });

  document.getElementById('adminLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('adminUsername').value.trim();
    const pass = document.getElementById('adminPassword').value;
    const errEl = document.getElementById('adminLoginError');

    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      errEl.classList.add('hidden');
      setLocalStorage(STORAGE_SESSION_KEY, 'true');
      toggleAdminViews(true);
      populateAdminForm();
      if (window.lucide) lucide.createIcons();
      showToast('Welcome, Blackline Admin!');
    } else {
      errEl.classList.remove('hidden');
    }
  });

  document.getElementById('adminSaveForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const newCfg = readAdminFormToConfig();
    const cloudUrl = document.getElementById('adminCloudUrl').value.trim().replace(/\/+$/, '');
    setLocalStorage(STORAGE_SYNC_KEY, cloudUrl);
    setLocalStorage(STORAGE_CONFIG_KEY, JSON.stringify(newCfg));
    activeConfig = newCfg;
    renderOfferBar();
    renderLineup();

    if (cloudUrl) {
      try {
        const res = await fetch(`${cloudUrl}/blackline_config.json`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newCfg)
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        setAdminStatus('Saved locally AND synced live to Cloud! All visitors will see this update immediately.', false);
        showToast('Live update synced to all visitors!');
      } catch (err) {
        setAdminStatus('Saved in this browser, but Cloud Sync failed. Check your Firebase DB URL or use Download offers.json.', true);
      }
    } else {
      setAdminStatus('Saved! Live on this browser immediately. To show for ALL visitors on live hosting, upload the downloaded offers.json OR add a free Firebase DB URL above.', false);
      showToast('Latest Offer & Reels saved!');
    }
  });

  document.getElementById('downloadOffersBtn').addEventListener('click', () => {
    const newCfg = readAdminFormToConfig();
    downloadOffersJson(newCfg);
    setAdminStatus('offers.json downloaded! Upload/replace it in your hosting folder next to index.html so all visitors see the new offer live.', false);
  });

  document.getElementById('resetOffersBtn').addEventListener('click', () => {
    removeLocalStorage(STORAGE_CONFIG_KEY);
    activeConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    renderOfferBar();
    renderLineup();
    populateAdminForm();
    setAdminStatus('Reset to default Blackline offers and Instagram Reels URLs.', false);
    showToast('Reset to defaults!');
  });
});
