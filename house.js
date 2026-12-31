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

  <!-- 3D МАКЕТ СУУРЬ ХАВТАН -->
  <g filter="url(#shd)">
    <polygon points="170,152 294,196 170,252 46,196" fill="#d97706"/>
    <polygon points="46,196 170,252 170,258 46,202" fill="#92400e"/>
    <polygon points="294,196 170,252 170,258 294,202" fill="#78350f"/>
  </g>

  <!-- БАЙШИНГИЙН СУУРИЙН ХҮРЭЭ -->
  <polygon points="86,182 170,218 170,226 86,190" fill="#92400e"/>
  <polygon points="254,182 170,218 170,226 254,190" fill="#78350f"/>

  <!-- БАЙШИНГИЙН ЗҮҮН УРД ХАНА (Техник ба Үүд) -->
  <polygon points="90,114 131,80 170,146 170,218 90,184" fill="#c27838"/>
  <!-- Үүдний хэсэг -->
  <polygon points="124,148 150,159 150,209 124,198" fill="#fef08a"/>
  <polygon points="129,155 145,162 145,206 129,199" fill="#451a03"/>
  <!-- Үүдний шат -->
  <polygon points="112,202 144,216 130,225 98,211" fill="#d97706"/>
  <polygon points="98,211 130,225 130,230 98,216" fill="#92400e"/>
  <!-- Үүдний саравч -->
  <polygon points="120,142 154,156 148,161 114,147" fill="#fef3c7"/>
  
  <!-- ЖИЖИГ ХЭРЭГЛЭЭНИЙ ДҮРС (Үүдний гэрэл / Wi-Fi / Дотоод ачаалал) -->
  <circle id="auxGlow" cx="137" cy="153" r="7" fill="#fde047" opacity="0.45"/>
  <circle id="auxBulb" cx="137" cy="153" r="3.2" fill="#facc15" stroke="#ffffff" stroke-width="1"/>

  <!-- БАЙШИНГИЙН БАРУУН УРД ХАНА (Халаалттай өрөө) -->
  <polygon points="170,146 250,116 250,184 170,218" fill="#b4692c"/>

  <!-- БАРУУН ХАНАНЫ 2 ЦОНХ -->
  <polygon id="houseWindow" points="182,146 206,137 206,174 182,184" fill="#bae6fd" stroke="#ffffff" stroke-width="2"/>
  <line x1="194" y1="141" x2="194" y2="179" stroke="#475569" stroke-width="1.5"/>
  <line x1="182" y1="165" x2="206" y2="155" stroke="#475569" stroke-width="1.5"/>
  <polygon points="179,143 209,132 212,136 182,147" fill="#fef3c7"/>

  <polygon points="218,132 240,123 240,160 218,170" fill="#fef08a" stroke="#ffffff" stroke-width="2"/>
  <line x1="229" y1="127" x2="229" y2="165" stroke="#475569" stroke-width="1.5"/>
  <line x1="218" y1="151" x2="240" y2="142" stroke="#475569" stroke-width="1.5"/>
  <polygon points="215,129 243,118 246,122 218,133" fill="#fef3c7"/>

  <!-- ШАЛНЫ ХАЛААЛТЫН ДҮРСЛЭЛ (Ажиллах үед улаан болно) -->
  <polygon points="176,190 244,163 244,179 176,207" fill="#1e293b" opacity="0.35"/>
  <polyline id="heatCoil" points="181,197 187,188 193,192 199,183 205,187 211,178 217,182 223,173 229,177 235,168 240,171" fill="none" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <g id="heatWaves" stroke="#ef4444" stroke-width="1.6" fill="none" opacity="0.9" stroke-linecap="round" style="display:none;">
    <path d="M 192 182 Q 190 177 192 172"/>
    <path d="M 212 174 Q 210 169 212 164"/>
    <path d="M 230 166 Q 228 161 230 156"/>
  </g>

  <!-- ХОЁР ТИЙШ НАЛУУ ЦЭНХЭР ДЭЭВЭР -->
  <polygon points="82,116 131,74 135,78 86,120" fill="#1e40af"/>
  <polygon points="131,74 218,48 262,112 170,148" fill="url(#blueRoof)" stroke="#1e3a8a" stroke-width="1"/>
  <g stroke="#60a5fa" stroke-width="0.9" opacity="0.55">
    <line x1="142" y1="71" x2="182" y2="143"/><line x1="153" y1="68" x2="194" y2="138"/>
    <line x1="164" y1="64" x2="206" y2="134"/><line x1="175" y1="61" x2="218" y2="129"/>
    <line x1="186" y1="58" x2="230" y2="124"/><line x1="197" y1="54" x2="242" y2="120"/>
    <line x1="208" y1="51" x2="253" y2="115"/>
  </g>
  <line x1="131" y1="74" x2="218" y2="48" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round"/>

  <!-- 1. НАРНЫ ПАНЕЛ -->
  <polygon points="184,62 206,55 220,76 198,84" fill="#0f172a" stroke="#ffffff" stroke-width="1.8"/>
  <line x1="195" y1="58" x2="209" y2="80" stroke="#38bdf8" stroke-width="0.8"/>
  <line x1="191" y1="73" x2="213" y2="65" stroke="#38bdf8" stroke-width="0.8"/>

  <!-- 2. ИНВЕРТЕР -->
  <rect x="94" y="116" width="19" height="22" rx="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.8" filter="url(#shd)"/>
  <circle cx="103.5" cy="122" r="2" fill="#10b981"/>

  <!-- 3. БАТЕРЕЙ -->
  <rect x="92" y="160" width="23" height="27" rx="3" fill="#10b981" stroke="#047857" stroke-width="1.5" filter="url(#shd)"/>
  <rect x="96.5" y="164" width="14" height="5" rx="1" fill="#a7f3d0"/>

  <!-- БҮХ КАБЕЛИЙН ХОЛБОЛТУУД (Бүдэг суурьтай) -->
  <!-- 1. Нар -> Инвертер -->
  <path d="M 192 75 L 131 94 L 103.5 116" stroke="#334155" stroke-width="2.4" fill="none" stroke-linejoin="round" opacity="0.4"/>
  <path id="linePv" d="M 192 75 L 131 94 L 103.5 116" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linejoin="round" class="flow-fwd"/>
  
  <!-- 2. Инвертер <-> Батерей -->
  <path d="M 103.5 138 L 103.5 160" stroke="#334155" stroke-width="2.6" fill="none" opacity="0.4"/>
  <path id="lineBat" d="M 103.5 138 L 103.5 160" stroke="#10b981" stroke-width="3.2" fill="none" class="flow-fwd"/>

  <!-- 3. Инвертер -> Жижиг хэрэглээ (Үүдний гэрэл / Дотоод ачаалал) -->
  <path d="M 113 122 L 137 132 L 137 148" stroke="#334155" stroke-width="2" fill="none" stroke-linejoin="round" opacity="0.4"/>
  <path id="lineAux" d="M 113 122 L 137 132 L 137 148" stroke="#0ea5e9" stroke-width="2.4" fill="none" stroke-linejoin="round" class="flow-fwd"/>
  
  <!-- 4. Инвертер -> Шалны халаалт -->
  <path d="M 113 132 L 160 152 L 160 202 L 177 195" stroke="#334155" stroke-width="2.4" fill="none" stroke-linejoin="round" opacity="0.45"/>
  <polygon points="180,194 173,192 175,199" fill="#334155" opacity="0.45"/>
  <g id="lineHeatGroup">
    <path id="lineHeat" d="M 113 132 L 160 152 L 160 202 L 177 195" stroke="#2563eb" stroke-width="3.2" fill="none" stroke-linejoin="round" class="flow-fwd"/>
    <polygon points="180,194 173,192 175,199" fill="#2563eb"/>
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
