#!/usr/bin/env bash
set -euo pipefail

SCRIPT_ID="desktop-scroll-one-window"
PLUGIN="$(qtpaths6 --plugin-dir)/plasma/containmentactions/org.local.desktopscrollwindowswitcher.so"

kwriteconfig6 --file kwinrc --group Plugins \
    --key "${SCRIPT_ID}Enabled" false
rm -rf "$HOME/.local/share/kwin/scripts/$SCRIPT_ID"
sudo rm -f "$PLUGIN"
qdbus6 org.kde.KWin /KWin reconfigure

if systemctl --user --quiet is-active plasma-plasmashell.service; then
    systemctl --user restart plasma-plasmashell.service
else
    kquitapp6 plasmashell || true
    kstart6 plasmashell >/dev/null 2>&1 &
fi

echo "Uninstalled. Remove the Vertical-Scroll assignment if Plasma retained it."
