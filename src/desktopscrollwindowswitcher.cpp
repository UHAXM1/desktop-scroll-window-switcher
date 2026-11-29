#include "desktopscrollwindowswitcher.h"

#include <KPluginFactory>
#include <QDBusConnection>
#include <QDBusMessage>
#include <QDBusPendingCall>
#include <QString>

namespace
{
constexpr auto ForwardAction = "Desktop Scroll: Next Window";
constexpr auto BackwardAction = "Desktop Scroll: Previous Window";
}

DesktopScrollWindowSwitcher::DesktopScrollWindowSwitcher(QObject *parent, const QVariantList &args)
    : Plasma::ContainmentActions(parent, args)
{
}

void DesktopScrollWindowSwitcher::performNextAction()
{
    invokeKWinAction(QString::fromLatin1(ForwardAction));
}

void DesktopScrollWindowSwitcher::performPreviousAction()
{
    invokeKWinAction(QString::fromLatin1(BackwardAction));
}

void DesktopScrollWindowSwitcher::invokeKWinAction(const QString &actionName)
{
    QDBusMessage message = QDBusMessage::createMethodCall(
        QStringLiteral("org.kde.kglobalaccel"),
        QStringLiteral("/component/kwin"),
        QStringLiteral("org.kde.kglobalaccel.Component"),
        QStringLiteral("invokeShortcut"));
    message << actionName;
    QDBusConnection::sessionBus().asyncCall(message);
}

K_PLUGIN_CLASS_WITH_JSON(DesktopScrollWindowSwitcher, "metadata.json")

#include "desktopscrollwindowswitcher.moc"
