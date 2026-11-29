import { Flame, LineChart, ScrollText, ShoppingBag, Sparkles, Wand2 } from 'lucide-react';

export type AppView = 'catalog' | 'kit' | 'pandit' | 'vidhi' | 'ops';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  selectedCount: number;
  selectedTotal: number;
  onOpenCheckout: () => void;
  orderCount: number;
}

export function Header({
  activeView,
  onNavigate,
  selectedCount,
  selectedTotal,
  onOpenCheckout,
  orderCount,
}: HeaderProps) {
  const navItems: Array<{ id: AppView; label: string; icon: typeof Sparkles; badge?: string }> = [
    { id: 'catalog', label: 'Seasonal Poojas', icon: Sparkles },
    { id: 'pandit', label: 'Pandit List AI', icon: Wand2, badge: 'USP' },
    { id: 'vidhi', label: 'Guided Vidhi', icon: ScrollText },
    { id: 'ops', label: 'Ops & Economics', icon: LineChart, badge: orderCount > 0 ? String(orderCount) : undefined },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6D9C3] bg-[#FBF7F0]/95 backdrop-blur-md">
      {/* Panchang / Freshness Strip */}
      <div className="bg-[#1E1610] px-4 py-1.5 text-center text-xs text-[#F3EAD9]">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="font-semibold text-[#F4B860]">ॐ पंचांग • Margashirsha Shukla</span>
          <span className="hidden sm:inline text-[#8D7B68]">|</span>
          <span>4 AM Mandi Harvest + 5 AM Dairy Milk-Run for Brahma Muhurat (6–8 AM) Delivery</span>
        </span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          className="flex items-center gap-2.5 text-left transition hover:opacity-90 cursor-pointer"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#D9531E] to-[#A82E15] text-white shadow-sm">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl leading-none tracking-tight text-[#1E1610]">
                Anushthan
              </span>
              <span className="rounded-full bg-[#F3EAD9] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#A82E15]">
                अनुष्ठान
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#705D4B]">
              One-Tap Complete Pooja Samagri
            </p>
          </div>
        </button>

        <nav className="hidden items-center gap-1.5 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id || (activeView === 'kit' && item.id === 'catalog');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-[#1E1610] text-[#FBF7F0] shadow-sm'
                    : 'text-[#5A493A] hover:bg-[#EFE4D1]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                      isActive ? 'bg-[#D9531E] text-white' : 'bg-[#D9531E]/15 text-[#A82E15]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenCheckout}
          disabled={selectedCount === 0}
          className="inline-flex items-center gap-2.5 rounded-full bg-[#D9531E] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#B84112] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>
            {selectedCount > 0 ? `${selectedCount} Items • ₹${selectedTotal}` : 'Select a Pooja'}
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className="flex items-center gap-1 overflow-x-auto border-t border-[#ECE0CC] px-3 py-2 md:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id || (activeView === 'kit' && item.id === 'catalog');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                isActive ? 'bg-[#1E1610] text-white' : 'bg-[#F3EAD9] text-[#5A493A]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
