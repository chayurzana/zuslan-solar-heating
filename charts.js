function buildChartSvg(seriesList, maxVal, times, unit) {
  const w = 320, h = 150, padL = 36, padR = 14, padT = 16, padB = 22;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  let html = `
    <line x1="${padL}" y1="${padT}" x2="${w - padR}" y2="${padT}" stroke="#1e293b" stroke-dasharray="3 3" />
    <line x1="${padL}" y1="${padT + plotH / 2}" x2="${w - padR}" y2="${padT + plotH / 2}" stroke="#1e293b" stroke-dasharray="3 3" />
    <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#334155" stroke-width="1" />
    <text x="${padL - 4}" y="${padT + 4}" fill="#64748b" font-size="9" text-anchor="end">${Math.round(maxVal)}${unit}</text>
    <text x="${padL - 4}" y="${padT + plotH / 2 + 3}" fill="#64748b" font-size="9" text-anchor="end">${Math.round(maxVal / 2)}</text>
    <text x="${padL - 4}" y="${h - padB}" fill="#64748b" font-size="9" text-anchor="end">0</text>
  `;

  if (times && times.length > 0) {
    const tFirst = times[0];
    const tMid = times[Math.floor(times.length / 2)];
    const tLast = times[times.length - 1];
    html += `<text x="${padL}" y="${h - 6}" fill="#94a3b8" font-size="9" text-anchor="start">${tFirst}</text>`;
    if (times.length > 2) {
      html += `<text x="${padL + plotW / 2}" y="${h - 6}" fill="#94a3b8" font-size="9" text-anchor="middle">${tMid}</text>`;
    }
    if (times.length > 1) {
      html += `<text x="${w - padR}" y="${h - 6}" fill="#94a3b8" font-size="9" text-anchor="end">${tLast}</text>`;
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

    // Эхний ба сүүлийн цэг дээр тоон утга бичих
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
  document.getElementById("page1").style.display = "none";
  document.getElementById("page2").style.display = "none";
  const p3 = document.getElementById("page3");
  p3.style.display = "block";
  p3.innerHTML = `<div class="card"><p style="text-align:center;color:#94a3b8;">Уншиж байна...</p></div>`;

  try {
    const stRes = await ghFetch("/contents/status.json?t=" + Date.now());
    const st = stRes.ok ? JSON.parse(decodeURIComponent(escape(atob((await stRes.json()).content)))) : {};

    p3.innerHTML = `
      <div class="card">
        <h1><span>📈 График & Нэгтгэл</span><button class="refresh-btn" onclick="switchTab(2)">← Буцах</button></h1>
        <div class="grid3">
          <div class="stat"><div class="stat-val">${st.daily_kwh ?? 0}</div><div class="stat-lbl">Өнөөдөр (kWh)</div></div>
          <div class="stat"><div class="stat-val chg">${st.monthly_kwh ?? 0}</div><div class="stat-lbl">Энэ сар (kWh)</div></div>
          <div class="stat"><div class="stat-val out">${st.total_kwh ?? 0}</div><div class="stat-lbl">Нийт (kWh)</div></div>
        </div>
        <label>☀️ Нарны чадал (Шар) ба 🔥 Хэрэглээ (Улбар) — W</label>
        <svg id="chartPower" viewBox="0 0 320 150" width="100%" style="background:#020617;border-radius:12px;margin-top:4px;"></svg>
        <label>🔋 Батерей (%) ба 🌡️ Өрөөний температур (°C)</label>
        <svg id="chartBatTemp" viewBox="0 0 320 150" width="100%" style="background:#020617;border-radius:12px;margin-top:4px;"></svg>
      </div>
      <div class="card">
        <h1>📋 Сүүлийн хэмжилтийн хүснэгт</h1>
        <table style="width:100%;border-collapse:collapse;font-size:12px;text-align:center;">
          <thead><tr style="color:#94a3b8;border-bottom:1px solid #334155;">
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
      { data: list.map(x => x.pv_w), color: "#facc15", lblUnit: "W" },
      { data: list.map(x => x.out_w), color: "#fb923c", lblUnit: "W" }
    ], maxW, times, "");

    document.getElementById("chartBatTemp").innerHTML = buildChartSvg([
      { data: list.map(x => x.bat), color: "#4ade80", scale: 1, lblUnit: "%" },
      { data: list.map(x => x.temp), color: "#f472b6", scale: 3, lblUnit: "°C" }
    ], 100, times, "%");

    document.getElementById("histTableBody").innerHTML = list.slice().reverse().slice(0, 25).map(r => `
      <tr style="border-bottom:1px solid #1e293b;">
        <td style="padding:6px 2px;color:#94a3b8;">${r.t}</td>
        <td style="color:#facc15;font-weight:700;">${r.pv_w}W</td>
        <td style="color:#fb923c;">${r.out_w}W</td>
        <td style="color:#4ade80;">${r.bat}%</td>
        <td style="color:#f472b6;">${r.temp}°C</td>
        <td>${r.on ? "🟢" : "⚪"}</td>
      </tr>`).join("");
  } catch (e) { p3.innerHTML = `<div class="card">Алдаа: ${e.message}</div>`; }
}
