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
host, user, pw = os.environ["FTP_SERVER"].strip(), os.environ["FTP_USERNAME"].strip(), os.environ["FTP_PASSWORD"].strip()
print("forme : hote valide", host.endswith(".ftp.infomaniak.com"), "| prefixe", "://" in host, "| points", host.count("."),
      "| utilisateur avec _", "_" in user, "| espaces", any(" " in x for x in (host, user, pw)), "| vides", [not x for x in (host, user, pw)])
base = {"type": "ftp", "hostname": host, "username": user, "password": pw}
tests = [("identifiants bidon", {**base, "username": "test-inexistant", "password": "x"}),
         ("chemin /", {**base, "path": "/"}), ("port 21", {**base, "path": "/", "port": "21"}),
         ("label", {**base, "label": "ftp_auto", "path": "", "port": ""})]
for nom, c in tests:
    jar.clear()
    s, b = call("POST", "/api/session", json.dumps(c).encode())
    r = json.loads(b)
    print(nom, s, r.get("status"), r.get("message") or "")
    if s == 200 and nom != "identifiants bidon":
        s, b = call("GET", "/api/files/ls", path="/")
        r = json.loads(b)
        print("liste", s, r.get("status"), r.get("message"))
        for f in r.get("results") or []:
            print("  ", f.get("type"), f.get("name"), f.get("size"))
        call("DELETE", "/api/session")
        break
