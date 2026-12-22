#!/usr/bin/env python3
"""Télécharge des images de Wikimedia Commons et note leur licence.

  images.py chercher "Apollo_8" [filtre]       liste les fichiers d'une catégorie
  images.py prendre <slug> <liste.json>        télécharge dans public/<slug>/

liste.json : {"nom-local.jpg": "Nom du fichier sur Commons.jpg", ...}
Les licences sont écrites dans public/<slug>/credits.json. Une image qui n'est ni
du domaine public ni CC0 est refusée : il faut en choisir une autre.
"""
import html, json, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote, unquote

PUBLIC = Path(__file__).resolve().parent.parent / "public"
BASE = "https://commons.wikimedia.org/wiki/"
LIBRE = re.compile(r"public domain|CC0|No known copyright|PDM", re.I)
STANDARD = (1920, 1280, 960)  # largeurs de vignette servies sans erreur 429


def curl(url, sortie=None, essais=4):
    code = ""
    for essai in range(essais):
        fichier = str(sortie) if sortie else "-"
        cmd = ["curl", "-sL", "-m", "60", "-A", "curl/8.5.0", "-o", fichier, "-w", "%{stderr}%{http_code}", url]
        r = subprocess.run(cmd, capture_output=True)
        code = r.stderr.decode()[-3:]
        if r.returncode == 0 and code == "200":
            return r.stdout.decode("utf-8", "replace")
        if sortie:
            Path(sortie).unlink(missing_ok=True)
        if code in ("400", "404"):  # cette taille n'existe pas : inutile d'insister
            break
        time.sleep(1.5 * 2**essai)
    raise RuntimeError(f"téléchargement refusé (HTTP {code}) : {url}")


def chercher(categorie, filtre=""):
    page = curl(BASE + "Category:" + quote(categorie.replace(" ", "_")))
    titres = {html.unescape(t) for t in re.findall(r'title="((?:File|Category):[^"]+)"', page)}
    for t in sorted(titres):
        if re.search(filtre, t, re.I):
            print(t)


def adresses(url, largeur):
    """Vignettes aux tailles standard, de la plus grande à la plus petite, puis l'original."""
    nom = unquote(url).rsplit("/", 1)[1]
    tif, svg = nom.lower().endswith((".tif", ".tiff")), nom.lower().endswith(".svg")
    avant, suffixe = ("lossy-page1-", ".jpg") if tif else ("", ".png") if svg else ("", "")
    vignette = url.replace("/commons/", "/commons/thumb/")
    out = [f"{vignette}/{avant}{w}px-{quote(nom)}{suffixe}" for w in STANDARD if svg or largeur > w]
    if not (tif or svg):
        out.append(url)
        if 500 < largeur <= STANDARD[-1]:  # l'original est parfois refusé (429)
            out.append(f"{vignette}/500px-{quote(nom)}")
    return out


def une_image(dossier, local, titre):
    try:
        page = html.unescape(curl(BASE + "File:" + quote(titre.replace(" ", "_"))))
    except RuntimeError as e:
        return None, f"ÉCHEC   {local} : {e}"
    m = re.search(r'class="fullImageLink"[^>]*>\s*<a href="([^"?]+)', page)
    licences = re.findall(r'class="licensetpl_short"[^>]*>([^<]+)<', page)
    if not m or not any(LIBRE.search(x) for x in licences):
        return None, f"REFUSÉ  {local} : {titre} (licence : {licences or 'introuvable'})"
    url = "https:" + m.group(1) if m.group(1).startswith("//") else m.group(1)
    # taille de l'original : « (4,000 × 5,000 pixels, file size… »
    t = re.search(r"\(([\d,]+)\s*×\s*[\d,]+\s*pixels", page)
    for u in adresses(url, int(t.group(1).replace(",", "")) if t else 0):
        try:
            curl(u, dossier / local, essais=3)
            licence = next(x for x in licences if LIBRE.search(x)).strip()
            return {"commons": titre, "licence": licence}, f"ok      {local} ({licence})"
        except RuntimeError as e:
            erreur = e
    return None, f"ÉCHEC   {local} : {erreur}"


def prendre(slug, liste):
    dossier = PUBLIC / slug
    dossier.mkdir(parents=True, exist_ok=True)
    fiche = dossier / "credits.json"
    credits = json.loads(fiche.read_text()) if fiche.exists() else {}
    voulu = json.loads(Path(liste).read_text())
    manque = {k: v for k, v in voulu.items() if credits.get(k, {}).get("commons") != v or not (dossier / k).exists()}
    rates = 0
    with ThreadPoolExecutor(3) as pool:  # au-delà, Commons répond 429
        for local, (credit, message) in zip(manque, pool.map(lambda kv: une_image(dossier, *kv), manque.items())):
            print(message)
            if credit:
                credits[local] = credit
            else:
                rates += 1
    fiche.write_text(json.dumps(credits, ensure_ascii=False, indent=2) + "\n")
    return 1 if rates else 0


if __name__ == "__main__":
    if len(sys.argv) >= 3 and sys.argv[1] == "chercher":
        try:
            chercher(*sys.argv[2:4])
        except RuntimeError as e:
            sys.exit(f"Catégorie introuvable ou refusée : {e}")
    elif len(sys.argv) == 4 and sys.argv[1] == "prendre":
        sys.exit(prendre(*sys.argv[2:]))
    else:
        sys.exit(__doc__)
