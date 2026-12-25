import { useEffect, useState } from 'react'

export function useInstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState(null)

    useEffect(() => {
        const handleBeforeInstall = (event) => {
            event.preventDefault() //stop browser's mini-infobar
            setDeferredPrompt(event)
        }

        const handleAppInstalled = () => {
            setDeferredPrompt(null)
        }

        window.addEventListener('beforeinstallprompt', handleBeforeInstall)
        window.addEventListener('appinstalled', handleAppInstalled)
        
        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
            window.removeEventListener('appinstalled', handleAppInstalled)
        }
    }, [])

    async function install() {
        if (!deferredPrompt) return null
        deferredPrompt.prompt()
        const { outcome } = await deferredPrompt.userChoice
        setDeferredPrompt(null)
        return outcome //accepted or dismissed
    }

    return {
        canInstall: Boolean(deferredPrompt),
        install,
    }
}