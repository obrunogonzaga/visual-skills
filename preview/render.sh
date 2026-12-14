#!/usr/bin/env bash
# Gera screenshots dos templates com dados de exemplo e um tema padrão.
# Uso: preview/render.sh   (requer Google Chrome ou Chromium)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT="$ROOT/docs/img"; TMP="$(mktemp -d)"; mkdir -p "$OUT"
height_of() { case "$1" in status-visual) echo 900;; gh-backlog-visual) echo 1400;; gmail-resumo-visual) echo 1200;; *) echo 1500;; esac; }
for skill in status-visual gh-backlog-visual gmail-resumo-visual gmail-leitura-visual; do
  python3 - "$ROOT" "$skill" "$TMP/$skill.html" <<'PY'
import sys,re,pathlib
root,skill,out=sys.argv[1:]
r=pathlib.Path(root)
html=(r/f"skills/{skill}/assets/template.html").read_text()
data=(r/f"preview/examples/{skill}.js").read_text().strip()
theme=(r/"preview/theme.css").read_text()
html=re.sub(r"/\* DATA \*/.*?/\* /DATA \*/",lambda m:"/* DATA */\n"+data+"\n/* /DATA */",html,flags=re.S)
html=html.replace("<style>","<style>"+theme,1)
pathlib.Path(out).write_text(html)
PY
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 \
    --window-size=880,"$(height_of "$skill")" --screenshot="$OUT/$skill.png" "file://$TMP/$skill.html" 2>/dev/null
  python3 - "$OUT/$skill.png" <<'PY'
import sys
from PIL import Image
p=sys.argv[1]; im=Image.open(p).convert("RGB"); bg=im.getpixel((2,im.height-2))
w,h=im.size; y=h-1
while y>0 and all(im.getpixel((x,y))==bg for x in range(0,w,4)): y-=1
im.crop((0,0,w,min(h,y+48))).save(p,optimize=True)
PY
  echo "ok $OUT/$skill.png"
done
