#!/usr/bin/env python3
"""Contrôle un rendu : durée, format, son, plans figés, et planche d'images.

  controle.py out/episode.mp4 [planche.jpg]

Sort en erreur si la vidéo ne respecte pas les règles de video/AGENT.md.
"""
import json, re, subprocess, sys

import numpy as np

L, H, IPS = 108, 192, 15
SEUIL = 0.25  # écart moyen (0-255) entre deux images sous lequel le plan est immobile


def sonde(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", f], capture_output=True, check=True)
    return json.loads(r.stdout)


def main(f, planche=None):
    fautes = []
    info = sonde(f)
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    son = [s for s in info["streams"] if s["codec_type"] == "audio"]
    duree = float(info["format"]["duration"])
    mo = int(info["format"]["size"]) / 1e6
    print(f"{v['width']}×{v['height']}, {duree:.1f} s, {mo:.1f} Mo, son : {'oui' if son else 'non'}")
    if (v["width"], v["height"]) != (1080, 1920):
        fautes.append("format différent de 1080×1920")
    if not 60.5 <= duree <= 75:
        fautes.append("durée hors de 60,5 à 75 s (il faut dépasser la minute pour la monétisation)")
    if mo > 95:
        fautes.append("fichier de plus de 95 Mo (limite Buffer : 100 Mo)")

    # une seule lecture : images réduites pour la mesure, volume en parallèle
    cmd = ["ffmpeg", "-v", "info", "-nostats", "-i", f, "-map", "0:v", "-vf", f"fps={IPS},scale={L}:{H}", "-pix_fmt", "gray", "-f", "rawvideo", "-"]
    if son:
        cmd += ["-map", "0:a", "-af", "volumedetect", "-f", "null", "/dev/null"]
    r = subprocess.run(cmd, capture_output=True, check=True)
    im = np.frombuffer(r.stdout, np.uint8).reshape(-1, H, L)[:, 12:]  # sans la barre de progression
    ecart = np.array([np.abs(im[i + 1].astype(np.int16) - im[i]).mean() for i in range(len(im) - 1)])
    debut = None
    for i, fige in enumerate([*(ecart < SEUIL), False]):
        if fige and debut is None:
            debut = i
        elif not fige and debut is not None:
            if (i - debut) / IPS > 1:
                fautes.append(f"plan figé {(i - debut) / IPS:.1f} s à {debut / IPS:.1f} s")
            debut = None
    noires = int((im.max(axis=(1, 2)) < 40).sum())
    if noires > 3:
        fautes.append(f"{noires} images noires")
    pic = re.search(r"max_volume: (-?[\d.]+)", r.stderr.decode())
    if son and (not pic or float(pic.group(1)) < -20):
        fautes.append("son inaudible")

    if planche:
        pas = duree / 24
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f, "-vf", f"fps=1/{pas},scale=240:-1,tile=8x3", "-frames:v", "1", planche], check=True)
    for x in fautes:
        print("À CORRIGER :", x)
    print("Contrôle réussi." if not fautes else f"{len(fautes)} point(s) à corriger.")
    return 1 if fautes else 0


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    sys.exit(main(*sys.argv[1:3]))
