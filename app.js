const OWNER = "chayurzana";
const REPO = "zuslan-solar-heating";
const API = ["https", "://", "api", ".", "github", ".", "com", "/repos/", OWNER, "/", REPO].join("");

function switchTab(n) {
  document.getElementById("page1").style.display = n === 1 ? "block" : "none";
  document.getElementById("page2").style.display = n === 2 ? "block" : "none";
  document.getElementById("page3").style.display = n === 3 ? "block" : "none";
  [1, 2, 3].forEach(i => {
    const el = document.getElementById("nav" + i);
    if (el) el.className = "nav-btn" + (n === i ? " active" : "");
  });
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
  await loadAll();
  setTimeout(() => { document.getElementById("refBtn1").innerText = "🔄"; }, 500);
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
      const batSign = batA > 0 ? "+" : "";

      document.getElementById("curTmpVal").innerHTML = (st.cur_temp ?? "--") + " <span>°C</span>";
      document.getElementById("setTmpVal").innerHTML = (st.set_temp ?? "--") + " <span>°C</span>";
      document.getElementById("pwVal").innerHTML = pvW + " <span>W</span>";
      document.getElementById("pvVal").innerText = pvV + "V";
      document.getElementById("outPwVal").innerHTML = outW + " <span>W</span>";
      document.getElementById("loadVal").innerText = loadP + "%";
      document.getElementById("batVal").innerHTML = batP + " <span>%</span>";
      document.getElementById("chgAVal").innerText = batSign + batA + "A";
      document.getElementById("dayKwhTop").innerHTML = (st.daily_kwh ?? 0) + " <span>kWh</span>";

      document.getElementById("updatedAt").innerText = "Шинэчлэгдсэн: " + st.updated_at;
      document.getElementById("updatedAt2").innerText = st.updated_at.slice(11, 16);
      document.getElementById("reasonTxt").innerText = st.reason;

      const b = document.getElementById("heaterBadge");
      b.innerText = st.heater_on ? "АСААЛТТАЙ" : "УНТАРСАН";
      b.className = "badge " + (st.heater_on ? "on" : "off");

      // Байшингийн SVG дээрх тоон утгууд
      document.getElementById("svgPvW").textContent = pvW + " W (" + pvV + "V)";
      document.getElementById("svgBatPct").textContent = batP + "% (" + batSign + batA + "A)";
      document.getElementById("svgOutW").textContent = outW + " W (" + loadP + "%)";
      document.getElementById("svgRoomTemp").textContent = (st.cur_temp ?? "--") + "°C → " + (st.set_temp ?? "--") + "°C";
      document.getElementById("houseWindow").setAttribute("fill", st.heater_on ? "#fef08a" : "#bae6fd");

      // 1. Нарны самбар -> Инвертер урсгал
      document.getElementById("linePv").style.display = pvW > 10 ? "inline" : "none";

      // 2. Инвертер <-> Батерей урсгалын чиглэл
      const lineBat = document.getElementById("lineBat");
      const svgBatTxt = document.getElementById("svgBatPct");
      if (batA > 0) {
        // Цэнэглэж байна (Инвертер -> Батерей доош)
        lineBat.style.display = "inline";
        lineBat.setAttribute("stroke", "#10b981");
        lineBat.setAttribute("class", "flow-fwd");
        svgBatTxt.setAttribute("fill", "#059669");
      } else if (batA < 0 || outW > pvW + 20) {
        // Цэнэгээ өгч байна (Батерей -> Инвертер дээш)
        lineBat.style.display = "inline";
        lineBat.setAttribute("stroke", "#f59e0b");
        lineBat.setAttribute("class", "flow-rev");
        svgBatTxt.setAttribute("fill", "#d97706");
      } else {
        lineBat.style.display = "none";
        svgBatTxt.setAttribute("fill", "#64748b");
      }

      // 3. Жижиг хэрэглээ (Гэрэл / Wi-Fi гэх мэт > 5W үед ажиллана)
      const hasAux = outW > 5;
      const lineAux = document.getElementById("lineAux");
      const auxBulb = document.getElementById("auxBulb");
      const auxGlow = document.getElementById("auxGlow");
      if (lineAux) lineAux.style.display = hasAux ? "inline" : "none";
      if (auxBulb) auxBulb.setAttribute("fill", hasAux ? "#facc15" : "#94a3b8");
      if (auxGlow) auxGlow.style.display = hasAux ? "inline" : "none";

      // 4. Инвертер -> Халаалт (Халаалт ассан үед спираль болон долгион УЛААН болно)
      const heatEl = document.getElementById("lineHeatGroup") || document.getElementById("lineHeat");
      if (heatEl) heatEl.style.display = st.heater_on ? "inline" : "none";

      const heatCoil = document.getElementById("heatCoil");
      const heatWaves = document.getElementById("heatWaves");
      if (heatCoil) heatCoil.setAttribute("stroke", st.heater_on ? "#ef4444" : "#94a3b8");
      if (heatWaves) heatWaves.style.display = st.heater_on ? "inline" : "none";

      document.getElementById("s2OutW").innerHTML = outW + " <span>W</span>";
      document.getElementById("s2PvW").innerHTML = pvW + " <span>W</span>";
      document.getElementById("s2DayKwh").innerHTML = (st.daily_kwh ?? 0) + " <span>kWh</span>";
      document.getElementById("s2TotKwh").innerHTML = (st.total_kwh ?? 0) + " <span>kWh</span>";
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
      document.getElementById("heaterWatt").value = cfg.heater_watt ?? 2000;
      document.getElementById("pvDrop").value = cfg.pv_drop_percent ?? 10;
    }
  } catch (e) { console.error(e); }
}

async function saveConfig() {
  const newCfg = {
    mode: document.getElementById("modeSel").value,
    target_temp: Number(document.getElementById("targetTemp").value),
    pv_on_voltage: Number(document.getElementById("pvOn").value),
    pv_off_voltage: Number(document.getElementById("pvOn").value),
    bat_min_percent: Number(document.getElementById("batMin").value),
    heater_watt: Number(document.getElementById("heaterWatt").value),
    pv_drop_percent: Number(document.getElementById("pvDrop").value)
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
