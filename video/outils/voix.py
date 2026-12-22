#!/usr/bin/env python3
"""Prépare la voix off d'un épisode à partir de la lecture ElevenLabs.

  voix.py <slug> <lecture.mp3 | dossier>
  voix.py <slug> <extrait.mp3> --scene N    refait une seule scène (une accroche, par exemple)

Soit une lecture complète, coupée sur les longues pauses entre scènes, soit un
dossier avec 01.mp3, 02.mp3… dans l'ordre de planning/voix/<slug>.json.
Coupe les silences aux bords, règle le volume, repère les phrases, puis écrit
public/voix/<slug>/NN.mp3 et src/episodes/<slug>.voix.json.
"""
import itertools, json, re, subprocess, sys, tempfile
from pathlib import Path

VIDEO = Path(__file__).resolve().parent.parent
BORDS = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03"


def ff(*args):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-y", *map(str, args)], capture_output=True, text=True, check=True).stderr


def duree(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True, check=True)
    return float(r.stdout)


def phrases(texte):
    return [p for p in re.split(r"(?<=[.!?])\s+(?=[^\s»])", texte) if p]


def reperes(f, texte, total):
    """Début et fin de chaque phrase : les silences les plus proches des positions attendues."""
    ph = phrases(texte)
    if len(ph) == 1:
        return [[0, round(total, 3)]]
    log = ff("-i", f, "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-")
    sil = list(zip(map(float, re.findall(r"silence_start: (-?[\d.]+)", log)), map(float, re.findall(r"silence_end: (-?[\d.]+)", log))))
    sil = [(a, b) for a, b in sil if a > 0.15 and b < total - 0.15]
    n = len(ph) - 1
    if len(sil) < n:
        sys.exit(f"{f} : {len(sil)} pauses pour {n} fins de phrase, enregistrement à refaire")
    longueurs = [len(p) for p in ph]
    attendu = [total * sum(longueurs[: i + 1]) / sum(longueurs) for i in range(n)]
    # une vraie fin de phrase est proche de sa place et marque une pause plus longue
    cout = lambda c: sum(abs((a + b) / 2 - t) - 1.5 * (b - a) for (a, b), t in zip(c, attendu))
    choix = min(itertools.combinations(sil, n), key=cout)
    debuts = [0, *(b for _, b in choix)]
    fins = [*(a for a, _ in choix), total]
    return [[round(a, 3), round(b, 3)] for a, b in zip(debuts, fins)]


def couper(f, n):
    """Coupe une lecture complète sur ses n - 1 plus longues pauses."""
    log = ff("-i", f, "-af", "silencedetect=noise=-40dB:d=0.3", "-f", "null", "-")
    fins = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
    durees = [float(x) for x in re.findall(r"silence_duration: ([\d.]+)", log)]
    total = duree(f)
    sil = sorted(((d, b) for d, b in zip(durees, fins) if b < total - 0.2 and b - d > 0.2), reverse=True)
    if len(sil) >= n and sil[n - 2][0] < sil[n - 1][0] + 0.15:
        sys.exit(f"{f} : pauses entre scènes trop proches des pauses entre phrases ({sil[n - 2][0]:.2f} s et {sil[n - 1][0]:.2f} s)")
    milieux = sorted(b - d / 2 for d, b in sil[: n - 1])
    dossier = Path(tempfile.mkdtemp())
    for i, (a, b) in enumerate(zip([0, *milieux], [*milieux, total]), 1):
        ff("-i", f, "-ss", a, "-to", b, dossier / f"{i:02d}.wav")
    return dossier


def preparer(slug, i, brut, texte):
    final = VIDEO / "public" / "voix" / slug / f"{i:02d}.mp3"
    ff("-i", brut, "-af", f"{BORDS},areverse,{BORDS},areverse,loudnorm=I=-16:TP=-1.5:LRA=7", "-ar", 48000, "-ac", 1, "-b:a", "128k", final)
    t = duree(final)
    scene = {"src": f"voix/{slug}/{i:02d}.mp3", "duree": round(t, 3), "phrases": reperes(final, texte, t)}
    print(f"{i:02d}  {t:5.2f} s  {len(texte) / t:4.1f} car./s  {scene['phrases']}")
    return scene


def ecrire(slug, scenes):
    (VIDEO / "src" / "episodes" / f"{slug}.voix.json").write_text(json.dumps({"scenes": scenes}, indent=2, ensure_ascii=False) + "\n")
    print(f"voix : {sum(s['duree'] for s in scenes):.1f} s au total")


def une_scene(slug, source, n):
    textes = json.loads((VIDEO.parent / "planning" / "voix" / f"{slug}.json").read_text())["scenes"]
    scenes = json.loads((VIDEO / "src" / "episodes" / f"{slug}.voix.json").read_text())["scenes"]
    scenes[n - 1] = preparer(slug, n, source, textes[n - 1])
    ecrire(slug, scenes)


def main(slug, source):
    textes = json.loads((VIDEO.parent / "planning" / "voix" / f"{slug}.json").read_text())["scenes"]
    dossier = Path(source) if Path(source).is_dir() else couper(source, len(textes))
    sortie = VIDEO / "public" / "voix" / slug
    sortie.mkdir(parents=True, exist_ok=True)
    scenes = []
    for i, texte in enumerate(textes, 1):
        brut = next(iter(sorted(dossier.glob(f"{i:02d}.*"))), None)
        if brut is None:
            sys.exit(f"enregistrement {i:02d} absent de {dossier}")
        scenes.append(preparer(slug, i, brut, texte))
    ecrire(slug, scenes)


if __name__ == "__main__":
    if len(sys.argv) == 5 and sys.argv[3] == "--scene":
        une_scene(sys.argv[1], sys.argv[2], int(sys.argv[4]))
        sys.exit()
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(*sys.argv[1:])
