document.getElementById("houseBox").innerHTML = `
<svg viewBox="0 0 340 280" width="100%" style="border-radius:16px;">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bae6fd"/><stop offset="65%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#f0fdf4"/>
    </linearGradient>
    <linearGradient id="panelGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#2563eb"/>
    </linearGradient>
    <filter id="shd" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.14"/>
    </filter>
  </defs>

  <!-- Тэнгэр, Үүл, Нар -->
  <rect width="340" height="280" fill="url(#sky)"/>
  <ellipse cx="105" cy="26" rx="18" ry="6" fill="#ffffff" opacity="0.85"/>
  <ellipse cx="118" cy="24" rx="12" ry="7" fill="#ffffff" opacity="0.85"/>
  <circle cx="38" cy="30" r="20" fill="#fde047" opacity="0.45"/>
  <circle cx="38" cy="30" r="12" fill="#facc15"/>

  <!-- Ногоон зүлэг ба Мод -->
  <rect x="0" y="192" width="340" height="88" fill="#65a30d"/>
  <ellipse cx="175" cy="204" rx="115" ry="12" fill="#4d7c0f" opacity="0.5"/>
  <circle cx="24" cy="186" r="14" fill="#4d7c0f"/>
  <circle cx="316" cy="160" r="20" fill="#4d7c0f"/>
  <rect x="314" y="172" width="4" height="24" fill="#365314"/>

  <!-- Орчин үеийн байшингийн их бие -->
  <rect x="74" y="102" width="192" height="96" rx="3" fill="#ffffff" filter="url(#shd)"/>
  <rect x="148" y="102" width="118" height="96" fill="#fef3c7" opacity="0.45"/>
  <line x1="148" y1="102" x2="148" y2="198" stroke="#cbd5e1" stroke-width="1.5"/>
  
  <!-- Суурь ба Модон террас -->
  <rect x="70" y="196" width="200" height="8" rx="2" fill="#334155"/>
  <rect x="168" y="200" width="96" height="6" rx="1" fill="#92400e"/>

  <!-- Нэг тал руугаа налуу орчин үеийн дээвэр -->
  <polygon points="62,106 278,76 280,84 64,114" fill="#1e293b"/>
  <polygon points="66,105 276,76 266,96 74,104" fill="#334155"/>

  <!-- 1. НАРНЫ ПАНЕЛ -->
  <polygon points="88,99 242,78 246,85 92,106" fill="url(#panelGrad)" stroke="#93c5fd" stroke-width="1.2"/>
  <line x1="140" y1="92" x2="142" y2="99" stroke="#93c5fd" stroke-width="1"/>
  <line x1="190" y1="85" x2="192" y2="92" stroke="#93c5fd" stroke-width="1"/>

  <!-- 2. ИНВЕРТЕР -->
  <rect x="94" y="114" width="26" height="30" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="2" filter="url(#shd)"/>
  <circle cx="107" cy="122" r="2.5" fill="#10b981"/>
  <line x1="101" y1="130" x2="113" y2="130" stroke="#94a3b8" stroke-width="1.5"/>

  <!-- 3. БАТЕРЕЙ -->
  <rect x="92" y="156" width="30" height="38" rx="4" fill="#10b981" stroke="#047857" stroke-width="1.8" filter="url(#shd)"/>
  <rect x="98" y="162" width="18" height="7" rx="1.5" fill="#a7f3d0"/>
  <line x1="101" y1="176" x2="113" y2="176" stroke="#ffffff" stroke-width="1.5"/>
  <line x1="101" y1="182" x2="113" y2="182" stroke="#ffffff" stroke-width="1.5"/>

  <!-- 4. ПАНОРАМА ЦОНХ БА ШАЛНЫ ХАЛААЛТ -->
  <rect id="houseWindow" x="174" y="114" width="76" height="58" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
  <line x1="212" y1="114" x2="212" y2="172" stroke="#475569" stroke-width="1.8"/>
  <line x1="174" y1="143" x2="250" y2="143" stroke="#475569" stroke-width="1.2"/>
  <rect x="174" y="182" width="76" height="8" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>

  <!-- ГҮЙДЛИЙН ЗӨВ УРСГАЛУУД -->
  <!-- Нар -> Инвертер (Шар, доош) -->
  <path id="linePv" d="M 107 104 L 107 114" stroke="#f59e0b" stroke-width="3.5" fill="none" class="flow-fwd"/>
  <!-- Инвертер <-> Батерей (Ногоон, босоо) -->
  <path id="lineBat" d="M 107 144 L 107 156" stroke="#10b981" stroke-width="3.5" fill="none" class="flow-fwd"/>
  <!-- Инвертер -> Халаалт (Цэнхэр, баруун тийш) -->
  <g id="lineHeatGroup">
    <path id="lineHeat" d="M 120 129 L 158 129 L 158 186 L 172 186" stroke="#2563eb" stroke-width="3.2" fill="none" stroke-linejoin="round" class="flow-fwd"/>
    <polygon points="174,186 168,182 168,190" fill="#2563eb"/>
  </g>

  <!-- 4 МЭДЭЭЛЛИЙН КАРТ -->
  <g filter="url(#shd)">
    <rect x="8" y="54" width="132" height="40" rx="10" fill="rgba(255,255,255,0.96)"/>
    <text x="16" y="70" fill="#64748b" font-size="9" font-weight="700">⚡ ИНВЕРТЕР</text>
    <text id="svgOutW" x="16" y="86" fill="#0284c7" font-size="12" font-weight="800">0 W (0%)</text>
  </g>

  <g filter="url(#shd)">
    <rect x="198" y="10" width="134" height="40" rx="10" fill="rgba(255,255,255,0.96)"/>
    <text x="206" y="26" fill="#64748b" font-size="9" font-weight="700">☀️ НАРНЫ ПАНЕЛ</text>
    <text id="svgPvW" x="206" y="42" fill="#d97706" font-size="12" font-weight="800">0 W (0V)</text>
  </g>

  <g filter="url(#shd)">
    <rect x="8" y="226" width="134" height="42" rx="10" fill="rgba(255,255,255,0.96)"/>
    <text x="16" y="242" fill="#64748b" font-size="9" font-weight="700">🔋 БАТЕРЕЙ</text>
    <text id="svgBatPct" x="16" y="259" fill="#059669" font-size="12" font-weight="800">0% (+0A)</text>
  </g>

  <g filter="url(#shd)">
    <rect x="194" y="226" width="138" height="42" rx="10" fill="rgba(255,255,255,0.96)"/>
    <text x="202" y="242" fill="#64748b" font-size="9" font-weight="700">🔥 ӨРӨӨНИЙ ДУЛААН</text>
    <text id="svgRoomTemp" x="202" y="259" fill="#2563eb" font-size="12" font-weight="800">-- °C → -- °C</text>
  </g>
</svg>`;
