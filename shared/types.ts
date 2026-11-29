export type FreshnessTier = 'dry_core' | 'chilled_dairy' | 'mandi_fresh';

export type RegionVariant = 'all' | 'north' | 'bihar_purvanchal' | 'maharashtra' | 'south';

export type BundleTier = 'essential' | 'sampoorna' | 'yajman';

export type DeliverySlotId = 'standard_delivery' | 'brahma_muhurat' | 'morning_slot' | 'sandhya_aarti' | 'express_pod';

export type Language = 'en' | 'hi' | 'mr' | 'ta';

export interface SamagriItem {
  id: string;
  name: string;
  hindiName: string;
  aliases: string[];
  freshnessTier: FreshnessTier;
  shelfLife: string;
  storageProtocol: string;
  defaultQty: number;
  unit: string;
  price: number;
  costPrice: number;
  isPrivateLabel: boolean;
  ritualPurpose: string;
  minTier: BundleTier;
  regions?: RegionVariant[];
}

export interface VidhiStep {
  stepNumber: number;
  title: string;
  instruction: string;
  mantra: string;
  meaning: string;
  itemIdsUsed: string[];
  durationSec: number;
}

export interface PoojaRitual {
  id: string;
  name: string;
  hindiTitle: string;
  tithi: string;
  seasonTag: string;
  exclusiveBadge?: string;
  description: string;
  estimatedTimeMins: number;
  supportsRegions: RegionVariant[];
  itemIds: string[];
  vidhiSteps: VidhiStep[];
}

export interface DeliverySlot {
  id: DeliverySlotId;
  label: string;
  window: string;
  subtext: string;
  fee: number;
  courierCostPerOrder: number;
  supportsFresh: boolean;
  badge?: string;
}

export interface CartItemSelection {
  itemId: string;
  enabled: boolean;
  qty: number;
}

export interface ParsedLineResult {
  rawLine: string;
  matchedItem: SamagriItem | null;
  parsedQty: number;
  confidence: 'exact' | 'alias' | 'unmatched';
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  lat?: number;
  lng?: number;
  poojaId: string;
  poojaName: string;
  region: RegionVariant;
  bundleTier: BundleTier;
  slotId?: DeliverySlotId;
  nityaSubscription: boolean;
  items: Array<{
    itemId: string;
    name: string;
    qty: number;
    unit: string;
    price: number;
    costPrice: number;
    freshnessTier: FreshnessTier;
    isPrivateLabel: boolean;
  }>;
  subtotal: number;
  deliveryFee: number;
  subscriptionDiscount: number;
  total: number;
  grossMarginPct: number;
  statusStage: 'dry_kitted' | 'mandi_sourced' | 'dairy_injected' | 'out_for_muhurat';
}

export interface StockRecord {
  itemId: string;
  name: string;
  hindiName: string;
  freshnessTier: FreshnessTier;
  warehouseId: string;
  qtyOnHand: number;
  reorderPoint: number;
  unit: string;
  costPrice: number;
  price: number;
}

export interface WarehouseHub {
  id: string;
  name: string;
  city: string;
  type: 'Central Hub' | 'Dark Pod' | 'Mandi Node';
  capacityPct: number;
  coldRoomTempC: number;
  activePickers: number;
  activeRiders: number;
  skuCount: number;
  status: 'live' | 'surge' | 'maintenance';
}

export interface VendorRecord {
  id: string;
  name: string;
  category: 'Mandi' | 'Dairy' | 'Artisan' | 'Private Label';
  dispatchWindow: string;
  payableAmount: number;
  reliabilityPct: number;
  status: 'scheduled' | 'dispatched' | 'settled';
}

export interface PanditProfile {
  id: string;
  name: string;
  hindiName: string;
  specialty: string;
  languages: string[];
  distanceKm: number;
  rating: number;
  dakshina: number;
  phone: string;
  city: string;
  available: boolean;
}

export interface PanditBooking {
  id: string;
  createdAt: string;
  panditId: string;
  panditName: string;
  customerName: string;
  phone: string;
  address: string;
  lat?: number;
  lng?: number;
  poojaName: string;
  bookingDate: string;
  dakshina: number;
  status: 'confirmed' | 'en_route' | 'completed';
}

export interface B2BBulkRecord {
  id: string;
  partnerName: string;
  skuBundle: string;
  cartons: number;
  unitsPerCarton: number;
  wholesalePrice: number;
  marginPct: number;
  status: 'ready' | 'dispatched' | 'delivered';
}

export interface StartupOpsSummary {
  dbConnected: boolean;
  dbNeedsSchema: boolean;
  orderCount: number;
  totalRevenue: number;
  totalCogs: number;
  netContribution: number;
  avgAov: number;
  blendedGrossMargin: number;
  privateLabelShare: number;
  monthlyBurn: number;
  cashBalance: number;
  runwayMonths: number;
  cac: number;
  ltv: number;
  nityaSubscribers: number;
  nityaMrr: number;
  repeatRatePct: number;
  spoilagePct: number;
  avgRiderCost: number;
  vidhiBoxEngagementPct: number;
  b2bBulkRevenue: number;
  tierBreakdown: {
    dryCount: number;
    dairyCount: number;
    mandiCount: number;
  };
  dailyTrend: Array<{
    day: string;
    revenue: number;
    cogs: number;
    orders: number;
  }>;
  upcomingFestivals: Array<{
    id: string;
    name: string;
    dateLabel: string;
    projectedOrders: number;
    readinessPct: number;
  }>;
  orders: OrderRecord[];
  stock: StockRecord[];
  warehouses: WarehouseHub[];
  vendors: VendorRecord[];
  pandits: PanditProfile[];
  panditBookings: PanditBooking[];
  b2bBulk: B2BBulkRecord[];
}
