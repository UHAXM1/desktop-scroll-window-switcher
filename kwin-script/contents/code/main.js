const trackedWindows = [];
let lastWindow = null;

function addWindow(window) {
    if (window && trackedWindows.indexOf(window) === -1) {
        trackedWindows.push(window);
    }
}

function removeWindow(window) {
    const index = trackedWindows.indexOf(window);
    if (index !== -1) {
        trackedWindows.splice(index, 1);
    }
    if (lastWindow === window) {
        lastWindow = null;
    }
}

function desktopAtPointer() {
    if (typeof workspace.currentDesktopForScreen === "function" &&
            typeof workspace.screenAt === "function") {
        const output = workspace.screenAt(workspace.cursorPos);
        if (output) {
            return workspace.currentDesktopForScreen(output);
        }
    }
    return workspace.currentDesktop;
}

function isOnDesktop(window, desktop) {
    if (window.onAllDesktops || !desktop) {
        return true;
    }

    const desktops = window.desktops;
    for (let i = 0; i < desktops.length; ++i) {
        if (desktops[i] === desktop || desktops[i].id === desktop.id) {
            return true;
        }
    }
    return false;
}

function isOnCurrentActivity(window) {
    const activities = window.activities;
    return activities.length === 0 || activities.indexOf(workspace.currentActivity) !== -1;
}

function isEligible(window, desktop) {
    return window &&
        !window.deleted &&
        window.managed &&
        (window.normalWindow || window.dialog) &&
        !window.skipSwitcher &&
        window.wantsInput &&
        window.minimizable &&
        isOnDesktop(window, desktop) &&
        isOnCurrentActivity(window);
}

function eligibleWindows() {
    const desktop = desktopAtPointer();
    return trackedWindows.filter(window => isEligible(window, desktop));
}

function cycleWindow(step) {
    const windows = eligibleWindows();
    if (windows.length === 0) {
        lastWindow = null;
        return;
    }

    let currentIndex = windows.indexOf(workspace.activeWindow);
    if (currentIndex === -1) {
        currentIndex = windows.indexOf(lastWindow);
    }

    let targetIndex;
    if (currentIndex === -1) {
        targetIndex = step > 0 ? 0 : windows.length - 1;
    } else {
        targetIndex = (currentIndex + step + windows.length) % windows.length;
    }

    const target = windows[targetIndex];

    for (let i = 0; i < windows.length; ++i) {
        const window = windows[i];
        if (window !== target && !window.minimized) {
            window.minimized = true;
        }
    }

    if (target.minimized) {
        target.minimized = false;
    }

    workspace.raiseWindow(target);
    workspace.activeWindow = target;
    lastWindow = target;
}

const initialWindows = workspace.stackingOrder;
for (let i = 0; i < initialWindows.length; ++i) {
    addWindow(initialWindows[i]);
}

workspace.windowAdded.connect(addWindow);
workspace.windowRemoved.connect(removeWindow);

registerShortcut(
    "Desktop Scroll: Next Window",
    "Desktop Scroll: Next Window",
    "",
    () => cycleWindow(1)
);

registerShortcut(
    "Desktop Scroll: Previous Window",
    "Desktop Scroll: Previous Window",
    "",
    () => cycleWindow(-1)
);
