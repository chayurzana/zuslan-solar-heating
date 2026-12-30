import os
import time
import hashlib
import hmac
from urllib.parse import quote
import requests

SMARTESS_USER = os.environ["SMARTESS_USER"].strip()
SMARTESS_PASS = os.environ["SMARTESS_PASS"].strip()
DATALOGGER_PN = "I20000245105809104194401"

TUYA_ACCESS_ID = os.environ["TUYA_ACCESS_ID"].strip()
TUYA_ACCESS_SECRET = os.environ["TUYA_ACCESS_SECRET"].strip()
TUYA_DEVICE_ID = os.environ["TUYA_DEVICE_ID"].strip()
TUYA_ENDPOINT = "".join(["https", "://", "openapi", ".", "tuyaeu", ".", "com"])

PV_ON_VOLTAGE = 310.0
PV_OFF_VOLTAGE = 310.0
BAT_MIN_PERCENT = 30.0

def get_smartess_data():
    servers = [
        "".join(["https", "://", "web", ".", "dessmonitor", ".", "com", "/public/"]),
        "".join(["https", "://", "api", ".", "dessmonitor", ".", "com", "/public/"]),
        "".join(["https", "://", "web", ".", "shinemonitor", ".", "com", "/public/"]),
    ]
    pwd_sha1 = hashlib.sha1(SMARTESS_PASS.encode("utf-8")).hexdigest()

    # Имэйлийг анхны хэлбэр болон бүх үсгийг жижиг болгосон хэлбэрээр шалгана
    user_variants = list(dict.fromkeys([SMARTESS_USER, SMARTESS_USER.lower()]))
    # SmartESS болон DessMonitor-ийн түгээмэл company-key түлхүүрүүд
    company_keys = [
        "bnrl_frRFjEz8Mkn",
        "eybond_sn_1",
        "smartess",
    ]

    token = None
    secret = None
    active_url = None
    errors = []

    for base_url in servers:
        for usr in user_variants:
            usr_enc = quote(usr)
            for act_name in ["authSource", "authEmail"]:
                for ckey in company_keys:
                    salt = str(int(time.time() * 1000))
                    extra = f"&source=1&company-key={ckey}"
                    action_raw = f"&action={act_name}&usr={usr}{extra}"
                    action_url = f"&action={act_name}&usr={usr_enc}{extra}"
                    sign = hashlib.sha1((salt + pwd_sha1 + action_raw).encode("utf-8")).hexdigest()

                    try:
                        res = requests.get(f"{base_url}?sign={sign}&salt={salt}{action_url}", timeout=15).json()
                        if res.get("err") == 0:
                            token = res["dat"]["token"]
                            secret = res["dat"]["secret"]
                            active_url = base_url
                            print(f"SmartESS амжилттай нэвтэрлээ: {base_url} ({act_name}, {ckey})")
                            break
                        errors.append(f"{act_name}/{ckey}:{res.get('desc')}")
                    except Exception as e:
                        errors.append(str(e))
                if token:
                    break
            if token:
                break
        if token:
            break

    if not token:
        raise Exception("SmartESS нэвтэрч чадсангүй: " + ", ".join(errors[:6]))

    salt_dev = str(int(time.time() * 1000))
    action_dev = f"&action=queryDevices&pn={DATALOGGER_PN}"
    sign_dev = hashlib.sha1((salt_dev + secret + token + action_dev).encode("utf-8")).hexdigest()
    dev_res = requests.get(f"{active_url}?sign={sign_dev}&salt={salt_dev}&token={token}{action_dev}", timeout=15).json()

    if dev_res.get("err") != 0 or not dev_res.get("dat", {}).get("device"):
        raise Exception(f"Төхөөрөмж олдсонгүй: {dev_res}")

    dev_info = dev_res["dat"]["device"][0]
    devcode = dev_info["devcode"]
    devaddr = dev_info["devaddr"]
    sn = dev_info["sn"]

    salt2 = str(int(time.time() * 1000))
    action2 = f"&action=queryDeviceLastData&pn={DATALOGGER_PN}&devcode={devcode}&sn={sn}&devaddr={devaddr}"
    sign2 = hashlib.sha1((salt2 + secret + token + action2).encode("utf-8")).hexdigest()

    data_res = requests.get(f"{active_url}?sign={sign2}&salt={salt2}&token={token}{action2}", timeout=15).json()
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
    token_path = "/v1.0/token?grant_type=1"
    token_res = requests.get(
        TUYA_ENDPOINT + token_path,
        headers=tuya_headers("GET", token_path),
        timeout=15,
    ).json()

    if not token_res.get("success"):
        raise Exception(f"Tuya Token алдаа: {token_res}")

    access_token = token_res["result"]["access_token"]

    cmd_path = f"/v1.0/iot-03/devices/{TUYA_DEVICE_ID}/commands"
    res = {}
    for code_name in ["switch", "Power", "switch_1"]:
        body = f'{{"commands": [{{"code": "{code_name}", "value": {str(turn_on).lower()}}}]}}'
        res = requests.post(
            TUYA_ENDPOINT + cmd_path,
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
