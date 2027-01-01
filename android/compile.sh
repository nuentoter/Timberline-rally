#!/bin/sh
set -eu
: "${TOOLS:?Set TOOLS to the folder with api30.jar, ecj.jar and r8.jar}"
build=$(mktemp -d)
trap 'rm -rf "$build"' EXIT
java -jar "$TOOLS/ecj.jar" -proc:none -1.8 -encoding UTF-8 -classpath "$TOOLS/api30.jar" -d "$build" Rally.java
java -cp "$TOOLS/r8.jar" com.android.tools.r8.D8 --min-api 26 --lib "$TOOLS/api30.jar" --output "$build" $(find "$build" -name '*.class')
cp "$build/classes.dex" .
