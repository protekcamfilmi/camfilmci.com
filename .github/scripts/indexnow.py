# Değişen sayfaları IndexNow ile Bing, Yandex ve ortaklarına bildirir. Metni ve görselleri değişmeyen sayfa gönderilmez.
import glob, json, os, re, subprocess, sys, time, urllib.error, urllib.request
SITE = "https://camfilmci.com/"
KEY = next(f[:-4] for f in glob.glob("*.txt") if re.fullmatch(r"[0-9a-f]{32}\.txt", f))
ONCE = os.environ.get("ONCE", ""); HEPSI = os.environ.get("HEPSI") == "1"
def git(*a):
    r = subprocess.run(["git", *a], capture_output=True, text=True); return r.stdout if r.returncode == 0 else None
def oz(h):
    m = re.search(r"(?s)<main.*?</main>", h or ""); t = re.search(r"(?s)<title>.*?</title>", h or "")
    return sorted(re.sub(r"(?s)<(script|style|svg).*?</\1>|<[^>]+>", " ", (t[0] if t else "") + (m[0] if m else "")).split() + re.findall(r'<img[^>]*?src="([^"?]+)', m[0] if m else ""))
urls = [u for f in sorted(glob.glob("sitemap-*.xml")) for u in re.findall(r"<loc>([^<]+)</loc>", open(f, encoding="utf-8").read())]
urls = list(dict.fromkeys(urls))
if not HEPSI and ONCE and git("cat-file", "-e", ONCE + ":" + KEY + ".txt") is not None:
    urls = [u for u in urls if oz(git("show", ONCE + ":" + u[len(SITE):] + "index.html")) != oz(open(u[len(SITE):] + "index.html", encoding="utf-8").read())]
print("Bildirilecek sayfa:", len(urls))
if not urls or "--dene" in sys.argv: sys.exit()
def al(req):
    try:
        with urllib.request.urlopen(req, timeout=30) as r: return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e: return e.code, e.read().decode("utf-8", "replace")[:300]
    except OSError as e: return 0, str(e)
# Yeni sürüm yayına girene kadar bekle
for i in range(20):
    s, b = al(urllib.request.Request(SITE + KEY + ".txt", headers={"User-Agent": "Mozilla/5.0 (IndexNow bildirimi)"}))
    if s == 200 and b.strip() == KEY: break
    time.sleep(15)
print("Anahtar dosyası:", s)
time.sleep(60)
veri = json.dumps({"host": "camfilmci.com", "key": KEY, "keyLocation": SITE + KEY + ".txt", "urlList": urls}).encode()
# İlk seferde doğrulama birkaç dakika sürebilir; 403, 429 ve sunucu hatalarında yeniden dene
for i in range(15):
    s, b = al(urllib.request.Request("https://api.indexnow.org/indexnow", data=veri, headers={"Content-Type": "application/json; charset=utf-8"}))
    print("IndexNow yanıtı:", s, b, flush=True)
    if s in (200, 202): sys.exit(0)
    if s in (400, 422): break
    time.sleep(90)
sys.exit(1)
