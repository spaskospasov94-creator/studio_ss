"""Test en lecture seule : connexion au Web FTP d'Infomaniak (Filestash) en HTTPS."""
import http.cookiejar, json, os, urllib.error, urllib.parse, urllib.request

BASE = "https://ftp.hosting-ik.com"
jar = http.cookiejar.CookieJar()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))


def call(method, path, body=None, ctype="application/json", **query):
    url = BASE + path + ("?" + urllib.parse.urlencode(query) if query else "")
    req = urllib.request.Request(url, data=body, method=method, headers={
        "X-Requested-With": "XmlHttpRequest", "Content-Type": ctype, "Accept": "application/json"})
    try:
        with opener.open(req, timeout=40) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()


s, b = call("GET", "/api/config")
cfg = json.loads(b).get("result", {})
print("config", s, json.dumps({k: cfg.get(k) for k in ("connections", "auth", "upload_pool_size", "version")})[:1500])
creds = {"type": "ftp", "hostname": os.environ["FTP_SERVER"].strip(),
         "username": os.environ["FTP_USERNAME"].strip(), "password": os.environ["FTP_PASSWORD"]}
s, b = call("POST", "/api/session", json.dumps(creds).encode())
print("connexion", s, json.loads(b).get("status"), json.loads(b).get("message", "") if s != 200 else "")
if s == 200:
    s, b = call("GET", "/api/files/ls", path="/")
    r = json.loads(b)
    print("liste", s, r.get("status"), r.get("message"))
    for f in r.get("results", []):
        print("  ", f.get("type"), f.get("name"), f.get("size"))
    print("deconnexion", call("DELETE", "/api/session")[0])
