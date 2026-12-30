const OWNER = "chayurzana";
const REPO = "zuslan-solar-heating";
const API = ["https", "://", "api", ".", "github", ".", "com", "/repos/", OWNER, "/", REPO].join("");

function switchTab(n) {
  document.getElementById("page1").style.display = n === 1 ? "block" : "none";
  document.getElementById("page2").style.display = n === 2 ? "block" : "none";
  document.getElementById("tab1Btn").className = "tab-btn" + (n === 1 ? " active" : "");
  document.getElementById("tab2Btn").className = "tab-btn" + (n === 2 ? " active" : "");
}

function getToken() { return localStorage.getItem("gh_token") || ""; }
function updateTokenUI() {
  const hasToken = !!getToken();
  document.getElementById("tokenCard").style.display = hasToken ? "none" : "block";
  document.getElementById("showTokenBtn").style.display = hasToken ? "block" : "none";
}
function toggleTokenCard() {
  const card = document.getElementById("tokenCard");
  card.style.display = card.style.display === "none" ? "block" : "none";
}
function saveToken() {
  const val = document.getElementById("ghToken").value.trim();
  if (!val) return;
  localStorage.setItem("gh_token", val);
  updateTokenUI();
  alert("Түлхүүр хадгалагдлаа!");
  loadAll();
}

async function ghFetch(path, opts = {}) {
  const headers = { "Accept": "application/vnd.github+json" };
  if (getToken()) headers["Authorization"] = "Bearer " + getToken();
  return fetch(API + path, { ...opts, headers: { ...headers, ...(opts.headers || {}) } });
}

async function manualRefresh() {
  document.getElementById("refBtn1").innerText = "⏳";
  document.getElementById("refBtn2").innerText = "⏳";
  await loadAll();
  setTimeout(() => {
    document.getElementById("refBtn1").innerText = "🔄";
    document.getElementById("refBtn2").innerText = "🔄";
  }, 500);
}

async function loadAll() {
  updateTokenUI();
  if (!getToken()) return;
  try {
    const stRes = await ghFetch("/contents/status.json?t=" + Date.now());
    if (stRes.ok) {
      const stData = await stRes.json();
      const st = JSON.parse(decodeURIComponent(escape(atob(stData.content))));
      const pvV = st.pv_voltage ?? 0, pvW = st.pv_power ?? 0;
      const batP = st.bat_capacity ?? 0, batA = st.bat_charge_a ?? 0;
      const outW = st.out_power ?? 0, loadP = st.load_percent ?? 0;

      document.getElementById("curTmpVal").innerText = (st.cur_temp != null ? st.cur_temp + " °C" : "-- °C");
      document.getElementById("setTmpVal").innerText = (st.set_temp != null ? st.set_temp + " °C" : "-- °C");
      document.getElementById("pvVal").innerText = pvV + " V";
      document.getElementById("pwVal").innerText = pvW + " W";
      document.getElementById("batVal").innerText = batP + " %";
      document.getElementById("chgAVal").innerText = batA + " A";
      document.getElementById("outPwVal").innerText = outW + " W";
      document.getElementById("loadVal").innerText = loadP + " %";
      document.getElementById("updatedAt").innerText = "Шинэчлэгдсэн: " + st.updated_at;
      document.getElementById("updatedAt2").innerText = "Шинэчлэгдсэн: " + st.updated_at;
      document.getElementById("reasonTxt").innerText = st.reason;

      const b = document.getElementById("heaterBadge");
      b.innerText = st.heater_on ? "АСААЛТТАЙ" : "УНТАРСАН";
      b.className = "badge " + (st.heater_on ? "on" : "off");

      document.getElementById("svgPvW").textContent = pvW + " W";
      document.getElementById("svgPvV").textContent = pvV + " V";
      document.getElementById("svgOutW").textContent = outW + " W";
      document.getElementById("svgLoad").textContent = "Ачаалал: " + loadP + "%";
      document.getElementById("svgBatPct").textContent = batP + "%";
      document.getElementById("svgBatA").textContent = (batA > 0 ? "+" : "") + batA + " A";
      document.getElementById("svgBatState").textContent = batA > 0 ? "Цэнэглэж байна" : (outW > pvW + 20 ? "Зарцуулж байна" : "Тогтвортой");

      const offset = 339 - (339 * Math.min(100, Math.max(0, batP))) / 100;
      document.getElementById("batRing").setAttribute("stroke-dashoffset", offset);

      document.getElementById("linePv").style.display = pvW > 10 ? "inline" : "none";
      const lineBat = document.getElementById("lineBat");
      if (batA > 0) {
        lineBat.style.display = "inline";
        lineBat.setAttribute("stroke", "#4ade80");
        lineBat.setAttribute("class", "flow-fwd");
      } else if (outW > pvW + 20) {
        lineBat.style.display = "inline";
        lineBat.setAttribute("stroke", "#f87171");
        lineBat.setAttribute("class", "flow-rev");
      } else {
        lineBat.style.display = "none";
      }

      document.getElementById("lineHeat").style.display = st.heater_on ? "inline" : "none";
      document.getElementById("svgHeatState").textContent = st.heater_on ? "АСААЛТТАЙ" : "УНТАРСАН";
      document.getElementById("svgHeatState").setAttribute("fill", st.heater_on ? "#4ade80" : "#f87171");
      document.getElementById("boxHeat").setAttribute("stroke", st.heater_on ? "#22c55e" : "#475569");
      document.getElementById("svgRoomTemp").textContent = (st.cur_temp != null ? st.cur_temp + " °C" : "-- °C");
      document.getElementById("svgSetTemp").textContent = "Зорилт: " + (st.set_temp != null ? st.set_temp + " °C" : "-- °C");

      if (st.cur_temp != null && st.set_temp != null) {
        document.getElementById("tempProgressTxt").innerText = st.cur_temp + " °C → " + st.set_temp + " °C";
        const pct = Math.min(100, Math.max(5, Math.round((st.cur_temp / st.set_temp) * 100)));
        document.getElementById("tempBar").style.width = pct + "%";
      }
    }
    const cfgRes = await ghFetch("/contents/config.json?t=" + Date.now());
    if (cfgRes.ok) {
      const cfgData = await cfgRes.json();
      window.cfgSha = cfgData.sha;
      const cfg = JSON.parse(decodeURIComponent(escape(atob(cfgData.content))));
      document.getElementById("modeSel").value = cfg.mode || "auto";
      if (cfg.target_temp != null) document.getElementById("targetTemp").value = cfg.target_temp;
      document.getElementById("pvOn").value = cfg.pv_on_voltage || 310;
      document.getElementById("batMin").value = cfg.bat_min_percent || 30;
    }
  } catch (e) { console.error(e); }
}

async function saveConfig() {
  const newCfg = {
    mode: document.getElementById("modeSel").value,
    target_temp: Number(document.getElementById("targetTemp").value),
    pv_on_voltage: Number(document.getElementById("pvOn").value),
    pv_off_voltage: Number(document.getElementById("pvOn").value),
    bat_min_percent: Number(document.getElementById("batMin").value)
  };
  const content = btoa(unescape(encodeURIComponent(JSON.stringify(newCfg, null, 2))));
  const res = await ghFetch("/contents/config.json", {
    method: "PUT",
    body: JSON.stringify({ message: "Update config from app", content, sha: window.cfgSha })
  });
  if (res.ok) {
    alert("Тохиргоо хадгалагдлаа! Одоо ажиллуулж байна...");
    await triggerRun();
    loadAll();
  } else { alert("Алдаа гарлаа. Token-оо шалгана уу."); }
}

async function triggerRun() {
  const res = await ghFetch("/actions/workflows/auto_heat.yml/dispatches", {
    method: "POST",
    body: JSON.stringify({ ref: "main" })
  });
  if (res.ok) alert("Шалгах команд илгээлээ! 20 секундийн дараа 🔄 товч дарна уу.");
}

loadAll();
if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js'); }
