document.getElementById("houseBox").innerHTML = `
<svg viewBox="0 0 340 280" width="100%" style="border-radius:16px;">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bae6fd"/><stop offset="70%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#f0fdf4"/>
    </linearGradient>
    <filter id="shd" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.12"/>
    </filter>
  </defs>

  <!-- Тэнгэр ба Үүл -->
  <rect width="340" height="280" fill="url(#sky)"/>
  <ellipse cx="115" cy="30" rx="18" ry="7" fill="#ffffff" opacity="0.85"/>
  <ellipse cx="128" cy="28" rx="13" ry="8" fill="#ffffff" opacity="0.85"/>

  <!-- Алтлаг нар -->
  <circle cx="44" cy="34" r="22" fill="#fde047" opacity="0.45"/>
  <circle cx="44" cy="34" r="13" fill="#facc15"/>

  <!-- Ногоон зүлэг ба явган зам -->
  <rect x="0" y="186" width="340" height="94" fill="#65a30d"/>
  <polygon points="154,204 176,204 148,280 112,280" fill="#e7e5e4"/>

  <!-- Бут ба мод -->
  <circle cx="26" cy="182" r="15" fill="#4d7c0f"/>
  <circle cx="312" cy="152" r="22" fill="#4d7c0f"/>
  <rect x="310" y="164" width="4" height="28" fill="#365314"/>

  <!-- Яндан -->
  <rect x="208" y="40" width="16" height="26" fill="#f8fafc" stroke="#94a3b8"/>
  <rect x="205" y="37" width="22" height="5" fill="#64748b" rx="1"/>

  <!-- Байшингийн хана ба суурь -->
  <polygon points="94,102 168,60 232,102 232,200 94,200" fill="#ffffff"/>
  <polygon points="232,102 278,92 278,190 232,200" fill="#e2e8f0"/>
  <rect x="94" y="194" width="138" height="8" fill="#334155"/>
  <polygon points="232,194 278,184 278,192 232,202" fill="#1e293b"/>

  <!-- Дээвэр -->
  <polygon points="82,106 168,54 238,106 228,111 168,66 94,111" fill="#1e293b"/>
  <polygon points="168,54 244,44 286,94 238,106" fill="#334155"/>

  <!-- 1. НАРНЫ ПАНЕЛ (Баруун дээд) -->
  <polygon points="116,93 172,61 228,93 172,110" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.5"/>
  <line x1="144" y1="77" x2="200" y2="101" stroke="#93c5fd" stroke-width="1"/>
  <line x1="144" y1="101" x2="200" y2="77" stroke="#93c5fd" stroke-width="1"/>

  <!-- 2. ИНВЕРТЕР (Зүүн дээд ханан дээр - Нарны яг доор) -->
  <rect x="112" y="114" width="22" height="28" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="2" filter="url(#shd)"/>
  <circle cx="123" cy="122" r="2.5" fill="#10b981"/>

  <!-- 3. ДУЛААН ӨРӨӨНИЙ ЦОНХ (Зүүн доод - Инвертерийн доор) -->
  <rect id="houseWindow" x="108" y="154" width="32" height="32" fill="#94a3b8" stroke="#475569" stroke-width="2" rx="2"/>
  <line x1="124" y1="154" x2="124" y2="186" stroke="#475569" stroke-width="1.5"/>
  <line x1="108" y1="170" x2="140" y2="170" stroke="#475569" stroke-width="1.5"/>

  <!-- Хаалга ба шат (Голд) -->
  <rect x="154" y="142" width="24" height="52" fill="#92400e" stroke="#78350f" stroke-width="1.5" rx="1"/>
  <rect x="160" y="150" width="12" height="15" fill="#bae6fd" opacity="0.7"/>
  <rect x="150" y="194" width="32" height="6" fill="#cbd5e1" rx="1"/>

  <!-- 4. НОГООН БАТЕРЕЙ (Баруун доод хажууд) -->
  <rect x="242" y="146" width="30" height="44" rx="4" fill="#10b981" stroke="#047857" stroke-width="1.8" filter="url(#shd)"/>
  <rect x="248" y="153" width="18" height="9" rx="2" fill="#a7f3d0"/>

  <!-- ХӨДӨЛГӨӨНТ УРСГАЛЫН ШУГАМУУД (Яг төхөөрөмжүүдийг холбосон) -->
  <!-- Нар -> Инвертер -->
  <path id="linePv" d="M 155 102 L 134 124" stroke="#f59e0b" stroke-width="3.5" fill="none" class="flow-fwd"/>
  <!-- Инвертер -> Батерей -->
  <path id="lineBat" d="M 134 130 L 242 164" stroke="#10b981" stroke-width="3.5" fill="none" class="flow-fwd"/>
  <!-- Инвертер -> Өрөөний цонх (Халаалт) -->
  <path id="lineHeat" d="M 123 142 L 123 154" stroke="#ef4444" stroke-width="3.5" fill="none" class="flow-fwd"/>

  <!-- 4 МЭДЭЭЛЛИЙН КАРТ (Тухайн төхөөрөмжийнхөө яг хажууд) -->
  <!-- Зүүн дээд: ИНВЕРТЕР -->
  <g filter="url(#shd)">
    <rect x="8" y="64" width="132" height="42" rx="11" fill="rgba(255,255,255,0.96)"/>
    <text x="18" y="80" fill="#64748b" font-size="9.5" font-weight="700">⚡ ИНВЕРТЕР</text>
    <text id="svgOutW" x="18" y="97" fill="#0284c7" font-size="12.5" font-weight="800">0 W (0%)</text>
  </g>

  <!-- Баруун дээд: НАРНЫ ПАНЕЛ -->
  <g filter="url(#shd)">
    <rect x="198" y="8" width="134" height="42" rx="11" fill="rgba(255,255,255,0.96)"/>
    <text x="208" y="24" fill="#64748b" font-size="9.5" font-weight="700">☀️ НАРНЫ ПАНЕЛ</text>
    <text id="svgPvW" x="208" y="41" fill="#0f172a" font-size="12.5" font-weight="800">0 W (0V)</text>
  </g>

  <!-- Зүүн доод: ӨРӨӨНИЙ ДУЛААН (Цонхны яг доор) -->
  <g filter="url(#shd)">
    <rect x="8" y="226" width="136" height="42" rx="11" fill="rgba(255,255,255,0.96)"/>
    <text x="18" y="242" fill="#64748b" font-size="9.5" font-weight="700">🔥 ӨРӨӨНИЙ ДУЛААН</text>
    <text id="svgRoomTemp" x="18" y="259" fill="#db2777" font-size="12.5" font-weight="800">-- °C → -- °C</text>
  </g>

  <!-- Баруун доод: БАТЕРЕЙ (Батерейны яг доор) -->
  <g filter="url(#shd)">
    <rect x="196" y="226" width="136" height="42" rx="11" fill="rgba(255,255,255,0.96)"/>
    <text x="206" y="242" fill="#64748b" font-size="9.5" font-weight="700">🔋 БАТЕРЕЙ</text>
    <text id="svgBatPct" x="206" y="259" fill="#059669" font-size="12.5" font-weight="800">0% (+0A)</text>
  </g>
</svg>`;
