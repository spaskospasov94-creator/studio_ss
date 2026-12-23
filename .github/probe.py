import re, urllib.request, json
B = "https://ftp.hosting-ik.com"
def get(u):
    r = urllib.request.Request(B + u, headers={"X-Requested-With": "XmlHttpRequest"})
    try:
        return urllib.request.urlopen(r, timeout=30).read().decode("utf8", "replace")
    except Exception as e:
        return f"ERR {e}"
print("BACKEND", get("/api/backend")[:3000])
h = get("/")
for u in sorted(set(re.findall(r'\./(assets/bundle\.js\?[^"]+)', h))):
    t = get("/" + u.replace("&amp;", "&"))
    print("BUNDLE", u, len(t))
    for m in re.finditer(r"api/session|_auto|hostname", t):
        s = t[max(0, m.start() - 350):m.end() + 450].replace("\n", " ").replace("\\n", " ")
        print("  >>", s)
