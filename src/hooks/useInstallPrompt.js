import { useEffect, useState } from 'react'

export function useInstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState(null)

    useEffect(() => {
        const handleBeforeInstall = (event) => {
            event.preventDefault() //stop browser's mini-infobar
            setDeferredPrompt(event)
        }

        const handdleAppInstalled = () => {
            setDeferredPrompt(null)
        }

        window.addEventListener('beforeinstallprompt', handleBeforeInstall)
        window.addEventListener('appinstalled', handdleAppInstalled)
        
        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
            windor.removeEventListener('appinstalled', handdleAppInstalled)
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