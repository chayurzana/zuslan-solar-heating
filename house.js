document.getElementById("houseBox").innerHTML = `
<svg viewBox="0 0 340 280" width="100%" style="border-radius:16px;">
  <defs>
    <linearGradient id="bgWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e2e8f0"/><stop offset="68%" stop-color="#f1f5f9"/><stop offset="100%" stop-color="#ffffff"/>
    </linearGradient>
    <linearGradient id="blueRoof" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1d4ed8"/>
    </linearGradient>
    <filter id="shd" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.16"/>
    </filter>
  </defs>

  <!-- Цэвэрхэн студийн дэвсгэр -->
  <rect width="340" height="280" fill="url(#bgWall)"/>
  <line x1="0" y1="185" x2="340" y2="185" stroke="#cbd5e1" stroke-width="1"/>

  <!-- 3D МАКЕТ СУУРЬ ХАВТАН (Картон/Модон тавцан) -->
  <g filter="url(#shd)">
    <polygon points="170,152 292,196 170,252 48,196" fill="#d97706"/>
    <polygon points="48,196 170,252 170,258 48,202" fill="#92400e"/>
    <polygon points="292,196 170,252 170,258 292,202" fill="#78350f"/>
  </g>

  <!-- БАЙШИНГИЙН СУУРИЙН ХҮРЭЭ -->
  <polygon points="88,182 170,218 170,226 88,190" fill="#92400e"/>
  <polygon points="252,182 170,218 170,226 252,190" fill="#78350f"/>

  <!-- БАЙШИНГИЙН ЗҮҮН УРД ХАНА (Үүдний хэсэг) -->
  <polygon points="92,118 131,82 170,146 170,218 92,184" fill="#c27838"/>
  <!-- Үүдний доторх дулаан гэрэлтэй хонгил -->
  <polygon points="118,144 146,156 146,207 118,195" fill="#fef08a"/>
  <polygon points="124,152 140,159 140,204 124,197" fill="#451a03"/>
  <!-- Үүдний шат (3 гишгүүр) -->
  <polygon points="104,200 138,215 124,225 90,210" fill="#d97706"/>
  <polygon points="90,210 124,225 124,230 90,215" fill="#92400e"/>
  <polygon points="96,195 130,210 120,217 86,202" fill="#e59a54"/>
  <!-- Үүдний жижиг саравч -->
  <polygon points="114,138 150,153 144,158 108,143" fill="#fef3c7"/>

  <!-- БАЙШИНГИЙН БАРУУН УРД ХАНА (Цонхтой хэсэг) -->
  <polygon points="170,146 248,116 248,184 170,218" fill="#b4692c"/>

  <!-- БАРУУН ХАНАНЫ 2 ЦОНХ (Халаалтын дулаан тусгалтай) -->
  <!-- Цонх 1 -->
  <polygon id="houseWindow" points="182,152 206,143 206,184 182,194" fill="#bae6fd" stroke="#ffffff" stroke-width="2"/>
  <line x1="194" y1="147" x2="194" y2="189" stroke="#475569" stroke-width="1.5"/>
  <line x1="182" y1="173" x2="206" y2="163" stroke="#475569" stroke-width="1.5"/>
  <polygon points="179,149 209,138 212,142 182,153" fill="#fef3c7"/>
  <!-- Цонх 2 -->
  <polygon points="218,138 240,129 240,169 218,179" fill="#fef08a" stroke="#ffffff" stroke-width="2"/>
  <line x1="229" y1="133" x2="229" y2="174" stroke="#475569" stroke-width="1.5"/>
  <line x1="218" y1="158" x2="240" y2="149" stroke="#475569" stroke-width="1.5"/>
  <polygon points="215,135 243,124 246,128 218,139" fill="#fef3c7"/>

  <!-- ХОЁР ТИЙШ НАЛУУ ЦЭНХЭР ДОЛГИОНТОЙ ДЭЭВЭР -->
  <!-- Зүүн налуу ирмэг -->
  <polygon points="82,118 131,74 135,78 86,122" fill="#1e40af"/>
  <!-- Баруун талын том цэнхэр дээвэр -->
  <polygon points="131,74 218,48 262,112 170,148" fill="url(#blueRoof)" stroke="#1e3a8a" stroke-width="1"/>
  <!-- Дээврийн долгион зурааснууд -->
  <g stroke="#60a5fa" stroke-width="0.9" opacity="0.55">
    <line x1="142" y1="71" x2="182" y2="143"/><line x1="153" y1="68" x2="194" y2="138"/>
    <line x1="164" y1="64" x2="206" y2="134"/><line x1="175" y1="61" x2="218" y2="129"/>
    <line x1="186" y1="58" x2="230" y2="124"/><line x1="197" y1="54" x2="242" y2="120"/>
    <line x1="208" y1="51" x2="253" y2="115"/>
  </g>
  <!-- Дээврийн нуруу -->
  <line x1="131" y1="74" x2="218" y2="48" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round"/>

  <!-- 1. НАРНЫ ПАНЕЛ (Цэнхэр дээвэр дээр суурилуулсан) -->
  <polygon points="184,62 206,55 220,76 198,84" fill="#0f172a" stroke="#ffffff" stroke-width="1.8"/>
  <line x1="195" y1="58" x2="209" y2="80" stroke="#38bdf8" stroke-width="0.8"/>
  <line x1="191" y1="73" x2="213" y2="65" stroke="#38bdf8" stroke-width="0.8"/>

  <!-- 2. ИНВЕРТЕР (Зүүн ханан дээр) -->
  <rect x="94" y="132" width="18" height="22" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.8" filter="url(#shd)"/>
  <circle cx="103" cy="138" r="2" fill="#10b981"/>

  <!-- 3. БАТЕРЕЙ (Инвертерийн доор суурь дээр) -->
  <rect x="92" y="164" width="22" height="26" rx="3" fill="#10b981" stroke="#047857" stroke-width="1.5" filter="url(#shd)"/>
  <rect x="96" y="168" width="14" height="5" rx="1" fill="#a7f3d0"/>

  <!-- ГҮЙДЛИЙН ЗӨВ УРСГАЛУУД -->
  <!-- Нар -> Инвертер (Дээвэр дагаж зүүн доош) -->
  <path id="linePv" d="M 192 75 L 131 95 L 103 132" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linejoin="round" class="flow-fwd"/>
  <!-- Инвертер <-> Батерей -->
  <path id="lineBat" d="M 103 154 L 103 164" stroke="#10b981" stroke-width="3" fill="none" class="flow-fwd"/>
  <!-- Инвертер -> Цонхтой дулаан өрөө (Цэнхэр урсгал) -->
  <g id="lineHeatGroup">
    <path id="lineHeat" d="M 112 143 L 154 158 L 154 188 L 180 178" stroke="#2563eb" stroke-width="3" fill="none" stroke-linejoin="round" class="flow-fwd"/>
    <polygon points="183,177 176,175 178,182" fill="#2563eb"/>
  </g>

  <!-- 4 МЭДЭЭЛЛИЙН КАРТ -->
  <g filter="url(#shd)">
    <rect x="8" y="44" width="126" height="38" rx="10" fill="rgba(255,255,255,0.96)"/>
    <text x="16" y="59" fill="#64748b" font-size="8.5" font-weight="700">⚡ ИНВЕРТЕР</text>
    <text id="svgOutW" x="16" y="74" fill="#0284c7" font-size="11.5" font-weight="800">0 W (0%)</text>
  </g>

  <g filter="url(#shd)">
    <rect x="204" y="8" width="128" height="38" rx="10" fill="rgba(255,255,255,0.96)"/>
    <text x="212" y="23" fill="#64748b" font-size="8.5" font-weight="700">☀️ НАРНЫ ПАНЕЛ</text>
    <text id="svgPvW" x="212" y="38" fill="#d97706" font-size="11.5" font-weight="800">0 W (0V)</text>
  </g>

  <g filter="url(#shd)">
    <rect x="8" y="232" width="128" height="40" rx="10" fill="rgba(255,255,255,0.96)"/>
    <text x="16" y="247" fill="#64748b" font-size="8.5" font-weight="700">🔋 БАТЕРЕЙ</text>
    <text id="svgBatPct" x="16" y="263" fill="#059669" font-size="11.5" font-weight="800">0% (+0A)</text>
  </g>

  <g filter="url(#shd)">
    <rect x="200" y="232" width="132" height="40" rx="10" fill="rgba(255,255,255,0.96)"/>
    <text x="208" y="247" fill="#64748b" font-size="8.5" font-weight="700">🔥 ӨРӨӨНИЙ ДУЛААН</text>
    <text id="svgRoomTemp" x="208" y="263" fill="#2563eb" font-size="11.5" font-weight="800">-- °C → -- °C</text>
  </g>
</svg>`;
