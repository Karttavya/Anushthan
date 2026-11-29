import { ArrowRight, Calendar, CheckCircle2, Clock, Leaf, Sparkles, Wand2 } from 'lucide-react';
import { PoojaRitual, SamagriItem } from '../../shared/types';

interface RitualCatalogProps {
  rituals: PoojaRitual[];
  items: SamagriItem[];
  selectedFilter: string;
  onFilterChange: (tag: string) => void;
  onSelectRitual: (ritualId: string) => void;
  onOpenPanditParser: () => void;
}

export function RitualCatalog({
  rituals,
  items,
  selectedFilter,
  onFilterChange,
  onSelectRitual,
  onOpenPanditParser,
}: RitualCatalogProps) {
  const filters = ['All Poojas', 'Mega Festival', 'Hyper-Regional', 'Ultra-Niche Vrat', 'Regional Variants', 'Year-Round Bestseller'];

  const filteredRituals =
    selectedFilter === 'All Poojas'
      ? rituals
      : rituals.filter((r) => r.seasonTag === selectedFilter);

  const itemMap = new Map(items.map((i) => [i.id, i]));

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E6D9C3] bg-gradient-to-br from-[#2A1B12] via-[#3A2214] to-[#5B2714] p-7 text-[#FBF7F0] shadow-lg sm:p-10">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#D9531E]/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#C9973A]/15 blur-3xl" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F4B860]/30 bg-[#F4B860]/10 px-3.5 py-1 text-xs font-semibold text-[#F4B860]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Zero Missing Items • 1-Tap Opt-Out Kit Builder</span>
            </div>

            <h1 className="font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
              Tap your Pooja. Toggle off what’s at home.{' '}
              <span className="italic text-[#F4B860]">Delivered before Brahma Muhurat.</span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-[#E5D7C4] sm:text-base">
              From <strong className="text-white">Harchat’s wild Pasai Chawal &amp; Buffalo Curd</strong> to{' '}
              <strong className="text-white">Chhath’s handwoven Soop</strong> and{' '}
              <strong className="text-white">4 AM Mandi fresh Doobi &amp; Aam Patta</strong>—Anushthan delivers the exact regional samagri Blinkit doesn’t stock, paired with a live mantra Vidhi guide.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onSelectRitual('diwali-lakshmi')}
                className="inline-flex items-center gap-2 rounded-full bg-[#D9531E] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#B84112] cursor-pointer"
              >
                <span>Explore Diwali Kit</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenPanditParser}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5D7C4]/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-[#FBF7F0] backdrop-blur-sm transition hover:bg-white/20 cursor-pointer"
              >
                <Wand2 className="h-4 w-4 text-[#F4B860]" />
                <span>Paste Panditji’s List</span>
              </button>
            </div>
          </div>

          {/* 3-Tier Freshness Pillar Card */}
          <div className="space-y-3 rounded-2xl border border-white/15 bg-black/25 p-5 backdrop-blur-md lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F4B860]">
              How We Keep Doobi &amp; Dahi 100% Fresh
            </p>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-3 rounded-xl bg-white/5 p-3">
                <span className="mt-0.5 rounded-lg bg-[#C9973A]/20 px-2 py-1 text-[11px] font-bold text-[#F4B860]">
                  Tier A
                </span>
                <div>
                  <p className="font-semibold text-white">Modular Dry Sub-Kits (12–24 mo shelf)</p>
                  <p className="text-[#D4C3AE]">Private-label Roli, Kapoor, Hawan, A2 Ghee pre-packed overnight.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl bg-white/5 p-3">
                <span className="mt-0.5 rounded-lg bg-sky-400/20 px-2 py-1 text-[11px] font-bold text-sky-300">
                  Tier B
                </span>
                <div>
                  <p className="font-semibold text-white">5 AM Dairy Milk-Run (4°C Gel Sleeve)</p>
                  <p className="text-[#D4C3AE]">Dahi, Raw Cow Milk &amp; Buffalo Curd injected JIT into boxes.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl bg-white/5 p-3">
                <span className="mt-0.5 rounded-lg bg-emerald-400/20 px-2 py-1 text-[11px] font-bold text-emerald-300">
                  Tier C
                </span>
                <div>
                  <p className="font-semibold text-white">4 AM Mandi Pre-Booked Harvest</p>
                  <p className="text-[#D4C3AE]">Doobi, Aam Patta &amp; Marigold harvested strictly against orders—zero waste.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Pills */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl text-[#1E1610]">Seasonal Poojas, Vrats &amp; Kathas</h2>
            <p className="text-sm text-[#6E5B49]">
              Select any ritual to view every required item and turn off what you already have at home.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {filters.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onFilterChange(tag)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  selectedFilter === tag
                    ? 'bg-[#1E1610] text-white'
                    : 'border border-[#DFD0B8] bg-white text-[#5A493A] hover:bg-[#F3EAD9]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Ritual Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredRituals.map((ritual) => {
            const ritualItems = ritual.itemIds
              .map((id) => itemMap.get(id))
              .filter((x): x is SamagriItem => Boolean(x));
            const sampoornaItems = ritualItems.filter(
              (i) => i.minTier !== 'yajman' && (!i.regions || i.regions.includes('all') || i.regions.includes(ritual.supportsRegions[0]))
            );
            const startingPrice = sampoornaItems.reduce((sum, i) => sum + i.price, 0);
            const freshCount = sampoornaItems.filter((i) => i.freshnessTier !== 'dry_core').length;

            return (
              <article
                key={ritual.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E6D9C3] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#D9531E]/50 hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-[#F3EAD9] px-2.5 py-1 text-[11px] font-bold text-[#8B3B16]">
                      {ritual.seasonTag}
                    </span>
                    {ritual.exclusiveBadge ? (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                        {ritual.exclusiveBadge}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#705D4B]">
                        <Clock className="h-3 w-3" /> {ritual.estimatedTimeMins} min vidhi
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#1E1610] group-hover:text-[#D9531E] transition">
                      {ritual.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#A82E15]">{ritual.hindiTitle}</p>
                  </div>

                  <p className="text-xs leading-relaxed text-[#5E4D3E]">{ritual.description}</p>

                  <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-medium text-[#6E5B49]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#C9973A]" />
                      {ritual.tithi}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Leaf className="h-3.5 w-3.5 text-emerald-600" />
                      {freshCount} fresh items
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#D9531E]" />
                      {sampoornaItems.length} curated SKUs
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F1E7D5] pt-4">
                  <div>
                    <p className="text-[11px] font-medium text-[#7B6754]">Sampoorna Pack</p>
                    <p className="text-lg font-extrabold text-[#1E1610]">₹{startingPrice}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectRitual(ritual.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1610] px-4 py-2 text-xs font-bold text-white transition group-hover:bg-[#D9531E] cursor-pointer"
                  >
                    <span>Customize Kit</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
