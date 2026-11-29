import { ArrowRight, IndianRupee, Leaf, Milk, PackageCheck, RefreshCw, TrendingUp } from 'lucide-react';
import { OrderRecord } from '../../shared/types';

interface OpsDashboardProps {
  orders: OrderRecord[];
  summary: {
    orderCount: number;
    totalRevenue: number;
    avgAov: number;
    blendedGrossMargin: number;
    privateLabelShare: number;
    tierBreakdown: {
      dryCount: number;
      dairyCount: number;
      mandiCount: number;
    };
  } | null;
  onAdvanceStage: (orderId: string) => Promise<void>;
  onRefresh: () => Promise<void>;
}

const STAGE_LABEL: Record<OrderRecord['statusStage'], { label: string; color: string }> = {
  dry_kitted: { label: 'Dry Modular Kitted', color: 'bg-amber-100 text-amber-800' },
  mandi_sourced: { label: '4 AM Mandi Harvested', color: 'bg-emerald-100 text-emerald-800' },
  dairy_injected: { label: '5 AM Dairy Injected', color: 'bg-sky-100 text-sky-800' },
  out_for_muhurat: { label: 'Out for Muhurat Delivery', color: 'bg-[#1E1610] text-white' },
};

export function OpsDashboard({ orders, summary, onAdvanceStage, onRefresh }: OpsDashboardProps) {
  const avgAov = summary?.avgAov ?? 740;
  const grossMargin = summary?.blendedGrossMargin ?? 52.0;
  const privateLabelShare = summary?.privateLabelShare ?? 68.0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#A82E15]">
            Founder &amp; Dark-Hub Operations Console
          </p>
          <h1 className="font-display text-3xl text-[#1E1610]">
            Unit Economics, Profit Levers &amp; 3-Tier Fresh Dispatch
          </h1>
        </div>
        <button
          type="button"
          onClick={() => void onRefresh()}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD0B8] bg-white px-4 py-2 text-xs font-bold text-[#1E1610] hover:bg-[#F3EAD9] cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Refresh Live Metrics</span>
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E6D9C3] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E5B49]">
            <span>Average Order Value</span>
            <IndianRupee className="h-4 w-4 text-[#D9531E]" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#1E1610]">₹{avgAov}</p>
          <p className="mt-1 text-[11px] font-semibold text-emerald-700">
            vs ~₹240 quick-commerce grocery basket
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6D9C3] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E5B49]">
            <span>Blended Gross Margin</span>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#1E1610]">{grossMargin}%</p>
          <p className="mt-1 text-[11px] font-semibold text-[#6E5B49]">
            Driven by {privateLabelShare}% “Anushthan Pure” private label
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6D9C3] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E5B49]">
            <span>Batched Muhurat Delivery</span>
            <PackageCheck className="h-4 w-4 text-[#C9973A]" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#1E1610]">₹18 / order</p>
          <p className="mt-1 text-[11px] font-semibold text-emerald-700">
            65% cheaper than ₹50 10-min dark-store riders
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6D9C3] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E5B49]">
            <span>Fresh Spoilage Target</span>
            <Leaf className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#1E1610]">&lt; 1.8%</p>
          <p className="mt-1 text-[11px] font-semibold text-[#6E5B49]">
            Mandi procured strictly against pre-booked slots
          </p>
        </div>
      </div>

      {/* Cold & Dry Tier Allocation + Competitive Moat */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#E6D9C3] bg-white p-5 shadow-xs lg:col-span-5 space-y-4">
          <h2 className="text-base font-extrabold text-[#1E1610]">
            Live Hub Pick-and-Pack Allocation
          </h2>
          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between rounded-2xl bg-amber-50 p-3.5 border border-amber-200">
              <div className="flex items-center gap-2.5">
                <PackageCheck className="h-4 w-4 text-amber-800" />
                <div>
                  <p className="font-bold text-[#1E1610]">Tier A: Dry Modular Sub-Kits</p>
                  <p className="text-[#6E5B49]">Pre-kitted overnight in 45 sec/box</p>
                </div>
              </div>
              <span className="text-lg font-extrabold text-amber-900">
                {summary?.tierBreakdown.dryCount ?? 0} units
              </span>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-sky-50 p-3.5 border border-sky-200">
              <div className="flex items-center gap-2.5">
                <Milk className="h-4 w-4 text-sky-700" />
                <div>
                  <p className="font-bold text-[#1E1610]">Tier B: 5 AM Chilled Dairy</p>
                  <p className="text-[#6E5B49]">JIT dairy milk-run (Dahi, Buffalo Curd)</p>
                </div>
              </div>
              <span className="text-lg font-extrabold text-sky-900">
                {summary?.tierBreakdown.dairyCount ?? 0} units
              </span>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-emerald-50 p-3.5 border border-emerald-200">
              <div className="flex items-center gap-2.5">
                <Leaf className="h-4 w-4 text-emerald-700" />
                <div>
                  <p className="font-bold text-[#1E1610]">Tier C: 4 AM Mandi Harvest</p>
                  <p className="text-[#6E5B49]">Doobi, Aam Patta, Kusha, Phool Mala</p>
                </div>
              </div>
              <span className="text-lg font-extrabold text-emerald-900">
                {summary?.tierBreakdown.mandiCount ?? 0} units
              </span>
            </div>
          </div>
        </div>

        {/* Live Orders Dispatch Queue */}
        <div className="rounded-3xl border border-[#E6D9C3] bg-white p-5 shadow-xs lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#1E1610]">
              Live Muhurat Dispatch Queue ({orders.length})
            </h2>
            <span className="text-xs font-semibold text-[#6E5B49]">
              Total Booked: ₹{summary?.totalRevenue ?? 0}
            </span>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {orders.map((order) => {
              const stageInfo = STAGE_LABEL[order.statusStage];
              const isFinal = order.statusStage === 'out_for_muhurat';
              return (
                <div
                  key={order.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E6D9C3] bg-[#FBF7F0] p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-extrabold text-[#1E1610]">{order.id}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${stageInfo.color}`}>
                        {stageInfo.label}
                      </span>
                      {order.nityaSubscription && (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                          Nitya Sub
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-bold text-[#1E1610]">
                      {order.poojaName} • <span className="text-[#A82E15]">₹{order.total}</span>
                    </p>
                    <p className="text-xs text-[#5E4D3E]">
                      {order.customerName} ({order.address}) • {order.items.length} SKUs •{' '}
                      <strong className="text-emerald-700">{order.grossMarginPct}% GM</strong>
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={isFinal}
                    onClick={() => void onAdvanceStage(order.id)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1E1610] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#D9531E] disabled:opacity-40 cursor-pointer"
                  >
                    <span>{isFinal ? 'Dispatched' : 'Advance Stage'}</span>
                    {!isFinal && <ArrowRight className="h-3.5 w-3.5" />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
