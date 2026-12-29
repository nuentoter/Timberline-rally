#!/bin/sh
set -e
cd "$(dirname "$0")"
g++ -std=c++17 -O3 -march=x86-64 -static-libstdc++ -static-libgcc rally.cpp -l:libSDL2-2.0.so.0 -o timberline
