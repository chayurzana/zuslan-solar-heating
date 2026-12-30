document.getElementById("houseBox").innerHTML = `
<svg viewBox="0 0 340 330" width="100%" style="border-radius:16px;">
  <defs>
    <linearGradient id="skyBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e0f2fe"/><stop offset="60%" stop-color="#f0fdf4"/><stop offset="100%" stop-color="#f8fafc"/>
    </linearGradient>
    <linearGradient id="roofGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="pvGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
    <filter id="shd" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.12"/>
    </filter>
  </defs>

  <rect width="340" height="330" fill="url(#skyBg)" rx="16"/>
  <circle cx="48" cy="42" r="22" fill="#fde047" opacity="0.45"/>
  <circle cx="48" cy="42" r="14" fill="#facc15"/>

  <!-- Ногоон зүлэг тавцан -->
  <polygon points="175,202 315,254 175,306 35,254" fill="#bbf7d0" stroke="#86efac" stroke-width="1.5"/>
  <polygon points="35,254 175,306 175,315 35,263" fill="#4ade80"/>
  <polygon points="315,254 175,306 175,315 315,263" fill="#22c55e"/>

  <!-- Гацуур моднууд -->
  <polygon points="62,195 50,222 74,222" fill="#15803d"/>
  <polygon points="62,180 52,202 72,202" fill="#16a34a"/>
  <rect x="60" y="222" width="4" height="8" fill="#78350f"/>

  <polygon points="286,202 275,226 297,226" fill="#15803d"/>
  <polygon points="286,188 277,208 295,208" fill="#16a34a"/>
  <rect x="284" y="226" width="4" height="7" fill="#78350f"/>

  <!-- Байшингийн суурь ба хана -->
  <polygon points="88,215 175,253 175,262 88,224" fill="#64748b"/>
  <polygon points="262,215 175,253 175,262 262,224" fill="#475569"/>
  <polygon points="90,148 175,186 175,253 90,215" fill="#e2e8f0"/>
  <polygon points="260,148 175,186 175,253 260,215" fill="#ffffff"/>

  <!-- Яндан -->
  <polygon points="205,110 218,104 218,130 205,136" fill="#475569"/>
  <polygon points="195,105 205,110 205,136 195,131" fill="#334155"/>
  <polygon points="195,105 208,99 218,104 205,110" fill="#94a3b8"/>

  <!-- 3D Дээвэр -->
  <polygon points="74,148 175,96 276,148 175,191" fill="url(#roofGrad)"/>
  <polygon points="74,148 175,191 175,197 74,154" fill="#0f172a"/>
  <polygon points="276,148 175,191 175,197 276,154" fill="#334155"/>

  <!-- Нарны панел 2 хэсэг -->
  <polygon points="103,140 171,106 203,122 135,156" fill="url(#pvGrad)" stroke="#93c5fd" stroke-width="1.2"/>
  <polygon points="142,160 210,126 242,142 174,176" fill="url(#pvGrad)" stroke="#93c5fd" stroke-width="1.2"/>
  <line x1="137" y1="123" x2="169" y2="139" stroke="#60a5fa" stroke-width="0.8"/>
  <line x1="176" y1="143" x2="208" y2="159" stroke="#60a5fa" stroke-width="0.8"/>

  <!-- Хаалга ба шат -->
  <polygon points="186,204 206,195 206,238 186,247" fill="#92400e" stroke="#ffffff" stroke-width="1.2"/>
  <polygon points="184,248 208,237 216,241 192,252" fill="#94a3b8"/>

  <!-- Дулаан цонх -->
  <polygon id="houseWindow" points="222,182 250,170 250,202 222,214" fill="#94a3b8" stroke="#ffffff" stroke-width="2"/>
  <line x1="236" y1="176" x2="236" y2="208" stroke="#ffffff" stroke-width="1.2"/>
  <line x1="222" y1="198" x2="250" y2="186" stroke="#ffffff" stroke-width="1.2"/>

  <!-- Инвертер ба Батерей -->
  <rect x="144" y="188" width="20" height="26" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5" filter="url(#shd)"/>
  <circle cx="154" cy="196" r="2.5" fill="#10b981"/>
  <polygon points="98,192 118,201 118,236 98,227" fill="#10b981"/>
  <polygon points="118,201 128,196 128,231 118,236" fill="#059669"/>
  <polygon points="98,192 108,187 128,196 118,201" fill="#6ee7b7"/>

  <!-- Урсгалын шугам -->
  <path id="linePv" d="M 154 156 L 154 188" stroke="#f59e0b" stroke-width="3.5" fill="none" class="flow-fwd"/>
  <path id="lineBat" d="M 144 205 L 123 212" stroke="#10b981" stroke-width="3.5" fill="none" class="flow-fwd"/>
  <path id="lineHeat" d="M 164 204 L 222 198" stroke="#ef4444" stroke-width="3.5" fill="none" class="flow-fwd"/>

  <!-- 4 мэдээллийн карт -->
  <g filter="url(#shd)">
    <rect x="188" y="14" width="138" height="46" rx="12" fill="#ffffff"/>
    <text x="200" y="32" fill="#64748b" font-size="10" font-weight="700">☀️ НАРНЫ ПАНЕЛ</text>
    <text id="svgPvW" x="200" y="50" fill="#0f172a" font-size="13" font-weight="800">0 W (0V)</text>
  </g>
  <g filter="url(#shd)">
    <rect x="14" y="68" width="134" height="46" rx="12" fill="#ffffff"/>
    <text x="26" y="86" fill="#64748b" font-size="10" font-weight="700">🔋 БАТЕРЕЙ</text>
    <text id="svgBatPct" x="26" y="104" fill="#059669" font-size="13" font-weight="800">0% (+0A)</text>
  </g>
  <g filter="url(#shd)">
    <rect x="14" y="264" width="142" height="48" rx="12" fill="#ffffff"/>
    <text x="26" y="282" fill="#64748b" font-size="10" font-weight="700">⚡ ИНВЕРТЕР ГАРАЛТ</text>
    <text id="svgOutW" x="26" y="301" fill="#0284c7" font-size="13" font-weight="800">0 W (0%)</text>
  </g>
  <g filter="url(#shd)">
    <rect x="190" y="264" width="136" height="48" rx="12" fill="#ffffff"/>
    <text x="202" y="282" fill="#64748b" font-size="10" font-weight="700">🔥 ӨРӨӨНИЙ ДУЛААН</text>
    <text id="svgRoomTemp" x="202" y="301" fill="#db2777" font-size="13" font-weight="800">-- °C → -- °C</text>
  </g>
</svg>`;
