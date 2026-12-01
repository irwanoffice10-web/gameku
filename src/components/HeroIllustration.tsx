import React from 'react';

export const HeroIllustration: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[340px] sm:min-h-[420px] select-none overflow-hidden">
      <svg
        viewBox="0 0 920 540"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        role="img"
        aria-label="Ilustrasi Dunia Voxel Ekspedisi NusaQuest TKA: Benteng Cendekia di bukit hijau, air terjun, pohon rimba, penjelajah duduk di tebing rumput, dan kotak prasasti"
      >
        <defs>
          <linearGradient id="daySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93D2FF" />
            <stop offset="55%" stopColor="#CBEAFF" />
            <stop offset="100%" stopColor="#EFF8FF" />
          </linearGradient>
          <linearGradient id="waterfallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="50%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id="lakeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="50%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          <linearGradient id="goldPrasasti" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* Bright Pastel Voxel Sky */}
        <rect width="920" height="540" fill="url(#daySky)" />

        {/* Blocky Voxel Clouds */}
        <g fill="#FFFFFF" opacity="0.92">
          <rect x="230" y="54" width="94" height="22" />
          <rect x="252" y="40" width="52" height="16" />
          <rect x="440" y="72" width="128" height="24" />
          <rect x="472" y="54" width="66" height="20" />
          <rect x="640" y="44" width="110" height="20" />
          <rect x="664" y="30" width="56" height="16" />
        </g>

        {/* Distant Misty Ridges */}
        <path
          d="M120 380 L230 290 L330 330 L455 245 L590 315 L730 265 L920 320 L920 540 L120 540 Z"
          fill="#B6DCF2"
          opacity="0.7"
        />

        {/* Distant Citadel Hill & Benteng Cendekia */}
        <g transform="translate(310, 128)">
          {/* Hill Base */}
          <rect x="18" y="130" width="210" height="120" fill="#5C9B47" />
          <rect x="0" y="155" width="240" height="110" fill="#6BAF5D" />
          <rect x="24" y="175" width="190" height="90" fill="#8C6239" />
          <rect x="38" y="185" width="160" height="80" fill="#A47449" />

          {/* Citadel Stone Walls & Towers */}
          <rect x="48" y="88" width="120" height="44" fill="#D6D3CD" />
          <rect x="38" y="56" width="26" height="76" fill="#C4C0B8" />
          <rect x="150" y="56" width="26" height="76" fill="#C4C0B8" />
          <rect x="88" y="40" width="38" height="92" fill="#E4E0D8" />
          {/* Tower Roofs */}
          <polygon points="34,56 51,32 68,56" fill="#B57A4E" />
          <polygon points="146,56 163,32 180,56" fill="#B57A4E" />
          <polygon points="82,40 107,10 132,40" fill="#854D27" />
          {/* Flag */}
          <rect x="106" y="-4" width="3" height="16" fill="#4B5563" />
          <polygon points="109,-4 126,2 109,8" fill="#F59E0B" />
          {/* Windows */}
          <rect x="47" y="72" width="8" height="14" fill="#475569" />
          <rect x="159" y="72" width="8" height="14" fill="#475569" />
          <rect x="101" y="58" width="12" height="18" fill="#475569" />
          <rect x="98" y="102" width="18" height="30" fill="#78350F" />

          {/* Waterfall tumbling from citadel cliff */}
          <rect x="94" y="138" width="24" height="122" fill="url(#waterfallGrad)" />
          <rect x="98" y="148" width="6" height="95" fill="#EFF6FF" opacity="0.7" />
          <rect x="110" y="165" width="4" height="82" fill="#EFF6FF" opacity="0.55" />
          {/* Mist blocks at bottom */}
          <rect x="86" y="248" width="42" height="14" fill="#E0F2FE" opacity="0.9" />
        </g>

        {/* Reflective River / Lake */}
        <rect x="140" y="382" width="780" height="140" fill="url(#lakeGrad)" />
        <rect x="210" y="394" width="160" height="8" fill="#BAE6FD" opacity="0.55" />
        <rect x="405" y="408" width="120" height="8" fill="#BAE6FD" opacity="0.45" />

        {/* Midground Voxel Trees Left-Center */}
        <g transform="translate(260, 326)">
          <rect x="16" y="30" width="12" height="28" fill="#7C4D2B" />
          <rect x="0" y="6" width="44" height="26" fill="#5C9B47" />
          <rect x="8" y="-6" width="28" height="14" fill="#84CC16" />
        </g>
        <g transform="translate(345, 344)">
          <rect x="12" y="20" width="10" height="22" fill="#7C4D2B" />
          <rect x="0" y="0" width="34" height="22" fill="#4D8B31" />
        </g>

        {/* Floating Golden Kotak Prasasti (?) & Trajectory */}
        <g transform="translate(476, 260)" className="animate-float">
          <rect x="-6" y="-6" width="52" height="52" fill="#FDE047" opacity="0.26" />
          <rect x="0" y="0" width="40" height="40" fill="url(#goldPrasasti)" stroke="#FFFBEB" strokeWidth="3" />
          <rect x="4" y="4" width="32" height="6" fill="#FEF08A" opacity="0.7" />
          <text
            x="20"
            y="29"
            textAnchor="middle"
            fill="#1B4332"
            fontSize="24"
            fontWeight="700"
            fontFamily="Pixelify Sans, sans-serif"
          >
            ?
          </text>
        </g>

        {/* Foreground Right Voxel Cliff Terrace */}
        <g transform="translate(510, 292)">
          {/* Brown Dirt Blocks */}
          <rect x="30" y="48" width="380" height="210" fill="#9E6237" />
          <rect x="65" y="48" width="46" height="46" fill="#B57A4E" />
          <rect x="157" y="48" width="46" height="46" fill="#8C522B" />
          <rect x="249" y="48" width="46" height="46" fill="#B57A4E" />
          <rect x="341" y="48" width="46" height="46" fill="#8C522B" />
          <rect x="30" y="94" width="46" height="46" fill="#8C522B" />
          <rect x="111" y="94" width="46" height="46" fill="#B57A4E" />
          <rect x="203" y="94" width="46" height="46" fill="#A4683E" />
          <rect x="295" y="94" width="46" height="46" fill="#B57A4E" />
          <rect x="65" y="140" width="46" height="46" fill="#78421E" />
          <rect x="157" y="140" width="46" height="46" fill="#9E6237" />

          {/* Lower Step Grass Blocks Left of Cliff */}
          <rect x="-18" y="88" width="56" height="120" fill="#8C522B" />
          <rect x="-22" y="72" width="60" height="20" fill="#6BAF5D" />
          <rect x="-22" y="72" width="60" height="8" fill="#84CC16" />

          {/* Top Grass Block Rim */}
          <rect x="24" y="28" width="392" height="24" fill="#5C9B47" />
          <rect x="24" y="28" width="392" height="10" fill="#84CC16" />
          <rect x="52" y="46" width="18" height="10" fill="#5C9B47" />
          <rect x="132" y="46" width="22" height="12" fill="#5C9B47" />
          <rect x="236" y="46" width="16" height="10" fill="#5C9B47" />

          {/* Pixel White Flower on Cliff */}
          <rect x="312" y="18" width="4" height="10" fill="#4D8B31" />
          <rect x="308" y="10" width="12" height="12" fill="#FFFFFF" />
          <rect x="312" y="14" width="4" height="4" fill="#F59E0B" />
        </g>

        {/* Voxel Explorer Sitting on Grass Cliff + Companion Dog */}
        <g transform="translate(612, 224)">
          {/* Legs dangling over cliff */}
          <rect x="6" y="76" width="16" height="28" fill="#1E3A8A" />
          <rect x="24" y="76" width="16" height="28" fill="#1D4ED8" />
          {/* Boots */}
          <rect x="4" y="98" width="18" height="10" fill="#475569" />
          <rect x="24" y="98" width="18" height="10" fill="#334155" />
          {/* Torso */}
          <rect x="10" y="34" width="30" height="44" fill="#0EA5E9" />
          {/* Red Expedition Cape */}
          <polygon points="10,36 -4,88 18,92 26,40" fill="#DC2626" />
          <polygon points="16,38 6,86 24,88 30,42" fill="#EF4444" />
          {/* Arm */}
          <rect x="28" y="40" width="14" height="32" fill="#FDBA74" />
          {/* Blocky Head & Hair */}
          <rect x="12" y="0" width="34" height="34" fill="#FDBA74" />
          <rect x="10" y="0" width="36" height="14" fill="#5C3A21" />
          <rect x="10" y="10" width="12" height="16" fill="#5C3A21" />
          {/* Explorer Bandana / Cap accent */}
          <rect x="10" y="8" width="36" height="5" fill="#F59E0B" />

          {/* Companion Voxel Puppy */}
          <g transform="translate(76, 46)">
            <rect x="10" y="24" width="30" height="24" fill="#F1F5F9" />
            <rect x="6" y="44" width="8" height="12" fill="#CBD5E1" />
            <rect x="28" y="44" width="8" height="12" fill="#E2E8F0" />
            <rect x="38" y="32" width="12" height="6" fill="#E2E8F0" />
            <rect x="2" y="2" width="26" height="24" fill="#F8FAFC" />
            <rect x="0" y="14" width="12" height="10" fill="#E2E8F0" />
            <rect x="0" y="14" width="4" height="4" fill="#1E293B" />
            <rect x="6" y="8" width="4" height="4" fill="#1E293B" />
            <rect x="14" y="0" width="6" height="6" fill="#94A3B8" />
            {/* Collar */}
            <rect x="10" y="22" width="18" height="4" fill="#DC2626" />
          </g>
        </g>

        {/* Big Voxel Canopy Tree on Far Right */}
        <g transform="translate(730, 0)">
          {/* Trunk */}
          <rect x="86" y="150" width="48" height="180" fill="#78421E" />
          <rect x="98" y="150" width="14" height="180" fill="#9E6237" />
          {/* Layered Blocky Foliage */}
          <rect x="12" y="46" width="180" height="118" fill="#4D8B31" />
          <rect x="-12" y="78" width="150" height="72" fill="#6BAF5D" />
          <rect x="52" y="16" width="142" height="84" fill="#84CC16" />
          <rect x="30" y="114" width="96" height="54" fill="#A3E635" opacity="0.85" />
          <rect x="114" y="102" width="82" height="46" fill="#65A30D" />
          {/* Leaf Pixel Cutouts */}
          <rect x="-26" y="96" width="24" height="24" fill="#A3E635" />
          <rect x="44" y="166" width="20" height="20" fill="#6BAF5D" />
        </g>

        {/* Soft Left-to-Right Fade so Hero Typography stays crisp & high-contrast */}
        <defs>
          <linearGradient id="heroScrimLeft" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F9FAFB" stopOpacity="1" />
            <stop offset="32%" stopColor="#F9FAFB" stopOpacity="0.96" />
            <stop offset="52%" stopColor="#F9FAFB" stopOpacity="0.55" />
            <stop offset="72%" stopColor="#F9FAFB" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="920" height="540" fill="url(#heroScrimLeft)" />
      </svg>
    </div>
  );
};
