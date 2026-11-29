cmake_minimum_required(VERSION 3.20)
project(desktop-scroll-window-switcher VERSION 1.0.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_AUTOMOC ON)

find_package(ECM 6.0 REQUIRED NO_MODULE)
list(APPEND CMAKE_MODULE_PATH "${ECM_MODULE_PATH}")
include(KDEInstallDirs6)
include(KDECMakeSettings)
include(KDECompilerSettings NO_POLICY_SCOPE)

find_package(Qt6 6.5 REQUIRED COMPONENTS Core DBus)
find_package(KF6 6.0 REQUIRED COMPONENTS Config CoreAddons)
find_package(Plasma REQUIRED)

kcoreaddons_add_plugin(desktop_scroll_window_switcher
    SOURCES
        src/desktopscrollwindowswitcher.cpp
        src/desktopscrollwindowswitcher.h
    INSTALL_NAMESPACE "plasma/containmentactions"
)

set_target_properties(desktop_scroll_window_switcher PROPERTIES
    OUTPUT_NAME "org.local.desktopscrollwindowswitcher"
)

target_link_libraries(desktop_scroll_window_switcher PRIVATE
    Qt6::Core
    Qt6::DBus
    KF6::CoreAddons
    Plasma::Plasma
)
