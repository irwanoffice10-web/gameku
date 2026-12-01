import React from 'react';

export const NusaQuestBookLogo: React.FC<{ className?: string }> = ({
  className = 'w-9 h-9',
}) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <path
      d="M6 15 C6 12.5, 8 11, 10.5 11.5 L23 14.5 L23 37 L10 34 C7.5 33.5, 6 31.5, 6 29 Z"
      fill="#0EA5E9"
      stroke="#0369A1"
      strokeWidth="2"
    />
    <path
      d="M42 15 C42 12.5, 40 11, 37.5 11.5 L25 14.5 L25 37 L38 34 C40.5 33.5, 42 31.5, 42 29 Z"
      fill="#10B981"
      stroke="#047857"
      strokeWidth="2"
    />
    <path d="M9 15 L23 18 L23 34 L9 31 Z" fill="#FFFFFF" />
    <path d="M39 15 L25 18 L25 34 L39 31 Z" fill="#F8FAFC" />
    <path
      d="M24 5 L26.2 10.2 L31.5 12 L26.2 13.8 L24 19 L21.8 13.8 L16.5 12 L21.8 10.2 Z"
      fill="#FACC15"
      stroke="#D97706"
      strokeWidth="1.2"
    />
    <circle cx="15" cy="8.5" r="1.8" fill="#FBBF24" />
    <circle cx="33" cy="8.5" r="1.8" fill="#38BDF8" />
  </svg>
);

export type TopicVariant =
  | 'sosio-x'
  | 'sosio-xi'
  | 'kisi'
  | 'summary'
  | 'arena'
  | 'direct';

export const TopicTileIcon: React.FC<{ variant: TopicVariant }> = ({ variant }) => {
  if (variant === 'sosio-x') {
    return (
      <div className="w-16 h-16 rounded-2xl bg-[#FEF3C7] flex items-center justify-center shadow-xs">
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <circle cx="24" cy="24" r="9" fill="#F59E0B" />
          <path d="M10 48 C10 38, 16 34, 24 34 C32 34, 38 38, 38 48 Z" fill="#0EA5E9" />
          <circle cx="43" cy="26" r="7.5" fill="#FBBF24" />
          <path d="M34 48 C34 40, 38 37, 43 37 C49 37, 54 40, 54 48 Z" fill="#10B981" />
        </svg>
      </div>
    );
  }
  if (variant === 'sosio-xi') {
    return (
      <div className="w-16 h-16 rounded-2xl bg-[#E0F2FE] flex items-center justify-center shadow-xs">
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <circle cx="32" cy="30" r="18" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          <path
            d="M20 24 Q28 20 34 26 T44 24 Q42 36 32 40 Q22 38 20 24 Z"
            fill="#22C55E"
          />
          <path d="M24 52 L40 52 M32 48 L32 52" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  if (variant === 'kisi') {
    return (
      <div className="w-16 h-16 rounded-2xl bg-[#CCFBF1] flex items-center justify-center shadow-xs">
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <path d="M12 18 L31 22 L31 48 L12 44 Z" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.5" />
          <path d="M52 18 L33 22 L33 48 L52 44 Z" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2.5" />
          <path d="M17 26 L26 28 M17 33 L26 35 M38 28 L47 26 M38 35 L47 33" stroke="#14B8A6" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  if (variant === 'summary') {
    return (
      <div className="w-16 h-16 rounded-2xl bg-[#FFEDD5] flex items-center justify-center shadow-xs">
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="14" y="14" width="26" height="34" rx="5" fill="#FDE047" stroke="#D97706" strokeWidth="2.5" />
          <rect x="24" y="18" width="26" height="34" rx="5" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="2.5" />
          <path d="M31 28 L43 28 M31 35 L43 35 M31 42 L39 42" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  if (variant === 'arena') {
    return (
      <div className="w-16 h-16 rounded-2xl bg-[#EDE9FE] flex items-center justify-center shadow-xs">
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="10" y="22" width="44" height="24" rx="12" fill="#8B5CF6" />
          <path d="M22 29 L22 39 M17 34 L27 34" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="40" cy="31" r="2.8" fill="#FDE047" />
          <circle cx="45" cy="36" r="2.8" fill="#34D399" />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-16 h-16 rounded-2xl bg-[#DCFCE7] flex items-center justify-center shadow-xs">
      <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
        <circle cx="32" cy="32" r="19" fill="#22C55E" />
        <path
          d="M23 32.5 L29.5 39 L42 25.5"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
};

export const ExplorerMascotLeft: React.FC<{ className?: string }> = ({
  className = 'w-28 h-32',
}) => (
  <svg viewBox="0 0 140 160" className={className} aria-hidden="true">
    {/* Friendly Owl Scholar */}
    <ellipse cx="70" cy="148" rx="44" ry="8" fill="#CBECEF" />
    <ellipse cx="70" cy="96" rx="38" ry="44" fill="#A16207" />
    <ellipse cx="70" cy="102" rx="26" ry="30" fill="#FEF3C7" />
    {/* Head & Glasses */}
    <circle cx="54" cy="64" r="16" fill="#FFFFFF" stroke="#78350F" strokeWidth="3" />
    <circle cx="86" cy="64" r="16" fill="#FFFFFF" stroke="#78350F" strokeWidth="3" />
    <line x1="68" y1="64" x2="72" y2="64" stroke="#78350F" strokeWidth="3" />
    <circle cx="55" cy="64" r="6" fill="#1E293B" />
    <circle cx="85" cy="64" r="6" fill="#1E293B" />
    <circle cx="57" cy="62" r="2" fill="#FFFFFF" />
    <circle cx="87" cy="62" r="2" fill="#FFFFFF" />
    {/* Beak */}
    <polygon points="65,72 75,72 70,81" fill="#F59E0B" />
    {/* Explorer Hat */}
    <ellipse cx="70" cy="40" rx="36" ry="8" fill="#16A34A" />
    <path d="M44 40 C44 22, 96 22, 96 40 Z" fill="#22C55E" />
    {/* Open Book */}
    <path d="M32 110 L70 118 L70 142 L32 134 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
    <path d="M108 110 L70 118 L70 142 L108 134 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
  </svg>
);

export const SignpostMascotRight: React.FC<{ className?: string }> = ({
  className = 'w-28 h-32',
}) => (
  <svg viewBox="0 0 140 160" className={className} aria-hidden="true">
    {/* Wooden Signpost + Blue Bird */}
    <ellipse cx="70" cy="148" rx="40" ry="7" fill="#CBECEF" />
    <rect x="64" y="46" width="12" height="100" rx="4" fill="#B45309" />
    {/* Sign 1 */}
    <path d="M24 54 L106 54 L118 64 L106 74 L24 74 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
    <text x="68" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Fredoka, sans-serif">
      Eksplor
    </text>
    {/* Sign 2 */}
    <path d="M116 80 L34 80 L22 90 L34 100 L116 100 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
    <text x="72" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Fredoka, sans-serif">
      Latih
    </text>
    {/* Sign 3 */}
    <path d="M26 106 L108 106 L120 116 L108 126 L26 126 Z" fill="#16A34A" stroke="#166534" strokeWidth="2" />
    <text x="70" y="120" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Fredoka, sans-serif">
      Juara
    </text>
    {/* Cute Blue Bird */}
    <ellipse cx="72" cy="36" rx="14" ry="11" fill="#38BDF8" />
    <circle cx="79" cy="33" r="2.2" fill="#0F172A" />
    <polygon points="85,33 93,36 85,39" fill="#FACC15" />
    <path d="M58 34 Q49 28 54 39 Z" fill="#0284C7" />
  </svg>
);

export const ArenaDefenseIllustration: React.FC = () => (
  <svg viewBox="0 0 240 240" className="w-full h-full object-cover block" aria-hidden="true">
    <defs>
      <linearGradient id="defSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#BAE6FD" />
        <stop offset="100%" stopColor="#ECFEFF" />
      </linearGradient>
    </defs>
    <rect width="240" height="240" fill="url(#defSky)" />
    <circle cx="52" cy="54" r="22" fill="#FEF08A" opacity="0.85" />
    <path d="M0 170 Q70 144 130 162 T240 156 L240 240 L0 240 Z" fill="#34D399" />
    <path d="M0 190 Q90 175 170 192 T240 184 L240 240 L0 240 Z" fill="#10B981" />
    {/* Castle Watchtower */}
    <rect x="66" y="88" width="108" height="86" rx="8" fill="#F8FAFC" stroke="#0F766E" strokeWidth="4" />
    <rect x="58" y="72" width="24" height="24" rx="4" fill="#F59E0B" stroke="#0F766E" strokeWidth="3.5" />
    <rect x="108" y="72" width="24" height="24" rx="4" fill="#F59E0B" stroke="#0F766E" strokeWidth="3.5" />
    <rect x="158" y="72" width="24" height="24" rx="4" fill="#F59E0B" stroke="#0F766E" strokeWidth="3.5" />
    <path d="M102 174 L102 134 C102 122, 138 122, 138 134 L138 174 Z" fill="#B45309" />
    {/* Glowing Shield Emblem */}
    <path
      d="M120 96 L138 104 L135 122 C133 130, 120 137, 120 137 C120 137, 107 130, 105 122 L102 104 Z"
      fill="#0EA5E9"
      stroke="#FFFFFF"
      strokeWidth="3"
    />
  </svg>
);

export const ArenaDirectIllustration: React.FC = () => (
  <svg viewBox="0 0 240 240" className="w-full h-full object-cover block" aria-hidden="true">
    <defs>
      <linearGradient id="dirSky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#CCFBF1" />
        <stop offset="100%" stopColor="#DCFCE7" />
      </linearGradient>
    </defs>
    <rect width="240" height="240" fill="url(#dirSky)" />
    <circle cx="185" cy="52" r="24" fill="#FDE68A" opacity="0.6" />
    <circle cx="48" cy="186" r="28" fill="#99F6E4" opacity="0.6" />
    {/* Crisp Exam Card + Pencil + Checkmark */}
    <rect x="52" y="42" width="136" height="156" rx="18" fill="#FFFFFF" stroke="#0D9488" strokeWidth="4" />
    <rect x="74" y="64" width="92" height="12" rx="6" fill="#BAE6FD" />
    <rect x="74" y="92" width="66" height="10" rx="5" fill="#CBD5E1" />
    <rect x="74" y="114" width="84" height="10" rx="5" fill="#CBD5E1" />
    <rect x="74" y="136" width="70" height="10" rx="5" fill="#CBD5E1" />
    {/* Golden Check Circle */}
    <circle cx="164" cy="158" r="28" fill="#22C55E" stroke="#FFFFFF" strokeWidth="5" />
    <path
      d="M152 158 L160 166 L177 149"
      stroke="#FFFFFF"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

export const MaterialFallbackCover: React.FC<{ label?: string }> = ({ label = 'Modul TKA' }) => (
  <svg viewBox="0 0 320 240" className="w-full h-full object-cover block" aria-hidden="true">
    <defs>
      <linearGradient id="matFallback" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E0F2FE" />
        <stop offset="100%" stopColor="#CCFBF1" />
      </linearGradient>
    </defs>
    <rect width="320" height="240" fill="url(#matFallback)" />
    <circle cx="265" cy="55" r="34" fill="#FDE68A" opacity="0.7" />
    <path d="M0 185 Q90 155 170 180 T320 168 L320 240 L0 240 Z" fill="#34D399" opacity="0.75" />
    <rect x="92" y="54" width="136" height="120" rx="16" fill="#FFFFFF" stroke="#0D9488" strokeWidth="4" />
    <path d="M116 86 L204 86 M116 108 L184 108 M116 130 L194 130" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
    <text x="160" y="160" textAnchor="middle" fill="#0F766E" fontSize="13" fontWeight="700" fontFamily="Fredoka, sans-serif">
      {label}
    </text>
  </svg>
);

export const TeacherCompanionArt: React.FC<{ className?: string }> = ({
  className = 'w-32 h-32',
}) => (
  <svg viewBox="0 0 150 140" className={className} aria-hidden="true">
    {/* Friendly Fox Mascot Holding Tablet */}
    <ellipse cx="75" cy="128" rx="48" ry="8" fill="#B6E6EF" />
    {/* Tail */}
    <path d="M98 112 Q142 98 134 72 Q122 66 112 88 Z" fill="#EA580C" />
    <path d="M134 72 Q137 82 126 88 Q122 80 134 72 Z" fill="#FFFFFF" />
    {/* Body */}
    <ellipse cx="76" cy="96" rx="28" ry="30" fill="#F97316" />
    <ellipse cx="76" cy="100" rx="17" ry="20" fill="#FFFBEB" />
    {/* Ears */}
    <polygon points="50,50 42,20 66,38" fill="#EA580C" />
    <polygon points="102,50 110,20 86,38" fill="#EA580C" />
    {/* Head */}
    <ellipse cx="76" cy="54" rx="26" ry="22" fill="#F97316" />
    <path d="M52 56 Q76 48 100 56 Q94 74 76 74 Q58 74 52 56 Z" fill="#FFFBEB" />
    <circle cx="66" cy="52" r="3" fill="#0F172A" />
    <circle cx="86" cy="52" r="3" fill="#0F172A" />
    <circle cx="76" cy="60" r="3.5" fill="#0F172A" />
    {/* Mini Dashboard Tablet */}
    <rect x="20" y="68" width="44" height="54" rx="8" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2.5" />
    <rect x="25" y="75" width="34" height="38" rx="4" fill="#EFFAFC" />
    <rect x="29" y="82" width="26" height="6" rx="3" fill="#0EA5E9" />
    <rect x="29" y="92" width="18" height="6" rx="3" fill="#10B981" />
    <rect x="29" y="102" width="22" height="6" rx="3" fill="#F59E0B" />
  </svg>
);
