#!/bin/bash
# Refait la carte (PDF) dans le dossier parent. Requis : python3 avec segno et pypdf, node avec playwright.
set -e
cd "$(dirname "$0")"
cp -r ../../../fonts .
python3 mk4.py; python3 mk5.py; python3 mk6.py
node pdf.js
sed 's/carte-de-visite-shotbys/carte-finale/' box.py | python3 -
rm -rf fonts c.html qr.svg raw.pdf
