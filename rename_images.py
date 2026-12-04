#!/usr/bin/env python3
# Usage : placer dans le dossier des images, puis `python3 rename_images.py`
import os, re, unicodedata

def slugify(name):
    base, ext = os.path.splitext(name)
    base = unicodedata.normalize('NFKD', base).encode('ascii', 'ignore').decode()
    base = base.lower()
    base = re.sub(r'[^a-z0-9]+', '-', base)
    base = re.sub(r'-+', '-', base).strip('-')
    return base + ext.lower()

for f in os.listdir('.'):
    if not os.path.isfile(f):
        continue
    if not re.search(r'\.(jpg|jpeg|png|webp|gif|svg)$', f, re.I):
        continue
    new = slugify(f)
    if new != f:
        if os.path.exists(new):
            print(f"⚠️  Collision ignorée : {f} -> {new} (existe déjà)")
        else:
            os.rename(f, new)
            print(f"✅ {f} -> {new}")