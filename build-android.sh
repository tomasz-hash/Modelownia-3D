#!/usr/bin/env bash
set -euo pipefail

if [[ $# != 6 ]]; then
  printf '%s\n' 'Użycie: build-android.sh ANDROID_JAR BUILD_TOOLS ECJ_JAR KEYSTORE PASS_FILE OUTPUT_APK'
  exit 2
fi
platform="$(realpath "$1")"
tools="$(realpath "$2")"
compiler="$(realpath "$3")"
keystore="$(realpath "$4")"
passfile="$(realpath "$5")"
apk="$(realpath -m "$6")"
cd "$(dirname "$0")"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp/classes" "$tmp/dex" "$tmp/assets"
cp dist/index.html "$tmp/assets/index.html"

"$tools/aapt2" compile --dir android/res -o "$tmp/res.zip"
"$tools/aapt2" link -I "$platform" --manifest android/AndroidManifest.xml -A "$tmp/assets" \
  -o "$tmp/unsigned.apk" "$tmp/res.zip"
java -jar "$compiler" -source 8 -target 8 -encoding UTF-8 -proc:none \
  -classpath "$platform" -d "$tmp/classes" android/src/MainActivity.java
find "$tmp/classes" -name '*.class' -print > "$tmp/classes.txt"
"$tools/d8" --min-api 29 --lib "$platform" --output "$tmp/dex" @"$tmp/classes.txt"
zip -q -j "$tmp/unsigned.apk" "$tmp/dex/classes.dex"
"$tools/zipalign" -P 16 -f 4 "$tmp/unsigned.apk" "$tmp/aligned.apk"
"$tools/apksigner" sign --ks "$keystore" --ks-key-alias modelownia \
  --ks-pass "file:$passfile" --v4-signing-enabled false --out "$apk" "$tmp/aligned.apk"
"$tools/apksigner" verify --verbose "$apk"
"$tools/zipalign" -c -P 16 4 "$apk"
