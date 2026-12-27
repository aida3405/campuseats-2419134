import { useOnlineStatus } from "../hooks/useOnlineStatus";

// lab 11 B2: tell user what still works when signal drops
function OfflineBanner() {
    const online = useOnlineStatus()
    if (online) return null

    return (
        <p className="offline-banner" role="status">
            You are offline. Menus and orders are from your last visit. New orders are
            saved on this phone and sent when you reconnect.
        </p>
    )
}

export default OfflineBanner