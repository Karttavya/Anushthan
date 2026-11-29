import { ArrowLeft, Check, MapPin, Minus, Plus, Repeat, ShieldCheck, Truck, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  BundleTier,
  CartItemSelection,
  Language,
  OrderRecord,
  PoojaRitual,
  RegionVariant,
  SamagriItem,
} from '../../shared/types';
import {
  REGION_LABELS,
  RITUAL_NAMES,
  SHORT_ITEM_NAMES,
  TIER_LABELS,
  UI_COPY,
} from '../lib/i18n';
import { createOrderInSupabase } from '../lib/supabaseDb';
import { GoogleMapsPicker } from './GoogleMapsPicker';
import { HawanYagyaHero, PackagingVidhiDiagram, SamagriIllustration } from './Illustrations';

interface CheckoutViewProps {
  lang: Language;
  ritual: PoojaRitual | null;
  ritualItems: SamagriItem[];
  selections: Record<string, CartItemSelection>;
  customOverride: Array<{ item: SamagriItem; qty: number }> | null;
  region: RegionVariant;
  bundleTier: BundleTier;
  onBack: () => void;
  onRegionChange: (r: RegionVariant) => void;
  onTierChange: (t: BundleTier) => void;
  onToggleItem: (itemId: string) => void;
  onQtyChange: (itemId: string, delta: number) => void;
  onToggleAll: (enabled: boolean) => void;
  onOrderCreated: (order: OrderRecord) => void;
}

const CARD_PASTELS = [
  'bg-[#EAF9DC] border-[#C6EBA4]',
  'bg-[#FFE8DC] border-[#FACCB3]',
  'bg-[#E3F2FF] border-[#B8DDFB]',
  'bg-[#EFE9FF] border-[#D3C6FA]',
  'bg-[#FFF4CC] border-[#F4DF95]',
];

export function CheckoutView({
  lang,
  ritual,
  ritualItems,
  selections,
  customOverride,
  region,
  bundleTier,
  onBack,
  onRegionChange,
  onTierChange,
  onToggleItem,
  onQtyChange,
  onToggleAll,
  onOrderCreated,
}: CheckoutViewProps) {
  const t = UI_COPY[lang];

  const [customEnabled, setCustomEnabled] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    for (const entry of customOverride ?? []) {
      map[entry.item.id] = true;
    }
    return map;
  });
  const [customQty, setCustomQty] = useState<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    for (const entry of customOverride ?? []) {
      map[entry.item.id] = entry.qty;
    }
    return map;
  });

  const [nityaSubscription, setNityaSubscription] = useState(true);
  const [customerName, setCustomerName] = useState('Aarav Sharma');
  const [phone, setPhone] = useState('+91 98110 77234');
  const [address, setAddress] = useState('Sector 62, Noida, UP');
  const [coords, setCoords] = useState<{ lat?: number; lng?: number }>({
    lat: 28.6279,
    lng: 77.3649,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [confirmReadyToExit, setConfirmReadyToExit] = useState(false);

  // Keep confirmation screen displayed gracefully for longer before user can dismiss
  useEffect(() => {
    if (!confirmedOrder) {
      setConfirmReadyToExit(false);
      return;
    }
    const timer = setTimeout(() => setConfirmReadyToExit(true), 2500);
    return () => clearTimeout(timer);
  }, [confirmedOrder]);

  const displayItems: Array<{ item: SamagriItem; enabled: boolean; qty: number }> = customOverride
    ? customOverride.map((entry) => ({
        item: entry.item,
        enabled: customEnabled[entry.item.id] ?? true,
        qty: customQty[entry.item.id] ?? entry.qty,
      }))
    : ritualItems.map((item) => {
        const sel = selections[item.id];
        return {
          item,
          enabled: sel?.enabled ?? false,
          qty: sel?.qty ?? 1,
        };
      });

  const activeItems = displayItems.filter((x) => x.enabled);
  const subtotal = activeItems.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0);
  const subDiscount = nityaSubscription ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - subDiscount;

  function handleTileTap(itemId: string) {
    if (customOverride) {
      setCustomEnabled((prev) => ({ ...prev, [itemId]: !(prev[itemId] ?? true) }));
    } else {
      onToggleItem(itemId);
    }
  }

  function handleTileQty(itemId: string, delta: number, currentQty: number) {
    // Fix minus button: at qty === 1, pressing '-' cleanly deselects (turns grayscale)
    if (delta < 0 && currentQty <= 1) {
      if (customOverride) {
        setCustomEnabled((prev) => ({ ...prev, [itemId]: false }));
      } else {
        onToggleItem(itemId);
      }
      return;
    }

    if (customOverride) {
      setCustomQty((prev) => ({
        ...prev,
        [itemId]: Math.min(10, Math.max(1, (prev[itemId] ?? currentQty) + delta)),
      }));
    } else {
      onQtyChange(itemId, delta);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (activeItems.length === 0) return;
    setSubmitting(true);
    setError('');
    try {
      const totalCost = activeItems.reduce(
        (sum, entry) => sum + entry.item.costPrice * entry.qty,
        0
      );
      const grossMarginPct =
        subtotal > 0
          ? Number(
              (
                ((subtotal - subDiscount - totalCost) / Math.max(1, subtotal - subDiscount)) *
                100
              ).toFixed(1)
            )
          : 50;

      const order: OrderRecord = {
        id: `ANU-2026-${Math.floor(1050 + Math.random() * 8900)}`,
        createdAt: new Date().toISOString(),
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        lat: coords.lat,
        lng: coords.lng,
        poojaId: customOverride ? 'custom-inventory' : ritual?.id ?? 'custom',
        poojaName: customOverride ? 'Custom Samagri Kit' : ritual?.name ?? 'Pooja Kit',
        region,
        bundleTier,
        nityaSubscription,
        items: activeItems.map((entry) => ({
          itemId: entry.item.id,
          name: entry.item.name,
          qty: entry.qty,
          unit: entry.item.unit,
          price: entry.item.price,
          costPrice: entry.item.costPrice,
          freshnessTier: entry.item.freshnessTier,
          isPrivateLabel: entry.item.isPrivateLabel,
        })),
        subtotal,
        deliveryFee: 0,
        subscriptionDiscount: subDiscount,
        total,
        grossMarginPct,
        statusStage: 'dry_kitted',
      };

      await createOrderInSupabase(order);
      setConfirmedOrder(order);
      onOrderCreated(order);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed');
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-xl space-y-4 pb-28 pt-2">
        <div className="rounded-3xl border border-[#C6EBA4] bg-[#E8F8D8] p-6 text-center shadow-sm space-y-4">
          <HawanYagyaHero className="mx-auto h-32 w-40" />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1510] px-3.5 py-1.5 text-xs font-extrabold text-white">
            <Check className="h-3.5 w-3.5 text-[#A7F36B]" />
            {t.orderPlaced} • {confirmedOrder.id}
          </span>
          <h2 className="text-3xl font-extrabold text-[#1A1510]">₹{confirmedOrder.total}</h2>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-[#255C1C]">
            <span className="rounded-full bg-white/80 px-3 py-1">
              {confirmedOrder.items.length} {t.itemsCount}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-1">
              <MapPin className="h-3.5 w-3.5 text-[#F26430]" />
              {confirmedOrder.address}
            </span>
          </div>

          {/* Box-as-Vidhi Packaging Preview */}
          <div className="rounded-2xl border border-[#C6EBA4] bg-white p-3 text-left">
            <p className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#2E6F2B]">
              {t.packagingTitle}
            </p>
            <PackagingVidhiDiagram className="h-auto w-full" />
          </div>

          <button
            type="button"
            disabled={!confirmReadyToExit}
            onClick={() => {
              setConfirmedOrder(null);
              onBack();
            }}
            className="w-full rounded-full bg-[#1A1510] py-3.5 text-sm font-extrabold text-white transition hover:bg-[#D9531E] disabled:opacity-60 cursor-pointer"
          >
            {confirmReadyToExit ? t.done : `${t.orderPlaced}...`}
          </button>
        </div>
      </div>
    );
  }

  const headerTitle = customOverride
    ? t.checkoutTitle
    : ritual
    ? RITUAL_NAMES[ritual.id]?.[lang] ?? ritual.name
    : t.checkoutTitle;

  return (
    <div className="mx-auto max-w-xl space-y-5 pb-28">
      {/* Top Bar (No supporting eyebrow text) */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#1A1510] shadow-xs hover:bg-[#F3EEE3] cursor-pointer"
          aria-label="Back"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <h1 className="truncate text-lg font-extrabold tracking-tight text-[#1A1510]">
          {headerTitle}
        </h1>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              if (customOverride) {
                const next: Record<string, boolean> = {};
                customOverride.forEach((e) => (next[e.item.id] = true));
                setCustomEnabled(next);
              } else {
                onToggleAll(true);
              }
            }}
            className="rounded-full bg-[#E8F8D8] px-2.5 py-1 text-[11px] font-bold text-[#255C1C] cursor-pointer"
          >
            {t.selectAll}
          </button>
          <button
            type="button"
            onClick={() => {
              if (customOverride) {
                const next: Record<string, boolean> = {};
                customOverride.forEach((e) => (next[e.item.id] = false));
                setCustomEnabled(next);
              } else {
                onToggleAll(false);
              }
            }}
            className="rounded-full bg-[#F1ECE2] px-2.5 py-1 text-[11px] font-bold text-[#6E6456] cursor-pointer"
          >
            {t.clearAll}
          </button>
        </div>
      </div>

      {/* Compact Tier & Region Chips */}
      {!customOverride && ritual && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-1.5">
            {(['essential', 'sampoorna', 'yajman'] as BundleTier[]).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => onTierChange(tier)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  bundleTier === tier
                    ? 'bg-[#1A1510] text-white'
                    : 'border border-[#E6DFD0] bg-white text-[#5C5346]'
                }`}
              >
                {TIER_LABELS[tier][lang]}
              </button>
            ))}
          </div>

          {ritual.supportsRegions.length > 1 && (
            <div className="flex gap-1.5">
              {ritual.supportsRegions.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => onRegionChange(reg)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                    region === reg
                      ? 'bg-[#F26430] text-white'
                      : 'border border-[#E6DFD0] bg-white text-[#6E6456]'
                  }`}
                >
                  {REGION_LABELS[reg][lang]}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2*n GRID: Tap to Select (Colourful) / Deselect (Grayscale) */}
      <div className="grid grid-cols-2 gap-3">
        {displayItems.map(({ item, enabled, qty }, idx) => {
          const shortName = SHORT_ITEM_NAMES[item.id]?.[lang] ?? item.name;
          const pastel = CARD_PASTELS[idx % CARD_PASTELS.length];

          return (
            <div
              key={item.id}
              onClick={() => handleTileTap(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleTileTap(item.id);
                }
              }}
              aria-pressed={enabled}
              className={`group relative flex flex-col justify-between rounded-3xl border p-3.5 transition-all duration-200 select-none cursor-pointer ${
                enabled
                  ? `${pastel} shadow-sm`
                  : 'border-[#E6E2DA] bg-[#F2EFE9] grayscale opacity-55 hover:opacity-75'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="rounded-full bg-white/85 px-2 py-0.5 text-[11px] font-extrabold text-[#1A1510]">
                  ₹{item.price * qty}
                </span>
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition ${
                    enabled ? 'bg-[#1A1510] text-white' : 'bg-[#D7D2C8] text-[#6E6456]'
                  }`}
                >
                  {enabled ? <Check className="h-3.5 w-3.5" /> : <X className="h-3 w-3" />}
                </span>
              </div>

              <div className="my-2 flex items-center justify-center">
                <SamagriIllustration
                  itemId={item.id}
                  className="h-20 w-20 transition-transform duration-200 group-hover:scale-105"
                />
              </div>

              <div className="space-y-2">
                <div>
                  <p
                    className={`truncate text-xs font-extrabold ${
                      enabled ? 'text-[#1A1510]' : 'text-[#6E6456] line-through'
                    }`}
                  >
                    {shortName}
                  </p>
                  <p className="truncate text-[10px] font-semibold text-[#5E5548]">{item.unit}</p>
                </div>

                {enabled ? (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-between rounded-full bg-white/95 px-2 py-1"
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTileQty(item.id, -1, qty);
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
                        handleTileQty(item.id, 1, qty);
                      }}
                      className="flex h-6 w-6 items-center justify-center rounded-full text-[#1A1510] hover:bg-[#F3EEE3] cursor-pointer"
                      aria-label="Increase"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="rounded-full bg-white/60 py-1 text-center text-[10px] font-bold text-[#6E6456]">
                    {t.alreadyHome}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Single Delivery + Google Maps Location Checkout Form */}
      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="space-y-3.5 rounded-3xl border border-[#E6DFD0] bg-white p-4 shadow-xs"
      >
        <div className="flex items-center justify-between rounded-2xl bg-[#E8F8D8] px-3.5 py-2.5 text-xs font-extrabold text-[#255C1C]">
          <span className="inline-flex items-center gap-2">
            <Truck className="h-4 w-4" />
            {t.deliveryLabel}
          </span>
        </div>

        {/* Google Maps Pin Picker */}
        <GoogleMapsPicker
          lang={lang}
          address={address}
          lat={coords.lat}
          lng={coords.lng}
          onLocationChange={(loc) => {
            setAddress(loc.address);
            setCoords({ lat: loc.lat, lng: loc.lng });
          }}
        />

        {/* Nitya Weekly Toggle */}
        <button
          type="button"
          onClick={() => setNityaSubscription((v) => !v)}
          className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-xs font-bold transition cursor-pointer ${
            nityaSubscription
              ? 'border-[#BCE995] bg-[#E8F8D8] text-[#1A1510]'
              : 'border-[#EAE4D7] bg-[#FAF8F3] text-[#6E6456]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <Repeat className="h-3.5 w-3.5 text-[#2E6F2B]" />
            {t.nityaLabel}
          </span>
          <span>{subDiscount > 0 ? `-₹${subDiscount}` : 'OFF'}</span>
        </button>

        {/* Minimal Contact Inputs */}
        <div className="grid grid-cols-2 gap-2">
          <input
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder={t.nameLabel}
            className="rounded-2xl border border-[#E6DFD0] bg-[#FAF8F3] px-3 py-2 text-xs font-semibold text-[#1A1510] focus:border-[#1A1510] focus:outline-none"
          />
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.phoneLabel}
            className="rounded-2xl border border-[#E6DFD0] bg-[#FAF8F3] px-3 py-2 text-xs font-semibold text-[#1A1510] focus:border-[#1A1510] focus:outline-none"
          />
        </div>

        {error && <p className="text-xs font-bold text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting || activeItems.length === 0}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1A1510] py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#D9531E] disabled:opacity-40 cursor-pointer"
        >
          <ShieldCheck className="h-4 w-4 text-[#A7F36B]" />
          <span>
            {t.confirmOrder} • ₹{total} ({activeItems.length})
          </span>
        </button>
      </form>
    </div>
  );
}
