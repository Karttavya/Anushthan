import { CalendarClock, CheckCircle2, Repeat, ShieldCheck, Truck, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  BundleTier,
  DeliverySlot,
  DeliverySlotId,
  OrderRecord,
  RegionVariant,
  SamagriItem,
} from '../../shared/types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  poojaId: string;
  poojaName: string;
  region: RegionVariant;
  bundleTier: BundleTier;
  selectedItems: Array<{ item: SamagriItem; qty: number }>;
  deliverySlots: DeliverySlot[];
  onOrderCreated: (order: OrderRecord) => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  poojaId,
  poojaName,
  region,
  bundleTier,
  selectedItems,
  deliverySlots,
  onOrderCreated,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('Aarav Sharma');
  const [phone, setPhone] = useState('+91 98110 77234');
  const [address, setAddress] = useState('C-204, Sector 62, Noida');
  const [slotId, setSlotId] = useState<DeliverySlotId>('brahma_muhurat');
  const [nityaSubscription, setNityaSubscription] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const selectedSlot = deliverySlots.find((s) => s.id === slotId) ?? deliverySlots[0];
  const subtotal = selectedItems.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0);
  const subDiscount = nityaSubscription ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - subDiscount + selectedSlot.fee;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          address,
          poojaId,
          poojaName,
          region,
          bundleTier,
          slotId,
          nityaSubscription,
          items: selectedItems.map((entry) => ({
            itemId: entry.item.id,
            qty: entry.qty,
          })),
        }),
      });
      const data = (await res.json()) as { order?: OrderRecord; error?: string };
      if (!res.ok || !data.order) {
        throw new Error(data.error ?? 'Order failed');
      }
      setConfirmedOrder(data.order);
      onOrderCreated(data.order);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to place order');
    } finally {
      setSubmitting(false);
    }
  }

  function handleDone() {
    setConfirmedOrder(null);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E6D9C3] bg-[#FBF7F0] p-6 shadow-2xl">
        <button
          type="button"
          onClick={handleDone}
          aria-label="Close checkout"
          className="absolute right-5 top-5 rounded-full bg-white p-2 text-[#5A493A] shadow-xs hover:bg-[#F3EAD9] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {confirmedOrder ? (
          <div className="space-y-5 py-2">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Order Confirmed • {confirmedOrder.id}
                </p>
                <h2 className="font-display text-3xl text-[#1E1610]">
                  Your {confirmedOrder.poojaName} Kit is Scheduled
                </h2>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E6D9C3] bg-white p-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#A82E15]">
                3-Tier Cold &amp; Mandi Fresh-Chain Tracker
              </p>
              <div className="grid gap-2 sm:grid-cols-4 text-xs">
                {[
                  { label: '1. Dry Core Kitted', active: true },
                  { label: '2. 4 AM Mandi Harvest', active: false },
                  { label: '3. 5 AM Dairy Injection', active: false },
                  { label: '4. Muhurat Dispatch', active: false },
                ].map((stage, i) => (
                  <div
                    key={stage.label}
                    className={`rounded-xl border p-2.5 font-semibold ${
                      i === 0
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-[#ECE2D0] bg-[#FBF7F0] text-[#7B6754]'
                    }`}
                  >
                    {stage.label}
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#5E4D3E]">
                Delivering to <strong>{confirmedOrder.address}</strong> • Total Paid:{' '}
                <strong>₹{confirmedOrder.total}</strong> ({confirmedOrder.items.length} items)
              </p>
            </div>

            <button
              type="button"
              onClick={handleDone}
              className="w-full rounded-full bg-[#1E1610] py-3 text-sm font-bold text-white hover:bg-[#D9531E] cursor-pointer"
            >
              Done (View Live Dispatch in Ops &amp; Economics)
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#A82E15]">
                Scheduled Muhurat Fulfillment
              </p>
              <h2 className="font-display text-3xl text-[#1E1610]">{poojaName}</h2>
              <p className="text-xs text-[#6E5B49]">
                {selectedItems.length} active SKUs • Pre-booked so fresh Doobi &amp; Dahi never sit overnight.
              </p>
            </div>

            {/* Delivery Slot Selector */}
            <div className="space-y-2">
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5A493A]">
                <CalendarClock className="h-3.5 w-3.5 text-[#D9531E]" />
                Select Delivery Window
              </label>
              <div className="grid gap-2 sm:grid-cols-2">
                {deliverySlots.map((slot) => {
                  const active = slot.id === slotId;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSlotId(slot.id)}
                      className={`rounded-2xl border p-3 text-left transition cursor-pointer ${
                        active
                          ? 'border-[#D9531E] bg-white ring-1 ring-[#D9531E]'
                          : 'border-[#E6D9C3] bg-white/70 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#1E1610]">{slot.label}</span>
                        <span className="text-xs font-extrabold text-[#D9531E]">
                          {slot.fee === 0 ? 'FREE' : `₹${slot.fee}`}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#A82E15]">{slot.window}</p>
                      <p className="mt-0.5 text-[11px] text-[#6E5B49]">{slot.subtext}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Nitya Pooja Retention Subscription */}
            <div
              onClick={() => setNityaSubscription((v) => !v)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
                nityaSubscription
                  ? 'border-emerald-300 bg-emerald-50/70'
                  : 'border-[#E6D9C3] bg-white'
              }`}
            >
              <div className="flex items-start gap-3">
                <Repeat className="mt-0.5 h-4 w-4 text-emerald-700" />
                <div>
                  <p className="text-xs font-bold text-[#1E1610]">
                    Add Nitya Pooja Weekly Box (Save 10% Today: -₹{Math.round(subtotal * 0.1)})
                  </p>
                  <p className="text-[11px] text-[#5E4D3E]">
                    Auto-delivers fresh flowers, cotton batti &amp; dhoop every Monday/Thursday morning. Pause anytime.
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={nityaSubscription}
                onChange={() => {}}
                className="h-4 w-4 accent-emerald-600"
              />
            </div>

            {/* Address Form */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#5A493A]">Yajman Name</label>
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD0B8] bg-white px-3 py-2 text-sm text-[#1E1610]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#5A493A]">Mobile Number</label>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD0B8] bg-white px-3 py-2 text-sm text-[#1E1610]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#5A493A]">Delivery Address</label>
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD0B8] bg-white px-3 py-2 text-sm text-[#1E1610]"
                />
              </div>
            </div>

            {error && <p className="text-xs font-bold text-red-600">{error}</p>}

            {/* Summary Footer */}
            <div className="rounded-2xl border border-[#E6D9C3] bg-white p-4 space-y-1.5 text-xs">
              <div className="flex justify-between text-[#5E4D3E]">
                <span>Samagri Subtotal ({selectedItems.length} items)</span>
                <span>₹{subtotal}</span>
              </div>
              {subDiscount > 0 && (
                <div className="flex justify-between font-semibold text-emerald-700">
                  <span>Nitya Pooja Member Savings (10%)</span>
                  <span>-₹{subDiscount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5E4D3E]">
                <span className="inline-flex items-center gap-1">
                  <Truck className="h-3.5 w-3.5" /> {selectedSlot.label}
                </span>
                <span>{selectedSlot.fee === 0 ? 'FREE' : `₹${selectedSlot.fee}`}</span>
              </div>
              <div className="flex justify-between border-t border-[#F1E7D5] pt-2 text-base font-extrabold text-[#1E1610]">
                <span>Payable Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || selectedItems.length === 0}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D9531E] py-3 text-sm font-bold text-white shadow-md hover:bg-[#B84112] disabled:opacity-50 cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{submitting ? 'Confirming Fresh Slot...' : `Confirm Order • ₹${total}`}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
