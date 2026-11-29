import {
  ArrowLeft,
  Check,
  Info,
  Leaf,
  Milk,
  Minus,
  Package,
  Plus,
  ScrollText,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import {
  BundleTier,
  CartItemSelection,
  FreshnessTier,
  PoojaRitual,
  RegionVariant,
  SamagriItem,
} from '../../shared/types';

interface KitConfiguratorProps {
  ritual: PoojaRitual;
  allItems: SamagriItem[];
  region: RegionVariant;
  bundleTier: BundleTier;
  selections: Record<string, CartItemSelection>;
  onBack: () => void;
  onRegionChange: (region: RegionVariant) => void;
  onBundleTierChange: (tier: BundleTier) => void;
  onToggleItem: (itemId: string) => void;
  onQtyChange: (itemId: string, delta: number) => void;
  onToggleAll: (enabled: boolean) => void;
  onOpenVidhi: () => void;
  onProceedCheckout: () => void;
}

const REGION_LABELS: Record<RegionVariant, string> = {
  all: 'Standard Vedic',
  north: 'North Indian',
  bihar_purvanchal: 'Bihar / Purvanchal',
  maharashtra: 'Maharashtrian',
  south: 'South Indian',
};

const TIER_INFO: Record<BundleTier, { title: string; subtitle: string; badge?: string }> = {
  essential: {
    title: 'Essential Pack',
    subtitle: 'Pure consumables only (you have thali & kalash)',
  },
  sampoorna: {
    title: 'Sampoorna Pack',
    subtitle: 'Consumables + Vastra + Clay Kalash & Diyas',
    badge: 'Recommended',
  },
  yajman: {
    title: 'Yajman Premium',
    subtitle: 'Includes Moradabad Pure Brass Pancharti & Bell',
    badge: 'Heirloom',
  },
};

const FRESHNESS_META: Record<
  FreshnessTier,
  { title: string; badge: string; icon: typeof Package; tone: string }
> = {
  mandi_fresh: {
    title: 'Tier C • 4 AM Mandi Fresh Botanicals',
    badge: 'Hydro-Cooled Pre-Order (0% Waste)',
    icon: Leaf,
    tone: 'border-emerald-200 bg-emerald-50/70 text-emerald-800',
  },
  chilled_dairy: {
    title: 'Tier B • 5 AM Chilled Dairy Milk-Run',
    badge: 'Delivered at 4°C Gel Sleeve',
    icon: Milk,
    tone: 'border-sky-200 bg-sky-50/70 text-sky-800',
  },
  dry_core: {
    title: 'Tier A • Modular Dry Core & Vastra',
    badge: 'Anushthan Pure Private Label',
    icon: Package,
    tone: 'border-amber-200 bg-amber-50/70 text-amber-900',
  },
};

export function KitConfigurator({
  ritual,
  allItems,
  region,
  bundleTier,
  selections,
  onBack,
  onRegionChange,
  onBundleTierChange,
  onToggleItem,
  onQtyChange,
  onToggleAll,
  onOpenVidhi,
  onProceedCheckout,
}: KitConfiguratorProps) {
  const itemMap = new Map(allItems.map((i) => [i.id, i]));

  // Filter items belonging to this ritual & selected regional tradition
  const ritualItems = ritual.itemIds
    .map((id) => itemMap.get(id))
    .filter((item): item is SamagriItem => {
      if (!item) return false;
      if (!item.regions || item.regions.length === 0) return true;
      if (region === 'all') return true;
      return item.regions.includes('all') || item.regions.includes(region);
    });

  const activeItems = ritualItems.filter((item) => selections[item.id]?.enabled);
  const turnedOffItems = ritualItems.filter((item) => !selections[item.id]?.enabled);

  const totalAmount = activeItems.reduce(
    (sum, item) => sum + item.price * (selections[item.id]?.qty ?? 1),
    0
  );
  const fullPackAmount = ritualItems.reduce((sum, item) => sum + item.price, 0);
  const savedByToggling = turnedOffItems.reduce((sum, item) => sum + item.price, 0);

  const tiersOrder: FreshnessTier[] = ['mandi_fresh', 'chilled_dairy', 'dry_core'];

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb + Vidhi CTA */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD0B8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5A493A] hover:bg-[#F3EAD9] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Seasonal Poojas</span>
        </button>

        <button
          type="button"
          onClick={onOpenVidhi}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#C9973A]/50 bg-[#FDF5E4] px-4 py-1.5 text-xs font-bold text-[#8B5A12] hover:bg-[#F9EBC8] cursor-pointer"
        >
          <ScrollText className="h-3.5 w-3.5" />
          <span>Preview Step-by-Step Vidhi &amp; Mantras</span>
        </button>
      </div>

      {/* Ritual Header + Tier / Region Controls */}
      <section className="rounded-3xl border border-[#E6D9C3] bg-white p-6 shadow-sm">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="space-y-2 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#F3EAD9] px-3 py-0.5 text-xs font-bold text-[#A82E15]">
                {ritual.hindiTitle}
              </span>
              <span className="text-xs font-semibold text-[#705D4B]">{ritual.tithi}</span>
            </div>
            <h1 className="font-display text-3xl text-[#1E1610] sm:text-4xl">{ritual.name}</h1>
            <p className="text-sm leading-relaxed text-[#5E4D3E]">{ritual.description}</p>

            {/* Regional Sampradaya Switcher */}
            {ritual.supportsRegions.length > 1 && (
              <div className="pt-3">
                <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#705D4B]">
                  Regional Vidhi Tradition
                </p>
                <div className="flex flex-wrap gap-2">
                  {ritual.supportsRegions.map((reg) => (
                    <button
                      key={reg}
                      type="button"
                      onClick={() => onRegionChange(reg)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        region === reg
                          ? 'bg-[#D9531E] text-white shadow-sm'
                          : 'border border-[#E2D4BE] bg-[#FBF7F0] text-[#5A493A] hover:bg-[#F3EAD9]'
                      }`}
                    >
                      {REGION_LABELS[reg]}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bundle Tier Selector */}
          <div className="space-y-2.5 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#705D4B]">
              Choose Kit Completeness Tier
            </p>
            <div className="space-y-2">
              {(['essential', 'sampoorna', 'yajman'] as BundleTier[]).map((tier) => {
                const meta = TIER_INFO[tier];
                const isSelected = bundleTier === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => onBundleTierChange(tier)}
                    className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition cursor-pointer ${
                      isSelected
                        ? 'border-[#D9531E] bg-[#FFF5EF] ring-1 ring-[#D9531E]'
                        : 'border-[#E6D9C3] bg-[#FBF7F0] hover:bg-[#F4ECE0]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#1E1610]">{meta.title}</span>
                        {meta.badge && (
                          <span className="rounded-full bg-[#D9531E]/15 px-2 py-0.5 text-[10px] font-bold text-[#A82E15]">
                            {meta.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#6E5B49]">{meta.subtitle}</p>
                    </div>
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                        isSelected
                          ? 'border-[#D9531E] bg-[#D9531E] text-white'
                          : 'border-[#C9B9A1] bg-white'
                      }`}
                    >
                      {isSelected && <Check className="h-3 w-3" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Layout: Checklist on Left + Sticky Summary on Right */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-8">
          {/* Quick Toggle Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6D9C3] bg-[#F3EAD9]/60 px-4 py-3">
            <div className="text-xs font-medium text-[#5A493A]">
              <strong className="text-[#1E1610]">{activeItems.length} of {ritualItems.length} items</strong>{' '}
              selected • Toggle off anything you already have at home.
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleAll(true)}
                className="rounded-full border border-[#D4C3AA] bg-white px-3 py-1 text-xs font-semibold text-[#1E1610] hover:bg-[#FBF7F0] cursor-pointer"
              >
                Select All
              </button>
              <button
                type="button"
                onClick={() => onToggleAll(false)}
                className="rounded-full border border-[#D4C3AA] bg-white px-3 py-1 text-xs font-semibold text-[#6E5B49] hover:bg-[#FBF7F0] cursor-pointer"
              >
                Clear All
              </button>
            </div>
          </div>

          {/* Items Grouped by Freshness & Storage Tier */}
          {tiersOrder.map((tierKey) => {
            const tierItems = ritualItems.filter((i) => i.freshnessTier === tierKey);
            if (tierItems.length === 0) return null;
            const meta = FRESHNESS_META[tierKey];
            const TierIcon = meta.icon;

            return (
              <div key={tierKey} className="space-y-3">
                <div className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 ${meta.tone}`}>
                  <div className="flex items-center gap-2">
                    <TierIcon className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">{meta.title}</span>
                  </div>
                  <span className="text-[11px] font-semibold">{meta.badge}</span>
                </div>

                <div className="space-y-2.5">
                  {tierItems.map((item) => {
                    const sel = selections[item.id] ?? { itemId: item.id, enabled: false, qty: 1 };
                    return (
                      <div
                        key={item.id}
                        className={`rounded-2xl border p-4 transition ${
                          sel.enabled
                            ? 'border-[#E6D9C3] bg-white shadow-xs'
                            : 'border-[#ECE2D0] bg-[#F7F1E7]/70 opacity-70'
                        }`}
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-start gap-3">
                            {/* 1-Tap Toggle Switch */}
                            <button
                              type="button"
                              role="switch"
                              aria-checked={sel.enabled}
                              aria-label={`Toggle ${item.name}`}
                              onClick={() => onToggleItem(item.id)}
                              className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                                sel.enabled ? 'bg-[#D9531E]' : 'bg-[#CFC2AE]'
                              }`}
                            >
                              <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                                  sel.enabled ? 'translate-x-6' : 'translate-x-1'
                                }`}
                              />
                            </button>

                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className={`text-sm font-bold ${sel.enabled ? 'text-[#1E1610]' : 'line-through text-[#7B6754]'}`}>
                                  {item.name}
                                </h4>
                                <span className="text-xs font-medium text-[#8B3B16]">{item.hindiName}</span>
                                {item.isPrivateLabel && (
                                  <span className="rounded bg-[#FDF3DC] px-1.5 py-0.5 text-[10px] font-bold text-[#8A5A10]">
                                    Anushthan Pure
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[#6E5B49]">{item.ritualPurpose}</p>
                              <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#85725F]">
                                <Info className="h-3 w-3" />
                                <span>{item.storageProtocol} • {item.unit}</span>
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-4 sm:justify-end">
                            {sel.enabled ? (
                              <div className="inline-flex items-center rounded-full border border-[#DFD0B8] bg-[#FBF7F0]">
                                <button
                                  type="button"
                                  onClick={() => onQtyChange(item.id, -1)}
                                  className="p-1.5 text-[#5A493A] hover:text-[#D9531E] cursor-pointer"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="min-w-6 text-center text-xs font-bold text-[#1E1610]">
                                  {sel.qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onQtyChange(item.id, 1)}
                                  className="p-1.5 text-[#5A493A] hover:text-[#D9531E] cursor-pointer"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ) : (
                              <span className="rounded-full bg-[#EAE0CE] px-2.5 py-1 text-[11px] font-semibold text-[#6E5B49]">
                                Already at home
                              </span>
                            )}

                            <div className="min-w-16 text-right">
                              <p className="text-sm font-extrabold text-[#1E1610]">
                                ₹{item.price * (sel.enabled ? sel.qty : 1)}
                              </p>
                              {sel.enabled && sel.qty > 1 && (
                                <p className="text-[10px] text-[#7B6754]">₹{item.price} each</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky Order Box */}
        <aside className="sticky top-28 rounded-3xl border border-[#E6D9C3] bg-white p-5 shadow-md lg:col-span-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#F1E7D5] pb-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#A82E15]">Your Ritual Box</p>
                <h3 className="text-lg font-extrabold text-[#1E1610]">{TIER_INFO[bundleTier].title}</h3>
              </div>
              <Sparkles className="h-5 w-5 text-[#C9973A]" />
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-[#5E4D3E]">
                <span>Full Kit Value ({ritualItems.length} items)</span>
                <span>₹{fullPackAmount}</span>
              </div>
              {savedByToggling > 0 && (
                <div className="flex justify-between font-semibold text-emerald-700">
                  <span>Turned Off ({turnedOffItems.length} already at home)</span>
                  <span>-₹{savedByToggling}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5E4D3E]">
                <span>Brahma Muhurat Slot (6–8 AM)</span>
                <span className="font-bold text-emerald-700">FREE</span>
              </div>
              <div className="flex justify-between border-t border-[#F1E7D5] pt-2.5 text-base font-extrabold text-[#1E1610]">
                <span>Kit Total ({activeItems.length} items)</span>
                <span>₹{totalAmount}</span>
              </div>
            </div>

            {/* Freshness Breakdown */}
            <div className="rounded-2xl bg-[#FBF7F0] p-3 text-[11px] text-[#5E4D3E] space-y-1">
              <p className="font-bold text-[#1E1610]">Fulfillment Guarantee:</p>
              <p>• Dry Pouches packed tonight at regional hub</p>
              <p>• Mandi Fresh &amp; Dairy injected at 4–5 AM</p>
              <p>• Zero missing items verified by Vidhi checklist</p>
            </div>

            <button
              type="button"
              onClick={onProceedCheckout}
              disabled={activeItems.length === 0}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D9531E] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#B84112] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Schedule Muhurat Delivery • ₹{totalAmount}</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
