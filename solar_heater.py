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

def load_config():
    try:
        with open("config.json", "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {"pv_on_voltage": 310, "pv_off_voltage": 310, "bat_min_percent": 30, "target_temp": 22, "mode": "auto"}

def call_dess_api(base_url, token, secret, action_str):
    salt = str(int(time.time() * 1000))
    sign = hashlib.sha1((salt + secret + token + action_str).encode("utf-8")).hexdigest()
    return requests.get(f"{base_url}?sign={sign}&salt={salt}&token={token}{action_str}", timeout=15).json()

def get_smartess_data():
    base_url = "".join(["https", "://", "web", ".", "dessmonitor", ".", "com", "/public/"])
    pwd_sha1 = hashlib.sha1(SMARTESS_PASS.encode("utf-8")).hexdigest()

    token = None
    secret = None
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

    if not dev_info:
        raise Exception("Төхөөрөмж олдсонгүй.")

    data_res = call_dess_api(
        base_url, token, secret,
        f"&action=queryDeviceLastData&pn={dev_info['pn']}&devcode={dev_info['devcode']}&sn={dev_info['sn']}&devaddr={dev_info['devaddr']}",
    )

    pv_voltage, pv_power, bat_capacity = 0.0, 0.0, 0.0
    out_power, load_percent, bat_charge_a = 0.0, 0.0, 0.0

    for item in data_res["dat"]:
        title = item.get("title", "").lower()
        raw_val = str(item.get("val", "0"))
        try:
            num_val = float(raw_val.replace("V", "").replace("%", "").replace("W", "").replace("kW", "").replace("A", "").strip())
            if "kw" in raw_val.lower():
                num_val *= 1000.0
        except ValueError:
            continue

        if "pv" in title and "volt" in title:
            pv_voltage = num_val
        elif "pv" in title and "power" in title:
            pv_power = num_val
        elif "battery" in title and "capacity" in title:
            bat_capacity = num_val
        elif "battery charging current" in title:
            bat_charge_a = num_val
        elif ("output" in title or "ac" in title or "load" in title) and "power" in title and "apparent" not in title:
            out_power = num_val
        elif "load" in title and ("percent" in title or "ratio" in title or "%" in raw_val):
            load_percent = num_val

    return pv_voltage, pv_power, bat_capacity, out_power, load_percent, bat_charge_a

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

    # 1. Термостатын одоогийн төлөв болон температурыг унших
    status_path = f"/v1.0/iot-03/devices/{TUYA_DEVICE_ID}/status"
    st_res = requests.get(TUYA_ENDPOINT + status_path, headers=tuya_headers("GET", status_path, "", access_token), timeout=15).json()

    cur_temp = None
    set_temp = None
    set_code = "temp_set"
    scale_10 = False

    if st_res.get("success"):
        for item in st_res.get("result", []):
            c = item.get("code", "")
            v = item.get("value")
            if isinstance(v, (int, float)):
                if c in ["temp_current", "current_temp", "va_temperature"]:
                    cur_temp = v / 10.0 if v > 60 else float(v)
                elif c in ["temp_set", "set_temp", "target_temp"]:
                    set_code = c
                    if v > 60:
                        scale_10 = True
                        set_temp = v / 10.0
                    else:
                        set_temp = float(v)

    # 2. Асаах / унтраах команд илгээх
    cmd_path = f"/v1.0/iot-03/devices/{TUYA_DEVICE_ID}/commands"
    for code_name in ["switch", "Power", "switch_1"]:
        body = f'{{"commands": [{{"code": "{code_name}", "value": {str(turn_on).lower()}}}]}}'
        res = requests.post(TUYA_ENDPOINT + cmd_path, headers=tuya_headers("POST", cmd_path, body, access_token), data=body, timeout=15).json()
        if res.get("success"):
            break

    # 3. Хэрэв хүссэн температур өөрчлөгдсөн бол шинэчлэх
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
    cfg = load_config()
    pv_v, pv_w, bat_pct, out_w, load_pct, bat_a = get_smartess_data()
    mode = cfg.get("mode", "auto")
    target_temp = cfg.get("target_temp")

    if mode == "manual_on":
        turn_on = True
        reason = "Гараар асаасан горим"
    elif mode == "manual_off":
        turn_on = False
        reason = "Гараар унтраасан горим"
    else:
        if pv_v >= float(cfg["pv_on_voltage"]) and bat_pct >= float(cfg["bat_min_percent"]):
            turn_on = True
            reason = f"Автомат: PV >= {cfg['pv_on_voltage']}V ба Батерей >= {cfg['bat_min_percent']}%"
        else:
            turn_on = False
            reason = "Автомат: Босго хүрээгүй"

    cur_temp, set_temp = control_tuya_thermostat(turn_on, float(target_temp) if target_temp is not None else None)

    ub_tz = timezone(timedelta(hours=8))
    status = {
        "updated_at": datetime.now(ub_tz).strftime("%Y-%m-%d %H:%M:%S"),
        "pv_voltage": pv_v,
        "pv_power": pv_w,
        "bat_capacity": bat_pct,
        "bat_charge_a": bat_a,
        "out_power": out_w,
        "load_percent": load_pct,
        "cur_temp": cur_temp,
        "set_temp": set_temp,
        "heater_on": turn_on,
        "mode": mode,
        "reason": reason
    }
    with open("status.json", "w", encoding="utf-8") as f:
        json.dump(status, f, ensure_ascii=False, indent=2)
    print("Төлөв шинэчлэгдлээ:", status)

if __name__ == "__main__":
    main()
