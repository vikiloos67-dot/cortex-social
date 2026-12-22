#!/usr/bin/env python3
"""Calendrier des vidéos (planning/videos.json).

  calendrier.py prochain [AAAA-MM-JJ]          prochaine vidéo à produire à partir de cette date (défaut : demain)
  calendrier.py statut <slug> "<statut>"       à produire · à valider · validé · programmé · publié
  calendrier.py note <slug> buffer=<id> ...    ajoute des informations à une vidéo
  calendrier.py page <sortie.html>             fabrique la page du calendrier
"""
import base64, datetime, html, json, re, subprocess, sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
FICHIER = RACINE / "planning" / "videos.json"
STATUTS = ("à produire", "à valider", "validé", "programmé", "publié")
JOURS = ("lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche")
MOIS = ("janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre")


def themes():
    src = (RACINE / "video/src/reel/theme.ts").read_text()
    return {m[0].strip('"'): (m[1], m[2]) for m in re.findall(r'^  ("?[\w-]+"?): \{ label: "([^"]+)", soft: "[^"]+", accent: "([^"]+)"', src, re.M)}


def en_clair(iso):
    d = datetime.date.fromisoformat(iso)
    return f"{JOURS[d.weekday()]} {'1er' if d.day == 1 else d.day} {MOIS[d.month - 1]}"


def ecrire(cal):
    FICHIER.write_text(json.dumps(cal, ensure_ascii=False, indent=1) + "\n")


def trouver(cal, slug):
    return next((v for v in cal["videos"] if v["slug"] == slug), None) or sys.exit(f"Vidéo inconnue : {slug}")


def page(cal, sortie):
    e, th = html.escape, themes()
    faites = [v for v in cal["videos"] if v["statut"] != "à produire"]
    une = next((v for v in cal["videos"] if v["statut"] == "à valider"), cal["videos"][0])
    image = ""
    couv = RACINE / "planning" / "couvertures" / f"{une['slug']}.jpg"
    if couv.exists():
        image = f'<img alt="Image de la vidéo « {e(une["accroche"])} »" src="data:image/jpeg;base64,{base64.b64encode(couv.read_bytes()).decode()}">'
    semaines, cle = [], None
    for v in cal["videos"]:
        k = datetime.date.fromisoformat(v["date"]).isocalendar()[:2]
        if k != cle:
            lundi = datetime.date.fromisoformat(v["date"])
            semaines.append((en_clair(str(lundi - datetime.timedelta(lundi.weekday()))), []))
            cle = k
        semaines[-1][1].append(v)
    lignes = ""
    for titre, vs in semaines:
        lignes += f"<h2>Semaine du {titre}</h2><ol>"
        for v in vs:
            nom, couleur = th[v["theme"]]
            anniv = "Date anniversaire. " if v["anniversaire"] else ""
            lignes += (
                f'<li style="--c:{couleur}"><time datetime="{v["date"]}">{e(en_clair(v["date"]))}</time>'
                f'<div><h3>{e(v["accroche"])}</h3><p>{e(v["sujet"])}</p><p class="i">{anniv}{e(v["illustrations"])}</p></div>'
                f'<div class="m"><span class="t">{e(nom)}</span><span class="s">{e(v["statut"])}</span></div></li>'
            )
        lignes += "</ol>"
    Path(sortie).write_text(f"""<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Calendrier des vidéos Cortex</title>
<meta name="claude:search" content="Calendrier éditorial des vidéos de culture générale Cortex : une vidéo par jour, avec le sujet, la thématique, les illustrations prévues et le statut de production. Liste par semaine, bandeau noir et couleurs par thématique.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#fff,#0e100f);--ink:light-dark(#171717,#fffce1);--mut:light-dark(#5c5c5c,#b5b3a2);--li:light-dark(#e5e5e5,#2b2e2c)}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 "Inter Tight",system-ui,sans-serif;overflow-x:clip}}
header{{background:#0e100f;color:#fffce1}}
header>div,main{{max-width:1080px;margin:auto;padding:0 20px}}
header>div{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,300px);gap:32px;align-items:center;padding-block:32px}}
h1{{font-size:clamp(32px,6vw,52px);line-height:1.05;letter-spacing:-.03em;font-weight:600;margin:0 0 16px;text-wrap:balance}}
header p{{margin:0 0 8px;color:#d6d3bd;max-width:46ch}}header b{{color:#fffce1;font-weight:600}}
header img{{width:100%;aspect-ratio:4/5;object-fit:cover;display:block;transform:rotate(2deg);border:8px solid #fff}}
main{{padding-block:8px 64px}}
h2{{font-size:24px;letter-spacing:-.02em;font-weight:600;margin:40px 0 4px}}
ol{{list-style:none;margin:0;padding:0}}
li{{display:grid;grid-template-columns:150px minmax(0,1fr) 210px;gap:20px;padding:18px 0;border-bottom:1px solid var(--li)}}
time{{font-weight:500}}h3{{font-size:20px;line-height:1.2;letter-spacing:-.015em;font-weight:600;margin:0 0 4px;text-wrap:balance}}
li p{{margin:0}}.i{{color:var(--mut);font-size:14px}}
.m{{display:flex;flex-direction:column;gap:6px;align-items:flex-start;font-size:14px}}
.t{{background:var(--c);color:#fff;padding:3px 10px;border-radius:8px;font-weight:500}}.s{{color:var(--mut)}}
@media(max-width:700px){{header>div{{grid-template-columns:minmax(0,1fr) 110px;gap:20px}}li{{grid-template-columns:1fr;gap:6px}}.m{{flex-direction:row;align-items:center;margin-top:4px}}}}
</style></head><body>
<header><div><div><h1>Une vidéo par jour</h1>
<p><b>{len(cal["videos"])} vidéos</b> prévues, du {en_clair(cal["videos"][0]["date"])} au {en_clair(cal["videos"][-1]["date"])}, à {cal["heure"].replace(":", " h ")}. {len(faites)} déjà montée{"s" if len(faites) > 1 else ""}.</p>
<p>En ce moment : <b>{e(une["accroche"])}</b>, {e(en_clair(une["date"]))}, {e(une["statut"])}.</p></div>{image}</div></header>
<main>{lignes}</main></body></html>
""")
    print(f"Page écrite : {sortie}")


def main(a):
    cal = json.loads(FICHIER.read_text())
    if a[:1] == ["prochain"]:
        depuis = a[1] if len(a) > 1 else str(datetime.date.today() + datetime.timedelta(1))
        reste = [v for v in cal["videos"] if v["date"] >= depuis and v["statut"] == "à produire"]
        print(json.dumps(reste[0], ensure_ascii=False, indent=1) if reste else "Rien à produire : ajouter des sujets au calendrier.")
        print(f"\n{len(reste)} sujet(s) restant(s) à partir du {depuis}.")
    elif a[:1] == ["statut"] and len(a) == 3:
        if a[2] not in STATUTS:
            sys.exit("Statut inconnu. Au choix : " + " · ".join(STATUTS))
        trouver(cal, a[1])["statut"] = a[2]
        ecrire(cal)
    elif a[:1] == ["note"] and len(a) > 2:
        trouver(cal, a[1]).update(x.split("=", 1) for x in a[2:])
        ecrire(cal)
    elif a[:1] == ["page"] and len(a) == 2:
        page(cal, a[1])
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv[1:])
