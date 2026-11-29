# Desktop Scroll Window Switcher

A KDE Plasma 6 / KWin 6 Wayland window switcher triggered by vertical scrolling over the desktop.

This repository contains:

- A Plasma 6 containment-action plugin (`org.local.desktopscrollwindowswitcher`) that receives vertical scrolling over the desktop.
- A KWin 6 script (`desktop-scroll-one-window`) that cycles windows cleanly on Wayland, including when every window starts minimized.

## Behaviour

For each scroll step, the plugin moves forward or backward through the eligible window list, minimizes every other eligible window, then unminimizes, raises, and focuses the selected window. The list wraps at both ends. The script remembers the last selected window, so cycling continues even when no window is currently active.

It cycles normal windows and dialogs on the current activity and virtual desktop under the pointer. Panels, the desktop, popups, non-focusable windows, non-minimizable windows, and windows marked to skip the task switcher are ignored.

## Dependencies

### Arch Linux

```bash
sudo pacman -S --needed base-devel cmake extra-cmake-modules \
    qt6-base kcoreaddons libplasma
```

## Build and install

Clone the repository and run the installer:

```bash
git clone https://github.com/UHAXM1/desktop-scroll-window-switcher.git
cd desktop-scroll-window-switcher
./install.sh
```

The installer compiles the native Plasma plugin, installs it under `/usr`, installs the KWin script for your user, enables the script, reloads KWin, and restarts Plasma Shell.

## Assign the desktop action

1. Right-click an empty part of the desktop.
2. Open **Desktop and Wallpaper**.
3. Select **Mouse Actions**.
4. Remove or replace the existing **Vertical-Scroll** assignment.
5. Assign **Cycle One Window at a Time** to **Vertical-Scroll**.
6. Apply the settings.

## Manual compilation

```bash
cmake -S . -B build \
    -DCMAKE_BUILD_TYPE=Release \
    -DCMAKE_INSTALL_PREFIX=/usr
cmake --build build --parallel "$(nproc)"
sudo cmake --install build
```

### Rebuilding after Plasma updates

If a Plasma update requires rebuilding the native plugin:

```bash
cmake --fresh -S . -B build \
    -DCMAKE_BUILD_TYPE=Release \
    -DCMAKE_INSTALL_PREFIX=/usr
cmake --build build --parallel "$(nproc)"

systemctl --user stop plasma-plasmashell.service
sudo cmake --install build
systemctl --user start plasma-plasmashell.service
```

## Test before assigning scrolling

Test forward:

```bash
qdbus6 org.kde.kglobalaccel /component/kwin \
    org.kde.kglobalaccel.Component.invokeShortcut \
    "Desktop Scroll: Next Window"
```

Test backward:

```bash
qdbus6 org.kde.kglobalaccel /component/kwin \
    org.kde.kglobalaccel.Component.invokeShortcut \
    "Desktop Scroll: Previous Window"
```

Confirm both actions are registered:

```bash
qdbus6 org.kde.kglobalaccel /component/kwin \
    org.kde.kglobalaccel.Component.shortcutNames | grep "Desktop Scroll"
```

## Troubleshooting

Confirm the native plugin was installed:

```bash
ls "$(qtpaths6 --plugin-dir)/plasma/containmentactions/" | \
    grep desktopscrollwindowswitcher
```

Confirm the KWin script was installed:

```bash
find ~/.local/share/kwin/scripts/desktop-scroll-one-window -type f
```

If the D-Bus test works but scrolling does not, the KWin logic is working and the problem is the Desktop Mouse Actions assignment.

If the two actions are not listed, open **System Settings -> Window Management -> KWin Scripts**, disable and re-enable **Desktop Scroll: One Window at a Time**, then run:

```bash
qdbus6 org.kde.KWin /KWin reconfigure
```

If it still does not load, log out and back in once.

View Plasma Shell logs with:

```bash
journalctl --user -f -u plasma-plasmashell.service
```

## Reverse direction

Natural scrolling may invert the physical direction. To reverse only this plugin, swap `ForwardAction` and `BackwardAction` in `src/desktopscrollwindowswitcher.cpp`, then rerun `./install.sh`.

## Uninstall

```bash
./uninstall.sh
```

## License

This project is licensed under the [GNU General Public License v3.0 or later](LICENSE).
