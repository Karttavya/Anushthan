/**
 * Fresh Mango Leaves (Aam Pallav) & Marigold Toran header ornament.
 */
export function MangoLeafToran({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 6 Q200 18 400 6 Q600 18 800 6"
        stroke="#D9531E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {[40, 120, 200, 280, 360, 440, 520, 600, 680, 760].map((x, idx) => {
        const yOffset = idx % 2 === 0 ? 8 : 11;
        return (
          <g key={x} transform={`translate(${x}, ${yOffset})`}>
            <path
              d="M0 2 C-12 10 -15 26 -6 38 C-1 30 2 18 0 2Z"
              fill={idx % 2 === 0 ? '#4B9B3A' : '#3C852D'}
            />
            <path d="M0 2 L-5 32" stroke="#9EE080" strokeWidth="1" strokeLinecap="round" />
            <path
              d="M0 2 C12 10 15 26 6 38 C1 30 -2 18 0 2Z"
              fill={idx % 2 === 0 ? '#67B84F' : '#52A33E'}
            />
            <path d="M0 2 L5 32" stroke="#B7EC9D" strokeWidth="1" strokeLinecap="round" />
            <circle cx="0" cy="4" r="6.5" fill={idx % 2 === 0 ? '#F99D1C' : '#F26430'} />
            <circle cx="0" cy="4" r="3.2" fill="#FFD966" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Custom Hawan Yagya Kund + Mango Leaves Hero Illustration.
 */
export function HawanYagyaHero({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
      <circle cx="112" cy="82" r="64" fill="#FFF7D6" fillOpacity="0.65" />
      <circle cx="112" cy="82" r="46" fill="#FFE6BA" fillOpacity="0.55" />
      <g transform="translate(26, 78) rotate(-25)">
        <path d="M18 46 C4 32 4 12 18 0 C32 12 32 32 18 46Z" fill="#3C852D" />
        <path d="M18 4 L18 42" stroke="#A6E68A" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <g transform="translate(160, 62) rotate(24)">
        <path d="M18 46 C4 32 4 12 18 0 C32 12 32 32 18 46Z" fill="#4CA339" />
        <path d="M18 4 L18 42" stroke="#B8F09D" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <path
        d="M112 22 C128 42 138 58 134 78 C131 90 122 96 112 96 C102 96 93 90 90 78 C86 58 98 42 112 22Z"
        fill="#F26430"
      />
      <path
        d="M112 36 C122 50 128 62 125 76 C123 84 118 89 112 89 C106 89 101 84 99 76 C96 62 103 50 112 36Z"
        fill="#FFAA2B"
      />
      <path
        d="M112 53 C118 62 121 70 119 78 C117 83 115 85 112 85 C109 85 107 83 105 78 C103 70 107 62 112 53Z"
        fill="#FFF3B0"
      />
      <rect x="78" y="84" width="66" height="8" rx="4" transform="rotate(-10 111 88)" fill="#8B4A23" />
      <rect x="80" y="86" width="66" height="8" rx="4" transform="rotate(10 113 90)" fill="#A55C2F" />
      <path d="M56 94 H168 L154 114 H70 L56 94Z" fill="#C9732B" />
      <path d="M68 114 H156 L144 132 H80 L68 114Z" fill="#E08B3C" />
      <path d="M80 132 H144 L138 144 H86 L80 132Z" fill="#B55E1E" />
      <rect x="52" y="90" width="120" height="7" rx="3.5" fill="#F2AA52" />
      <circle cx="112" cy="123" r="4" fill="#FFF5D6" />
      <path d="M164 46 L142 74" stroke="#C98A24" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="140" cy="76" rx="7" ry="4.5" fill="#E6AD3C" />
      <circle cx="166" cy="44" r="4.5" fill="#E6AD3C" />
    </svg>
  );
}

/**
 * Custom Pandit Booking Illustration for the 2x1 Hero Grid.
 */
export function PanditBookingIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 160" fill="none" className={className} aria-hidden="true">
      <circle cx="92" cy="82" r="56" fill="#FFE6BA" fillOpacity="0.65" />
      {/* Mango Leaf Accent */}
      <g transform="translate(132, 34) rotate(22)">
        <path d="M14 38 C3 26 3 10 14 0 C25 10 25 26 14 38Z" fill="#4CA339" />
        <path d="M14 4 L14 34" stroke="#B8F09D" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      {/* Dhoti & Kurta */}
      <path d="M52 138 C52 110 70 96 92 96 C114 96 132 110 132 138 H52Z" fill="#F26430" />
      <path d="M74 98 L92 126 L110 98" fill="#FFF5D6" />
      {/* Angavastram Sash */}
      <path d="M62 106 C76 122 108 122 122 106" stroke="#FFBE2E" strokeWidth="7" strokeLinecap="round" />
      {/* Head & Tilak */}
      <circle cx="92" cy="64" r="24" fill="#F6C89F" />
      <path d="M68 60 C68 42 80 34 92 34 C104 34 116 42 116 60 C108 50 76 50 68 60Z" fill="#2A1F18" />
      {/* Vedic Tilak */}
      <path d="M92 50 V60" stroke="#D92D20" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="92" cy="63" r="2" fill="#D92D20" />
      {/* Sacred Pustak / Panchang Scroll */}
      <rect x="42" y="106" width="32" height="22" rx="4" fill="#FFFDF7" stroke="#C9973A" strokeWidth="2.5" />
      <path d="M48 114 H68 M48 120 H64" stroke="#D9531E" strokeWidth="2" strokeLinecap="round" />
      {/* Temple Bell / Sankh accent */}
      <circle cx="136" cy="112" r="14" fill="#FFFDF7" stroke="#F2AA52" strokeWidth="2" />
      <path d="M136 105 V119 M129 112 H143" stroke="#D9531E" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Box-as-Vidhi Interactive Packaging Diagram.
 */
export function PackagingVidhiDiagram({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 150" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="8" width="304" height="134" rx="18" fill="#FFF7DF" stroke="#E5B75C" strokeWidth="2" />
      {/* Center Lotus Chowki */}
      <circle cx="160" cy="75" r="38" fill="#FFE3D3" stroke="#D9531E" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="160" cy="75" r="18" fill="#F26430" />
      <text x="160" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
        1. KALASH
      </text>
      {/* Zone 2 Diya */}
      <rect x="24" y="22" width="76" height="44" rx="10" fill="#E8F8D8" stroke="#67B84F" strokeWidth="1.5" />
      <text x="62" y="48" textAnchor="middle" fill="#255C1C" fontSize="9" fontWeight="800">
        2. DIYA &amp; GHEE
      </text>
      {/* Zone 3 Mandi */}
      <rect x="24" y="84" width="76" height="44" rx="10" fill="#D9EEFF" stroke="#4D9BE6" strokeWidth="1.5" />
      <text x="62" y="110" textAnchor="middle" fill="#1A528A" fontSize="9" fontWeight="800">
        3. MANDI FRESH
      </text>
      {/* Zone 4 Bhog */}
      <rect x="220" y="22" width="76" height="44" rx="10" fill="#EFE9FF" stroke="#9B82E8" strokeWidth="1.5" />
      <text x="258" y="48" textAnchor="middle" fill="#5335A3" fontSize="9" fontWeight="800">
        4. BHOG / DAIRY
      </text>
      {/* Zone 5 QR Vidhi */}
      <rect x="220" y="84" width="76" height="44" rx="10" fill="#FFFFFF" stroke="#1A1510" strokeWidth="1.5" />
      <text x="258" y="110" textAnchor="middle" fill="#1A1510" fontSize="9" fontWeight="800">
        5. QR VIDHI
      </text>
    </svg>
  );
}

/**
 * Custom visual graphics for each of the 15 Poojas in the 1*n grid.
 */
export function PoojaIllustration({
  ritualId,
  className = 'h-24 w-24',
}: {
  ritualId: string;
  className?: string;
}) {
  switch (ritualId) {
    case 'diwali-lakshmi':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path d="M60 22 C72 36 74 54 60 66 C46 54 48 36 60 22Z" fill="#FF7EA5" />
          <path d="M60 66 C42 62 28 48 28 34 C42 36 54 48 60 66Z" fill="#FF9EBC" />
          <path d="M60 66 C78 62 92 48 92 34 C78 36 66 48 60 66Z" fill="#FF9EBC" />
          <path d="M60 44 C66 54 68 62 60 68 C52 62 54 54 60 44Z" fill="#FFAE19" />
          <path d="M30 74 C30 92 44 102 60 102 C76 102 90 92 90 74 H30Z" fill="#D9531E" />
          <ellipse cx="60" cy="74" rx="30" ry="6" fill="#F4A261" />
          <circle cx="24" cy="94" r="9" fill="#F4B83A" stroke="#C98A18" strokeWidth="2" />
          <circle cx="96" cy="94" r="9" fill="#F4B83A" stroke="#C98A18" strokeWidth="2" />
        </svg>
      );

    case 'chhath-pooja':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <circle cx="60" cy="44" r="24" fill="#FF9F1C" />
          <circle cx="60" cy="44" r="16" fill="#FFD166" />
          <path d="M24 20 L34 94" stroke="#4CA339" strokeWidth="6" strokeLinecap="round" />
          <path d="M96 20 L86 94" stroke="#5CB849" strokeWidth="6" strokeLinecap="round" />
          <path d="M16 96 Q38 88 60 96 Q82 104 104 96" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M26 68 H94 L84 90 H36 L26 68Z" fill="#D99B4E" stroke="#9C6523" strokeWidth="2" />
          <circle cx="52" cy="64" r="7" fill="#C96427" />
          <circle cx="68" cy="63" r="8" fill="#52A33E" />
        </svg>
      );

    case 'harchat-halshashti':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path d="M48 76 L34 22 M60 76 L60 18 M72 76 L86 22" stroke="#3E8E35" strokeWidth="4" strokeLinecap="round" />
          <circle cx="86" cy="24" r="6" fill="#F26430" />
          <circle cx="34" cy="24" r="5" fill="#F26430" />
          <path d="M40 66 C34 86 44 102 60 102 C76 102 86 86 80 66 H40Z" fill="#C86D3B" />
          <rect x="44" y="58" width="32" height="9" rx="4" fill="#DF854F" />
          <path d="M68 88 H104 C104 99 95 106 86 106 C77 106 68 99 68 88Z" fill="#FFFFFF" stroke="#D1C2AA" strokeWidth="2" />
        </svg>
      );

    case 'ganesh-chaturthi':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <circle cx="84" cy="36" r="14" fill="#E63946" />
          <circle cx="72" cy="44" r="11" fill="#F25C69" />
          <path d="M28 84 Q24 52 18 32 M32 84 Q34 50 34 28 M36 84 Q42 54 46 36" stroke="#3E9635" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M60 46 C78 62 86 78 86 90 C86 100 74 104 60 104 C46 104 34 100 34 90 C34 78 42 62 60 46Z" fill="#FFF4D9" stroke="#E0A94F" strokeWidth="2.5" />
        </svg>
      );

    case 'navratri-kalash':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path d="M60 52 C42 36 28 32 24 44 C38 48 48 52 60 52Z" fill="#3C852D" />
          <path d="M60 52 C78 36 92 32 96 44 C82 48 72 52 60 52Z" fill="#4CA339" />
          <ellipse cx="60" cy="44" rx="14" ry="16" fill="#7D4927" />
          <path d="M38 64 C30 84 40 102 60 102 C80 102 90 84 82 64 H38Z" fill="#D9531E" />
          <rect x="42" y="56" width="36" height="8" rx="4" fill="#F28C52" />
          <circle cx="60" cy="84" r="5" fill="#FFF3D6" />
        </svg>
      );

    case 'holika-dahan':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path d="M60 20 C76 42 84 62 76 80 C70 90 50 90 44 80 C36 62 44 42 60 20Z" fill="#F26430" />
          <path d="M60 36 C70 52 74 66 68 78 C64 84 56 84 52 78 C46 66 50 52 60 36Z" fill="#FFBE2E" />
          <rect x="30" y="80" width="60" height="8" rx="4" transform="rotate(-12 60 84)" fill="#7A3E1D" />
          <path d="M18 96 H44 C44 104 38 108 31 108 C24 108 18 104 18 96Z" fill="#E83E8C" />
          <path d="M76 96 H102 C102 104 96 108 89 108 C82 108 76 104 76 96Z" fill="#F4B83A" />
        </svg>
      );

    case 'mahashivratri':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="92" rx="34" ry="12" fill="#475569" />
          <rect x="44" y="42" width="32" height="50" rx="16" fill="#334155" />
          <path d="M49 56 H71 M49 62 H71 M49 68 H71" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="60" cy="62" r="2.5" fill="#EF4444" />
          {/* Belpatra 3-leaf */}
          <circle cx="60" cy="24" r="8" fill="#22C55E" />
          <circle cx="49" cy="30" r="7" fill="#16A34A" />
          <circle cx="71" cy="30" r="7" fill="#16A34A" />
        </svg>
      );

    case 'janmashtami':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          {/* Peacock Feather */}
          <ellipse cx="66" cy="36" rx="14" ry="20" transform="rotate(16 66 36)" fill="#0284C7" />
          <ellipse cx="66" cy="36" rx="8" ry="12" transform="rotate(16 66 36)" fill="#22C55E" />
          <circle cx="66" cy="36" r="5" fill="#1E1B4B" />
          {/* Bansuri Flute */}
          <rect x="20" y="68" width="80" height="10" rx="5" transform="rotate(-12 60 73)" fill="#D97706" />
          {/* Butter Matki */}
          <path d="M40 78 H80 C76 96 68 104 60 104 C52 104 44 96 40 78Z" fill="#C86D3B" />
          <ellipse cx="60" cy="78" rx="18" ry="5" fill="#FFFBEB" />
        </svg>
      );

    case 'karwa-chauth':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          {/* Crescent Moon */}
          <path d="M84 22 C72 24 68 38 78 46 C64 46 58 32 68 22 C73 17 80 18 84 22Z" fill="#FBBF24" />
          {/* Chalni Sieve */}
          <circle cx="46" cy="54" r="22" fill="#FDE68A" fillOpacity="0.6" stroke="#B45309" strokeWidth="4" />
          <path d="M30 48 H62 M30 56 H62 M40 38 V70 M50 38 V70" stroke="#D97706" strokeWidth="1.2" />
          {/* Karwa Pot */}
          <path d="M62 68 C56 86 64 102 80 102 C96 102 104 86 98 68 H62Z" fill="#D9531E" />
          <rect x="66" y="62" width="28" height="7" rx="3.5" fill="#F4A261" />
        </svg>
      );

    case 'makar-sankranti':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          {/* Sun */}
          <circle cx="88" cy="32" r="14" fill="#F59E0B" />
          {/* Kite */}
          <path d="M48 24 L76 50 L48 82 L20 50 Z" fill="#EF4444" />
          <path d="M48 24 L76 50 L48 50 Z" fill="#FACC15" />
          <path d="M48 82 L42 98 L54 98 Z" fill="#3B82F6" />
          {/* Til Laddoo */}
          <circle cx="84" cy="86" r="14" fill="#D97706" />
          <circle cx="80" cy="82" r="2" fill="#FEF3C7" />
          <circle cx="88" cy="88" r="2" fill="#FEF3C7" />
        </svg>
      );

    case 'vasant-panchami':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          {/* Veena Neck & Resonator */}
          <circle cx="42" cy="82" r="20" fill="#D97706" />
          <circle cx="86" cy="36" r="12" fill="#F59E0B" />
          <path d="M46 76 L82 40" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
          <path d="M44 74 L80 38" stroke="#FDE68A" strokeWidth="2" />
          {/* Yellow Marigold */}
          <circle cx="88" cy="86" r="14" fill="#FACC15" />
          <circle cx="88" cy="86" r="6" fill="#EA580C" />
        </svg>
      );

    case 'raksha-bandhan':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path d="M18 60 H102" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
          <path d="M22 60 H98" stroke="#FACC15" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="60" cy="60" r="20" fill="#F59E0B" />
          <circle cx="60" cy="60" r="13" fill="#DC2626" />
          <circle cx="60" cy="60" r="6" fill="#FDE68A" />
        </svg>
      );

    case 'griha-pravesh':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          {/* Home Roof & Door */}
          <path d="M22 54 L60 22 L98 54" stroke="#D9531E" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="32" y="54" width="56" height="46" rx="6" fill="#FFF7DF" stroke="#D97706" strokeWidth="2.5" />
          {/* Mango Leaf Toran on Door */}
          <path d="M36 58 Q60 66 84 58" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          {/* Kalash */}
          <path d="M50 78 C46 90 52 98 60 98 C68 98 74 90 70 78 H50Z" fill="#C86D3B" />
          <circle cx="60" cy="73" r="6" fill="#78350F" />
        </svg>
      );

    case 'durga-puja':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="36" fill="#FFE4E6" />
          {/* Devi Eyes & Bindu */}
          <path d="M34 56 Q44 48 52 56 Q44 64 34 56Z" fill="#1E1B18" />
          <path d="M68 56 Q76 48 86 56 Q76 64 68 56Z" fill="#1E1B18" />
          <circle cx="60" cy="44" r="6" fill="#DC2626" />
          {/* Trishul Top */}
          <path d="M60 16 V32 M48 22 Q60 32 72 22" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
          {/* Hibiscus */}
          <circle cx="60" cy="86" r="12" fill="#E11D48" />
        </svg>
      );

    case 'satyanarayan-katha':
    default:
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <ellipse cx="60" cy="88" rx="46" ry="18" fill="#52A33E" />
          <path d="M18 88 H102" stroke="#A6E68A" strokeWidth="2" />
          <path
            d="M42 74 C34 62 42 40 60 34 C76 28 90 38 88 54 C86 68 70 78 54 78 Z"
            fill="#FFFDF7"
            stroke="#D6C4A5"
            strokeWidth="2.5"
          />
          <path d="M36 42 C26 36 22 24 32 20 C40 24 40 34 36 42Z" fill="#3C852D" />
        </svg>
      );
  }
}

/**
 * Custom product illustration for EVERY SamagriItem in the 2*n Grid.
 */
export function SamagriIllustration({
  itemId,
  className = 'h-16 w-16',
}: {
  itemId: string;
  className?: string;
}) {
  switch (itemId) {
    case 'roli-kumkum':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <ellipse cx="40" cy="54" rx="22" ry="10" fill="#D9531E" />
          <rect x="18" y="38" width="44" height="16" fill="#B82914" />
          <ellipse cx="40" cy="38" rx="22" ry="9" fill="#F2AA52" />
          <ellipse cx="40" cy="37" rx="17" ry="6.5" fill="#D61F1F" />
        </svg>
      );
    case 'moli-kalava':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="38" cy="40" r="19" fill="#D92D20" />
          <circle cx="38" cy="40" r="13" fill="#F79009" />
          <circle cx="38" cy="40" r="7" fill="#D92D20" />
          <path d="M54 44 C64 46 66 60 58 66" stroke="#D92D20" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'bhimseni-kapoor':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="22" y="26" width="36" height="36" rx="8" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
          <rect x="20" y="20" width="40" height="9" rx="4" fill="#0284C7" />
          <rect x="29" y="39" width="12" height="10" rx="3" fill="#FFFFFF" />
          <rect x="39" y="44" width="12" height="10" rx="3" fill="#F8FAFC" stroke="#BAE6FD" />
        </svg>
      );
    case 'akshat-rice':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M22 44 C24 28 56 28 58 44Z" fill="#FFFDF7" stroke="#E2D5BE" strokeWidth="1.5" />
          <path d="M16 44 H64 C62 58 52 64 40 64 C28 64 18 58 16 44Z" fill="#C9732B" />
        </svg>
      );
    case 'haldi-sabut':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="18" y="38" width="28" height="13" rx="6.5" transform="rotate(-22 32 44)" fill="#E59E0B" />
          <rect x="30" y="42" width="30" height="14" rx="7" transform="rotate(14 45 49)" fill="#F5B81D" />
          <circle cx="52" cy="30" r="8" fill="#FBBF24" />
        </svg>
      );
    case 'supari-laung-elaichi':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <ellipse cx="32" cy="42" rx="13" ry="15" fill="#9A5B2C" />
          <ellipse cx="53" cy="34" rx="6" ry="9" transform="rotate(20 53 34)" fill="#65A30D" />
          <path d="M50 56 L58 46" stroke="#5C3218" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'janeu-jodi':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <ellipse cx="40" cy="40" rx="20" ry="24" transform="rotate(18 40 40)" stroke="#F5EFE0" strokeWidth="7" />
          <ellipse cx="40" cy="40" rx="20" ry="24" transform="rotate(18 40 40)" stroke="#D9A84E" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      );
    case 'cow-ghee-a2':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="22" y="28" width="36" height="36" rx="9" fill="#FCD34D" stroke="#D97706" strokeWidth="2" />
          <rect x="20" y="20" width="40" height="10" rx="4" fill="#B45309" />
          <rect x="27" y="37" width="26" height="16" rx="4" fill="#FFFBEB" />
          <path d="M40 40 C43 44 44 47 40 50 C36 47 37 44 40 40Z" fill="#F59E0B" />
        </svg>
      );
    case 'cotton-batti':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M26 56 C20 56 18 46 24 42 C28 38 30 28 32 22 C34 28 36 38 40 42 C46 46 44 56 38 56 Z" fill="#FFFFFF" stroke="#D6C7B2" strokeWidth="2" />
          <path d="M46 58 C41 58 39 50 44 46 C47 43 49 34 51 28 C53 34 55 43 58 46 C63 50 61 58 56 58 Z" fill="#FFFDF8" stroke="#D6C7B2" strokeWidth="2" />
        </svg>
      );
    case 'dhoop-agarbatti':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M26 60 L34 32 L42 60 Z" fill="#6D4C41" />
          <path d="M44 60 L50 38 L56 60 Z" fill="#8D6E63" />
          <circle cx="34" cy="31" r="2.5" fill="#F97316" />
        </svg>
      );
    case 'hawan-samagri-herbal':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="18" y="50" width="44" height="7" rx="3.5" transform="rotate(-10 40 53)" fill="#8B4A23" />
          <rect x="18" y="52" width="44" height="7" rx="3.5" transform="rotate(10 40 55)" fill="#A55C2F" />
          <path d="M40 16 C48 28 52 38 48 48 C45 52 35 52 32 48 C28 38 32 28 40 16Z" fill="#F26430" />
          <path d="M40 26 C45 34 47 41 44 46 C42 49 38 49 36 46 C33 41 35 34 40 26Z" fill="#FFBE2E" />
        </svg>
      );
    case 'panchmeva-pack':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M18 44 H62 C60 58 51 64 40 64 C29 64 20 58 18 44Z" fill="#D97706" />
          <ellipse cx="32" cy="39" rx="6" ry="8" transform="rotate(-20 32 39)" fill="#92400E" />
          <circle cx="44" cy="38" r="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <circle cx="52" cy="42" r="4.5" fill="#78350F" />
        </svg>
      );
    case 'kamalgatta-kaudi':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <ellipse cx="30" cy="40" rx="10" ry="13" fill="#4A2C2A" />
          <ellipse cx="50" cy="42" rx="11" ry="15" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <path d="M50 31 V53" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'chana-jau-saptadhanya':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M26 58 C26 42 30 28 34 20" stroke="#CA8A04" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="30" cy="36" rx="4" ry="7" transform="rotate(-25 30 36)" fill="#EAB308" />
          <path d="M46 58 C46 42 50 28 54 20" stroke="#65A30D" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="50" cy="36" rx="4" ry="7" transform="rotate(-25 50 36)" fill="#84CC16" />
        </svg>
      );
    case 'gulal-chandan':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M16 48 H42 C42 57 36 62 29 62 C22 62 16 57 16 48Z" fill="#EC4899" />
          <path d="M38 48 H64 C64 57 58 62 51 62 C44 62 38 57 38 48Z" fill="#F59E0B" />
        </svg>
      );
    case 'pasai-chawal-mahua':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="24" width="40" height="40" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <circle cx="34" cy="44" r="5" fill="#B45309" />
          <circle cx="46" cy="40" r="5" fill="#D97706" />
        </svg>
      );
    case 'chhath-soop-daura':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M16 36 H64 L56 58 H24 L16 36Z" fill="#D99B4E" stroke="#9C6523" strokeWidth="2" />
          <circle cx="36" cy="34" r="6" fill="#C2410C" />
          <circle cx="48" cy="33" r="6" fill="#16A34A" />
        </svg>
      );
    case 'ganna-banana-chhath':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M26 18 L34 62" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
          <path d="M42 18 L50 62" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" />
          <path d="M36 46 C44 38 58 40 62 50 C52 54 44 54 36 46Z" fill="#FACC15" />
        </svg>
      );
    case 'ganga-jal-copper':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="28" y="26" width="24" height="36" rx="8" fill="#0EA5E9" />
          <rect x="33" y="18" width="14" height="8" rx="3" fill="#B45309" />
          <path d="M40 34 C45 41 47 45 40 52 C33 45 35 41 40 34Z" fill="#E0F2FE" />
        </svg>
      );
    case 'lal-peela-vastra':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="18" y="24" width="32" height="34" rx="5" fill="#DC2626" />
          <rect x="30" y="28" width="32" height="34" rx="5" fill="#FACC15" stroke="#D97706" strokeWidth="1.5" />
        </svg>
      );
    case 'kalash-matka-diya':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M26 36 C20 50 28 62 40 62 C52 62 60 50 54 36 H26Z" fill="#C86D3B" />
          <rect x="29" y="29" width="22" height="7" rx="3.5" fill="#E08B55" />
          <path d="M48 56 H68 C67 62 63 65 58 65 C53 65 49 62 48 56Z" fill="#D9531E" />
          <circle cx="58" cy="52" r="3" fill="#FBBF24" />
        </svg>
      );
    case 'nariyal-juta':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <ellipse cx="40" cy="43" rx="18" ry="20" fill="#78350F" />
          <path d="M32 24 C36 16 44 16 48 24" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'brass-pancharti-thali':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <ellipse cx="40" cy="46" rx="24" ry="15" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <ellipse cx="40" cy="46" rx="16" ry="9" fill="#FDE68A" />
          <path d="M36 28 C36 22 44 22 44 28 L47 40 H33 L36 28Z" fill="#D97706" />
        </svg>
      );
    case 'fresh-dahi':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M22 36 H58 L53 60 H27 L22 36Z" fill="#C86D3B" />
          <ellipse cx="40" cy="36" rx="18" ry="5.5" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
        </svg>
      );
    case 'bhains-dahi-harchat':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M20 38 H60 C58 54 50 62 40 62 C30 62 22 54 20 38Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="56" cy="26" r="8" fill="#38BDF8" />
        </svg>
      );
    case 'panchamrit-raw-milk':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <rect x="22" y="24" width="18" height="38" rx="6" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />
          <rect x="24" y="18" width="14" height="6" rx="2" fill="#0284C7" />
          <rect x="44" y="34" width="18" height="28" rx="6" fill="#F59E0B" />
        </svg>
      );
    case 'doobi-durva-21':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M38 60 Q28 38 22 22 M40 60 Q40 36 40 18 M42 60 Q52 38 58 22" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <rect x="33" y="52" width="14" height="5" rx="2.5" fill="#DC2626" />
        </svg>
      );
    case 'aam-patta-toran':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M28 58 C18 42 20 24 32 18 C40 28 38 44 28 58Z" fill="#3C852D" />
          <path d="M40 60 C32 42 36 22 48 16 C56 28 52 46 40 60Z" fill="#52A33E" />
          <path d="M52 58 C46 42 52 28 62 24 C68 34 62 48 52 58Z" fill="#67B84F" />
        </svg>
      );
    case 'genda-phool-mala':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="28" cy="30" r="9" fill="#F97316" />
          <circle cx="52" cy="30" r="9" fill="#F97316" />
          <circle cx="24" cy="46" r="9" fill="#FBBF24" />
          <circle cx="56" cy="46" r="9" fill="#FBBF24" />
          <circle cx="40" cy="56" r="10" fill="#EA580C" />
        </svg>
      );
    case 'kusha-palash-harchat':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M32 62 L24 18 M40 62 L40 16 M48 62 L56 18" stroke="#4D7C0F" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="56" cy="22" r="6" fill="#EA580C" />
        </svg>
      );
    case 'modak-hibiscus-maharashtra':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="54" cy="28" r="12" fill="#E11D48" />
          <path d="M34 30 C46 42 50 52 50 58 C50 64 42 66 34 66 C26 66 18 64 18 58 C18 52 22 42 34 30Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        </svg>
      );
    case 'banana-leaf-arugampul-south':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M16 46 C24 28 56 26 64 40 C58 58 28 60 16 46Z" fill="#22C55E" />
          <path d="M18 45 L62 40" stroke="#BBF7D0" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'belpatra-bhasma-rudra':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="40" cy="24" r="10" fill="#16A34A" />
          <circle cx="28" cy="36" r="9" fill="#22C55E" />
          <circle cx="52" cy="36" r="9" fill="#22C55E" />
          <rect x="26" y="48" width="28" height="14" rx="7" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>
      );
    case 'til-gud-sankranti':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="34" cy="44" r="14" fill="#D97706" />
          <circle cx="52" cy="48" r="11" fill="#92400E" />
          <circle cx="31" cy="40" r="2" fill="#FEF3C7" />
          <circle cx="38" cy="47" r="2" fill="#FEF3C7" />
        </svg>
      );
    case 'karwa-chalni-set':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="30" cy="38" r="14" fill="#FDE68A" stroke="#B45309" strokeWidth="3" />
          <path d="M40 40 C36 52 42 62 54 62 C64 62 70 52 66 40 H40Z" fill="#D9531E" />
        </svg>
      );
    case 'rakhi-sutra-thali':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path d="M14 40 H66" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
          <circle cx="40" cy="40" r="14" fill="#F59E0B" />
          <circle cx="40" cy="40" r="7" fill="#DC2626" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="20" fill="#FDE68A" />
          <path d="M40 24 C46 34 48 40 40 48 C32 40 34 34 40 24Z" fill="#EA580C" />
        </svg>
      );
  }
}
