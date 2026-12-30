document.getElementById("houseBox").innerHTML = `
<svg viewBox="0 0 340 325" width="100%" style="background:linear-gradient(180deg, #dbeafe 0%, #f0fdf4 65%, #f8fafc 100%); border-radius:16px;">
  <defs>
    <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.12" />
    </filter>
  </defs>
  <polygon points="175,205 310,255 175,305 40,255" fill="#bbf7d0" stroke="#86efac" stroke-width="1.5" />
  <polygon points="40,255 175,305 175,313 40,263" fill="#4ade80" />
  <polygon points="310,255 175,305 175,313 310,263" fill="#22c55e" />
  <polygon points="88,215 175,253 175,263 88,225" fill="#64748b" />
  <polygon points="262,215 175,253 175,263 262,225" fill="#475569" />
  <polygon points="90,148 175,186 175,253 90,215" fill="#e2e8f0" />
  <polygon points="260,148 175,186 175,253 260,215" fill="#f8fafc" />
  <polygon points="205,112 218,106 218,132 205,138" fill="#475569" />
  <polygon points="195,107 205,112 205,138 195,133" fill="#334155" />
  <polygon points="195,107 208,101 218,106 205,112" fill="#94a3b8" />
  <polygon points="76,148 175,98 274,148 175,190" fill="#1e293b" />
  <polygon points="76,148 175,190 175,196 76,154" fill="#0f172a" />
  <polygon points="274,148 175,190 175,196 274,154" fill="#334155" />
  <polygon points="104,141 171,108 202,123 135,156" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.2" />
  <polygon points="142,160 209,127 240,142 173,175" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.2" />
  <polygon points="186,204 206,195 206,238 186,247" fill="#78350f" stroke="#ffffff" stroke-width="1.2" />
  <polygon points="184,248 208,237 216,241 192,252" fill="#94a3b8" />
  <polygon id="houseWindow" points="222,182 250,170 250,202 222,214" fill="#94a3b8" stroke="#ffffff" stroke-width="2" />
  <line x1="236" y1="176" x2="236" y2="208" stroke="#ffffff" stroke-width="1.2" />
  <line x1="222" y1="198" x2="250" y2="186" stroke="#ffffff" stroke-width="1.2" />
  <rect x="144" y="188" width="20" height="26" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.5" />
  <circle cx="154" cy="196" r="2.5" fill="#10b981" />
  <polygon points="98,192 118,201 118,236 98,227" fill="#059669" />
  <polygon points="118,201 128,196 128,231 118,236" fill="#047857" />
  <polygon points="98,192 108,187 128,196 118,201" fill="#34d399" />
  <path id="linePv" d="M 154 155 L 154 188" stroke="#f59e0b" stroke-width="3.5" fill="none" class="flow-fwd" />
  <path id="lineBat" d="M 144 205 L 123 212" stroke="#10b981" stroke-width="3.5" fill="none" class="flow-fwd" />
  <path id="lineHeat" d="M 164 204 L 222 198" stroke="#ef4444" stroke-width="3.5" fill="none" class="flow-fwd" />
  <g filter="url(#softShadow)">
    <rect x="188" y="16" width="138" height="46" rx="12" fill="#ffffff" />
    <text x="200" y="34" fill="#64748b" font-size="10" font-weight="700">☀️ НАРНЫ ПАНЕЛ</text>
    <text id="svgPvW" x="200" y="52" fill="#0f172a" font-size="13" font-weight="800">0 W (0V)</text>
  </g>
  <g filter="url(#softShadow)">
    <rect x="14" y="46" width="134" height="46" rx="12" fill="#ffffff" />
    <text x="26" y="64" fill="#64748b" font-size="10" font-weight="700">🔋 БАТЕРЕЙ</text>
    <text id="svgBatPct" x="26" y="82" fill="#059669" font-size="13" font-weight="800">0% (+0A)</text>
  </g>
  <g filter="url(#softShadow)">
    <rect x="14" y="256" width="142" height="48" rx="12" fill="#ffffff" />
    <text x="26" y="274" fill="#64748b" font-size="10" font-weight="700">⚡ ИНВЕРТЕР ГАРАЛТ</text>
    <text id="svgOutW" x="26" y="293" fill="#0284c7" font-size="13" font-weight="800">0 W (0%)</text>
  </g>
  <g filter="url(#softShadow)">
    <rect x="190" y="256" width="136" height="48" rx="12" fill="#ffffff" />
    <text x="202" y="274" fill="#64748b" font-size="10" font-weight="700">🔥 ӨРӨӨНИЙ ДУЛААН</text>
    <text id="svgRoomTemp" x="202" y="293" fill="#db2777" font-size="13" font-weight="800">-- °C → -- °C</text>
  </g>
</svg>`;
