function buildChartSvg(seriesList, maxVal) {
  const w = 320, h = 130, pad = 14;
  let html = `<line x1="${pad}" y1="${h-pad}" x2="${w-pad}" y2="${h-pad}" stroke="#1e293b" stroke-width="1"/>`;
  seriesList.forEach(s => {
    if (!s.data.length) return;
    const pts = s.data.map((val, i) => {
      const x = pad + (i / Math.max(1, s.data.length - 1)) * (w - pad * 2);
      const y = (h - pad) - (Math.min(maxVal, Math.max(0, val)) / maxVal) * (h - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
    html += `<polyline fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/>`;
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
        <svg id="chartPower" viewBox="0 0 320 130" width="100%" style="background:#020617;border-radius:12px;margin-top:4px;"></svg>
        <label>🔋 Батерей (%) ба 🌡️ Өрөөний температур (°C)</label>
        <svg id="chartBatTemp" viewBox="0 0 320 130" width="100%" style="background:#020617;border-radius:12px;margin-top:4px;"></svg>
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
    const maxW = Math.max(4000, ...list.map(x => Math.max(x.pv_w, x.out_w)));
    document.getElementById("chartPower").innerHTML = buildChartSvg([
      { data: list.map(x => x.pv_w), color: "#facc15" },
      { data: list.map(x => x.out_w), color: "#fb923c" }
    ], maxW);
    document.getElementById("chartBatTemp").innerHTML = buildChartSvg([
      { data: list.map(x => x.bat), color: "#4ade80" },
      { data: list.map(x => x.temp * 3), color: "#f472b6" }
    ], 100);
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
