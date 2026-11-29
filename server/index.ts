import cors from 'cors';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import {
  B2B_BULK_SEED,
  DELIVERY_SLOTS,
  NEARBY_PANDITS,
  POOJA_RITUALS,
  SAMAGRI_CATALOG,
  SAMPLE_PANDIT_LISTS,
} from '../shared/catalog';
import { parsePanditList } from '../shared/parser';
import { BundleTier, DeliverySlotId, OrderRecord, RegionVariant, StartupOpsSummary } from '../shared/types';
import {
  adjustStockQty,
  advanceOrderStage,
  getOpsState,
  listOrders,
  saveOrder,
  toggleWarehouseStatus,
} from './store';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'anushthan-api', timestamp: new Date().toISOString() });
});

app.get('/api/catalog', (_req, res) => {
  res.json({
    rituals: POOJA_RITUALS,
    items: SAMAGRI_CATALOG,
    deliverySlots: DELIVERY_SLOTS,
    samplePanditLists: SAMPLE_PANDIT_LISTS,
  });
});

app.post('/api/parse-list', (req, res) => {
  const rawText = typeof req.body?.text === 'string' ? req.body.text : '';
  if (!rawText.trim()) {
    res.status(400).json({ error: 'Please paste a Pandit list to parse.' });
    return;
  }
  const results = parsePanditList(rawText);
  const matchedCount = results.filter((r) => r.matchedItem !== null).length;
  res.json({
    results,
    matchedCount,
    totalLines: results.length,
  });
});

app.get('/api/orders', (_req, res) => {
  res.json({ orders: listOrders() });
});

app.post('/api/orders', (req, res) => {
  const body = req.body as {
    customerName?: string;
    phone?: string;
    address?: string;
    poojaId?: string;
    poojaName?: string;
    region?: RegionVariant;
    bundleTier?: BundleTier;
    slotId?: DeliverySlotId;
    nityaSubscription?: boolean;
    items?: Array<{ itemId: string; qty: number }>;
  };

  if (!body.customerName?.trim() || !body.address?.trim() || !Array.isArray(body.items) || body.items.length === 0) {
    res.status(400).json({ error: 'Customer name, address, and at least 1 selected item are required.' });
    return;
  }

  const slot = DELIVERY_SLOTS.find((s) => s.id === body.slotId) ?? DELIVERY_SLOTS[0];
  const resolvedItems = body.items
    .map((entry) => {
      const catalogItem = SAMAGRI_CATALOG.find((c) => c.id === entry.itemId);
      if (!catalogItem) return null;
      const qty = Math.max(1, Math.min(20, Number(entry.qty) || 1));
      return {
        itemId: catalogItem.id,
        name: catalogItem.name,
        qty,
        unit: catalogItem.unit,
        price: catalogItem.price,
        costPrice: catalogItem.costPrice,
        freshnessTier: catalogItem.freshnessTier,
        isPrivateLabel: catalogItem.isPrivateLabel,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (resolvedItems.length === 0) {
    res.status(400).json({ error: 'No valid catalog items in order.' });
    return;
  }

  const subtotal = resolvedItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCost = resolvedItems.reduce((sum, item) => sum + item.costPrice * item.qty, 0);
  const subscriptionDiscount = body.nityaSubscription ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - subscriptionDiscount + slot.fee;
  const grossMarginPct =
    subtotal > 0 ? Number((((subtotal - subscriptionDiscount - totalCost) / Math.max(1, subtotal - subscriptionDiscount)) * 100).toFixed(1)) : 0;

  const order: OrderRecord = {
    id: `ANU-2026-${Math.floor(1050 + Math.random() * 8900)}`,
    createdAt: new Date().toISOString(),
    customerName: body.customerName.trim(),
    phone: (body.phone ?? '+91 98000 00000').trim(),
    address: body.address.trim(),
    poojaId: body.poojaId ?? 'custom-pandit',
    poojaName: body.poojaName ?? 'Custom Pandit Samagri Kit',
    region: body.region ?? 'all',
    bundleTier: body.bundleTier ?? 'sampoorna',
    slotId: slot.id,
    nityaSubscription: Boolean(body.nityaSubscription),
    items: resolvedItems,
    subtotal,
    deliveryFee: slot.fee,
    subscriptionDiscount,
    total,
    grossMarginPct,
    statusStage: 'dry_kitted',
  };

  saveOrder(order);
  res.status(201).json({ order });
});

app.post('/api/orders/:id/advance', (req, res) => {
  const updated = advanceOrderStage(req.params.id);
  if (!updated) {
    res.status(404).json({ error: 'Order not found' });
    return;
  }
  res.json({ order: updated });
});

app.post('/api/ops/stock/:itemId', (req, res) => {
  const delta = Number(req.body?.delta);
  if (!Number.isFinite(delta)) {
    res.status(400).json({ error: 'Numeric delta required' });
    return;
  }
  const updated = adjustStockQty(req.params.itemId, delta);
  if (!updated) {
    res.status(404).json({ error: 'Stock item not found' });
    return;
  }
  res.json({ stock: updated });
});

app.post('/api/ops/warehouses/:id/toggle', (req, res) => {
  const updated = toggleWarehouseStatus(req.params.id);
  if (!updated) {
    res.status(404).json({ error: 'Warehouse not found' });
    return;
  }
  res.json({ warehouse: updated });
});

app.get('/api/ops/summary', (_req, res) => {
  const orders = listOrders();
  const ops = getOpsState();

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const avgAov = orders.length ? Math.round(totalRevenue / orders.length) : 0;

  let dryCount = 0;
  let dairyCount = 0;
  let mandiCount = 0;
  let privateLabelRev = 0;
  let totalItemRev = 0;
  let totalCost = 0;

  for (const order of orders) {
    for (const item of order.items) {
      const lineRev = item.price * item.qty;
      const lineCost = item.costPrice * item.qty;
      totalItemRev += lineRev;
      totalCost += lineCost;
      if (item.isPrivateLabel) privateLabelRev += lineRev;
      if (item.freshnessTier === 'dry_core') dryCount += item.qty;
      if (item.freshnessTier === 'chilled_dairy') dairyCount += item.qty;
      if (item.freshnessTier === 'mandi_fresh') mandiCount += item.qty;
    }
  }

  const blendedGrossMargin =
    totalItemRev > 0 ? Number((((totalItemRev - totalCost) / totalItemRev) * 100).toFixed(1)) : 52.0;
  const privateLabelShare =
    totalItemRev > 0 ? Number(((privateLabelRev / totalItemRev) * 100).toFixed(1)) : 68.0;

  const nityaOrders = orders.filter((o) => o.nityaSubscription).length;
  const nityaSubscribers = 184 + nityaOrders;

  const summary: StartupOpsSummary = {
    dbConnected: false,
    dbNeedsSchema: false,
    orderCount: orders.length,
    totalRevenue,
    totalCogs: totalCost,
    netContribution: Math.max(0, totalRevenue - totalCost - orders.length * 18),
    avgAov,
    blendedGrossMargin,
    privateLabelShare,
    monthlyBurn: 185000,
    cashBalance: 2640000,
    runwayMonths: 14.3,
    cac: 112,
    ltv: 3480,
    nityaSubscribers,
    nityaMrr: nityaSubscribers * 399,
    repeatRatePct: 64,
    spoilagePct: 1.4,
    avgRiderCost: 18,
    vidhiBoxEngagementPct: 82,
    b2bBulkRevenue: B2B_BULK_SEED.reduce(
      (s, b) => s + b.cartons * b.unitsPerCarton * b.wholesalePrice,
      0
    ),
    tierBreakdown: {
      dryCount,
      dairyCount,
      mandiCount,
    },
    dailyTrend: [
      { day: 'Mon', revenue: 18400, cogs: 8800, orders: 22 },
      { day: 'Tue', revenue: 21200, cogs: 10100, orders: 26 },
      { day: 'Wed', revenue: 19600, cogs: 9200, orders: 24 },
      { day: 'Thu', revenue: 28900, cogs: 13400, orders: 35 },
      { day: 'Fri', revenue: 24500, cogs: 11600, orders: 29 },
      { day: 'Sat', revenue: 34200, cogs: 15800, orders: 41 },
      { day: 'Today', revenue: Math.max(12500, totalRevenue + 9800), cogs: Math.max(5800, totalCost + 4600), orders: orders.length + 12 },
    ],
    upcomingFestivals: [
      { id: 'ekadashi', name: 'Mokshada Ekadashi', dateLabel: 'Dec 01', projectedOrders: 145, readinessPct: 96 },
      { id: 'purnima', name: 'Margashirsha Purnima', dateLabel: 'Dec 15', projectedOrders: 310, readinessPct: 88 },
      { id: 'makar', name: 'Makar Sankranti', dateLabel: 'Jan 14', projectedOrders: 620, readinessPct: 74 },
      { id: 'vasant', name: 'Vasant Panchami', dateLabel: 'Feb 02', projectedOrders: 480, readinessPct: 65 },
    ],
    orders,
    stock: ops.stock,
    warehouses: ops.warehouses,
    vendors: ops.vendors,
    pandits: NEARBY_PANDITS,
    panditBookings: [],
    b2bBulk: B2B_BULK_SEED,
  };

  res.json(summary);
});

// Serve built frontend in production if present
const distDir = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Anushthan API running on http://localhost:${PORT}`);
});
