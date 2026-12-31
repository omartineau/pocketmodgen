#!/usr/bin/env bash
# Prépare les polices de src/fonts/ à partir de celles de Google Fonts (licence OFL).
# Il faut fontTools : python3 -m venv venv && venv/bin/pip install fonttools && PATH=$PWD/venv/bin:$PATH tools/fonts/build.sh
set -euo pipefail
out="$(cd "$(dirname "$0")/../.." && pwd)/src/fonts"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
base=https://raw.githubusercontent.com/google/fonts/main/ofl

# Alphabets latins d'Europe, ponctuation et monnaies.
latin='U+0020-007E,U+00A0-017F,U+0218-021B,U+1E9E,U+2013-2014,U+2018-201E,U+2020-2022,U+2026,U+2030,U+2039-203A,U+2044,U+20AC,U+2190-2193,U+2212,U+00D7'
greek_cyrillic='U+0370-03FF,U+0400-045F,U+0490-0491'

fetch() { curl -sfg -o "$work/$2" "$base/$1"; }
# make <source> <réglages> <lettres> <nom>. Sans `locl` : le PDF ne sait pas l'appliquer et les largeurs différeraient.
make() {
  fonttools varLib.instancer -q -o "$work/instance.ttf" "$work/$1" $2
  pyftsubset "$work/instance.ttf" --unicodes="$3" --layout-features=ccmp,kern,mark,mkmk --no-hinting --name-IDs='*' --output-file="$out/$4.ttf"
}

fetch 'bricolagegrotesque/BricolageGrotesque%5Bopsz,wdth,wght%5D.ttf' bricolage.ttf
fetch 'instrumentsans/InstrumentSans%5Bwdth,wght%5D.ttf' instrument.ttf
fetch 'geologica/Geologica%5BCRSV,SHRP,slnt,wght%5D.ttf' geologica.ttf
fetch geologica/OFL.txt OFL.txt && cp "$work/OFL.txt" "$out/OFL-Geologica.txt"

make bricolage.ttf 'opsz=14 wdth=100 wght=800' "$latin" BricolageGrotesque-ExtraBold
make instrument.ttf 'wdth=100 wght=500' "$latin" InstrumentSans-Medium
make instrument.ttf 'wdth=100 wght=700' "$latin" InstrumentSans-Bold
for style in Medium=500 Bold=700 ExtraBold=800; do
  make geologica.ttf "CRSV=0 SHRP=0 slnt=0 wght=${style#*=}" "$latin,$greek_cyrillic" "Geologica-${style%=*}"
done
