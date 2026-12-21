# CÂBLE DUO

**Dimensionnement des câbles et vérification de la chute de tension — logiciel pédagogique libre**
*Cable sizing and voltage drop check — free educational software*

Créé par **Jacques Branas**, professeur en lycée professionnel (bacs pro MELEC et CIEL), en collaboration avec Claude.ai.

📖 **Notice en 12 langues** : https://deltapassion.github.io/CABLE-DUO/notice/
⬇️ **Téléchargement** : page [Releases](https://github.com/Deltapassion/CABLE-DUO/releases/latest)

## Ce que fait CÂBLE DUO (version 1.0.0)

### Le schéma unifilaire comme point de départ
- Le bouton **+** ajoute un récepteur **en dérivation** sur le jeu de barres sans rien dessiner : moteur tri ou mono, chauffage / four tri ou mono, éclairage, prises, autre récepteur, avec des valeurs courantes.
- Un clic sur un départ ouvre son étude, un clic sur Q0 / W0 ouvre l'alimentation générale.
- Les récepteurs monophasés sont placés automatiquement sur la phase la moins chargée.
- **Étude d'un seul récepteur** possible, sans alimentation générale au-dessus.

### L'étude d'un circuit pas à pas (NF C 15-100, méthode du guide)
1. courant d'emploi **IB** (puissance, rendement, cos φ, mono / tri / continu) ;
2. calibre de la protection **In** (disjoncteur, fusible gG avec k3, disjoncteur moteur réglable) — règle **IB ≤ In ≤ Iz** ;
3. câble du commerce (U-1000 R2V, AR2V, H07V-U/R, H07RN-F…) ;
4. **lettre de sélection** (B, C, E, F) ;
5. facteurs **K1, K2, K3** — avec les cas particuliers de K2 à cocher : **plusieurs couches** (× 0,80 / 0,73 / 0,70) et **plus de 9 circuits**, pris en compte automatiquement ;
6. **I'z = In / K** et section dans le tableau des courants admissibles (cuivre et aluminium) ;
7. **chute de tension** avec la chute en amont, limites 3 % / 5 % ou 6 % / 8 %, augmentation automatique de la section, démarrage moteur ;
8. section retenue et **désignation du câble à commander** (ex. U-1000 R2V 5G10).

Les cases retenues sont surlignées dans les tableaux, comme dans les corrigés papier.

### L'alimentation générale (méthode de Boucherot)
Somme des P et des Q de tous les départs (Ku, Ks), S = √(P² + Q²), I = S / (√3 U), courant par phase avec la phase la plus chargée, dimensionnement du câble d'arrivée et report de sa chute de tension sur les départs.

### Mode élève
Données verrouillées, l'élève « entoure » ses choix dans les tableaux, saisit ses réponses et vérifie (✔ / ✘) ; affichage du corrigé pas à pas ; impression fiche d'exercice ou corrigé.

### Dossier d'étude pour le client
Page de garde (client, chantier, entreprise, logo), hypothèses, schéma unifilaire, bilan de puissance, notes de calcul, tableau récapitulatif et liste du matériel. Export **PDF** (version de bureau) et **HTML**.

### Réglages et langues (comme LUX DUO)
8 thèmes, taille du texte, coins, couleurs des boutons et des traits du schéma, fond, panneaux, bandeau, papier, boutons en relief.
12 langues : français, anglais, espagnol, portugais, italien, allemand, grec, chinois, russe, ukrainien, arabe (de droite à gauche), albanais.

## Téléchargements (page Releases)

| Système | Fichier |
|---|---|
| Windows (installation) | `CABLE-DUO-Windows-Setup.exe` |
| Windows (portable, clé USB) | `CABLE-DUO-Windows-portable.exe` / `CABLE-DUO-Windows-x64.zip` |
| Mac Apple Silicon (M1, M2…) | `CABLE-DUO-macOS-arm64.dmg` / `.zip` |
| Mac Intel | `CABLE-DUO-macOS-x64.dmg` / `.zip` |
| Linux x64 | `CABLE-DUO-Linux-x64.AppImage`, `.deb`, `.tar.gz` |
| Linux arm64 (Raspberry Pi) | `CABLE-DUO-Linux-arm64.AppImage`, `.deb`, `.tar.gz` |
| Sans installation (navigateur) | `CABLE-DUO.html` (ou `CABLE-DUO.zip`) |

Mac : au premier lancement, clic droit sur l'application → « Ouvrir » (application non signée par Apple).

## Publication automatique

Le fichier `.github/workflows/cable-duo-build.yml` fait tout :

1. à chaque envoi sur `main` (ou à la main dans l'onglet **Actions → Run workflow**), il lance les tests et vérifie que la version de `package.json` est la même que `VERSION` dans `src/app.js` ;
2. si la release `v<version>` n'existe pas encore, il compile les applications sur 5 machines GitHub (Windows, Mac Intel, Mac Apple Silicon, Linux x64, Linux arm64) et la version navigateur ;
3. il crée la **Release** `v<version>` avec les 15 fichiers, `SHA256SUMS.txt` et le texte de `NOUVEAUTES-<version>.txt`.

Pour une nouvelle version : changer la version dans `package.json` **et** dans `src/app.js`, écrire `NOUVEAUTES-<version>.txt`, envoyer sur GitHub. Rien d'autre à faire.

Le site (`docs/index.html`, avec le carrousel 3D des captures), la version en ligne (`docs/app/CABLE-DUO.html`) et la notice (`docs/notice/`) sont servis par **GitHub Pages** : Settings → Pages → *Deploy from a branch* → `main` / `/docs`. Adresse : https://deltapassion.github.io/CABLE-DUO/

## Pour les développeurs

```bash
npm install
npm test          # tests du moteur et des 12 langues
npm run build     # dist/index.html (version autonome)
npm start         # application de bureau Electron
python3 tools/make_notice.py --pdf   # régénère la notice HTML + PDF
python3 tools/make_site.py           # régénère le site (docs/index.html) et la version en ligne
```

Structure : `src/engine.js` (calcul), `src/app.js` + `src/app.html` (interface), `src/lang/*.js` (langues), `main.js` / `preload.js` (Electron), `docs/` (site, notice et captures), `tools/` (générateurs ; textes du site dans `tools/site/strings.py`).

## Limites

Les tableaux viennent du guide technique utilisé en classe : à vérifier avec l'édition 2024 de la NF C 15-100-1. Pas de pose enterrée (lettre D), pas de courants de court-circuit, longueur maximale protégée ni sélectivité (voir Ecodial de Schneider Electric). Outil pédagogique : une étude réelle doit être validée par une personne qualifiée.

## Licence

GNU GPL v3 ou ultérieure (GPL-3.0-or-later) — voir `LICENSE`. Vous pouvez utiliser, copier, modifier et redistribuer CÂBLE DUO ; toute version modifiée et redistribuée doit rester libre, sous la même licence, avec son code source.
