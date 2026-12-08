// Sinkronisasi data berbasis ID Akun & Cabang (v5 - Harga Varian, Rasa, Toping, Ukuran & Extra Kopi)
const ACCOUNT_STORAGE_KEY = 'ALFARIZI_ACCOUNT_DB_V4';
const LEGACY_STORAGE_KEY = 'ALFARIZI_ACCOUNT_DB_V3';

function normalizeOptionItem(item, fallbackPrice = 0) {
  if (typeof item === 'string') {
    const trimmed = item.trim();
    const match = trimmed.match(/^(.*?)\s*\(\s*\+?rp?\s*([\d.,]+)\s*\)$/i);
    if (match) {
      const cleanName = match[1].trim();
      const num = Number(String(match[2]).replace(/[^0-9]/g, '')) || 0;
      return { name: cleanName || trimmed, price: num };
    }
    return { name: trimmed, price: Number(fallbackPrice || 0) };
  }
  if (item && typeof item === 'object') {
    const name = String(item.name || item.label || '').trim();
    const rawPrice = item.price !== undefined ? item.price : (item.addPrice !== undefined ? item.addPrice : fallbackPrice);
    const price = Math.max(0, Number(String(rawPrice || 0).replace(/[^0-9.-]/g, '')) || 0);
    return { name, price };
  }
  return { name: '', price: 0 };
}

function normalizeOptionList(list, fallbackPrice = 0) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const out = [];
  list.forEach(raw => {
    const opt = normalizeOptionItem(raw, fallbackPrice);
    if (!opt.name) return;
    const key = opt.name.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(opt);
  });
  return out;
}

function getDefaultVariantConfig(branchType = '') {
  const isCoffee = /coffee|kopi|brew/i.test(branchType || '');
  return {
    variants: isCoffee
      ? [
          { name: 'Original', price: 0 },
          { name: 'Gula Aren', price: 3000 },
          { name: 'Caramel', price: 4000 },
          { name: 'Hazelnut', price: 4000 },
          { name: 'Coklat', price: 3000 }
        ]
      : [
          { name: 'Original', price: 0 },
          { name: 'Pedas Level 1', price: 0 },
          { name: 'Pedas Level 2', price: 1000 },
          { name: 'Pedas Level 3', price: 2000 },
          { name: 'Manis Gurih', price: 0 }
        ],
    flavors: isCoffee
      ? [
          { name: 'Signature Blend', price: 0 },
          { name: 'Arabika', price: 3000 },
          { name: 'Robusta', price: 0 },
          { name: 'Matcha', price: 3000 },
          { name: 'Coklat', price: 2000 }
        ]
      : [
          { name: 'Original', price: 0 },
          { name: 'Kari Ayam', price: 2000 },
          { name: 'Keju Gurih', price: 3000 },
          { name: 'Bawang Pedas', price: 1500 }
        ],
    toppings: isCoffee
      ? [
          { name: 'Tanpa Topping', price: 0 },
          { name: 'Foam Susu', price: 3000 },
          { name: 'Choco Crumble', price: 4000 },
          { name: 'Caramel Drizzle', price: 3500 }
        ]
      : [
          { name: 'Tanpa Topping', price: 0 },
          { name: 'Telur Ceplok', price: 4000 },
          { name: 'Kornet & Keju', price: 7000 },
          { name: 'Bakso Iris', price: 5000 },
          { name: 'Sosis', price: 5000 }
        ],
    sizes: [
      { name: 'Normal', price: 0 },
      { name: 'Large', price: 3000 }
    ],
    coffeeExtras: [
      { name: 'Tanpa Extra', price: 0 },
      { name: 'Extra Ice', price: 0 },
      { name: 'Extra Espresso', price: 5000 },
      { name: 'Extra Ice + Extra Espresso', price: 5000 }
    ]
  };
}

function getNormalizedVariantConfig(branchOrType, rawConfig) {
  const isObj = branchOrType && typeof branchOrType === 'object';
  const branchType = isObj ? (branchOrType.type || '') : (branchOrType || '');
  const cfg = isObj ? (branchOrType.variantConfig || {}) : (rawConfig || {});
  const def = getDefaultVariantConfig(branchType);
  return {
    variants: cfg.variants !== undefined ? normalizeOptionList(cfg.variants, 0) : def.variants,
    flavors: cfg.flavors !== undefined ? normalizeOptionList(cfg.flavors, 0) : def.flavors,
    toppings: cfg.toppings !== undefined ? normalizeOptionList(cfg.toppings, 0) : def.toppings,
    sizes: cfg.sizes !== undefined ? normalizeOptionList(cfg.sizes, 0) : def.sizes,
    coffeeExtras: cfg.coffeeExtras !== undefined ? normalizeOptionList(cfg.coffeeExtras, 0) : def.coffeeExtras
  };
}

function formatOptionPriceTag(price) {
  const num = Math.max(0, Number(price || 0));
  return num > 0 ? `+Rp ${num.toLocaleString('id-ID')}` : 'Gratis (Rp 0)';
}

function getDefaultAlfariziDB() {
  return {
    companyName: 'Al Farizi',
    modalDeposit: 15000000,
    totalWithdraw: 2000000,
    branches: [
      {
        id: 'warmindo-maja',
        name: 'Warmindo Maja City',
        type: 'Warmindo',
        allocatedCapital: 0,
        isOpen: true,
        openDate: new Date().toISOString().slice(0, 10),
        variantConfig: getDefaultVariantConfig('Warmindo'),
        rawMaterials: [
          { id: 'rm1', name: 'Beras & Mie Instan', stock: '25 Pack', note: 'Stok awal harian' },
          { id: 'rm2', name: 'Telur, Sayur & Bumbu', stock: '10 Kg', note: 'Stok awal harian' },
          { id: 'rm3', name: 'Gas Elpiji & Air Galon', stock: '4 Tabung', note: 'Stok awal harian' }
        ],
        closings: [],
        menus: [
          { id: 'm1', name: 'Indomie Goreng Spesial', category: 'Makanan', price: 14000, stock: 45, sold: 18 },
          { id: 'm2', name: 'Indomie Kuah Kari Ayam', category: 'Makanan', price: 15000, stock: 30, sold: 12 },
          { id: 'm3', name: 'Es Teh Manis Jumbo', category: 'Minuman', price: 6000, stock: 60, sold: 25 },
          { id: 'm4', name: 'Kopi Susu Panas', category: 'Minuman', price: 7000, stock: 40, sold: 14 },
          { id: 'm5', name: 'Topping Telur Ceplok', category: 'Topping', price: 4000, stock: 50, sold: 20 },
          { id: 'm6', name: 'Topping Kornet & Keju', category: 'Topping', price: 7000, stock: 25, sold: 9 }
        ]
      },
      {
        id: 'brew-takle',
        name: 'Coffe Shop Brew & Takle',
        type: 'Coffee Shop',
        allocatedCapital: 0,
        isOpen: true,
        openDate: new Date().toISOString().slice(0, 10),
        variantConfig: getDefaultVariantConfig('Coffee Shop'),
        rawMaterials: [
          { id: 'rm4', name: 'Biji Kopi House Blend', stock: '6 Kg', note: 'Stok awal harian' },
          { id: 'rm5', name: 'Susu Segar UHT', stock: '24 Liter', note: 'Stok awal harian' },
          { id: 'rm6', name: 'Es Batu Kristal & Cup', stock: '15 Pack', note: 'Stok awal harian' }
        ],
        closings: [],
        menus: [
          { id: 'c1', name: 'Kopi Aren Signature', category: 'Kopi', price: 18000, stock: 40, sold: 16 },
          { id: 'c2', name: 'V60 Manual Brew Beans', category: 'Kopi', price: 24000, stock: 22, sold: 7 },
          { id: 'c3', name: 'Matcha Latte Creamy', category: 'Minuman', price: 21000, stock: 28, sold: 11 },
          { id: 'c4', name: 'Burnt Basque Cheesecake', category: 'Dessert', price: 25000, stock: 15, sold: 8 },
          { id: 'c5', name: 'Croffle Original Butter', category: 'Dessert', price: 16000, stock: 20, sold: 10 }
        ]
      }
    ],
    accounts: [
      { id: 'acc_maja_01', branchId: 'warmindo-maja', username: 'kasir_maja', pin: '1234' },
      { id: 'acc_brew_01', branchId: 'brew-takle', username: 'kasir_brewtakle', pin: '1234' }
    ],
    accountData: {
      'acc_maja_01': {
        branchId: 'warmindo-maja',
        transactions: [
          { id: 't3', time: new Date().toISOString(), branchId: 'warmindo-maja', branchName: 'Warmindo Maja City', accountId: 'acc_maja_01', type: 'PEMASUKAN', paymentMethod: 'CASH', note: '2x Indomie Goreng Spesial + 2x Es Teh Manis Jumbo', qty: 4, amount: 40000 }
        ],
        orderQueue: [],
        archivedDays: []
      },
      'acc_brew_01': {
        branchId: 'brew-takle',
        transactions: [
          { id: 't5', time: new Date().toISOString(), branchId: 'brew-takle', branchName: 'Coffe Shop Brew & Takle', accountId: 'acc_brew_01', type: 'PEMASUKAN', paymentMethod: 'QRIS', note: '1x Kopi Aren Signature + 1x Croffle Original Butter', qty: 2, amount: 34000 }
        ],
        orderQueue: [],
        archivedDays: []
      }
    },
    indukTransactions: [
      { id: 't1', time: new Date().toISOString(), branchId: null, branchName: 'Dompet Utama', accountId: 'INDUK', type: 'DEPOSIT', note: 'Modal awal pendirian perusahaan Al Farizi', qty: 1, amount: 15000000 },
      { id: 't2', time: new Date().toISOString(), branchId: null, branchName: 'Dompet Utama', accountId: 'INDUK', type: 'WITHDRAW', note: 'Penarikan dana awal (wajib catatan)', qty: 1, amount: 2000000 }
    ]
  };
}

function normalizeDB(rawObj) {
  const def = getDefaultAlfariziDB();
  const db = Object.assign({}, def, rawObj || {});
  db.modalDeposit = Number(db.modalDeposit || 0);
  db.totalWithdraw = Number(db.totalWithdraw || 0);
  db.branches = Array.isArray(db.branches) ? db.branches : def.branches;
  db.branches = db.branches.map(b => {
    const vc = getNormalizedVariantConfig(b);
    return Object.assign({
      allocatedCapital: 0,
      isOpen: true,
      openDate: new Date().toISOString().slice(0, 10),
      rawMaterials: [],
      closings: [],
      menus: []
    }, b, {
      allocatedCapital: Number(b.allocatedCapital || 0),
      isOpen: b.isOpen !== undefined ? Boolean(b.isOpen) : true,
      openDate: b.openDate || new Date().toISOString().slice(0, 10),
      variantConfig: vc,
      rawMaterials: Array.isArray(b.rawMaterials) ? b.rawMaterials : [],
      closings: Array.isArray(b.closings) ? b.closings : [],
      menus: Array.isArray(b.menus) ? b.menus : []
    });
  });
  db.accounts = Array.isArray(db.accounts) ? db.accounts : def.accounts;
  db.accountData = db.accountData || {};
  Object.keys(db.accountData).forEach(accId => {
    const bucket = db.accountData[accId] || {};
    db.accountData[accId] = Object.assign({
      branchId: null,
      transactions: [],
      orderQueue: [],
      archivedDays: []
    }, bucket, {
      transactions: Array.isArray(bucket.transactions) ? bucket.transactions : [],
      orderQueue: Array.isArray(bucket.orderQueue) ? bucket.orderQueue : [],
      archivedDays: Array.isArray(bucket.archivedDays) ? bucket.archivedDays : []
    });
  });
  db.indukTransactions = Array.isArray(db.indukTransactions) ? db.indukTransactions : def.indukTransactions;
  return db;
}

function loadLocalDB() {
  let raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
  if (!raw) {
    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      raw = legacy;
    }
  }
  if (!raw) {
    const init = getDefaultAlfariziDB();
    localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(init));
    return init;
  }
  try {
    const normalized = normalizeDB(JSON.parse(raw));
    localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(normalized));
    return normalized;
  } catch (_) {
    const init = getDefaultAlfariziDB();
    localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(init));
    return init;
  }
}

function saveLocalDB(db) {
  const normalized = normalizeDB(db);
  localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
}

async function cloudPullIfEnabled() {
  const cfg = window.ALFARIZI_CLOUD_CONFIG || {};
  if (!cfg.enabled || !cfg.supabaseUrl || !cfg.supabaseAnonKey) return loadLocalDB();
  try {
    const res = await fetch(`${cfg.supabaseUrl}/rest/v1/alfarizi_state?id=eq.main&select=payload`, {
      headers: {
        apikey: cfg.supabaseAnonKey,
        Authorization: `Bearer ${cfg.supabaseAnonKey}`
      }
    });
    if (!res.ok) return loadLocalDB();
    const rows = await res.json();
    if (Array.isArray(rows) && rows[0] && rows[0].payload) {
      return saveLocalDB(rows[0].payload);
    }
  } catch (_) {}
  return loadLocalDB();
}

async function cloudPushIfEnabled(db) {
  const normalized = saveLocalDB(db);
  const cfg = window.ALFARIZI_CLOUD_CONFIG || {};
  if (!cfg.enabled || !cfg.supabaseUrl || !cfg.supabaseAnonKey) return normalized;
  try {
    await fetch(`${cfg.supabaseUrl}/rest/v1/alfarizi_state?id=eq.main`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        apikey: cfg.supabaseAnonKey,
        Authorization: `Bearer ${cfg.supabaseAnonKey}`,
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({ payload: normalized, updated_at: new Date().toISOString() })
    });
  } catch (_) {}
  return normalized;
}

function getAllTransactions(db) {
  const accTxs = [];
  const accMap = db.accountData || {};
  Object.keys(accMap).forEach(accId => {
    const list = (accMap[accId] && accMap[accId].transactions) || [];
    list.forEach(t => accTxs.push({ ...t, accountId: t.accountId || accId }));
  });
  const indukTxs = (db.indukTransactions || []).map(t => ({ ...t, accountId: t.accountId || 'INDUK' }));
  return [...accTxs, ...indukTxs].sort((a, b) => new Date(b.time) - new Date(a.time));
}

function getAllOrderQueues(db) {
  const accMap = db.accountData || {};
  const out = [];
  Object.keys(accMap).forEach(accId => {
    const q = (accMap[accId] && accMap[accId].orderQueue) || [];
    q.forEach(item => out.push({ ...item, accountId: accId }));
  });
  return out;
}

function formatHariTanggalWIB(dateObj = new Date()) {
  const hariList = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const bulanList = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const wibFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false
  });
  const parts = {};
  wibFormatter.formatToParts(dateObj).forEach(p => { parts[p.type] = p.value; });
  const utcDate = new Date(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day)));
  const hari = hariList[utcDate.getUTCDay()];
  const tgl = `${Number(parts.day)} ${bulanList[Number(parts.month) - 1]} ${parts.year}`;
  const jam = `${parts.hour}.${parts.minute}.${parts.second} WIB`;
  return {
    full: `${hari}, ${tgl} • ${jam}`,
    dateOnly: `${hari}, ${tgl}`,
    timeOnly: jam,
    isoDateWIB: `${parts.year}-${parts.month}-${parts.day}`
  };
}
