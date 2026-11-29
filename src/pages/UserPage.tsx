import {
  ArrowRight,
  Bell,
  Boxes,
  Check,
  ChevronRight,
  ClipboardList,
  Flame,
  LayoutDashboard,
  MapPin,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Upload,
  UserCheck,
  Wand2,
  X,
} from 'lucide-react';
import { ChangeEvent, FormEvent, useMemo, useState } from 'react';
import { parsePanditList } from '../../shared/parser';
import {
  BundleTier,
  CartItemSelection,
  Language,
  OrderRecord,
  PanditBooking,
  PanditProfile,
  ParsedLineResult,
  PoojaRitual,
  RegionVariant,
  SamagriItem,
} from '../../shared/types';
import { CheckoutView } from '../components/CheckoutView';
import { GoogleMapsPicker } from '../components/GoogleMapsPicker';
import {
  HawanYagyaHero,
  MangoLeafToran,
  PanditBookingIllustration,
  PoojaIllustration,
  SamagriIllustration,
} from '../components/Illustrations';
import { SupportBot } from '../components/SupportBot';
import { VidhiBook } from '../components/VidhiBook';
import { LANGUAGES, RITUAL_NAMES, SHORT_ITEM_NAMES, STAGE_SHORT, UI_COPY } from '../lib/i18n';
import { createPanditBookingInSupabase } from '../lib/supabaseDb';

interface UserPageProps {
  lang: Language;
  onLangChange: (l: Language) => void;
  rituals: PoojaRitual[];
  items: SamagriItem[];
  sampleLists: Array<{ label: string; text: string }>;
  orders: OrderRecord[];
  pandits: PanditProfile[];
  panditBookings: PanditBooking[];
  activeRitualId: string;
  region: RegionVariant;
  bundleTier: BundleTier;
  selections: Record<string, CartItemSelection>;
  onSelectRitual: (ritualId: string) => void;
  onRegionChange: (r: RegionVariant) => void;
  onTierChange: (t: BundleTier) => void;
  onToggleItem: (itemId: string) => void;
  onQtyChange: (itemId: string, delta: number) => void;
  onToggleAll: (enabled: boolean) => void;
  onOrderCreated: (order: OrderRecord) => void;
  onPanditBooked: () => void;
  onGoToFounder: () => void;
}

type UserTab = 'poojas' | 'inventory' | 'pandits' | 'checkout' | 'pandit_ai' | 'vidhi' | 'orders';

const POOJA_PASTELS: Record<string, string> = {
  'diwali-lakshmi': 'bg-[#FFE3D3] border-[#F7C2A6]',
  'chhath-pooja': 'bg-[#FFF0B8] border-[#F0D578]',
  'harchat-halshashti': 'bg-[#D6EEFF] border-[#ACD5F7]',
  'ganesh-chaturthi': 'bg-[#DFF5CA] border-[#B3E08C]',
  'navratri-kalash': 'bg-[#EAE2FF] border-[#C9B9FA]',
  'holika-dahan': 'bg-[#FFE0EA] border-[#F5B5CA]',
  'satyanarayan-katha': 'bg-[#DCF4E8] border-[#A7DFC3]',
  mahashivratri: 'bg-[#E2E8F0] border-[#CBD5E1]',
  janmashtami: 'bg-[#DBEAFE] border-[#93C5FD]',
  'karwa-chauth': 'bg-[#FCE7F3] border-[#F9A8D4]',
  'makar-sankranti': 'bg-[#FEF3C7] border-[#FCD34D]',
  'vasant-panchami': 'bg-[#FEF9C3] border-[#FDE047]',
  'raksha-bandhan': 'bg-[#FFE4E6] border-[#FDA4AF]',
  'griha-pravesh': 'bg-[#ECFCCB] border-[#BEF264]',
  'durga-puja': 'bg-[#FFEDD5] border-[#FDBA74]',
};

const INVENTORY_PASTELS = [
  'bg-[#EAF9DC] border-[#C6EBA4]',
  'bg-[#FFE8DC] border-[#FACCB3]',
  'bg-[#E3F2FF] border-[#B8DDFB]',
  'bg-[#EFE9FF] border-[#D3C6FA]',
  'bg-[#FFF4CC] border-[#F4DF95]',
];

export function UserPage({
  lang,
  onLangChange,
  rituals,
  items,
  sampleLists,
  orders,
  pandits,
  panditBookings,
  activeRitualId,
  region,
  bundleTier,
  selections,
  onSelectRitual,
  onRegionChange,
  onTierChange,
  onToggleItem,
  onQtyChange,
  onToggleAll,
  onOrderCreated,
  onPanditBooked,
  onGoToFounder,
}: UserPageProps) {
  const t = UI_COPY[lang];
  const [tab, setTab] = useState<UserTab>('poojas');
  const [searchQuery, setSearchQuery] = useState('');
  const [customCheckoutOverride, setCustomCheckoutOverride] = useState<Array<{
    item: SamagriItem;
    qty: number;
  }> | null>(null);

  // Manual Inventory Tap-to-Select State
  const [manualBag, setManualBag] = useState<Record<string, number>>({});

  // Pandit AI (List Upload / Writing) State
  const [rawList, setRawList] = useState(sampleLists[0]?.text ?? '');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [parsedResults, setParsedResults] = useState<ParsedLineResult[] | null>(null);

  // Pandit Booking State
  const [selectedPandit, setSelectedPandit] = useState<PanditProfile | null>(null);
  const [bookingName, setBookingName] = useState('Aarav Sharma');
  const [bookingPhone, setBookingPhone] = useState('+91 98110 77234');
  const [bookingPooja, setBookingPooja] = useState('Satyanarayan Katha');
  const [bookingDate, setBookingDate] = useState('2026-12-01');
  const [bookingAddress, setBookingAddress] = useState('Sector 62, Noida, UP');
  const [bookingCoords, setBookingCoords] = useState<{ lat?: number; lng?: number }>({
    lat: 28.6279,
    lng: 77.3649,
  });
  const [bookingDone, setBookingDone] = useState<PanditBooking | null>(null);

  const itemMap = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);
  const activeRitual = useMemo(
    () => rituals.find((r) => r.id === activeRitualId) ?? rituals[0],
    [rituals, activeRitualId]
  );

  const activeRitualItems = useMemo(() => {
    if (!activeRitual) return [];
    return activeRitual.itemIds
      .map((id) => itemMap.get(id))
      .filter((item): item is SamagriItem => {
        if (!item) return false;
        if (!item.regions || item.regions.length === 0) return true;
        if (region === 'all') return true;
        return item.regions.includes('all') || item.regions.includes(region);
      });
  }, [activeRitual, itemMap, region]);

  const activeCount = useMemo(
    () => activeRitualItems.filter((i) => selections[i.id]?.enabled).length,
    [activeRitualItems, selections]
  );

  const manualSelectedEntries = useMemo(() => {
    return Object.entries(manualBag)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = itemMap.get(id);
        return item ? { item, qty } : null;
      })
      .filter((x): x is { item: SamagriItem; qty: number } => x !== null);
  }, [manualBag, itemMap]);

  const manualTotal = useMemo(
    () => manualSelectedEntries.reduce((s, e) => s + e.item.price * e.qty, 0),
    [manualSelectedEntries]
  );

  const filteredRituals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rituals;
    return rituals.filter((r) => {
      const localized = (RITUAL_NAMES[r.id]?.[lang] ?? '').toLowerCase();
      if (
        r.name.toLowerCase().includes(q) ||
        r.hindiTitle.toLowerCase().includes(q) ||
        localized.includes(q) ||
        r.seasonTag.toLowerCase().includes(q)
      ) {
        return true;
      }
      return r.itemIds.some((id) => {
        const it = itemMap.get(id);
        if (!it) return false;
        const shortIt = (SHORT_ITEM_NAMES[id]?.[lang] ?? '').toLowerCase();
        return (
          it.name.toLowerCase().includes(q) ||
          it.hindiName.toLowerCase().includes(q) ||
          shortIt.includes(q) ||
          it.aliases.some((a) => a.includes(q))
        );
      });
    });
  }, [rituals, searchQuery, lang, itemMap]);

  const filteredInventory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) => {
      const shortIt = (SHORT_ITEM_NAMES[it.id]?.[lang] ?? '').toLowerCase();
      return (
        it.name.toLowerCase().includes(q) ||
        it.hindiName.toLowerCase().includes(q) ||
        shortIt.includes(q) ||
        it.aliases.some((a) => a.includes(q))
      );
    });
  }, [items, searchQuery, lang]);

  function openRitualCheckout(ritualId: string) {
    setCustomCheckoutOverride(null);
    onSelectRitual(ritualId);
    setTab('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleParseList(textOverride?: string) {
    const textToParse = textOverride ?? rawList;
    if (!textToParse.trim()) return;
    setParsedResults(parsePanditList(textToParse));
  }

  function handleListFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);

    if (file.type.startsWith('text/') || /\.(txt|csv|md)$/i.test(file.name)) {
      const reader = new FileReader();
      reader.onload = () => {
        const content = typeof reader.result === 'string' ? reader.result : '';
        setRawList(content);
        setParsedResults(parsePanditList(content));
      };
      reader.readAsText(file);
    } else {
      // Image / PDF list upload: populate smart sample extraction so user can verify/edit & build immediately
      const extracted = sampleLists[0]?.text ?? 'doobi 21\naam patta\ncow ghee\nbhimseni kapoor\nroli';
      setRawList(extracted);
      setParsedResults(parsePanditList(extracted));
    }
  }

  function toggleManualItem(itemId: string) {
    setManualBag((prev) => {
      const curr = prev[itemId] ?? 0;
      return { ...prev, [itemId]: curr > 0 ? 0 : 1 };
    });
  }

  function adjustManualQty(itemId: string, delta: number) {
    setManualBag((prev) => {
      const curr = prev[itemId] ?? 1;
      const next = curr + delta;
      if (next <= 0) {
        return { ...prev, [itemId]: 0 };
      }
      return { ...prev, [itemId]: Math.min(10, next) };
    });
  }

  async function handleConfirmPanditBooking(e: FormEvent) {
    e.preventDefault();
    if (!selectedPandit) return;
    const booking: PanditBooking = {
      id: `PND-${Math.floor(1000 + Math.random() * 8999)}`,
      createdAt: new Date().toISOString(),
      panditId: selectedPandit.id,
      panditName: selectedPandit.name,
      customerName: bookingName.trim(),
      phone: bookingPhone.trim(),
      address: bookingAddress.trim(),
      lat: bookingCoords.lat,
      lng: bookingCoords.lng,
      poojaName: bookingPooja,
      bookingDate,
      dakshina: selectedPandit.dakshina,
      status: 'confirmed',
    };
    await createPanditBookingInSupabase(booking);
    setBookingDone(booking);
    setSelectedPandit(null);
    onPanditBooked();
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1A1510]">
      {/* Mango Leaf Toran Decorative Banner */}
      <div className="mx-auto max-w-2xl overflow-hidden px-2 pt-1">
        <MangoLeafToran className="h-8 sm:h-10" />
      </div>

      {/* Minimal Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF8F3]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-2 px-4 py-2.5">
          <button
            type="button"
            onClick={() => setTab('poojas')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#DDF7C8] text-[#2E6F2B] shadow-xs">
              <Flame className="h-5 w-5" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-[#1A1510]">{t.brand}</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Multilingual Switcher */}
            <div className="flex items-center rounded-full border border-[#E5DEC9] bg-white p-0.5 shadow-2xs">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => onLangChange(l.code)}
                  className={`rounded-full px-2 py-1 text-[11px] font-extrabold transition cursor-pointer ${
                    lang === l.code
                      ? 'bg-[#1A1510] text-white'
                      : 'text-[#6E6456] hover:text-[#1A1510]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onGoToFounder}
              className="inline-flex items-center gap-1 rounded-full border border-[#E5DEC9] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#4C4338] hover:bg-[#EFE9DC] cursor-pointer"
              title={t.founderLink}
            >
              <LayoutDashboard className="h-3.5 w-3.5 text-[#F26430]" />
              <span className="hidden sm:inline">{t.founderLink}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-2xl px-4 pt-2 pb-28">
        {tab === 'checkout' ? (
          <CheckoutView
            lang={lang}
            ritual={activeRitual ?? null}
            ritualItems={activeRitualItems}
            selections={selections}
            customOverride={customCheckoutOverride}
            region={region}
            bundleTier={bundleTier}
            onBack={() => {
              setCustomCheckoutOverride(null);
              setTab('poojas');
            }}
            onRegionChange={onRegionChange}
            onTierChange={onTierChange}
            onToggleItem={onToggleItem}
            onQtyChange={onQtyChange}
            onToggleAll={onToggleAll}
            onOrderCreated={onOrderCreated}
          />
        ) : tab === 'inventory' ? (
          /* MANUAL INVENTORY SELECTION: 2*n Tap-to-Select Grid */
          <div className="space-y-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7062]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-full border border-[#E5DEC9] bg-white py-3 pl-11 pr-10 text-sm font-semibold text-[#1A1510] focus:border-[#1A1510] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between">
              <h1 className="text-lg font-extrabold text-[#1A1510]">{t.inventoryTab}</h1>
              {manualSelectedEntries.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomCheckoutOverride(manualSelectedEntries);
                    setTab('checkout');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1510] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#F26430] cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[#BCE995]" />
                  <span>
                    {t.openKit} • ₹{manualTotal} ({manualSelectedEntries.length})
                  </span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {filteredInventory.map((item, idx) => {
                const qty = manualBag[item.id] ?? 0;
                const enabled = qty > 0;
                const pastel = INVENTORY_PASTELS[idx % INVENTORY_PASTELS.length];
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleManualItem(item.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleManualItem(item.id);
                      }
                    }}
                    className={`flex flex-col justify-between rounded-3xl border p-3.5 transition-all select-none cursor-pointer ${
                      enabled
                        ? `${pastel} shadow-sm`
                        : 'border-[#E6E2DA] bg-[#F2EFE9] grayscale opacity-60 hover:opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/85 px-2 py-0.5 text-[11px] font-extrabold text-[#1A1510]">
                        ₹{item.price * (enabled ? qty : 1)}
                      </span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full ${
                          enabled ? 'bg-[#1A1510] text-white' : 'bg-[#D7D2C8] text-[#6E6456]'
                        }`}
                      >
                        {enabled ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </div>

                    <div className="my-2 flex justify-center">
                      <SamagriIllustration itemId={item.id} className="h-20 w-20" />
                    </div>

                    <div className="space-y-2">
                      <div>
                        <p className="truncate text-xs font-extrabold text-[#1A1510]">
                          {SHORT_ITEM_NAMES[item.id]?.[lang] ?? item.name}
                        </p>
                        <p className="truncate text-[10px] font-semibold text-[#5E5548]">{item.unit}</p>
                      </div>

                      {enabled && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center justify-between rounded-full bg-white/95 px-2 py-1"
                        >
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              adjustManualQty(item.id, -1);
                            }}
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[#1A1510] hover:bg-[#F3EEE3] cursor-pointer"
                            aria-label="Decrease"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="text-xs font-extrabold text-[#1A1510]">{qty}</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              adjustManualQty(item.id, 1);
                            }}
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[#1A1510] hover:bg-[#F3EEE3] cursor-pointer"
                            aria-label="Increase"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : tab === 'pandits' ? (
          /* NEARBY PANDIT BOOKING */
          <div className="space-y-4">
            <h1 className="text-xl font-extrabold text-[#1A1510]">{t.panditBookTitle}</h1>

            {bookingDone && (
              <div className="rounded-3xl border border-[#C6EBA4] bg-[#E8F8D8] p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold text-[#255C1C]">
                    {t.panditBooked} • {bookingDone.id}
                  </p>
                  <p className="text-sm font-extrabold text-[#1A1510]">{bookingDone.panditName}</p>
                  <p className="text-xs font-semibold text-[#4C4338]">
                    {bookingDone.bookingDate} • {bookingDone.address}
                  </p>
                </div>
                <Check className="h-6 w-6 text-[#2E6F2B]" />
              </div>
            )}

            <div className="grid grid-cols-1 gap-3">
              {pandits.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 rounded-[26px] border border-[#F7C2A6] bg-[#FFF4EE] p-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <PanditBookingIllustration className="h-16 w-16 shrink-0" />
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate text-sm font-extrabold text-[#1A1510]">{p.name}</h3>
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#1A1510]">
                          <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
                          {p.rating}
                        </span>
                      </div>
                      <p className="truncate text-xs font-bold text-[#A82E15]">{p.specialty}</p>
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-[#5C5346]">
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-white/80 px-2 py-0.5">
                          <MapPin className="h-3 w-3 text-[#F26430]" />
                          {p.distanceKm} km
                        </span>
                        <span className="rounded-full bg-white/80 px-2 py-0.5">₹{p.dakshina}</span>
                        <span className="rounded-full bg-white/80 px-2 py-0.5">
                          {p.languages.join(' / ')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 shrink-0">
                    <a
                      href={`tel:${p.phone}`}
                      className="inline-flex items-center justify-center gap-1 rounded-full border border-[#E5DEC9] bg-white px-3 py-1.5 text-[11px] font-extrabold text-[#1A1510]"
                    >
                      <Phone className="h-3 w-3 text-[#2E6F2B]" />
                      {t.callPandit}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedPandit(p)}
                      className="inline-flex items-center justify-center gap-1 rounded-full bg-[#1A1510] px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-[#F26430] cursor-pointer"
                    >
                      <UserCheck className="h-3 w-3" />
                      {t.bookPandit}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {selectedPandit && (
              <form
                onSubmit={(e) => void handleConfirmPanditBooking(e)}
                className="space-y-3 rounded-3xl border border-[#E5DEC9] bg-white p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-[#1A1510]">
                    {selectedPandit.name} • ₹{selectedPandit.dakshina}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSelectedPandit(null)}
                    className="rounded-full p-1 text-[#6E6456] hover:bg-[#FAF8F3] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder={t.nameLabel}
                    className="rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-2 text-xs font-semibold"
                  />
                  <input
                    required
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                    placeholder={t.phoneLabel}
                    className="rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-2 text-xs font-semibold"
                  />
                  <select
                    value={bookingPooja}
                    onChange={(e) => setBookingPooja(e.target.value)}
                    className="rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-2 text-xs font-semibold"
                  >
                    {rituals.map((r) => (
                      <option key={r.id} value={r.name}>
                        {RITUAL_NAMES[r.id]?.[lang] ?? r.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-2 text-xs font-semibold"
                  />
                </div>

                <GoogleMapsPicker
                  lang={lang}
                  address={bookingAddress}
                  lat={bookingCoords.lat}
                  lng={bookingCoords.lng}
                  onLocationChange={(loc) => {
                    setBookingAddress(loc.address);
                    setBookingCoords({ lat: loc.lat, lng: loc.lng });
                  }}
                />

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#1A1510] py-3 text-xs font-extrabold text-white hover:bg-[#F26430] cursor-pointer"
                >
                  {t.bookPandit} • ₹{selectedPandit.dakshina}
                </button>
              </form>
            )}

            {panditBookings.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#6E6456]">
                  {t.panditBookingsTitle}
                </h2>
                {panditBookings.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between rounded-2xl border border-[#E5DEC9] bg-white p-3 text-xs font-bold"
                  >
                    <div>
                      <p className="text-[#1A1510]">{b.panditName}</p>
                      <p className="text-[#6E6456]">
                        {b.poojaName} • {b.bookingDate}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#E8F8D8] px-2.5 py-1 text-[10px] font-extrabold text-[#255C1C]">
                      {b.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : tab === 'pandit_ai' ? (
          /* PANDIT AI: LIST UPLOAD & WRITING */
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-xl font-extrabold text-[#1A1510]">{t.panditAi}</h1>
              <div className="flex items-center gap-1.5">
                <label className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF7C8] px-3 py-1.5 text-[11px] font-extrabold text-[#255C1C] hover:bg-[#CEF2B0] cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploadedFileName ? uploadedFileName.slice(0, 14) : t.uploadFile}</span>
                  <input
                    type="file"
                    accept=".txt,.csv,.md,image/*,.pdf"
                    onChange={handleListFileUpload}
                    className="hidden"
                  />
                </label>

                {sampleLists.map((s, i) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      setRawList(s.text);
                      handleParseList(s.text);
                    }}
                    className="rounded-full border border-[#E5DEC9] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#4C4338] hover:bg-[#E8F8D8] cursor-pointer"
                  >
                    #{i + 1}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              value={rawList}
              onChange={(e) => setRawList(e.target.value)}
              rows={6}
              placeholder={t.pasteList}
              className="w-full rounded-3xl border border-[#E5DEC9] bg-white p-4 text-sm font-medium text-[#1A1510] shadow-xs focus:border-[#1A1510] focus:outline-none"
            />

            <button
              type="button"
              onClick={() => handleParseList()}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1A1510] py-3 text-sm font-extrabold text-white hover:bg-[#2E6F2B] cursor-pointer"
            >
              <Wand2 className="h-4 w-4 text-[#BCE995]" />
              <span>{t.convertList}</span>
            </button>

            {parsedResults && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  {parsedResults
                    .filter((r): r is ParsedLineResult & { matchedItem: SamagriItem } => r.matchedItem !== null)
                    .map((r) => (
                      <div
                        key={r.matchedItem.id}
                        className="flex items-center gap-2.5 rounded-2xl border border-[#C6EBA4] bg-[#EAF9DC] p-3"
                      >
                        <SamagriIllustration itemId={r.matchedItem.id} className="h-11 w-11 shrink-0" />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-extrabold text-[#1A1510]">
                            {SHORT_ITEM_NAMES[r.matchedItem.id]?.[lang] ?? r.matchedItem.name}
                          </p>
                          <p className="text-[11px] font-bold text-[#2E6F2B]">
                            ×{r.parsedQty} • ₹{r.matchedItem.price * r.parsedQty}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const matched = parsedResults
                      .filter((r): r is ParsedLineResult & { matchedItem: SamagriItem } => r.matchedItem !== null)
                      .map((r) => ({ item: r.matchedItem, qty: r.parsedQty }));
                    if (matched.length > 0) {
                      setCustomCheckoutOverride(matched);
                      setTab('checkout');
                    }
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F26430] py-3 text-sm font-extrabold text-white shadow-sm cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{t.openKit}</span>
                </button>
              </div>
            )}
          </div>
        ) : tab === 'vidhi' ? (
          <VidhiBook
            lang={lang}
            rituals={rituals}
            activeRitualId={activeRitualId}
            allItems={items}
            onSelectRitualId={(id) => onSelectRitual(id)}
          />
        ) : tab === 'orders' ? (
          <div className="space-y-3">
            <h1 className="text-xl font-extrabold text-[#1A1510]">{t.myOrders}</h1>
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between rounded-3xl border border-[#E5DEC9] bg-white p-4 shadow-2xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-[#1A1510]">{order.id}</span>
                    <span className="rounded-full bg-[#E8F8D8] px-2.5 py-0.5 text-[10px] font-extrabold text-[#255C1C]">
                      {STAGE_SHORT[order.statusStage][lang]}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#1A1510]">
                    {RITUAL_NAMES[order.poojaId]?.[lang] ?? order.poojaName}
                  </p>
                  <p className="text-xs font-semibold text-[#6E6456]">
                    {order.items.length} {t.itemsCount} • {order.address}
                  </p>
                </div>
                <span className="text-base font-extrabold text-[#1A1510]">₹{order.total}</span>
              </div>
            ))}
          </div>
        ) : (
          /* DEFAULT HOME: SEARCH + 2x1 GRID (HAWAN KIT & PANDIT BOOKING) + 1*n 15 FESTIVAL COMBOS */
          <div className="space-y-5">
            {/* Search Bar */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7062]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-full border border-[#E5DEC9] bg-white py-3 pl-11 pr-10 text-sm font-semibold text-[#1A1510] shadow-2xs placeholder:text-[#8E8476] focus:border-[#1A1510] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#7A7062] hover:bg-[#F1ECE2] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* 2*1 GRID: (1) Hawan & Pooja Kit + (2) Book Nearby Pandit */}
            {!searchQuery && (
              <section className="grid grid-cols-2 gap-3">
                {/* Tile 1: Hawan & Pooja Kit (Manual Inventory / List Upload) */}
                <button
                  type="button"
                  onClick={() => setTab('inventory')}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#B3E08C] bg-gradient-to-br from-[#DDF7C8] to-[#BBEB90] p-4 text-left transition hover:scale-[1.01] cursor-pointer"
                >
                  <HawanYagyaHero className="mx-auto h-28 w-32 transition-transform duration-200 group-hover:scale-105" />
                  <div className="mt-2 space-y-2">
                    <h2 className="text-base font-extrabold leading-tight text-[#1A1510]">
                      {t.hawanKitTitle}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#1A1510] px-3 py-1.5 text-[11px] font-extrabold text-white">
                      <span>{t.hawanKitCta}</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </button>

                {/* Tile 2: Pandit Booking (Nearby Pandits) */}
                <button
                  type="button"
                  onClick={() => setTab('pandits')}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#F7C2A6] bg-gradient-to-br from-[#FFE8DC] to-[#FFD2BA] p-4 text-left transition hover:scale-[1.01] cursor-pointer"
                >
                  <PanditBookingIllustration className="mx-auto h-28 w-32 transition-transform duration-200 group-hover:scale-105" />
                  <div className="mt-2 space-y-2">
                    <h2 className="text-base font-extrabold leading-tight text-[#1A1510]">
                      {t.panditBookTitle}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#1A1510] px-3 py-1.5 text-[11px] font-extrabold text-white">
                      <span>{t.panditBookCta}</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </button>
              </section>
            )}

            {/* 1*n LIST OF ALL 15 FESTIVAL COMBOS WITH CUSTOM VISUAL GRAPHICS */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-[#1A1510]">{t.poojasHeading}</h2>
                <span className="text-xs font-bold text-[#6E6456]">{filteredRituals.length}</span>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {filteredRituals.map((ritual) => {
                  const ritualItems = ritual.itemIds
                    .map((id) => itemMap.get(id))
                    .filter((x): x is SamagriItem => Boolean(x));
                  const sampoornaItems = ritualItems.filter(
                    (i) =>
                      i.minTier !== 'yajman' &&
                      (!i.regions || i.regions.includes('all') || i.regions.includes(ritual.supportsRegions[0]))
                  );
                  const price = sampoornaItems.reduce((s, i) => s + i.price, 0);
                  const pastel = POOJA_PASTELS[ritual.id] ?? 'bg-white border-[#E5DEC9]';

                  return (
                    <button
                      key={ritual.id}
                      type="button"
                      onClick={() => openRitualCheckout(ritual.id)}
                      className={`group flex w-full items-center justify-between gap-4 rounded-[26px] border p-4 text-left transition hover:scale-[1.01] active:scale-[0.99] cursor-pointer ${pastel}`}
                    >
                      <div className="min-w-0 space-y-2.5">
                        <h3 className="text-lg font-extrabold leading-snug text-[#1A1510]">
                          {RITUAL_NAMES[ritual.id]?.[lang] ?? ritual.name}
                        </h3>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-white/85 px-2.5 py-1 text-xs font-extrabold text-[#1A1510]">
                            ₹{price}
                          </span>
                          <span className="rounded-full bg-white/60 px-2.5 py-1 text-[11px] font-bold text-[#4C4338]">
                            {sampoornaItems.length} {t.itemsCount}
                          </span>
                          <span className="rounded-full bg-white/60 px-2.5 py-1 text-[11px] font-bold text-[#4C4338]">
                            {ritual.estimatedTimeMins} {t.mins}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <PoojaIllustration
                          ritualId={ritual.id}
                          className="h-24 w-24 transition-transform duration-200 group-hover:scale-105"
                        />
                        <ChevronRight className="h-4 w-4 text-[#4C4338]/70" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Embedded Support Bot */}
      <SupportBot
        lang={lang}
        onJumpToTab={(target) => {
          setTab(target);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectRitual={(ritualId) => openRitualCheckout(ritualId)}
      />

      {/* Floating Frosted Bottom Pill Dock */}
      <nav className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2">
        <div className="relative flex items-center justify-between rounded-full border border-[#E5DEC9]/90 bg-white/90 px-4 py-2.5 shadow-lg backdrop-blur-md">
          <button
            type="button"
            onClick={() => setTab('poojas')}
            className={`flex flex-col items-center gap-0.5 text-[10px] font-extrabold cursor-pointer ${
              tab === 'poojas' ? 'text-[#2E6F2B]' : 'text-[#7A7062]'
            }`}
          >
            <Flame className="h-5 w-5" />
            <span>{t.allPoojas}</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('inventory')}
            className={`flex flex-col items-center gap-0.5 text-[10px] font-extrabold cursor-pointer ${
              tab === 'inventory' ? 'text-[#2E6F2B]' : 'text-[#7A7062]'
            }`}
          >
            <Boxes className="h-5 w-5" />
            <span>{t.inventoryTab}</span>
          </button>

          {/* Center Elevated Circular Checkout Button */}
          <button
            type="button"
            onClick={() => {
              if (manualSelectedEntries.length > 0 && tab === 'inventory') {
                setCustomCheckoutOverride(manualSelectedEntries);
              } else {
                setCustomCheckoutOverride(null);
              }
              setTab('checkout');
            }}
            aria-label="Checkout"
            className="relative -mt-7 flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#FAF8F3] bg-[#A7EC6E] text-[#1A1510] shadow-md transition hover:scale-105 cursor-pointer"
          >
            <ShoppingBag className="h-5 w-5" />
            {(tab === 'inventory' ? manualSelectedEntries.length : activeCount) > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1A1510] px-1 text-[10px] font-extrabold text-white">
                {tab === 'inventory' ? manualSelectedEntries.length : activeCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setTab('pandit_ai')}
            className={`flex flex-col items-center gap-0.5 text-[10px] font-extrabold cursor-pointer ${
              tab === 'pandit_ai' ? 'text-[#2E6F2B]' : 'text-[#7A7062]'
            }`}
          >
            <Wand2 className="h-5 w-5" />
            <span>{t.panditAi}</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('vidhi')}
            className={`flex flex-col items-center gap-0.5 text-[10px] font-extrabold cursor-pointer ${
              tab === 'vidhi' ? 'text-[#2E6F2B]' : 'text-[#7A7062]'
            }`}
          >
            <Bell className="h-5 w-5" />
            <span>{t.vidhiBell}</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`flex flex-col items-center gap-0.5 text-[10px] font-extrabold cursor-pointer ${
              tab === 'orders' ? 'text-[#2E6F2B]' : 'text-[#7A7062]'
            }`}
          >
            <ClipboardList className="h-5 w-5" />
            <span>{t.myOrders}</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
