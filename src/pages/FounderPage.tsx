import {
  ArrowRight,
  BarChart3,
  Box,
  Boxes,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Copy,
  Database,
  Flame,
  IndianRupee,
  Minus,
  Package,
  Plus,
  RefreshCw,
  Rocket,
  Store,
  Thermometer,
  TrendingUp,
  Truck,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { FreshnessTier, Language, OrderRecord, StartupOpsSummary } from '../../shared/types';
import { MangoLeafToran, PackagingVidhiDiagram, SamagriIllustration } from '../components/Illustrations';
import { LANGUAGES, RITUAL_NAMES, SHORT_ITEM_NAMES, STAGE_SHORT, UI_COPY } from '../lib/i18n';

interface FounderPageProps {
  lang: Language;
  onLangChange: (l: Language) => void;
  summary: StartupOpsSummary | null;
  onAdvanceStage: (orderId: string, currentStage: OrderRecord['statusStage']) => Promise<void>;
  onAdjustStock: (itemId: string, nextQty: number) => Promise<void>;
  onToggleWarehouse: (warehouseId: string, currentStatus: 'live' | 'surge' | 'maintenance') => Promise<void>;
  onAdvanceB2B: (id: string, currentStatus: 'ready' | 'dispatched' | 'delivered') => Promise<void>;
  onRefresh: () => Promise<void>;
  onGoToStore: () => void;
}

type OpsTab = 'overview' | 'orders' | 'stock' | 'warehouses' | 'finance' | 'startup';

const STAGE_BADGE: Record<OrderRecord['statusStage'], string> = {
  dry_kitted: 'bg-[#FFF0B8] text-[#7D4E00]',
  mandi_sourced: 'bg-[#DFF5CA] text-[#255C1C]',
  dairy_injected: 'bg-[#D6EEFF] text-[#1A528A]',
  out_for_muhurat: 'bg-[#1A1510] text-white',
};

const WH_BADGE = {
  live: 'bg-[#DFF5CA] text-[#255C1C]',
  surge: 'bg-[#FFE3D3] text-[#A82E15]',
  maintenance: 'bg-[#EAE2FF] text-[#5335A3]',
};

export function FounderPage({
  lang,
  onLangChange,
  summary,
  onAdvanceStage,
  onAdjustStock,
  onToggleWarehouse,
  onAdvanceB2B,
  onRefresh,
  onGoToStore,
}: FounderPageProps) {
  const t = UI_COPY[lang];
  const [tab, setTab] = useState<OpsTab>('overview');
  const [orderFilter, setOrderFilter] = useState<'all' | OrderRecord['statusStage']>('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | FreshnessTier>('all');
  const [copiedSchemaHint, setCopiedSchemaHint] = useState(false);

  const orders = summary?.orders ?? [];
  const stock = summary?.stock ?? [];
  const warehouses = summary?.warehouses ?? [];
  const vendors = summary?.vendors ?? [];
  const b2bBulk = summary?.b2bBulk ?? [];
  const panditBookings = summary?.panditBookings ?? [];
  const dailyTrend = summary?.dailyTrend ?? [];
  const festivals = summary?.upcomingFestivals ?? [];

  const maxTrendRev = Math.max(1, ...dailyTrend.map((d) => d.revenue));
  const lowStockItems = stock.filter((s) => s.qtyOnHand <= s.reorderPoint);

  const filteredOrders =
    orderFilter === 'all' ? orders : orders.filter((o) => o.statusStage === orderFilter);

  const filteredStock = stock.filter((s) => {
    if (stockFilter === 'all') return true;
    if (stockFilter === 'low') return s.qtyOnHand <= s.reorderPoint;
    return s.freshnessTier === stockFilter;
  });

  const navTabs: Array<{ id: OpsTab; label: string; icon: typeof BarChart3; count?: number }> = [
    { id: 'overview', label: t.navOverview, icon: BarChart3 },
    { id: 'orders', label: t.navOrders, icon: ClipboardList, count: orders.length },
    { id: 'stock', label: t.navStock, icon: Boxes, count: lowStockItems.length },
    { id: 'warehouses', label: t.navWarehouses, icon: Building2, count: warehouses.length },
    { id: 'finance', label: t.navFinance, icon: IndianRupee },
    { id: 'startup', label: t.navStartup, icon: Rocket },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1A1510]">
      <div className="mx-auto max-w-6xl overflow-hidden px-2 pt-1">
        <MangoLeafToran className="h-8" />
      </div>

      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E8E1D3] bg-[#FAF8F3]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#1A1510] text-[#BCE995]">
              <Flame className="h-5 w-5" />
            </div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-extrabold leading-none text-[#1A1510]">{t.opsTitle}</h1>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                  summary?.dbConnected
                    ? 'bg-[#DFF5CA] text-[#255C1C]'
                    : 'bg-[#FFF0B8] text-[#7D4E00]'
                }`}
              >
                <Database className="h-3 w-3" />
                {summary?.dbConnected ? 'Supabase Live' : 'Run schema.sql'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border border-[#E5DEC9] bg-white p-0.5">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => onLangChange(l.code)}
                  className={`rounded-full px-2 py-1 text-[11px] font-extrabold cursor-pointer ${
                    lang === l.code ? 'bg-[#1A1510] text-white' : 'text-[#6E6456]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => void onRefresh()}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#1A1510] hover:bg-[#EFE9DC] cursor-pointer"
              aria-label="Refresh"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onGoToStore}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF7C8] px-3 py-1.5 text-xs font-extrabold text-[#255C1C] hover:bg-[#CEF2B0] cursor-pointer"
            >
              <Store className="h-3.5 w-3.5" />
              <span>{t.storeLink}</span>
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 pb-2.5">
          {navTabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                  active
                    ? 'bg-[#1A1510] text-white'
                    : 'border border-[#E5DEC9] bg-white text-[#5C5346] hover:bg-[#F3EEE3]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                      active ? 'bg-[#A7EC6E] text-[#1A1510]' : 'bg-[#F3EEE3] text-[#1A1510]'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 pb-14">
        {summary?.dbNeedsSchema && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#F0D578] bg-[#FFF8DC] px-4 py-3 text-xs font-bold text-[#7D4E00]">
            <span>
              Supabase project connected (<code>wzurinxldonirzbpscqu</code>) — run{' '}
              <code>supabase/schema.sql</code> in SQL Editor to persist tables.
            </span>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard.writeText('Run E:\\Anushthan\\supabase\\schema.sql in Supabase SQL Editor');
                setCopiedSchemaHint(true);
                setTimeout(() => setCopiedSchemaHint(false), 2000);
              }}
              className="inline-flex items-center gap-1 rounded-full bg-[#1A1510] px-3 py-1 text-[11px] font-extrabold text-white cursor-pointer"
            >
              <Copy className="h-3 w-3" />
              <span>{copiedSchemaHint ? 'Copied' : 'supabase/schema.sql'}</span>
            </button>
          </div>
        )}

        {/* TOP KPI BENTO STRIP */}
        {(tab === 'overview' || tab === 'finance') && (
          <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-3xl border border-[#C6EBA4] bg-[#E8F8D8] p-4">
              <div className="flex items-center justify-between text-xs font-bold text-[#2E6F2B]">
                <span>{t.revenue}</span>
                <IndianRupee className="h-4 w-4" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-[#1A1510]">
                ₹{(summary?.totalRevenue ?? 0).toLocaleString('en-IN')}
              </p>
              <span className="mt-1 inline-block rounded-full bg-white/75 px-2 py-0.5 text-[10px] font-extrabold text-[#255C1C]">
                {orders.length} {t.navOrders}
              </span>
            </div>

            <div className="rounded-3xl border border-[#FACCB3] bg-[#FFE8DC] p-4">
              <div className="flex items-center justify-between text-xs font-bold text-[#A82E15]">
                <span>{t.grossMargin}</span>
                <TrendingUp className="h-4 w-4" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-[#1A1510]">
                {summary?.blendedGrossMargin ?? 52}%
              </p>
              <span className="mt-1 inline-block rounded-full bg-white/75 px-2 py-0.5 text-[10px] font-extrabold text-[#A82E15]">
                PL {summary?.privateLabelShare ?? 68}%
              </span>
            </div>

            <div className="rounded-3xl border border-[#B8DDFB] bg-[#E3F2FF] p-4">
              <div className="flex items-center justify-between text-xs font-bold text-[#1A528A]">
                <span>{t.aov}</span>
                <Truck className="h-4 w-4" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-[#1A1510]">₹{summary?.avgAov ?? 0}</p>
              <span className="mt-1 inline-block rounded-full bg-white/75 px-2 py-0.5 text-[10px] font-extrabold text-[#1A528A]">
                Rider ₹{summary?.avgRiderCost ?? 18}
              </span>
            </div>

            <div className="rounded-3xl border border-[#D3C6FA] bg-[#EFE9FF] p-4">
              <div className="flex items-center justify-between text-xs font-bold text-[#5335A3]">
                <span>{t.runway}</span>
                <Rocket className="h-4 w-4" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-[#1A1510]">
                {summary?.runwayMonths ?? 14.3} mo
              </p>
              <span className="mt-1 inline-block rounded-full bg-white/75 px-2 py-0.5 text-[10px] font-extrabold text-[#5335A3]">
                B2B ₹{((summary?.b2bBulkRevenue ?? 0) / 1000).toFixed(0)}k
              </span>
            </div>
          </section>
        )}

        {/* FINANCE CHART + STARTUP METRICS */}
        {(tab === 'overview' || tab === 'finance') && (
          <section className="grid gap-4 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#E5DEC9] bg-white p-5 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-[#1A1510]">{t.trendTitle}</h2>
                <span className="rounded-full bg-[#E8F8D8] px-2.5 py-0.5 text-[11px] font-extrabold text-[#255C1C]">
                  ₹{((summary?.cashBalance ?? 2640000) / 100000).toFixed(1)}L Cash
                </span>
              </div>
              <div className="flex h-40 items-end justify-between gap-2 pt-2">
                {dailyTrend.map((d) => {
                  const revH = Math.max(14, Math.round((d.revenue / maxTrendRev) * 100));
                  const cogsH = Math.max(8, Math.round((d.cogs / maxTrendRev) * 100));
                  return (
                    <div key={d.day} className="flex flex-1 flex-col items-center gap-1.5">
                      <div className="flex h-28 w-full items-end justify-center gap-1">
                        <div
                          className="w-3.5 rounded-t-lg bg-[#A7EC6E] transition-all"
                          style={{ height: `${revH}%` }}
                          title={`₹${d.revenue}`}
                        />
                        <div
                          className="w-2.5 rounded-t-lg bg-[#FFD8C2] transition-all"
                          style={{ height: `${cogsH}%` }}
                          title={`COGS ₹${d.cogs}`}
                        />
                      </div>
                      <span className="text-[10px] font-bold text-[#6E6456]">{d.day}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <div className="rounded-3xl border border-[#E5DEC9] bg-white p-4">
                <p className="text-[11px] font-bold text-[#6E6456]">{t.netProfit}</p>
                <p className="mt-1.5 text-xl font-extrabold text-[#2E6F2B]">
                  ₹{(summary?.netContribution ?? 0).toLocaleString('en-IN')}
                </p>
              </div>
              <div className="rounded-3xl border border-[#E5DEC9] bg-white p-4">
                <p className="text-[11px] font-bold text-[#6E6456]">{t.burn}</p>
                <p className="mt-1.5 text-xl font-extrabold text-[#1A1510]">
                  ₹{((summary?.monthlyBurn ?? 185000) / 1000).toFixed(0)}k
                </p>
              </div>
              <div className="rounded-3xl border border-[#E5DEC9] bg-white p-4">
                <p className="text-[11px] font-bold text-[#6E6456]">{t.ltvCac}</p>
                <p className="mt-1.5 text-xl font-extrabold text-[#1A1510]">
                  {summary ? (summary.ltv / Math.max(1, summary.cac)).toFixed(1) : '31.0'}x
                </p>
                <p className="text-[10px] font-bold text-[#6E6456]">
                  ₹{summary?.ltv ?? 3480} / ₹{summary?.cac ?? 112}
                </p>
              </div>
              <div className="rounded-3xl border border-[#F4DF95] bg-[#FFF4CC] p-4">
                <p className="text-[11px] font-bold text-[#7D4E00]">{t.nityaMrr}</p>
                <p className="mt-1.5 text-xl font-extrabold text-[#1A1510]">
                  ₹{((summary?.nityaMrr ?? 73416) / 1000).toFixed(1)}k
                </p>
                <p className="text-[10px] font-bold text-[#7D4E00]">
                  {summary?.nityaSubscribers ?? 184} subs
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ORDERS SECTION */}
        {(tab === 'overview' || tab === 'orders') && (
          <section className="rounded-3xl border border-[#E5DEC9] bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-[#1A1510]">
                {t.navOrders} ({filteredOrders.length})
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'dry_kitted', 'mandi_sourced', 'dairy_injected', 'out_for_muhurat'] as const).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setOrderFilter(st)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                        orderFilter === st
                          ? 'bg-[#1A1510] text-white'
                          : 'bg-[#FAF8F3] text-[#6E6456]'
                      }`}
                    >
                      {st === 'all' ? t.selectAll : STAGE_SHORT[st][lang]}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid gap-2.5 md:grid-cols-2">
              {filteredOrders.map((order) => {
                const isFinal = order.statusStage === 'out_for_muhurat';
                return (
                  <div
                    key={order.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#EAE2D3] bg-[#FAF8F3] p-3.5"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-extrabold text-[#1A1510]">{order.id}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                            STAGE_BADGE[order.statusStage]
                          }`}
                        >
                          {STAGE_SHORT[order.statusStage][lang]}
                        </span>
                      </div>
                      <p className="truncate text-xs font-bold text-[#1A1510]">
                        {RITUAL_NAMES[order.poojaId]?.[lang] ?? order.poojaName}
                      </p>
                      <p className="truncate text-[11px] font-semibold text-[#6E6456]">
                        {order.customerName} • ₹{order.total} • {order.address}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={isFinal}
                      onClick={() => void onAdvanceStage(order.id, order.statusStage)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1A1510] px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-[#F26430] disabled:opacity-35 cursor-pointer"
                    >
                      <span>{isFinal ? t.dispatched : t.advance}</span>
                      {!isFinal && <ArrowRight className="h-3 w-3" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* STOCK & INVENTORY */}
        {(tab === 'overview' || tab === 'stock') && (
          <section className="rounded-3xl border border-[#E5DEC9] bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-[#1A1510]">
                {t.navStock} ({tab === 'overview' ? `${lowStockItems.length} ${t.lowStock}` : filteredStock.length})
              </h2>
              {tab === 'stock' && (
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'all', label: t.selectAll },
                      { id: 'low', label: t.lowStock },
                      { id: 'dry_core', label: 'Dry' },
                      { id: 'chilled_dairy', label: 'Dairy' },
                      { id: 'mandi_fresh', label: 'Mandi' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setStockFilter(f.id)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                        stockFilter === f.id
                          ? 'bg-[#1A1510] text-white'
                          : 'bg-[#FAF8F3] text-[#6E6456]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {(tab === 'overview' ? stock.slice(0, 8) : filteredStock).map((row) => {
                const isLow = row.qtyOnHand <= row.reorderPoint;
                return (
                  <div
                    key={row.itemId}
                    className={`flex flex-col justify-between rounded-2xl border p-3 ${
                      isLow ? 'border-[#FACCB3] bg-[#FFF4EE]' : 'border-[#EAE2D3] bg-[#FAF8F3]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1">
                      <SamagriIllustration itemId={row.itemId} className="h-10 w-10" />
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                          isLow ? 'bg-[#F26430] text-white' : 'bg-[#DFF5CA] text-[#255C1C]'
                        }`}
                      >
                        {isLow ? t.lowStock : t.inStock}
                      </span>
                    </div>

                    <div className="mt-2">
                      <p className="truncate text-xs font-extrabold text-[#1A1510]">
                        {SHORT_ITEM_NAMES[row.itemId]?.[lang] ?? row.name}
                      </p>
                      <p className="text-[11px] font-bold text-[#6E6456]">
                        {row.qtyOnHand} {row.unit}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-1">
                      <button
                        type="button"
                        onClick={() => void onAdjustStock(row.itemId, Math.max(0, row.qtyOnHand - 1))}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DFD7C8] bg-white text-[#1A1510] hover:bg-[#EFE9DC] cursor-pointer"
                        aria-label="Decrease stock"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs font-extrabold text-[#1A1510]">{row.qtyOnHand}</span>
                      <button
                        type="button"
                        onClick={() => void onAdjustStock(row.itemId, row.qtyOnHand + 10)}
                        className="inline-flex h-7 items-center gap-0.5 rounded-full bg-[#1A1510] px-2.5 text-[10px] font-extrabold text-white hover:bg-[#2E6F2B] cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                        <span>10</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* EXISTING WAREHOUSES / DARK HUBS */}
        {(tab === 'overview' || tab === 'warehouses') && (
          <section className="rounded-3xl border border-[#E5DEC9] bg-white p-5 space-y-4">
            <h2 className="text-sm font-extrabold text-[#1A1510]">{t.navWarehouses}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {warehouses.map((wh) => (
                <div
                  key={wh.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#EAE2D3] bg-[#FAF8F3] p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-extrabold text-[#1A1510]">{wh.name}</p>
                      <p className="text-[11px] font-bold text-[#6E6456]">
                        {wh.city} • {wh.type}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void onToggleWarehouse(wh.id, wh.status)}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase cursor-pointer ${
                        WH_BADGE[wh.status]
                      }`}
                    >
                      {wh.status}
                    </button>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold text-[#5C5346]">
                      <span>{t.capacity}</span>
                      <span>{wh.capacityPct}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#E5DEC9]">
                      <div
                        className={`h-full rounded-full ${
                          wh.capacityPct > 80 ? 'bg-[#F26430]' : 'bg-[#4CA339]'
                        }`}
                        style={{ width: `${wh.capacityPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-1 pt-1 text-center">
                    <div className="rounded-xl bg-white p-1.5">
                      <Thermometer className="mx-auto h-3.5 w-3.5 text-[#2B7BBB]" />
                      <p className="mt-0.5 text-[11px] font-extrabold">{wh.coldRoomTempC}°C</p>
                    </div>
                    <div className="rounded-xl bg-white p-1.5">
                      <Users className="mx-auto h-3.5 w-3.5 text-[#2E6F2B]" />
                      <p className="mt-0.5 text-[11px] font-extrabold">{wh.activePickers}</p>
                    </div>
                    <div className="rounded-xl bg-white p-1.5">
                      <Truck className="mx-auto h-3.5 w-3.5 text-[#F26430]" />
                      <p className="mt-0.5 text-[11px] font-extrabold">{wh.activeRiders}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* STARTUP ESSENTIALS: B2B BLINKIT BULK + VIDHI-BOX PACKAGING + PANDIT BOOKINGS + VENDORS + FESTIVALS */}
        {(tab === 'overview' || tab === 'startup') && (
          <div className="space-y-4">
            {/* B2B Quick-Commerce Bulk Supply (Blinkit / Zepto / Instamart) */}
            <section className="rounded-3xl border border-[#E5DEC9] bg-white p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="inline-flex items-center gap-2 text-sm font-extrabold text-[#1A1510]">
                  <Package className="h-4 w-4 text-[#F26430]" />
                  {t.b2bTitle}
                </h2>
                <span className="rounded-full bg-[#FFF0B8] px-2.5 py-0.5 text-[11px] font-extrabold text-[#7D4E00]">
                  ₹{((summary?.b2bBulkRevenue ?? 0) / 1000).toFixed(1)}k Bulk
                </span>
              </div>

              <div className="grid gap-2.5 md:grid-cols-2">
                {b2bBulk.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#EAE2D3] bg-[#FAF8F3] p-3.5"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full bg-[#1A1510] px-2 py-0.5 text-[10px] font-extrabold text-[#FACC15]">
                          {b.partnerName}
                        </span>
                        <span className="text-xs font-extrabold text-[#2E6F2B]">{b.marginPct}% GM</span>
                      </div>
                      <p className="truncate text-xs font-extrabold text-[#1A1510]">{b.skuBundle}</p>
                      <p className="text-[11px] font-bold text-[#6E6456]">
                        {b.cartons} cartons × {b.unitsPerCarton}u • ₹{b.wholesalePrice}/u
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={b.status === 'delivered'}
                      onClick={() => void onAdvanceB2B(b.id, b.status)}
                      className="rounded-full bg-white border border-[#DFD7C8] px-3 py-1.5 text-[11px] font-extrabold text-[#1A1510] hover:bg-[#E8F8D8] disabled:opacity-50 cursor-pointer"
                    >
                      {b.status}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Box-as-Vidhi Packaging & Pandit Bookings */}
            <section className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-3xl border border-[#E5DEC9] bg-white p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="inline-flex items-center gap-2 text-sm font-extrabold text-[#1A1510]">
                    <Box className="h-4 w-4 text-[#2E6F2B]" />
                    {t.vidhiBoxTitle}
                  </h2>
                  <span className="rounded-full bg-[#E8F8D8] px-2.5 py-0.5 text-[11px] font-extrabold text-[#255C1C]">
                    {summary?.vidhiBoxEngagementPct ?? 82}% QR Scans
                  </span>
                </div>
                <PackagingVidhiDiagram className="h-auto w-full" />
              </div>

              <div className="rounded-3xl border border-[#E5DEC9] bg-white p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-[#1A1510]">
                    {t.panditBookingsTitle} ({panditBookings.length})
                  </h2>
                  <CheckCircle2 className="h-4 w-4 text-[#2E6F2B]" />
                </div>
                {panditBookings.length === 0 ? (
                  <p className="rounded-2xl bg-[#FAF8F3] p-4 text-xs font-bold text-[#6E6456]">
                    0 bookings yet — synced via Supabase <code>anushthan_pandit_bookings</code>
                  </p>
                ) : (
                  <div className="space-y-2">
                    {panditBookings.map((pb) => (
                      <div
                        key={pb.id}
                        className="flex items-center justify-between rounded-2xl border border-[#EAE2D3] bg-[#FAF8F3] px-3.5 py-2.5 text-xs font-bold"
                      >
                        <div>
                          <p className="text-[#1A1510]">{pb.panditName}</p>
                          <p className="text-[11px] text-[#6E6456]">
                            {pb.customerName} • {pb.poojaName} • {pb.bookingDate}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#DFF5CA] px-2.5 py-0.5 text-[10px] font-extrabold text-[#255C1C]">
                          ₹{pb.dakshina}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Vendors & Surge Calendar */}
            <section className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-3xl border border-[#E5DEC9] bg-white p-5 space-y-3">
                <h2 className="text-sm font-extrabold text-[#1A1510]">{t.vendorsTitle}</h2>
                <div className="space-y-2">
                  {vendors.map((v) => (
                    <div
                      key={v.id}
                      className="flex items-center justify-between rounded-2xl border border-[#EAE2D3] bg-[#FAF8F3] px-3.5 py-2.5"
                    >
                      <div>
                        <p className="text-xs font-extrabold text-[#1A1510]">{v.name}</p>
                        <p className="text-[11px] font-bold text-[#6E6456]">
                          {v.category} • {v.dispatchWindow} • {v.reliabilityPct}% SLA
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-extrabold text-[#1A1510]">
                          ₹{v.payableAmount.toLocaleString('en-IN')}
                        </p>
                        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#2E6F2B]">
                          {v.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#E5DEC9] bg-white p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-[#1A1510]">{t.festivalsTitle}</h2>
                  <Calendar className="h-4 w-4 text-[#F26430]" />
                </div>
                <div className="space-y-2.5">
                  {festivals.map((f) => (
                    <div
                      key={f.id}
                      className="rounded-2xl border border-[#EAE2D3] bg-[#FAF8F3] p-3 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs font-extrabold">
                        <span>{f.name}</span>
                        <span className="text-[#6E6456]">
                          {f.dateLabel} • {f.projectedOrders} kits
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#E5DEC9]">
                          <div
                            className="h-full rounded-full bg-[#4CA339]"
                            style={{ width: `${f.readinessPct}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-extrabold text-[#2E6F2B]">
                          {f.readinessPct}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
