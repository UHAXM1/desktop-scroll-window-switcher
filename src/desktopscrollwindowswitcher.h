#pragma once

#include <plasma/containmentactions.h>

class QString;

class DesktopScrollWindowSwitcher final : public Plasma::ContainmentActions
{
    Q_OBJECT

public:
    explicit DesktopScrollWindowSwitcher(QObject *parent, const QVariantList &args);

    void performNextAction() override;
    void performPreviousAction() override;

private:
    static void invokeKWinAction(const QString &actionName);
};
