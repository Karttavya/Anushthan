import fs from 'node:fs';
import path from 'node:path';
import { SAMAGRI_CATALOG } from '../shared/catalog';
import { OrderRecord, StockRecord, VendorRecord, WarehouseHub } from '../shared/types';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'orders.json');
const OPS_PATH = path.join(DATA_DIR, 'ops.json');

const SEED_ORDERS: OrderRecord[] = [];

interface OpsStoreData {
  stock: StockRecord[];
  warehouses: WarehouseHub[];
  vendors: VendorRecord[];
}

const SEED_WAREHOUSES: WarehouseHub[] = [
  {
    id: 'wh-noida',
    name: 'Noida Sec-62 Hub',
    city: 'NCR',
    type: 'Central Hub',
    capacityPct: 76,
    coldRoomTempC: 4,
    activePickers: 14,
    activeRiders: 18,
    skuCount: 28,
    status: 'live',
  },
  {
    id: 'wh-indirapuram',
    name: 'Indirapuram Pod',
    city: 'Ghaziabad',
    type: 'Dark Pod',
    capacityPct: 84,
    coldRoomTempC: 4,
    activePickers: 6,
    activeRiders: 11,
    skuCount: 24,
    status: 'surge',
  },
  {
    id: 'wh-pune',
    name: 'Kothrud Pod',
    city: 'Pune',
    type: 'Dark Pod',
    capacityPct: 62,
    coldRoomTempC: 5,
    activePickers: 7,
    activeRiders: 9,
    skuCount: 22,
    status: 'live',
  },
  {
    id: 'wh-patna',
    name: 'Patna Mandi Node',
    city: 'Bihar',
    type: 'Mandi Node',
    capacityPct: 54,
    coldRoomTempC: 6,
    activePickers: 5,
    activeRiders: 6,
    skuCount: 16,
    status: 'live',
  },
];

const SEED_VENDORS: VendorRecord[] = [
  {
    id: 'vnd-ghazipur',
    name: 'Ghazipur Phool Mandi',
    category: 'Mandi',
    dispatchWindow: '04:00 AM',
    payableAmount: 18400,
    reliabilityPct: 98,
    status: 'dispatched',
  },
  {
    id: 'vnd-dairy',
    name: 'Mother Dairy / Tabela',
    category: 'Dairy',
    dispatchWindow: '05:00 AM',
    payableAmount: 9200,
    reliabilityPct: 99,
    status: 'scheduled',
  },
  {
    id: 'vnd-bamboo',
    name: 'Samastipur Bamboo Guild',
    category: 'Artisan',
    dispatchWindow: 'Weekly',
    payableAmount: 24600,
    reliabilityPct: 96,
    status: 'settled',
  },
  {
    id: 'vnd-brass',
    name: 'Moradabad Brass Works',
    category: 'Private Label',
    dispatchWindow: 'Bi-weekly',
    payableAmount: 31500,
    reliabilityPct: 97,
    status: 'scheduled',
  },
];

function buildInitialStock(): StockRecord[] {
  const warehouseByTier: Record<StockRecord['freshnessTier'], string> = {
    dry_core: 'wh-noida',
    chilled_dairy: 'wh-indirapuram',
    mandi_fresh: 'wh-patna',
  };
  const qtySeed: Record<string, number> = {
    'roli-kumkum': 140,
    'moli-kalava': 185,
    'bhimseni-kapoor': 96,
    'akshat-rice': 110,
    'haldi-sabut': 75,
    'supari-laung-elaichi': 82,
    'janeu-jodi': 120,
    'cow-ghee-a2': 44,
    'cotton-batti': 210,
    'dhoop-agarbatti': 64,
    'hawan-samagri-herbal': 58,
    'panchmeva-pack': 42,
    'kamalgatta-kaudi': 36,
    'chana-jau-saptadhanya': 90,
    'gulal-chandan': 68,
    'pasai-chawal-mahua': 14,
    'chhath-soop-daura': 28,
    'ganga-jal-copper': 130,
    'lal-peela-vastra': 72,
    'kalash-matka-diya': 34,
    'nariyal-juta': 48,
    'brass-pancharti-thali': 19,
    'fresh-dahi': 32,
    'bhains-dahi-harchat': 12,
    'panchamrit-raw-milk': 28,
    'doobi-durva-21': 45,
    'aam-patta-toran': 38,
    'genda-phool-mala': 26,
    'kusha-palash-harchat': 11,
    'ganna-banana-chhath': 18,
    'modak-hibiscus-maharashtra': 22,
    'banana-leaf-arugampul-south': 25,
  };

  return SAMAGRI_CATALOG.map((item) => ({
    itemId: item.id,
    name: item.name,
    hindiName: item.hindiName,
    freshnessTier: item.freshnessTier,
    warehouseId: warehouseByTier[item.freshnessTier],
    qtyOnHand: qtySeed[item.id] ?? 40,
    reorderPoint: item.freshnessTier === 'dry_core' ? 30 : 15,
    unit: item.unit,
    costPrice: item.costPrice,
    price: item.price,
  }));
}

function ensureStore(): OrderRecord[] {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(SEED_ORDERS, null, 2), 'utf8');
    return SEED_ORDERS;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    const parsed = JSON.parse(raw) as OrderRecord[];
    return Array.isArray(parsed) ? parsed : SEED_ORDERS;
  } catch {
    return SEED_ORDERS;
  }
}

function ensureOpsStore(): OpsStoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(OPS_PATH)) {
    const seed: OpsStoreData = {
      stock: buildInitialStock(),
      warehouses: SEED_WAREHOUSES,
      vendors: SEED_VENDORS,
    };
    fs.writeFileSync(OPS_PATH, JSON.stringify(seed, null, 2), 'utf8');
    return seed;
  }
  try {
    const raw = fs.readFileSync(OPS_PATH, 'utf8');
    const parsed = JSON.parse(raw) as OpsStoreData;
    if (!Array.isArray(parsed.stock) || !Array.isArray(parsed.warehouses)) {
      throw new Error('Invalid ops store');
    }
    return parsed;
  } catch {
    const seed: OpsStoreData = {
      stock: buildInitialStock(),
      warehouses: SEED_WAREHOUSES,
      vendors: SEED_VENDORS,
    };
    fs.writeFileSync(OPS_PATH, JSON.stringify(seed, null, 2), 'utf8');
    return seed;
  }
}

function writeOpsStore(data: OpsStoreData): void {
  fs.writeFileSync(OPS_PATH, JSON.stringify(data, null, 2), 'utf8');
}

export function listOrders(): OrderRecord[] {
  return ensureStore().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function saveOrder(order: OrderRecord): OrderRecord {
  const existing = ensureStore();
  const updated = [order, ...existing];
  fs.writeFileSync(DB_PATH, JSON.stringify(updated, null, 2), 'utf8');

  // Decrement stock levels for ordered items
  const ops = ensureOpsStore();
  for (const line of order.items) {
    const stockRow = ops.stock.find((s) => s.itemId === line.itemId);
    if (stockRow) {
      stockRow.qtyOnHand = Math.max(0, stockRow.qtyOnHand - line.qty);
    }
  }
  writeOpsStore(ops);
  return order;
}

export function advanceOrderStage(orderId: string): OrderRecord | null {
  const stages: OrderRecord['statusStage'][] = [
    'dry_kitted',
    'mandi_sourced',
    'dairy_injected',
    'out_for_muhurat',
  ];
  const orders = ensureStore();
  const target = orders.find((o) => o.id === orderId);
  if (!target) return null;
  const idx = stages.indexOf(target.statusStage);
  target.statusStage = stages[Math.min(idx + 1, stages.length - 1)];
  fs.writeFileSync(DB_PATH, JSON.stringify(orders, null, 2), 'utf8');
  return target;
}

export function getOpsState(): OpsStoreData {
  return ensureOpsStore();
}

export function adjustStockQty(itemId: string, delta: number): StockRecord | null {
  const ops = ensureOpsStore();
  const row = ops.stock.find((s) => s.itemId === itemId);
  if (!row) return null;
  row.qtyOnHand = Math.max(0, row.qtyOnHand + delta);
  writeOpsStore(ops);
  return row;
}

export function toggleWarehouseStatus(warehouseId: string): WarehouseHub | null {
  const ops = ensureOpsStore();
  const wh = ops.warehouses.find((w) => w.id === warehouseId);
  if (!wh) return null;
  const cycle: WarehouseHub['status'][] = ['live', 'surge', 'maintenance'];
  wh.status = cycle[(cycle.indexOf(wh.status) + 1) % cycle.length];
  writeOpsStore(ops);
  return wh;
}
