// Sinkronisasi data berbasis ID Akun & Cabang
const ACCOUNT_STORAGE_KEY = 'ALFARIZI_ACCOUNT_DB_V3';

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
    // Data terikat ke ID Akun Kasir masing-masing agar saat akun dipindah ke device lain, input ikut terbawa
    accountData: {
      'acc_maja_01': {
        branchId: 'warmindo-maja',
        transactions: [
          { id: 't3', time: new Date().toISOString(), branchId: 'warmindo-maja', branchName: 'Warmindo Maja City', accountId: 'acc_maja_01', type: 'PEMASUKAN', note: '2x Indomie Goreng Spesial + 2x Es Teh Manis Jumbo', qty: 4, amount: 40000 },
          { id: 't4', time: new Date().toISOString(), branchId: 'warmindo-maja', branchName: 'Warmindo Maja City', accountId: 'acc_maja_01', type: 'PENGELUARAN', note: 'Belanja gas elpiji & bumbu dapur', qty: 1, amount: 85000 }
        ],
        orderQueue: []
      },
      'acc_brew_01': {
        branchId: 'brew-takle',
        transactions: [
          { id: 't5', time: new Date().toISOString(), branchId: 'brew-takle', branchName: 'Coffe Shop Brew & Takle', accountId: 'acc_brew_01', type: 'PEMASUKAN', note: '1x Kopi Aren Signature + 1x Croffle Original Butter', qty: 2, amount: 34000 }
        ],
        orderQueue: []
      }
    },
    indukTransactions: [
      { id: 't1', time: new Date().toISOString(), branchId: null, branchName: 'Sistem Induk', accountId: 'INDUK', type: 'DEPOSIT', note: 'Modal awal pendirian perusahaan Al Farizi', qty: 1, amount: 15000000 },
      { id: 't2', time: new Date().toISOString(), branchId: null, branchName: 'Sistem Induk', accountId: 'INDUK', type: 'WITHDRAW', note: 'Penarikan dana pribadi owner (wajib catatan)', qty: 1, amount: 2000000 }
    ]
  };
}

function loadLocalDB() {
  const raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
  if (!raw) {
    const init = getDefaultAlfariziDB();
    localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(init));
    return init;
  }
  return JSON.parse(raw);
}

function saveLocalDB(db) {
  localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(db));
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
      saveLocalDB(rows[0].payload);
      return rows[0].payload;
    }
  } catch (_) {}
  return loadLocalDB();
}

async function cloudPushIfEnabled(db) {
  saveLocalDB(db);
  const cfg = window.ALFARIZI_CLOUD_CONFIG || {};
  if (!cfg.enabled || !cfg.supabaseUrl || !cfg.supabaseAnonKey) return;
  try {
    await fetch(`${cfg.supabaseUrl}/rest/v1/alfarizi_state?id=eq.main`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        apikey: cfg.supabaseAnonKey,
        Authorization: `Bearer ${cfg.supabaseAnonKey}`,
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({ payload: db, updated_at: new Date().toISOString() })
    });
  } catch (_) {}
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
