import os
import json
import time
import hashlib
import hmac
from datetime import datetime, timezone, timedelta
from urllib.parse import quote
import requests

SMARTESS_USER = os.environ["SMARTESS_USER"].strip()
SMARTESS_PASS = os.environ["SMARTESS_PASS"].strip()

TUYA_ACCESS_ID = os.environ["TUYA_ACCESS_ID"].strip()
TUYA_ACCESS_SECRET = os.environ["TUYA_ACCESS_SECRET"].strip()
TUYA_DEVICE_ID = os.environ["TUYA_DEVICE_ID"].strip()
TUYA_ENDPOINT = "".join(["https", "://", "openapi", ".", "tuyaeu", ".", "com"])

def load_json(path, default):
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default

def call_dess_api(base_url, token, secret, action_str):
    salt = str(int(time.time() * 1000))
    sign = hashlib.sha1((salt + secret + token + action_str).encode("utf-8")).hexdigest()
    return requests.get(f"{base_url}?sign={sign}&salt={salt}&token={token}{action_str}", timeout=15).json()

def get_smartess_data():
    base_url = "".join(["https", "://", "web", ".", "dessmonitor", ".", "com", "/public/"])
    pwd_sha1 = hashlib.sha1(SMARTESS_PASS.encode("utf-8")).hexdigest()

    token, secret = None, None
    for usr in list(dict.fromkeys([SMARTESS_USER, SMARTESS_USER.lower()])):
        salt = str(int(time.time() * 1000))
        extra = "&source=1&company-key=bnrl_frRFjEz8Mkn"
        action_raw = f"&action=authSource&usr={usr}{extra}"
        action_url = f"&action=authSource&usr={quote(usr)}{extra}"
        sign = hashlib.sha1((salt + pwd_sha1 + action_raw).encode("utf-8")).hexdigest()
        res = requests.get(f"{base_url}?sign={sign}&salt={salt}{action_url}", timeout=15).json()
        if res.get("err") == 0:
            token = res["dat"]["token"]
            secret = res["dat"]["secret"]
            break

    if not token:
        raise Exception("SmartESS нэвтэрч чадсангүй.")

    dev_info = None
    dev_res = call_dess_api(base_url, token, secret, "&action=webQueryDeviceEs&page=0&pagesize=20")
    if dev_res.get("err") == 0 and dev_res.get("dat", {}).get("device"):
        dev_info = dev_res["dat"]["device"][0]
    else:
        plants_res = call_dess_api(base_url, token, secret, "&action=queryPlants&page=0&pagesize=20")
        if plants_res.get("err") == 0 and plants_res.get("dat", {}).get("plant"):
            pid = plants_res["dat"]["plant"][0]["pid"]
            p_devs = call_dess_api(base_url, token, secret, f"&action=queryPlantDevice&plantid={pid}&page=0&pagesize=20")
            if p_devs.get("err") == 0 and p_devs.get("dat", {}).get("device"):
                dev_info = p_devs["dat"]["device"][0]

    data_res = call_dess_api(
        base_url, token, secret,
        f"&action=queryDeviceLastData&pn={dev_info['pn']}&devcode={dev_info['devcode']}&sn={dev_info['sn']}&devaddr={dev_info['devaddr']}",
    )

    d = {"pv_v": 0.0, "pv_w": 0.0, "bat_pct": 0.0, "bat_a": 0.0, "out_w": 0.0, "load_pct": 0.0, "day_kwh": 0.0, "mon_kwh": 0.0, "tot_kwh": 0.0}
    for item in data_res["dat"]:
        title = item.get("title", "").lower()
        raw_val = str(item.get("val", "0"))
        try:
            num_val = float(raw_val.replace("V", "").replace("%", "").replace("W", "").replace("kW", "").replace("A", "").replace("kWh", "").strip())
            if "kw" in raw_val.lower() and "kwh" not in raw_val.lower():
                num_val *= 1000.0
        except ValueError:
            continue

        if "pv" in title and "volt" in title:
            d["pv_v"] = num_val
        elif "pv" in title and "power" in title:
            d["pv_w"] = num_val
        elif "battery" in title and "capacity" in title:
            d["bat_pct"] = num_val
        elif "battery charging current" in title:
            d["bat_a"] = num_val
        elif ("output" in title or "ac" in title or "load" in title) and "power" in title and "apparent" not in title:
            d["out_w"] = num_val
        elif "load" in title and ("percent" in title or "ratio" in title or "%" in raw_val):
            d["load_pct"] = num_val
        elif "daily power generation" in title:
            d["day_kwh"] = num_val
        elif "monthly power generation" in title:
            d["mon_kwh"] = num_val
        elif "gross generation" in title or "annual energy output" in title:
            d["tot_kwh"] = num_val

    return d

def tuya_headers(method, path, body="", access_token=""):
    t = str(int(time.time() * 1000))
    content_hash = hashlib.sha256(body.encode("utf-8")).hexdigest()
    string_to_sign = f"{method}\n{content_hash}\n\n{path}"
    sign_str = TUYA_ACCESS_ID + access_token + t + string_to_sign
    sign = hmac.new(TUYA_ACCESS_SECRET.encode("utf-8"), sign_str.encode("utf-8"), hashlib.sha256).hexdigest().upper()
    headers = {"client_id": TUYA_ACCESS_ID, "sign": sign, "t": t, "sign_method": "HMAC-SHA256", "Content-Type": "application/json"}
    if access_token:
        headers["access_token"] = access_token
    return headers

def control_tuya_thermostat(turn_on: bool, target_temp: float = None):
    token_path = "/v1.0/token?grant_type=1"
    token_res = requests.get(TUYA_ENDPOINT + token_path, headers=tuya_headers("GET", token_path), timeout=15).json()
    access_token = token_res["result"]["access_token"]

    status_path = f"/v1.0/iot-03/devices/{TUYA_DEVICE_ID}/status"
    st_res = requests.get(TUYA_ENDPOINT + status_path, headers=tuya_headers("GET", status_path, "", access_token), timeout=15).json()

    cur_temp, set_temp, set_code, scale_10 = None, None, "temp_set", True
    if st_res.get("success"):
        for item in st_res.get("result", []):
            c, v = item.get("code", ""), item.get("value")
            if isinstance(v, (int, float)):
                if c in ["temp_current", "current_temp", "va_temperature"]:
                    cur_temp = round(v / 10.0, 1)
                elif c in ["temp_set", "set_temp", "target_temp"]:
                    set_code = c
                    scale_10 = v > 40
                    set_temp = round(v / 10.0, 1) if scale_10 else float(v)

    cmd_path = f"/v1.0/iot-03/devices/{TUYA_DEVICE_ID}/commands"
    for code_name in ["switch", "Power", "switch_1"]:
        body = f'{{"commands": [{{"code": "{code_name}", "value": {str(turn_on).lower()}}}]}}'
        res = requests.post(TUYA_ENDPOINT + cmd_path, headers=tuya_headers("POST", cmd_path, body, access_token), data=body, timeout=15).json()
        if res.get("success"):
            break

    if target_temp is not None:
        t_val = int(round(target_temp * 10)) if scale_10 else int(round(target_temp))
        for t_code in [set_code, "temp_set", "set_temp"]:
            t_body = f'{{"commands": [{{"code": "{t_code}", "value": {t_val}}}]}}'
            t_res = requests.post(TUYA_ENDPOINT + cmd_path, headers=tuya_headers("POST", cmd_path, t_body, access_token), data=t_body, timeout=15).json()
            if t_res.get("success"):
                set_temp = float(target_temp)
                break

    return cur_temp, set_temp

def main():
    cfg = load_json("config.json", {"pv_on_voltage": 310, "pv_off_voltage": 310, "bat_min_percent": 30, "heater_watt": 2000, "pv_drop_percent": 10, "target_temp": 22, "mode": "auto"})
    d = get_smartess_data()
    mode = cfg.get("mode", "auto")
    target_temp = cfg.get("target_temp")
    heater_w = float(cfg.get("heater_watt", 2000))
    drop_pct = float(cfg.get("pv_drop_percent", 10))
    ratio = max(0.0, (100.0 - drop_pct) / 100.0)

    min_required_pv = heater_w * ratio
    min_pv_v = float(cfg["pv_on_voltage"])
    min_bat = float(cfg["bat_min_percent"])

    if mode == "manual_on":
        turn_on, reason = True, "Гараар АСААХ горим идэвхтэй"
    elif mode == "manual_off":
        turn_on, reason = False, "Гараар УНТРААХ горим идэвхтэй"
    else:
        fails = []
        if d["pv_w"] < min_required_pv:
            fails.append(f"Нарны чадал {int(d['pv_w'])}W < {int(min_required_pv)}W (Халаалт {int(heater_w)}W, {int(drop_pct)}% зөрүү)")
        if d["pv_v"] < min_pv_v:
            fails.append(f"PV хүчдэл {d['pv_v']}V < {int(min_pv_v)}V")
        if d["bat_pct"] < min_bat:
            fails.append(f"Батерей {int(d['bat_pct'])}% < {int(min_bat)}%")

        if fails:
            turn_on = False
            reason = "Унтарсан шалтгаан: " + " | ".join(fails)
        else:
            turn_on = True
            reason = f"Асаалттай: Нар {int(d['pv_w'])}W >= {int(min_required_pv)}W, PV {d['pv_v']}V, Бат {int(d['bat_pct'])}%"

    cur_temp, set_temp = control_tuya_thermostat(turn_on, float(target_temp) if target_temp is not None else None)

    ub_tz = timezone(timedelta(hours=8))
    now_dt = datetime.now(ub_tz)
    now_str = now_dt.strftime("%Y-%m-%d %H:%M:%S")

    status = {
        "updated_at": now_str,
        "pv_voltage": d["pv_v"],
        "pv_power": d["pv_w"],
        "bat_capacity": d["bat_pct"],
        "bat_charge_a": d["bat_a"],
        "out_power": d["out_w"],
        "load_percent": d["load_pct"],
        "daily_kwh": d["day_kwh"],
        "monthly_kwh": d["mon_kwh"],
        "total_kwh": d["tot_kwh"],
        "cur_temp": cur_temp,
        "set_temp": set_temp,
        "heater_on": turn_on,
        "mode": mode,
        "reason": reason
    }
    with open("status.json", "w", encoding="utf-8") as f:
        json.dump(status, f, ensure_ascii=False, indent=2)

    history = load_json("history.json", [])
    history.append({
        "t": now_dt.strftime("%H:%M"),
        "dt": now_str,
        "pv_w": d["pv_w"],
        "out_w": d["out_w"],
        "bat": d["bat_pct"],
        "temp": cur_temp if cur_temp is not None else 0,
        "on": 1 if turn_on else 0
    })
    history = history[-150:]
    with open("history.json", "w", encoding="utf-8") as f:
        json.dump(history, f, ensure_ascii=False)

if __name__ == "__main__":
    main()
