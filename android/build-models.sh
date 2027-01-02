#!/bin/sh
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
g++ -std=c++17 -O1 -ffunction-sections -fdata-sections -Wl,--gc-sections sprites.cpp -o "$work/export"
"$work/export" >"$work/models"
convert -size 3072x3264 -depth 8 bgra:"$work/models" -filter Box -resize 1920x2040 -strip PNG32:assets/models.png
