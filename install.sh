#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
BUILD="$ROOT/build"
SCRIPT_ID="desktop-scroll-one-window"
SCRIPT_DEST="$HOME/.local/share/kwin/scripts/$SCRIPT_ID"

cmake -S "$ROOT" -B "$BUILD" \
    -DCMAKE_BUILD_TYPE=Release \
    -DCMAKE_INSTALL_PREFIX=/usr
cmake --build "$BUILD" --parallel "$(nproc)"
sudo cmake --install "$BUILD"

rm -rf "$SCRIPT_DEST"
mkdir -p "$(dirname "$SCRIPT_DEST")"
cp -a "$ROOT/kwin-script" "$SCRIPT_DEST"

kwriteconfig6 --file kwinrc --group Plugins \
    --key "${SCRIPT_ID}Enabled" true
qdbus6 org.kde.KWin /KWin reconfigure

if systemctl --user --quiet is-active plasma-plasmashell.service; then
    systemctl --user restart plasma-plasmashell.service
else
    kquitapp6 plasmashell || true
    kstart6 plasmashell >/dev/null 2>&1 &
fi

echo
echo "Installation finished."
echo "Assign 'Cycle One Window at a Time' to Vertical-Scroll in:"
echo "Desktop and Wallpaper -> Mouse Actions"
