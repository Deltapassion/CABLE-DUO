# Génère la page d'accueil du site GitHub Pages (docs/index.html) et la version en ligne (docs/app/CABLE-DUO.html)
# Usage : node build.js && python3 tools/make_site.py
import json, os, glob, shutil, importlib.util
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'tools', 'site')

def load(path, name):
    spec = importlib.util.spec_from_file_location(name, path); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m

VERSION = json.load(open(os.path.join(ROOT, 'package.json')))['version']
D = json.load(open(os.path.join(SITE, 'base.json')))
S = load(os.path.join(SITE, 'strings.py'), 'strings').S
T = {}
for f in sorted(glob.glob(os.path.join(ROOT, 'tools', 'notice', 't_*.py'))):
    T.update(load(f, 'n').T)
SHOTS = ["01-ecran", "02-recepteur", "03-etude", "04-k2", "05-chute", "06-boucherot", "10-seul", "07-eleve", "08-dossier", "09-reglages"]

for l in D:
    D[l].update(S[l])
    caps = {img: cap for (_, _, img, cap) in T[l]['sec'] if img}
    D[l]['shots'] = [caps[s] for s in SHOTS]
    for k, v in D[l].items():
        f = lambda x: x.replace('1.0.0', VERSION)
        D[l][k] = [f(x) for x in v] if isinstance(v, list) else f(v)
missing = {l: sorted(set(D['fr']) - set(D[l])) for l in D}
assert not any(missing.values()), missing

page = open(os.path.join(SITE, 'page.html')).read()
page = page.replace('/*__CSS3D__*/', open(os.path.join(SITE, 'carousel.css')).read())
page = page.replace('/*__D__*/', json.dumps(D, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'))
page = page.replace('/*__JS__*/', open(os.path.join(SITE, 'site.js')).read())
page = page.replace('__VERSION__', VERSION)
open(os.path.join(ROOT, 'docs', 'index.html'), 'w').write(page)

# version en ligne
dist = os.path.join(ROOT, 'dist', 'index.html')
if os.path.exists(dist):
    os.makedirs(os.path.join(ROOT, 'docs', 'app'), exist_ok=True)
    shutil.copy2(dist, os.path.join(ROOT, 'docs', 'app', 'CABLE-DUO.html'))
print('docs/index.html', round(len(page.encode()) / 1024), 'Ko — langues :', ', '.join(D))
