function buildChartSvg(seriesList, maxVal, times, unit) {
  const w = 320, h = 150, padL = 36, padR = 14, padT = 16, padB = 22;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  let html = `
    <line x1="${padL}" y1="${padT}" x2="${w - padR}" y2="${padT}" stroke="#e2e8f0" stroke-dasharray="3 3" />
    <line x1="${padL}" y1="${padT + plotH / 2}" x2="${w - padR}" y2="${padT + plotH / 2}" stroke="#e2e8f0" stroke-dasharray="3 3" />
    <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#cbd5e1" stroke-width="1" />
    <text x="${padL - 4}" y="${padT + 4}" fill="#64748b" font-size="9" text-anchor="end">${Math.round(maxVal)}${unit}</text>
    <text x="${padL - 4}" y="${padT + plotH / 2 + 3}" fill="#64748b" font-size="9" text-anchor="end">${Math.round(maxVal / 2)}</text>
    <text x="${padL - 4}" y="${h - padB}" fill="#64748b" font-size="9" text-anchor="end">0</text>
  `;

  if (times && times.length > 0) {
    const tFirst = times[0];
    const tMid = times[Math.floor(times.length / 2)];
    const tLast = times[times.length - 1];
    html += `<text x="${padL}" y="${h - 6}" fill="#64748b" font-size="9" text-anchor="start">${tFirst}</text>`;
    if (times.length > 2) {
      html += `<text x="${padL + plotW / 2}" y="${h - 6}" fill="#64748b" font-size="9" text-anchor="middle">${tMid}</text>`;
    }
    if (times.length > 1) {
      html += `<text x="${w - padR}" y="${h - 6}" fill="#64748b" font-size="9" text-anchor="end">${tLast}</text>`;
    }
  }

  seriesList.forEach(s => {
    if (!s.data.length) return;
    const coords = s.data.map((val, i) => {
      const scaled = val * (s.scale || 1);
      const x = padL + (i / Math.max(1, s.data.length - 1)) * plotW;
      const y = (h - padB) - (Math.min(maxVal, Math.max(0, scaled)) / maxVal) * plotH;
      return { x, y, raw: val };
    });

    const pts = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    html += `<polyline fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/>`;

    const last = coords[coords.length - 1];
    html += `<circle cx="${last.x.toFixed(1)}" cy="${last.y.toFixed(1)}" r="3.5" fill="${s.color}" />`;
    html += `<text x="${(last.x - 4).toFixed(1)}" y="${Math.max(padT + 8, last.y - 6).toFixed(1)}" fill="${s.color}" font-size="10" font-weight="bold" text-anchor="end">${last.raw}${s.lblUnit || ""}</text>`;

    if (coords.length > 1) {
      const first = coords[0];
      html += `<circle cx="${first.x.toFixed(1)}" cy="${first.y.toFixed(1)}" r="2.5" fill="${s.color}" />`;
      html += `<text x="${(first.x + 4).toFixed(1)}" y="${Math.max(padT + 8, first.y - 6).toFixed(1)}" fill="${s.color}" font-size="9" text-anchor="start">${first.raw}${s.lblUnit || ""}</text>`;
    }
  });

  return html;
}

async function openPage3() {
  switchTab(3);
  const p3 = document.getElementById("page3");
  p3.innerHTML = `<div class="card"><p style="text-align:center;color:#64748b;">График уншиж байна...</p></div>`;

  try {
    const stRes = await ghFetch("/contents/status.json?t=" + Date.now());
    const st = stRes.ok ? JSON.parse(decodeURIComponent(escape(atob((await stRes.json()).content)))) : {};

    p3.innerHTML = `
      <div class="grid2">
        <div class="kpi"><div class="kpi-icon ic-blue">☀️</div><div><div class="kpi-val">${st.daily_kwh ?? 0} <span>kWh</span></div><div class="kpi-lbl">Өнөөдөр</div></div></div>
        <div class="kpi"><div class="kpi-icon ic-green">📅</div><div><div class="kpi-val">${st.monthly_kwh ?? 0} <span>kWh</span></div><div class="kpi-lbl">Энэ сар</div></div></div>
      </div>

      <div class="card">
        <div class="card-title"><span>☀️ Нар (Шар) ба ⚡ Хэрэглээ (Цэнхэр)</span><span style="font-size:11px;color:#64748b;">Нийт: ${st.total_kwh ?? 0} kWh</span></div>
        <svg id="chartPower" viewBox="0 0 320 150" width="100%" style="background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;"></svg>

        <div class="card-title" style="margin-top:14px;"><span>🔋 Батерей (%) ба 🌡️ Өрөө (°C)</span></div>
        <svg id="chartBatTemp" viewBox="0 0 320 150" width="100%" style="background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;"></svg>
      </div>

      <div class="card">
        <div class="card-title">📋 Сүүлийн хэмжилтийн хүснэгт</div>
        <table style="width:100%;border-collapse:collapse;font-size:12px;text-align:center;">
          <thead><tr style="color:#64748b;border-bottom:1px solid #e2e8f0;">
            <th style="padding:6px 2px;">Цаг</th><th>Нар</th><th>Гаралт</th><th>Бат</th><th>Өрөө</th><th>Төлөв</th>
          </tr></thead>
          <tbody id="histTableBody"></tbody>
        </table>
      </div>`;

    const hRes = await ghFetch("/contents/history.json?t=" + Date.now());
    if (!hRes.ok) {
      document.getElementById("histTableBody").innerHTML = `<tr><td colspan="6" style="padding:12px;">Түүх хараахан үүсээгүй байна.</td></tr>`;
      return;
    }
    const list = JSON.parse(decodeURIComponent(escape(atob((await hRes.json()).content))));
    const times = list.map(x => x.t);
    const maxW = Math.max(4000, ...list.map(x => Math.max(x.pv_w, x.out_w)));

    document.getElementById("chartPower").innerHTML = buildChartSvg([
      { data: list.map(x => x.pv_w), color: "#d97706", lblUnit: "W" },
      { data: list.map(x => x.out_w), color: "#2563eb", lblUnit: "W" }
    ], maxW, times, "");

    document.getElementById("chartBatTemp").innerHTML = buildChartSvg([
      { data: list.map(x => x.bat), color: "#16a34a", scale: 1, lblUnit: "%" },
      { data: list.map(x => x.temp), color: "#db2777", scale: 3, lblUnit: "°C" }
    ], 100, times, "%");

    document.getElementById("histTableBody").innerHTML = list.slice().reverse().slice(0, 25).map(r => `
      <tr style="border-bottom:1px solid #f1f5f9;">
        <td style="padding:6px 2px;color:#64748b;">${r.t}</td>
        <td style="color:#d97706;font-weight:700;">${r.pv_w}W</td>
        <td style="color:#2563eb;font-weight:700;">${r.out_w}W</td>
        <td style="color:#16a34a;font-weight:700;">${r.bat}%</td>
        <td style="color:#db2777;font-weight:700;">${r.temp}°C</td>
        <td>${r.on ? "🟢" : "⚪"}</td>
      </tr>`).join("");
  } catch (e) { p3.innerHTML = `<div class="card">Алдаа: ${e.message}</div>`; }
}
