# Génère la notice HTML (docs/notice/<langue>.html) et sa version PDF dans les 12 langues
# Usage : python3 tools/make_notice.py   (PDF : python3 tools/make_notice.py --pdf, nécessite Chrome + Playwright)
import html, json, os, re, sys, glob, importlib.util
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = {}
for f in sorted(glob.glob(os.path.join(ROOT, 'tools', 'notice', 't_*.py'))):
    spec = importlib.util.spec_from_file_location('m', f); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    T.update(m.T)
LANGS = [('fr', 'Français'), ('en', 'English'), ('es', 'Español'), ('pt', 'Português'), ('it', 'Italiano'), ('de', 'Deutsch'), ('el', 'Ελληνικά'), ('zh', '中文'), ('ru', 'Русский'), ('uk', 'Українська'), ('ar', 'العربية'), ('sq', 'Shqip')]
VERSION = json.load(open(os.path.join(ROOT, 'package.json')))['version']
REPO = 'https://github.com/Deltapassion/CABLE-DUO'
CSS = """
body{font-family:'Noto Sans','DejaVu Sans',Arial,'Noto Sans CJK SC','Noto Sans Arabic',sans-serif;color:#1d2733;font-size:10.5pt;line-height:1.6;margin:0;background:#eef0f3}
[lang=zh]{font-family:'Noto Sans CJK SC','Noto Sans',sans-serif}
.top{position:sticky;top:0;z-index:10;background:#141517;color:#fff;box-shadow:0 2px 10px rgba(0,0,0,.25)}
.top .in{padding:8px clamp(12px,3vw,32px);display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.top a.brand{white-space:nowrap;display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:800;font-size:15pt;margin-inline-end:auto}
.top a.brand b{color:#e39a5a}
.top a.brand img{width:34px;height:34px;border-radius:8px}
.top a.small{color:#d6dbe2;font-size:10pt;text-decoration:none;white-space:nowrap}
.top a.pdf{background:#c87533;color:#fff;border-radius:999px;padding:6px 12px;font-size:10pt;font-weight:700;text-decoration:none;white-space:nowrap}
.top select{font:inherit;font-size:11pt;border-radius:8px;border:0;padding:6px 8px;background:#fff;color:#141517;font-weight:600;cursor:pointer}
main{max-width:940px;margin:18px auto 30px;background:#fff;border-radius:14px;padding:24px 30px;box-shadow:0 4px 20px rgba(20,21,23,.08)}
.head{display:flex;gap:16px;align-items:center;border-bottom:3px solid #c87533;padding-bottom:12px;margin-bottom:12px}
.head img{width:72px;height:72px;border-radius:16px}
h1{margin:0;font-size:24pt;color:#141517} h1 b{color:#c87533} .sub{color:#4a5a6a} .ver{font-size:9pt;color:#6b7785}
.intro{background:#fbf1e7;border-radius:8px;padding:10px 14px;margin:8px 0}
.toc{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:10pt;background:#f7f8fa;border:1px solid #e2e5ea;border-radius:8px;padding:10px 14px;margin:12px 0}
.toc b{width:100%;color:#141517} .toc a{color:#1d3f8a;text-decoration:none}
h2{color:#1d3f8a;font-size:14pt;margin:24px 0 6px;border-inline-start:5px solid #c87533;padding-inline-start:8px;break-after:avoid}
section{scroll-margin-top:64px} p{margin:4px 0 6px} ul,ol{margin:4px 0 8px;padding-inline-start:22px} li{margin:2px 0}
code{background:#eef1f5;border-radius:3px;padding:0 3px;font-size:9.5pt;direction:ltr;unicode-bidi:isolate}
figure{margin:12px 0 16px;break-inside:avoid}
figure img{width:100%;border:1px solid #c8d0da;border-radius:6px;display:block}
figure.small img{width:auto;max-width:100%;margin:0 auto}
figcaption{font-size:9.5pt;color:#4a5a6a;font-style:italic;margin-top:4px;text-align:center}
footer{max-width:940px;margin:0 auto 30px;padding:0 16px;font-size:8.5pt;color:#6b7785}
@media (max-width:640px){.top a.small{display:none} .top a.brand span{display:none} main{padding:16px}}
@media print{.top{display:none} body{background:#fff} main{box-shadow:none;margin:0;padding:0;max-width:none} section{break-inside:auto} h2{break-after:avoid} figure{break-inside:avoid}}
@page{size:A4;margin:14mm 13mm}
"""
SMALL = {'02-recepteur', '09-reglages'}

def page(lang):
    d = T[lang]; rtl = lang == 'ar'; im = 'fr' if lang == 'fr' else 'en'
    opts = ''.join(f'<option value="{k}"{" selected" if k == lang else ""}>{n}</option>' for k, n in LANGS)
    toc = ''.join(f'<a href="#s{i + 1}">{i + 1}. {html.escape(s[0])}</a>' for i, s in enumerate(d['sec']))
    body = ''
    for i, (title, content, img, cap) in enumerate(d['sec']):
        fig = ''
        if img:
            cls = ' class="small"' if img in SMALL else ''
            fig = f'<figure{cls}><img src="../img/{img}-{im}.jpg" alt="{html.escape(cap)}" loading="lazy"><figcaption>{html.escape(cap)}</figcaption></figure>'
        body += f'<section id="s{i + 1}"><h2>{i + 1}. {html.escape(title)}</h2>{content}{fig}</section>\n'
    return f"""<!doctype html><html lang="{lang}" dir="{'rtl' if rtl else 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'">
<title>CÂBLE DUO — {html.escape(d['title'])}</title><meta name="description" content="{html.escape(d['sub'])}"><link rel="icon" href="../favicon.png"><style>{CSS}</style></head>
<body><div class="top"><div class="in"><a class="brand" href="{REPO}"><img src="../icon.png" alt=""><span><b>CÂBLE</b> DUO</span></a>
<a class="small" href="{REPO}/releases/latest">{html.escape(d['dl'])}</a><a class="pdf" href="notice-{lang}.pdf">{html.escape(d['pdf'])}</a>
<select aria-label="Langue / Language" onchange="try{{localStorage.setItem('cableduo.site.lang',this.value)}}catch(e){{}};location.href=this.value+'.html'+location.hash">{opts}</select></div></div>
<main><div class="head"><img src="../icon.png" alt=""><div><h1><b>CÂBLE</b> DUO — {html.escape(d['title'])}</h1><div class="sub">{html.escape(d['sub'])}</div><div class="ver">{html.escape(d['ver'])} {VERSION}</div></div></div>
<p class="intro">{html.escape(d['intro'])}</p><nav class="toc"><b>{html.escape(d['toc'])}</b>{toc}</nav>
{body}</main><footer>{html.escape(d['foot'])} — {html.escape(d['ver'])} {VERSION}</footer></body></html>
"""

def index():
    L = json.dumps([k for k, _ in LANGS])
    items = ''.join(f'<li><a href="{k}.html">{n}</a></li>' for k, n in LANGS)
    return f"""<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>CÂBLE DUO — Notice</title><link rel="icon" href="../favicon.png">
<script>(function(){{var L={L},l=new URLSearchParams(location.search).get('lang');
if(L.indexOf(l)<0){{try{{l=localStorage.getItem('cableduo.site.lang')}}catch(e){{}}}}
if(L.indexOf(l)<0){{var n=navigator.languages||[navigator.language||'fr'];l='fr';for(var i=0;i<n.length;i++){{var c=String(n[i]).slice(0,2).toLowerCase();if(L.indexOf(c)>=0){{l=c;break}}}}}}
location.replace(l+'.html'+location.hash)}})();</script>
<style>body{{font-family:system-ui,sans-serif;max-width:600px;margin:40px auto;padding:0 16px}} li{{margin:6px 0}}</style></head>
<body><h1>CÂBLE DUO — Notice</h1><ul>{items}</ul></body></html>
"""

out = os.path.join(ROOT, 'docs', 'notice')
os.makedirs(out, exist_ok=True)
missing = [k for k, _ in LANGS if k not in T]
if missing: print('Langues manquantes :', missing)
for k, _ in LANGS:
    if k in T:
        assert len(T[k]['sec']) == len(T['fr']['sec']), k
        open(os.path.join(out, k + '.html'), 'w', encoding='utf-8').write(page(k))
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(index())
print('HTML :', ', '.join(k for k, _ in LANGS if k in T))

if '--pdf' in sys.argv:
    import asyncio
    from playwright.async_api import async_playwright
    async def run():
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
            pg = await b.new_page()
            for k, _ in LANGS:
                if k not in T: continue
                await pg.goto('file://' + os.path.join(out, k + '.html')); await pg.wait_for_timeout(300)
                await pg.evaluate("document.querySelectorAll('img[loading]').forEach(i=>i.loading='eager')")
                await pg.wait_for_timeout(400)
                await pg.pdf(path=os.path.join(out, f'notice-{k}.pdf'), format='A4', print_background=True, prefer_css_page_size=True)
            await b.close()
    asyncio.run(run())
    print('PDF OK')
