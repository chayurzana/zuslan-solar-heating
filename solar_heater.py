import os
import time
import hashlib
import hmac
from urllib.parse import quote
import requests

SMARTESS_USER = os.environ["SMARTESS_USER"].strip()
SMARTESS_PASS = os.environ["SMARTESS_PASS"].strip()

TUYA_ACCESS_ID = os.environ["TUYA_ACCESS_ID"].strip()
TUYA_ACCESS_SECRET = os.environ["TUYA_ACCESS_SECRET"].strip()
TUYA_DEVICE_ID = os.environ["TUYA_DEVICE_ID"].strip()

PV_ON_VOLTAGE = 310.0
PV_OFF_VOLTAGE = 310.0
BAT_MIN_PERCENT = 30.0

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
        raise Exception(f"Төхөөрөмжийн жагсаалт хоосон байна: {dev_res}")

    pn = dev_info["pn"]
    devcode = dev_info["devcode"]
    devaddr = dev_info["devaddr"]
    sn = dev_info["sn"]
    print(f"Төхөөрөмж олдлоо -> PN: {pn}, SN: {sn}, devcode: {devcode}")

    data_res = call_dess_api(
        base_url,
        token,
        secret,
        f"&action=queryDeviceLastData&pn={pn}&devcode={devcode}&sn={sn}&devaddr={devaddr}",
    )
    if data_res.get("err") != 0:
        raise Exception(f"Өгөгдөл татах алдаа: {data_res}")

    pv_voltage = 0.0
    bat_capacity = 0.0

    for item in data_res["dat"]:
        title = item.get("title", "").lower()
        val = item.get("val", "0")
        try:
            num_val = float(str(val).replace("V", "").replace("%", "").strip())
        except ValueError:
            continue

        if "pv" in title and "volt" in title:
            pv_voltage = num_val
        elif "battery" in title and "capacity" in title:
            bat_capacity = num_val

    return pv_voltage, bat_capacity

def tuya_headers(method, path, body="", access_token=""):
    t = str(int(time.time() * 1000))
    content_hash = hashlib.sha256(body.encode("utf-8")).hexdigest()
    string_to_sign = f"{method}\n{content_hash}\n\n{path}"
    sign_str = TUYA_ACCESS_ID + access_token + t + string_to_sign
    sign = hmac.new(
        TUYA_ACCESS_SECRET.encode("utf-8"),
        sign_str.encode("utf-8"),
        hashlib.sha256,
    ).hexdigest().upper()

    headers = {
        "client_id": TUYA_ACCESS_ID,
        "sign": sign,
        "t": t,
        "sign_method": "HMAC-SHA256",
        "Content-Type": "application/json",
    }
    if access_token:
        headers["access_token"] = access_token
    return headers

def control_tuya_thermostat(turn_on: bool):
    endpoints = [
        "".join(["https", "://", "openapi", ".", "tuyaeu", ".", "com"]),
        "".join(["https", "://", "openapi", ".", "tuyaus", ".", "com"]),
        "".join(["https", "://", "openapi", ".", "tuyacn", ".", "com"]),
        "".join(["https", "://", "openapi", ".", "tuyain", ".", "com"]),
        "".join(["https", "://", "openapi-sg", ".", "iotbing", ".", "com"]),
    ]

    token_path = "/v1.0/token?grant_type=1"
    access_token = None
    active_ep = None
    last_err = None

    for ep in endpoints:
        try:
            token_res = requests.get(
                ep + token_path,
                headers=tuya_headers("GET", token_path),
                timeout=15,
            ).json()
            if token_res.get("success"):
                access_token = token_res["result"]["access_token"]
                active_ep = ep
                print(f"Tuya сервер холбогдлоо: {ep}")
                break
            last_err = f"{ep} -> {token_res}"
        except Exception as e:
            last_err = f"{ep} -> {e}"

    if not access_token:
        raise Exception(f"Tuya Token алдаа (TUYA_ACCESS_ID / SECRET-ээ шалгана уу): {last_err}")

    cmd_path = f"/v1.0/iot-03/devices/{TUYA_DEVICE_ID}/commands"
    res = {}
    for code_name in ["switch", "Power", "switch_1"]:
        body = f'{{"commands": [{{"code": "{code_name}", "value": {str(turn_on).lower()}}}]}}'
        res = requests.post(
            active_ep + cmd_path,
            headers=tuya_headers("POST", cmd_path, body, access_token),
            data=body,
            timeout=15,
        ).json()
        if res.get("success"):
            print(f"Tuya команд ({code_name} -> {'ON' if turn_on else 'OFF'}) амжилттай:", res)
            return
    raise Exception(f"Tuya команд амжилтгүй боллоо: {res}")

def main():
    pv_v, bat_pct = get_smartess_data()
    print(f"Одоогийн төлөв -> PV Voltage: {pv_v}V | Battery: {bat_pct}%")

    if pv_v >= PV_ON_VOLTAGE and bat_pct >= BAT_MIN_PERCENT:
        print("Нөхцөл хангагдлаа -> Халаалтыг АСААЖ байна...")
        control_tuya_thermostat(True)
    else:
        print("Босго хүрэхгүй байна -> Халаалтыг УНТРААЖ байна...")
        control_tuya_thermostat(False)

if __name__ == "__main__":
    main()
