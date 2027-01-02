#!/bin/sh
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
g++ -std=c++17 -O1 -ffunction-sections -fdata-sections -Wl,--gc-sections sprites.cpp -o "$work/export"
"$work/export" >"$work/models"
convert -size 4032x3840 -depth 8 bgra:"$work/models" -filter Box -resize 2016x1920 -strip PNG32:assets/models.png
