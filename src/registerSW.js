export function registerSW() {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return

    window.addEventListener('load', () => {
        navigator.serviceWorker
            .register('/sw.js')
            .then((reg) => {
                console.log('Service worker registered, scope:', reg.scope)
            })
            .catch((err) => {
                console.error('Service worker registration failed:', err)
            })
    })
}