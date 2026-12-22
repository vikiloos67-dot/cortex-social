#!/usr/bin/env python3
"""Détoure un sujet et le pose dans public/<slug>/cut/.

  detourer.py portrait public/x/photo.jpg [...]   personnes (u2net_human_seg)
  detourer.py objet    public/x/photo.jpg [...]   objets, bâtiments, animaux (isnet-general-use)
  detourer.py astre    public/x/photo.jpg [...]   sujet clair sur fond noir (seuil de luminance)
  detourer.py astre2   public/x/photo.jpg [...]   même chose, mais la 2e plus grande forme (photo-2.png)

Le PNG est recadré sur le sujet. Toujours regarder le résultat avant de l'utiliser.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage


def astre(im, rang=1):
    gris = np.asarray(im.convert("L").filter(ImageFilter.GaussianBlur(2)))
    masque = gris > 22
    etiquettes, n = ndimage.label(masque)
    if n >= rang:  # on garde une seule forme : les étoiles et la poussière partent
        masque = etiquettes == 1 + np.argsort(ndimage.sum(masque, etiquettes, range(1, n + 1)))[-rang]
    masque = ndimage.binary_erosion(ndimage.binary_fill_holes(masque), iterations=2)
    alpha = Image.fromarray((masque * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1.5))
    im = im.convert("RGBA")
    im.putalpha(alpha)
    return im


def main(mode, chemins):
    if not mode.startswith("astre"):
        from rembg import new_session, remove

        session = new_session("u2net_human_seg" if mode == "portrait" else "isnet-general-use")
    for c in map(Path, chemins):
        im = Image.open(c).convert("RGB")
        im.thumbnail((1920, 1920))
        out = astre(im, 2 if mode == "astre2" else 1) if mode.startswith("astre") else remove(im, session=session, post_process_mask=True)
        boite = out.getchannel("A").point(lambda a: 255 if a > 20 else 0).getbbox()
        if not boite:
            print(f"ÉCHEC {c} : aucun sujet trouvé")
            continue
        sortie = c.parent / "cut" / (c.stem + ("-2" if mode == "astre2" else "") + ".png")
        sortie.parent.mkdir(exist_ok=True)
        out.crop(boite).save(sortie)
        print(f"ok    {sortie} {out.crop(boite).size}")


if __name__ == "__main__":
    if len(sys.argv) < 3 or sys.argv[1] not in ("portrait", "objet", "astre", "astre2"):
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2:])
