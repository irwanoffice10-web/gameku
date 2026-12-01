import React from 'react';

/* Voxel Grass Block Logo Mark */
export const VoxelGrassLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
    {/* Isometric Voxel Cube */}
    <polygon points="18,3 33,10.5 18,18 3,10.5" fill="#84CC16" />
    <polygon points="18,3 33,10.5 18,15 8,10.5" fill="#A3E635" opacity="0.65" />
    {/* Left Face (Grass Edge + Dirt) */}
    <polygon points="3,10.5 18,18 18,33 3,25.5" fill="#9E6237" />
    <polygon points="3,10.5 18,18 18,22.5 3,15" fill="#6BAF5D" />
    {/* Right Face (Grass Edge + Darker Dirt) */}
    <polygon points="18,18 33,10.5 33,25.5 18,33" fill="#78421E" />
    <polygon points="18,18 33,10.5 33,15 18,22.5" fill="#4D8B31" />
    {/* Pixel detail */}
    <rect x="7" y="20" width="3" height="3" fill="#78421E" opacity="0.6" />
    <rect x="23" y="21" width="3" height="3" fill="#5C3A21" opacity="0.55" />
  </svg>
);

/* Cozy Lantern Study Cabin Voxel Scene (About / Lobby Collage Main Image) */
export const VoxelCabinScene: React.FC = () => (
  <svg
    viewBox="0 0 480 300"
    className="w-full h-full object-cover block"
    role="img"
    aria-label="Pondok Ekspedisi Belajar NusaQuest dengan lentera emas di padang bunga"
  >
    <defs>
      <linearGradient id="cabinSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#93C5FD" />
        <stop offset="65%" stopColor="#FDE68A" />
        <stop offset="100%" stopColor="#FEF3C7" />
      </linearGradient>
    </defs>
    <rect width="480" height="300" fill="url(#cabinSky)" />
    {/* Clouds */}
    <rect x="44" y="34" width="84" height="16" fill="#FFFFFF" opacity="0.85" />
    <rect x="64" y="22" width="44" height="14" fill="#FFFFFF" opacity="0.9" />
    <rect x="330" y="42" width="96" height="18" fill="#FFFFFF" opacity="0.82" />
    {/* Distant Hills & Pine Trees */}
    <path d="M0 190 L90 140 L185 175 L290 130 L480 185 L480 300 L0 300 Z" fill="#86EFAC" opacity="0.45" />
    <rect x="28" y="130" width="36" height="75" fill="#4D8B31" />
    <rect x="410" y="120" width="48" height="90" fill="#5C9B47" />
    {/* Cabin Structure */}
    <rect x="115" y="118" width="165" height="98" fill="#B57A4E" />
    <rect x="115" y="134" width="165" height="12" fill="#9E6237" />
    <rect x="115" y="164" width="165" height="12" fill="#9E6237" />
    {/* Warm Glowing Windows */}
    <rect x="142" y="146" width="36" height="32" fill="#FDE047" stroke="#78421E" strokeWidth="4" />
    <rect x="218" y="146" width="36" height="32" fill="#FBBF24" stroke="#78421E" strokeWidth="4" />
    <rect x="186" y="164" width="24" height="52" fill="#78350F" />
    {/* Pitched Voxel Roof */}
    <polygon points="94,124 198,50 302,124" fill="#78421E" />
    <polygon points="108,124 198,60 288,124" fill="#9E6237" />
    {/* Lantern Post */}
    <rect x="330" y="136" width="12" height="84" fill="#78421E" />
    <rect x="316" y="136" width="44" height="10" fill="#9E6237" />
    <rect x="344" y="146" width="16" height="22" fill="#FEF08A" stroke="#F59E0B" strokeWidth="3" />
    <circle cx="352" cy="157" r="24" fill="#FDE047" opacity="0.22" />
    {/* Wooden Fence & Flower Meadow */}
    <rect x="0" y="212" width="480" height="88" fill="#6BAF5D" />
    <rect x="0" y="212" width="480" height="12" fill="#84CC16" />
    <rect x="24" y="196" width="10" height="28" fill="#B57A4E" />
    <rect x="64" y="196" width="10" height="28" fill="#B57A4E" />
    <rect x="104" y="196" width="10" height="28" fill="#B57A4E" />
    <rect x="18" y="204" width="102" height="6" fill="#D99B66" />
    {/* Pixel Flowers */}
    <rect x="48" y="246" width="12" height="12" fill="#FFFFFF" />
    <rect x="52" y="250" width="4" height="4" fill="#F59E0B" />
    <rect x="188" y="254" width="12" height="12" fill="#FEF08A" />
    <rect x="282" y="242" width="12" height="12" fill="#FFFFFF" />
    <rect x="286" y="246" width="4" height="4" fill="#F59E0B" />
  </svg>
);

/* Foreground Overlapping Mascot / Prasasti Badge Card */
export const VoxelPrasastiCardScene: React.FC = () => (
  <svg
    viewBox="0 0 220 200"
    className="w-full h-full object-cover block"
    role="img"
    aria-label="Kotak Prasasti HOTS dan Permata Pengetahuan"
  >
    <defs>
      <linearGradient id="prasastiBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#A7F3D0" />
        <stop offset="100%" stopColor="#4D8B31" />
      </linearGradient>
    </defs>
    <rect width="220" height="200" fill="url(#prasastiBg)" />
    {/* Voxel Grass Bushes */}
    <rect x="0" y="142" width="220" height="58" fill="#5C9B47" />
    <rect x="0" y="142" width="220" height="12" fill="#84CC16" />
    <rect x="14" y="108" width="44" height="44" fill="#4D8B31" />
    <rect x="164" y="114" width="42" height="36" fill="#6BAF5D" />
    {/* Center Iconic Prasasti Cube */}
    <rect x="66" y="46" width="88" height="88" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="5" />
    <rect x="74" y="54" width="72" height="10" fill="#FDE047" />
    <text
      x="110"
      y="108"
      textAnchor="middle"
      fill="#1B4332"
      fontSize="52"
      fontWeight="700"
      fontFamily="Pixelify Sans, sans-serif"
    >
      ?
    </text>
    {/* Floating Emerald Diamond */}
    <polygon points="44,44 56,56 44,68 32,56" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2.5" />
    <polygon points="178,52 188,62 178,72 168,62" fill="#FDE047" stroke="#FFFFFF" strokeWidth="2" />
  </svg>
);

/* 4-Biome / Arena Showcase Illustrations */
export const BiomeScene: React.FC<{
  variant: 'platformer' | 'slingshot' | 'defense' | 'library' | 'timer' | 'kkm';
}> = ({ variant }) => {
  if (variant === 'platformer') {
    // Sunny Windmill & Meadow (Ekspedisi Rimba - Kelas X)
    return (
      <svg viewBox="0 0 320 200" className="w-full h-full object-cover block" aria-hidden="true">
        <rect width="320" height="200" fill="#93D2FF" />
        <rect x="30" y="24" width="66" height="16" fill="#FFFFFF" opacity="0.9" />
        <rect x="210" y="34" width="76" height="14" fill="#FFFFFF" opacity="0.85" />
        {/* Golden Wheat Hills */}
        <rect x="0" y="138" width="320" height="62" fill="#EAB308" />
        <rect x="0" y="138" width="320" height="16" fill="#84CC16" />
        {/* Windmill Tower */}
        <rect x="132" y="64" width="56" height="88" fill="#E5DEC9" />
        <polygon points="124,64 160,34 196,64" fill="#B57A4E" />
        <rect x="152" y="120" width="16" height="32" fill="#78421E" />
        {/* Windmill Blades */}
        <line x1="112" y1="34" x2="208" y2="118" stroke="#FFFBEB" strokeWidth="8" />
        <line x1="208" y1="34" x2="112" y2="118" stroke="#FFFBEB" strokeWidth="8" />
        <rect x="153" y="69" width="14" height="14" fill="#78421E" />
        {/* Prasasti Flag */}
        <rect x="252" y="102" width="32" height="32" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="3" />
        <text x="268" y="125" textAnchor="middle" fill="#1B4332" fontSize="20" fontWeight="700" fontFamily="Pixelify Sans, sans-serif">
          ?
        </text>
      </svg>
    );
  }

  if (variant === 'slingshot') {
    // Snowy Alpine Peak & Catapult (Ketapel Prasasti - Kelas XI)
    return (
      <svg viewBox="0 0 320 200" className="w-full h-full object-cover block" aria-hidden="true">
        <rect width="320" height="200" fill="#7DD3FC" />
        <rect x="190" y="24" width="84" height="16" fill="#FFFFFF" opacity="0.9" />
        {/* Snow Mountain */}
        <polygon points="50,154 160,34 270,154" fill="#64748B" />
        <polygon points="116,82 160,34 204,82 184,92 160,78 136,92" fill="#FFFFFF" />
        {/* Snow Ground & Pine Blocks */}
        <rect x="0" y="148" width="320" height="52" fill="#E0F2FE" />
        <rect x="0" y="148" width="320" height="10" fill="#FFFFFF" />
        <rect x="24" y="106" width="28" height="44" fill="#1E3A8A" />
        <rect x="28" y="96" width="20" height="12" fill="#FFFFFF" />
        {/* Slingshot Y */}
        <path d="M96 154 L96 118 L82 94 M96 118 L110 94" stroke="#9E6237" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M84 96 Q168 48 242 96" stroke="#F59E0B" strokeWidth="3" strokeDasharray="5 5" fill="none" />
        <circle cx="242" cy="96" r="10" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
      </svg>
    );
  }

  if (variant === 'defense') {
    // Sakura Blossom Lake & Watchtower (Benteng Cendekia - Kelas XII)
    return (
      <svg viewBox="0 0 320 200" className="w-full h-full object-cover block" aria-hidden="true">
        <rect width="320" height="200" fill="#BAE6FD" />
        <rect x="34" y="26" width="70" height="14" fill="#FFFFFF" opacity="0.9" />
        {/* Reflective Water */}
        <rect x="0" y="140" width="320" height="60" fill="#38BDF8" />
        <rect x="44" y="156" width="110" height="6" fill="#E0F2FE" opacity="0.65" />
        {/* Island */}
        <rect x="54" y="124" width="212" height="22" fill="#6BAF5D" />
        {/* Pink Sakura Canopy */}
        <rect x="148" y="88" width="24" height="40" fill="#78421E" />
        <rect x="104" y="34" width="112" height="60" fill="#F472B6" />
        <rect x="122" y="20" width="76" height="30" fill="#F9A8D4" />
        <rect x="92" y="54" width="32" height="32" fill="#FB7185" />
        {/* Watchtower Guard */}
        <rect x="228" y="82" width="34" height="44" fill="#B57A4E" />
        <polygon points="222,82 245,62 268,82" fill="#F59E0B" />
      </svg>
    );
  }

  if (variant === 'library') {
    // Glowing Lantern Study Cavern (Pustaka & Kisi-Kisi)
    return (
      <svg viewBox="0 0 320 200" className="w-full h-full object-cover block" aria-hidden="true">
        <rect width="320" height="200" fill="#451A03" />
        <rect x="0" y="0" width="320" height="32" fill="#78350F" />
        <rect x="0" y="156" width="320" height="44" fill="#92400E" />
        {/* Glowing Lava / Knowledge Waterfall */}
        <rect x="134" y="32" width="36" height="128" fill="#F59E0B" />
        <rect x="144" y="32" width="16" height="128" fill="#FEF08A" />
        {/* Floating Lanterns */}
        <rect x="54" y="66" width="24" height="32" fill="#FDE047" stroke="#B45309" strokeWidth="4" />
        <rect x="224" y="56" width="24" height="32" fill="#FBBF24" stroke="#B45309" strokeWidth="4" />
        <rect x="44" y="138" width="44" height="18" fill="#B45309" />
        <rect x="212" y="128" width="54" height="28" fill="#B45309" />
      </svg>
    );
  }

  if (variant === 'timer') {
    // Sky Citadel Clockwork (Kontrol Waktu Ujian)
    return (
      <svg viewBox="0 0 320 200" className="w-full h-full object-cover block" aria-hidden="true">
        <rect width="320" height="200" fill="#DBEAFE" />
        <rect x="0" y="146" width="320" height="54" fill="#5C9B47" />
        <rect x="114" y="42" width="92" height="110" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="3" />
        <circle cx="160" cy="92" r="30" fill="#FFFBEB" stroke="#1B4332" strokeWidth="5" />
        <line x1="160" y1="92" x2="160" y2="72" stroke="#1B4332" strokeWidth="4" strokeLinecap="round" />
        <line x1="160" y1="92" x2="176" y2="92" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  // KKM 75 Emerald Trophy Valley
  return (
    <svg viewBox="0 0 320 200" className="w-full h-full object-cover block" aria-hidden="true">
      <rect width="320" height="200" fill="#A7F3D0" />
      <rect x="0" y="142" width="320" height="58" fill="#1B4332" />
      <rect x="0" y="142" width="320" height="12" fill="#6BAF5D" />
      {/* Gold Trophy Block */}
      <rect x="128" y="46" width="64" height="56" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="4" />
      <rect x="148" y="102" width="24" height="24" fill="#D97706" />
      <rect x="128" y="124" width="64" height="18" fill="#B45309" />
      <text x="160" y="84" textAnchor="middle" fill="#1B4332" fontSize="26" fontWeight="700" fontFamily="Pixelify Sans, sans-serif">
        75+
      </text>
    </svg>
  );
};

/* Bottom Snowy Alpine & Nusantara Trees Panorama Strip */
export const VoxelPanoramaBanner: React.FC = () => (
  <svg
    viewBox="0 0 1200 260"
    preserveAspectRatio="xMidYMax slice"
    className="w-full h-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="panoSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F9FAFB" />
        <stop offset="45%" stopColor="#D9EEFF" />
        <stop offset="100%" stopColor="#A7D8FF" />
      </linearGradient>
    </defs>
    <rect width="1200" height="260" fill="url(#panoSky)" />
    {/* Distant Snowy Voxel Mountains */}
    <polygon points="320,240 530,74 740,240" fill="#60829C" />
    <polygon points="444,142 530,74 616,142 576,158 530,132 484,158" fill="#FFFFFF" />
    <polygon points="640,240 830,86 1020,240" fill="#4B6D87" />
    <polygon points="750,152 830,86 910,152 872,164 830,140 788,164" fill="#FFFFFF" />
    <polygon points="900,240 1070,112 1220,240" fill="#7092AD" />
    <polygon points="1002,164 1070,112 1138,164" fill="#FFFFFF" />

    {/* Green Rolling Voxel Foothills */}
    <path d="M0 245 Q280 182 540 215 T1200 185 L1200 260 L0 260 Z" fill="#6BAF5D" />
    <path d="M0 250 Q350 205 700 230 T1200 205 L1200 260 L0 260 Z" fill="#4D8B31" />

    {/* Cluster of Voxel Trees Across Horizon */}
    {[390, 560, 680, 810, 955, 1085].map((x, idx) => (
      <g key={x} transform={`translate(${x}, ${idx % 2 === 0 ? 172 : 158})`}>
        <rect x="20" y="34" width="14" height="38" fill="#78421E" />
        <rect x="0" y="6" width="54" height="32" fill="#5C9B47" />
        <rect x="10" y="-8" width="34" height="16" fill="#84CC16" />
      </g>
    ))}
  </svg>
);
