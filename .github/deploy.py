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
import hashlib
emp = lambda x: hashlib.sha256(x.encode()).hexdigest()[:6]
print("hote identique", emp(host) == "1b4e92", "| hote sans casse", emp(host.lower()) == "1b4e92",
      "| utilisateur identique", emp(user) == "5167d8", "| sans casse", emp(user.lower()) == "5167d8",
      "| mot de passe avec espaces autour", os.environ["FTP_PASSWORD"] != pw, "| mot de passe = utilisateur", pw == user)
