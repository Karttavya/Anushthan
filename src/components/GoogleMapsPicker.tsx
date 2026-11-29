import { LocateFixed, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Language } from '../../shared/types';
import { UI_COPY } from '../lib/i18n';

interface GoogleMapsPickerProps {
  lang: Language;
  address: string;
  lat?: number;
  lng?: number;
  onLocationChange: (next: { address: string; lat?: number; lng?: number }) => void;
}

const QUICK_PINS = [
  { label: 'Noida Sec-62', address: 'Sector 62, Noida, UP', lat: 28.6279, lng: 77.3649 },
  { label: 'Indirapuram', address: 'Indirapuram, Ghaziabad, UP', lat: 28.6419, lng: 77.3714 },
  { label: 'Kothrud Pune', address: 'Kothrud, Pune, MH', lat: 18.5074, lng: 73.8077 },
  { label: 'Patna Central', address: 'Boring Road, Patna, BR', lat: 25.6127, lng: 85.1185 },
];

export function GoogleMapsPicker({
  lang,
  address,
  lat,
  lng,
  onLocationChange,
}: GoogleMapsPickerProps) {
  const t = UI_COPY[lang];
  const [locating, setLocating] = useState(false);

  const mapQuery =
    lat !== undefined && lng !== undefined
      ? `${lat},${lng}`
      : address.trim() || 'Sector 62, Noida';

  function handleUseGps() {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextLat = Number(pos.coords.latitude.toFixed(5));
        const nextLng = Number(pos.coords.longitude.toFixed(5));
        onLocationChange({
          address: `Pinned (${nextLat}, ${nextLng})`,
          lat: nextLat,
          lng: nextLng,
        });
        setLocating(false);
      },
      () => {
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 6000 }
    );
  }

  return (
    <div className="space-y-2.5 rounded-2xl border border-[#EAE2D3] bg-[#FAF8F3] p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1A1510]">
          <MapPin className="h-3.5 w-3.5 text-[#F26430]" />
          {t.mapLabel}
        </span>

        <button
          type="button"
          onClick={handleUseGps}
          disabled={locating}
          className="inline-flex items-center gap-1 rounded-full bg-[#E8F8D8] px-2.5 py-1 text-[11px] font-extrabold text-[#255C1C] hover:bg-[#DDF7C8] cursor-pointer"
        >
          <LocateFixed className="h-3 w-3" />
          <span>{locating ? '...' : t.useGps}</span>
        </button>
      </div>

      {/* Live Google Maps Embed */}
      <div className="overflow-hidden rounded-xl border border-[#DFD7C8] bg-white">
        <iframe
          title="Google Maps Delivery Location"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
          className="h-36 w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Quick Locality Pins */}
      <div className="flex flex-wrap gap-1.5">
        {QUICK_PINS.map((pin) => (
          <button
            key={pin.label}
            type="button"
            onClick={() =>
              onLocationChange({
                address: pin.address,
                lat: pin.lat,
                lng: pin.lng,
              })
            }
            className="rounded-full border border-[#E5DEC9] bg-white px-2.5 py-1 text-[10px] font-bold text-[#4C4338] hover:border-[#1A1510] cursor-pointer"
          >
            {pin.label}
          </button>
        ))}
      </div>

      <input
        required
        value={address}
        onChange={(e) => onLocationChange({ address: e.target.value, lat: undefined, lng: undefined })}
        placeholder={t.addressLabel}
        className="w-full rounded-xl border border-[#E5DEC9] bg-white px-3 py-2 text-xs font-semibold text-[#1A1510] focus:border-[#1A1510] focus:outline-none"
      />
    </div>
  );
}
