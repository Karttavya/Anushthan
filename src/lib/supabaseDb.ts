import { createClient } from '@supabase/supabase-js';
import { B2B_BULK_SEED, NEARBY_PANDITS, SAMAGRI_CATALOG } from '../../shared/catalog';
import {
  B2BBulkRecord,
  OrderRecord,
  PanditBooking,
  PanditProfile,
  StartupOpsSummary,
  StockRecord,
  VendorRecord,
  WarehouseHub,
} from '../../shared/types';

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://wzurinxldonirzbpscqu.supabase.co';
const SUPABASE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_3VOKcNM-lvHfBkUvtC1UgQ_-RhfwP9T';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const INITIAL_WAREHOUSES: WarehouseHub[] = [
  {
    id: 'wh-noida',
    name: 'Noida Sec-62 Hub',
    city: 'NCR',
    type: 'Central Hub',
    capacityPct: 76,
    coldRoomTempC: 4,
    activePickers: 14,
    activeRiders: 18,
    skuCount: 32,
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
    skuCount: 26,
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
    skuCount: 24,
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
    skuCount: 18,
    status: 'live',
  },
];

const INITIAL_VENDORS: VendorRecord[] = [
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

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'ANU-2026-1041',
    createdAt: '2026-11-27T05:10:00.000Z',
    customerName: 'Priya Mishra',
    phone: '+91 98112 44021',
    address: 'B-402, Indirapuram, Ghaziabad',
    lat: 28.6419,
    lng: 77.3714,
    poojaId: 'chhath-pooja',
    poojaName: 'Chhath Pooja (4-Day Arghya Kit)',
    region: 'bihar_purvanchal',
    bundleTier: 'sampoorna',
    nityaSubscription: true,
    items: [
      {
        itemId: 'chhath-soop-daura',
        name: 'Handwoven Bamboo Soop, Daura & Thekua Pack',
        qty: 1,
        unit: '2 soop + 1 daura + mix',
        price: 390,
        costPrice: 185,
        freshnessTier: 'dry_core',
        isPrivateLabel: true,
      },
      {
        itemId: 'cow-ghee-a2',
        name: 'Vedic A2 Bilona Cow Ghee',
        qty: 1,
        unit: '200ml jar',
        price: 265,
        costPrice: 145,
        freshnessTier: 'dry_core',
        isPrivateLabel: true,
      },
    ],
    subtotal: 655,
    deliveryFee: 0,
    subscriptionDiscount: 65,
    total: 590,
    grossMarginPct: 49.5,
    statusStage: 'dairy_injected',
  },
  {
    id: 'ANU-2026-1042',
    createdAt: '2026-11-27T05:35:00.000Z',
    customerName: 'Rohan Deshmukh',
    phone: '+91 98204 71290',
    address: '14, Kothrud, Pune',
    lat: 18.5074,
    lng: 73.8077,
    poojaId: 'ganesh-chaturthi',
    poojaName: 'Ganesh Sthapana & Archana',
    region: 'maharashtra',
    bundleTier: 'yajman',
    nityaSubscription: false,
    items: [
      {
        itemId: 'doobi-durva-21',
        name: 'Fresh Green Doobi / Durva (21-Blade Tied)',
        qty: 1,
        unit: '21-blade bundle',
        price: 25,
        costPrice: 8,
        freshnessTier: 'mandi_fresh',
        isPrivateLabel: false,
      },
      {
        itemId: 'brass-pancharti-thali',
        name: 'Moradabad Pure Brass Pancharti & Bell',
        qty: 1,
        unit: 'heirloom set',
        price: 490,
        costPrice: 230,
        freshnessTier: 'dry_core',
        isPrivateLabel: true,
      },
    ],
    subtotal: 515,
    deliveryFee: 0,
    subscriptionDiscount: 0,
    total: 515,
    grossMarginPct: 53.8,
    statusStage: 'out_for_muhurat',
  },
];

function buildInitialStock(): StockRecord[] {
  const warehouseByTier: Record<StockRecord['freshnessTier'], string> = {
    dry_core: 'wh-noida',
    chilled_dairy: 'wh-indirapuram',
    mandi_fresh: 'wh-patna',
  };
  return SAMAGRI_CATALOG.map((item, idx) => ({
    itemId: item.id,
    name: item.name,
    hindiName: item.hindiName,
    freshnessTier: item.freshnessTier,
    warehouseId: warehouseByTier[item.freshnessTier],
    qtyOnHand: idx % 5 === 0 ? 12 : 45 + (idx % 4) * 18,
    reorderPoint: item.freshnessTier === 'dry_core' ? 25 : 15,
    unit: item.unit,
    costPrice: item.costPrice,
    price: item.price,
  }));
}

let seededThisSession = false;

async function ensureSeededInSupabase(): Promise<{ ok: boolean; needsSchema: boolean }> {
  const probe = await supabase.from('anushthan_warehouses').select('id').limit(1);
  if (probe.error) {
    const code = probe.error.code ?? '';
    const msg = probe.error.message ?? '';
    const missingTable =
      code === 'PGRST205' ||
      code === '42P01' ||
      msg.includes('Could not find the table') ||
      msg.includes('does not exist');
    return { ok: false, needsSchema: missingTable };
  }

  if (!seededThisSession) {
    seededThisSession = true;

    if ((probe.data ?? []).length === 0) {
      await supabase.from('anushthan_warehouses').upsert(
        INITIAL_WAREHOUSES.map((w) => ({
          id: w.id,
          name: w.name,
          city: w.city,
          type: w.type,
          capacity_pct: w.capacityPct,
          cold_room_temp_c: w.coldRoomTempC,
          active_pickers: w.activePickers,
          active_riders: w.activeRiders,
          sku_count: w.skuCount,
          status: w.status,
        })),
        { onConflict: 'id' }
      );
    }

    const stockProbe = await supabase.from('anushthan_stock').select('item_id').limit(1);
    if (!stockProbe.error && (stockProbe.data ?? []).length === 0) {
      await supabase.from('anushthan_stock').upsert(
        buildInitialStock().map((s) => ({
          item_id: s.itemId,
          name: s.name,
          hindi_name: s.hindiName,
          freshness_tier: s.freshnessTier,
          warehouse_id: s.warehouseId,
          qty_on_hand: s.qtyOnHand,
          reorder_point: s.reorderPoint,
          unit: s.unit,
          cost_price: s.costPrice,
          price: s.price,
        })),
        { onConflict: 'item_id' }
      );
    }

    const vendorProbe = await supabase.from('anushthan_vendors').select('id').limit(1);
    if (!vendorProbe.error && (vendorProbe.data ?? []).length === 0) {
      await supabase.from('anushthan_vendors').upsert(
        INITIAL_VENDORS.map((v) => ({
          id: v.id,
          name: v.name,
          category: v.category,
          dispatch_window: v.dispatchWindow,
          payable_amount: v.payableAmount,
          reliability_pct: v.reliabilityPct,
          status: v.status,
        })),
        { onConflict: 'id' }
      );
    }

    const panditProbe = await supabase.from('anushthan_pandits').select('id').limit(1);
    if (!panditProbe.error && (panditProbe.data ?? []).length === 0) {
      await supabase.from('anushthan_pandits').upsert(
        NEARBY_PANDITS.map((p) => ({
          id: p.id,
          name: p.name,
          hindi_name: p.hindiName,
          specialty: p.specialty,
          languages: p.languages,
          distance_km: p.distanceKm,
          rating: p.rating,
          dakshina: p.dakshina,
          phone: p.phone,
          city: p.city,
          available: p.available,
        })),
        { onConflict: 'id' }
      );
    }

    const b2bProbe = await supabase.from('anushthan_b2b_bulk').select('id').limit(1);
    if (!b2bProbe.error && (b2bProbe.data ?? []).length === 0) {
      await supabase.from('anushthan_b2b_bulk').upsert(
        B2B_BULK_SEED.map((b) => ({
          id: b.id,
          partner_name: b.partnerName,
          sku_bundle: b.skuBundle,
          cartons: b.cartons,
          units_per_carton: b.unitsPerCarton,
          wholesale_price: b.wholesalePrice,
          margin_pct: b.marginPct,
          status: b.status,
        })),
        { onConflict: 'id' }
      );
    }

    const orderProbe = await supabase.from('anushthan_orders').select('id').limit(1);
    if (!orderProbe.error && (orderProbe.data ?? []).length === 0) {
      await supabase.from('anushthan_orders').upsert(
        INITIAL_ORDERS.map((o) => ({
          id: o.id,
          created_at: o.createdAt,
          customer_name: o.customerName,
          phone: o.phone,
          address: o.address,
          lat: o.lat ?? null,
          lng: o.lng ?? null,
          pooja_id: o.poojaId,
          pooja_name: o.poojaName,
          region: o.region,
          bundle_tier: o.bundleTier,
          nitya_subscription: o.nityaSubscription,
          items: o.items,
          subtotal: o.subtotal,
          delivery_fee: o.deliveryFee,
          subscription_discount: o.subscriptionDiscount,
          total: o.total,
          gross_margin_pct: o.grossMarginPct,
          status_stage: o.statusStage,
        })),
        { onConflict: 'id' }
      );
    }
  }

  return { ok: true, needsSchema: false };
}

function buildSummaryObject(params: {
  dbConnected: boolean;
  dbNeedsSchema: boolean;
  orders: OrderRecord[];
  stock: StockRecord[];
  warehouses: WarehouseHub[];
  vendors: VendorRecord[];
  pandits: PanditProfile[];
  panditBookings: PanditBooking[];
  b2bBulk: B2BBulkRecord[];
}): StartupOpsSummary {
  const {
    dbConnected,
    dbNeedsSchema,
    orders,
    stock,
    warehouses,
    vendors,
    pandits,
    panditBookings,
    b2bBulk,
  } = params;

  const totalRevenue = orders.reduce((s, o) => s + Number(o.total), 0);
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
  const nityaSubscribers = 184 + orders.filter((o) => o.nityaSubscription).length;
  const b2bBulkRevenue = b2bBulk.reduce(
    (s, b) => s + b.cartons * b.unitsPerCarton * b.wholesalePrice,
    0
  );

  return {
    dbConnected,
    dbNeedsSchema,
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
    b2bBulkRevenue,
    tierBreakdown: { dryCount, dairyCount, mandiCount },
    dailyTrend: [
      { day: 'Mon', revenue: 18400, cogs: 8800, orders: 22 },
      { day: 'Tue', revenue: 21200, cogs: 10100, orders: 26 },
      { day: 'Wed', revenue: 19600, cogs: 9200, orders: 24 },
      { day: 'Thu', revenue: 28900, cogs: 13400, orders: 35 },
      { day: 'Fri', revenue: 24500, cogs: 11600, orders: 29 },
      { day: 'Sat', revenue: 34200, cogs: 15800, orders: 41 },
      {
        day: 'Today',
        revenue: Math.max(12500, totalRevenue + 9800),
        cogs: Math.max(5800, totalCost + 4600),
        orders: orders.length + 12,
      },
    ],
    upcomingFestivals: [
      { id: 'ekadashi', name: 'Mokshada Ekadashi', dateLabel: 'Dec 01', projectedOrders: 145, readinessPct: 96 },
      { id: 'purnima', name: 'Margashirsha Purnima', dateLabel: 'Dec 15', projectedOrders: 310, readinessPct: 88 },
      { id: 'makar', name: 'Makar Sankranti', dateLabel: 'Jan 14', projectedOrders: 620, readinessPct: 74 },
      { id: 'vasant', name: 'Vasant Panchami', dateLabel: 'Feb 02', projectedOrders: 480, readinessPct: 65 },
    ],
    orders,
    stock,
    warehouses,
    vendors,
    pandits,
    panditBookings,
    b2bBulk,
  };
}

export async function fetchOpsSummaryFromSupabase(): Promise<StartupOpsSummary> {
  const status = await ensureSeededInSupabase();
  if (!status.ok) {
    return buildSummaryObject({
      dbConnected: false,
      dbNeedsSchema: status.needsSchema,
      orders: INITIAL_ORDERS,
      stock: buildInitialStock(),
      warehouses: INITIAL_WAREHOUSES,
      vendors: INITIAL_VENDORS,
      pandits: NEARBY_PANDITS,
      panditBookings: [],
      b2bBulk: B2B_BULK_SEED,
    });
  }

  const [ordersRes, stockRes, whRes, vndRes, pndRes, pbRes, b2bRes] = await Promise.all([
    supabase.from('anushthan_orders').select('*').order('created_at', { ascending: false }),
    supabase.from('anushthan_stock').select('*').order('item_id', { ascending: true }),
    supabase.from('anushthan_warehouses').select('*').order('id', { ascending: true }),
    supabase.from('anushthan_vendors').select('*').order('id', { ascending: true }),
    supabase.from('anushthan_pandits').select('*').order('distance_km', { ascending: true }),
    supabase.from('anushthan_pandit_bookings').select('*').order('created_at', { ascending: false }),
    supabase.from('anushthan_b2b_bulk').select('*').order('id', { ascending: true }),
  ]);

  const orders: OrderRecord[] = (ordersRes.data ?? []).map((r) => ({
    id: r.id,
    createdAt: r.created_at,
    customerName: r.customer_name,
    phone: r.phone,
    address: r.address,
    lat: r.lat !== null ? Number(r.lat) : undefined,
    lng: r.lng !== null ? Number(r.lng) : undefined,
    poojaId: r.pooja_id,
    poojaName: r.pooja_name,
    region: r.region,
    bundleTier: r.bundle_tier,
    nityaSubscription: Boolean(r.nitya_subscription),
    items: Array.isArray(r.items) ? r.items : [],
    subtotal: Number(r.subtotal),
    deliveryFee: Number(r.delivery_fee),
    subscriptionDiscount: Number(r.subscription_discount),
    total: Number(r.total),
    grossMarginPct: Number(r.gross_margin_pct),
    statusStage: r.status_stage,
  }));

  const stock: StockRecord[] = (stockRes.data ?? []).map((s) => ({
    itemId: s.item_id,
    name: s.name,
    hindiName: s.hindi_name,
    freshnessTier: s.freshness_tier,
    warehouseId: s.warehouse_id,
    qtyOnHand: Number(s.qty_on_hand),
    reorderPoint: Number(s.reorder_point),
    unit: s.unit,
    costPrice: Number(s.cost_price),
    price: Number(s.price),
  }));

  const warehouses: WarehouseHub[] = (whRes.data ?? []).map((w) => ({
    id: w.id,
    name: w.name,
    city: w.city,
    type: w.type,
    capacityPct: Number(w.capacity_pct),
    coldRoomTempC: Number(w.cold_room_temp_c),
    activePickers: Number(w.active_pickers),
    activeRiders: Number(w.active_riders),
    skuCount: Number(w.sku_count),
    status: w.status,
  }));

  const vendors: VendorRecord[] = (vndRes.data ?? []).map((v) => ({
    id: v.id,
    name: v.name,
    category: v.category,
    dispatchWindow: v.dispatch_window,
    payableAmount: Number(v.payable_amount),
    reliabilityPct: Number(v.reliability_pct),
    status: v.status,
  }));

  const pandits: PanditProfile[] = (pndRes.data ?? []).map((p) => ({
    id: p.id,
    name: p.name,
    hindiName: p.hindi_name,
    specialty: p.specialty,
    languages: Array.isArray(p.languages) ? p.languages : [],
    distanceKm: Number(p.distance_km),
    rating: Number(p.rating),
    dakshina: Number(p.dakshina),
    phone: p.phone,
    city: p.city,
    available: Boolean(p.available),
  }));

  const panditBookings: PanditBooking[] = (pbRes.data ?? []).map((b) => ({
    id: b.id,
    createdAt: b.created_at,
    panditId: b.pandit_id,
    panditName: b.pandit_name,
    customerName: b.customer_name,
    phone: b.phone,
    address: b.address,
    lat: b.lat !== null ? Number(b.lat) : undefined,
    lng: b.lng !== null ? Number(b.lng) : undefined,
    poojaName: b.pooja_name,
    bookingDate: b.booking_date,
    dakshina: Number(b.dakshina),
    status: b.status,
  }));

  const b2bBulk: B2BBulkRecord[] = (b2bRes.data ?? []).map((b) => ({
    id: b.id,
    partnerName: b.partner_name,
    skuBundle: b.sku_bundle,
    cartons: Number(b.cartons),
    unitsPerCarton: Number(b.units_per_carton),
    wholesalePrice: Number(b.wholesale_price),
    marginPct: Number(b.margin_pct),
    status: b.status,
  }));

  return buildSummaryObject({
    dbConnected: true,
    dbNeedsSchema: false,
    orders,
    stock,
    warehouses,
    vendors,
    pandits,
    panditBookings,
    b2bBulk,
  });
}

export async function createOrderInSupabase(order: OrderRecord): Promise<{ order: OrderRecord; persisted: boolean }> {
  const { error } = await supabase.from('anushthan_orders').insert({
    id: order.id,
    created_at: order.createdAt,
    customer_name: order.customerName,
    phone: order.phone,
    address: order.address,
    lat: order.lat ?? null,
    lng: order.lng ?? null,
    pooja_id: order.poojaId,
    pooja_name: order.poojaName,
    region: order.region,
    bundle_tier: order.bundleTier,
    nitya_subscription: order.nityaSubscription,
    items: order.items,
    subtotal: order.subtotal,
    delivery_fee: order.deliveryFee,
    subscription_discount: order.subscriptionDiscount,
    total: order.total,
    gross_margin_pct: order.grossMarginPct,
    status_stage: order.statusStage,
  });

  if (error) {
    return { order, persisted: false };
  }

  for (const line of order.items) {
    const { data: row } = await supabase
      .from('anushthan_stock')
      .select('qty_on_hand')
      .eq('item_id', line.itemId)
      .maybeSingle();
    if (row) {
      await supabase
        .from('anushthan_stock')
        .update({ qty_on_hand: Math.max(0, Number(row.qty_on_hand) - line.qty) })
        .eq('item_id', line.itemId);
    }
  }

  return { order, persisted: true };
}

export async function advanceOrderInSupabase(orderId: string, currentStage: OrderRecord['statusStage']): Promise<void> {
  const stages: OrderRecord['statusStage'][] = [
    'dry_kitted',
    'mandi_sourced',
    'dairy_injected',
    'out_for_muhurat',
  ];
  const idx = stages.indexOf(currentStage);
  const nextStage = stages[Math.min(idx + 1, stages.length - 1)];
  await supabase.from('anushthan_orders').update({ status_stage: nextStage }).eq('id', orderId);
}

export async function adjustStockInSupabase(itemId: string, nextQty: number): Promise<void> {
  await supabase
    .from('anushthan_stock')
    .update({ qty_on_hand: Math.max(0, nextQty), updated_at: new Date().toISOString() })
    .eq('item_id', itemId);
}

export async function toggleWarehouseInSupabase(id: string, current: WarehouseHub['status']): Promise<void> {
  const cycle: WarehouseHub['status'][] = ['live', 'surge', 'maintenance'];
  const next = cycle[(cycle.indexOf(current) + 1) % cycle.length];
  await supabase.from('anushthan_warehouses').update({ status: next }).eq('id', id);
}

export async function createPanditBookingInSupabase(booking: PanditBooking): Promise<boolean> {
  const { error } = await supabase.from('anushthan_pandit_bookings').insert({
    id: booking.id,
    created_at: booking.createdAt,
    pandit_id: booking.panditId,
    pandit_name: booking.panditName,
    customer_name: booking.customerName,
    phone: booking.phone,
    address: booking.address,
    lat: booking.lat ?? null,
    lng: booking.lng ?? null,
    pooja_name: booking.poojaName,
    booking_date: booking.bookingDate,
    dakshina: booking.dakshina,
    status: booking.status,
  });
  return !error;
}

export async function advanceB2BStatusInSupabase(id: string, current: B2BBulkRecord['status']): Promise<void> {
  const cycle: B2BBulkRecord['status'][] = ['ready', 'dispatched', 'delivered'];
  const next = cycle[Math.min(cycle.indexOf(current) + 1, cycle.length - 1)];
  await supabase.from('anushthan_b2b_bulk').update({ status: next }).eq('id', id);
}
