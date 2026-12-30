document.getElementById("houseBox").innerHTML = `
<svg viewBox="0 0 340 245" width="100%" style="border-radius:16px;">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#e0f2fe"/>
    </linearGradient>
    <filter id="shd" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.14"/>
    </filter>
  </defs>

  <!-- Тэнгэр ба Үүл -->
  <rect width="340" height="245" fill="url(#sky)"/>
  <ellipse cx="105" cy="36" rx="16" ry="7" fill="#ffffff" opacity="0.8"/>
  <ellipse cx="116" cy="34" rx="12" ry="8" fill="#ffffff" opacity="0.8"/>
  <ellipse cx="42" cy="74" rx="13" ry="6" fill="#ffffff" opacity="0.7"/>

  <!-- Алтлаг нар ба цацраг -->
  <circle cx="52" cy="38" r="22" fill="#fde047" opacity="0.5"/>
  <circle cx="52" cy="38" r="14" fill="#facc15"/>

  <!-- Ногоон зүлэг ба явган зам -->
  <rect x="0" y="188" width="340" height="57" fill="#65a30d"/>
  <polygon points="150,206 172,206 122,245 86,245" fill="#d6d3d1"/>

  <!-- Зүүн талын жижиг гараж / амбаар -->
  <polygon points="24,148 52,126 80,148" fill="#334155"/>
  <rect x="28" y="148" width="48" height="46" fill="#f1f5f9" stroke="#cbd5e1"/>
  <rect x="38" y="160" width="28" height="34" fill="#94a3b8"/>

  <!-- Бут ба моднууд -->
  <circle cx="20" cy="184" r="14" fill="#4d7c0f"/>
  <circle cx="84" cy="184" r="16" fill="#4d7c0f"/>
  <circle cx="96" cy="188" r="12" fill="#3f6212"/>
  <circle cx="305" cy="152" r="24" fill="#4d7c0f"/>
  <rect x="303" y="164" width="4" height="30" fill="#365314"/>

  <!-- Яндан -->
  <rect x="208" y="42" width="16" height="26" fill="#f8fafc" stroke="#94a3b8"/>
  <rect x="205" y="39" width="22" height="5" fill="#64748b"/>

  <!-- Үндсэн байшингийн хана ба суурь -->
  <polygon points="94,104 168,62 232,104 232,202 94,202" fill="#f8fafc"/>
  <polygon points="232,104 278,94 278,192 232,202" fill="#e2e8f0"/>
  <rect x="94" y="196" width="138" height="8" fill="#334155"/>
  <polygon points="232,196 278,186 278,194 232,204" fill="#1e293b"/>

  <!-- Дээвэр -->
  <polygon points="84,108 168,56 238,108 228,113 168,68 94,113" fill="#1e293b"/>
  <polygon points="168,56 244,46 286,96 238,108" fill="#334155"/>

  <!-- Дээвэр дээрх 8 нүдтэй хөх нарны панел -->
  <polygon points="118,95 172,63 226,95 172,112" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.5"/>
  <line x1="145" y1="79" x2="199" y2="103" stroke="#93c5fd" stroke-width="1"/>
  <line x1="145" y1="103" x2="199" y2="79" stroke="#93c5fd" stroke-width="1"/>

  <!-- Бор хаалга ба шат -->
  <rect x="148" y="142" width="24" height="54" fill="#92400e" stroke="#78350f" stroke-width="1.5"/>
  <rect x="154" y="150" width="12" height="16" fill="#64748b"/>
  <rect x="144" y="196" width="32" height="6" fill="#cbd5e1"/>

  <!-- Дулаан цонхнууд (Халаалт асахад шар гэрэлтэнэ) -->
  <rect id="houseWindow" x="108" y="142" width="30" height="32" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
  <line x1="123" y1="142" x2="123" y2="174" stroke="#475569" stroke-width="1.5"/>
  <rect x="180" y="142" width="14" height="26" fill="#64748b" stroke="#475569" stroke-width="1.5"/>
  <rect x="246" y="102" width="16" height="22" fill="#64748b" stroke="#475569" stroke-width="1.5"/>

  <!-- Ханан дээрх цагаан Инвертер -->
  <rect x="202" y="138" width="20" height="28" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.5" filter="url(#shd)"/>
  <circle cx="212" cy="146" r="2.5" fill="#10b981"/>

  <!-- Хажуугийн ногоон Литиум Батерей -->
  <rect x="240" y="152" width="28" height="40" rx="4" fill="#10b981" stroke="#047857" stroke-width="1.5" filter="url(#shd)"/>
  <rect x="245" y="158" width="18" height="8" rx="2" fill="#a7f3d0"/>

  <!-- Амьд хөдөлгөөнт урсгалын шугамууд -->
  <path id="linePv" d="M 172 104 L 212 138" stroke="#f59e0b" stroke-width="3.5" fill="none" class="flow-fwd"/>
  <path id="lineBat" d="M 222 156 L 240 168" stroke="#10b981" stroke-width="3.5" fill="none" class="flow-fwd"/>
  <path id="lineHeat" d="M 202 154 L 138 158" stroke="#ef4444" stroke-width="3.5" fill="none" class="flow-fwd"/>

  <!-- 4 мэдээллийн шошго -->
  <g filter="url(#shd)">
    <rect x="198" y="8" width="132" height="42" rx="11" fill="rgba(255,255,255,0.95)"/>
    <text x="208" y="24" fill="#64748b" font-size="9.5" font-weight="700">☀️ НАРНЫ ПАНЕЛ</text>
    <text id="svgPvW" x="208" y="41" fill="#0f172a" font-size="12.5" font-weight="800">0 W (0V)</text>
  </g>
  <g filter="url(#shd)">
    <rect x="10" y="82" width="124" height="42" rx="11" fill="rgba(255,255,255,0.95)"/>
    <text x="20" y="98" fill="#64748b" font-size="9.5" font-weight="700">🔋 БАТЕРЕЙ</text>
    <text id="svgBatPct" x="20" y="115" fill="#059669" font-size="12.5" font-weight="800">0% (+0A)</text>
  </g>
  <g filter="url(#shd)">
    <rect x="10" y="196" width="136" height="42" rx="11" fill="rgba(255,255,255,0.95)"/>
    <text x="20" y="212" fill="#64748b" font-size="9.5" font-weight="700">⚡ ИНВЕРТЕР ГАРАЛТ</text>
    <text id="svgOutW" x="20" y="229" fill="#0284c7" font-size="12.5" font-weight="800">0 W (0%)</text>
  </g>
  <g filter="url(#shd)">
    <rect x="198" y="196" width="132" height="42" rx="11" fill="rgba(255,255,255,0.95)"/>
    <text x="208" y="212" fill="#64748b" font-size="9.5" font-weight="700">🔥 ӨРӨӨНИЙ ДУЛААН</text>
    <text id="svgRoomTemp" x="208" y="229" fill="#db2777" font-size="12.5" font-weight="800">-- °C → -- °C</text>
  </g>
</svg>`;
