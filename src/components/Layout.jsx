import { Outlet } from 'react-router'
import { Suspense } from 'react'
import { Loading } from './Status.jsx'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import ReloadPrompt from './ReloadPrompt.jsx'

function Layout() {
    return (
        <>
        <Header />
        <main className="container">
            <Suspense fallback={<Loading />}>
                <Outlet />
            </Suspense>
        </main>
        <Footer />
        <ReloadPrompt />
        </>
    )
}

export default Layout