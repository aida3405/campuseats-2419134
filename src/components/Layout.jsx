import { Outlet } from 'react-router'
import { Suspense } from 'react'
import { Loading } from './Status.jsx'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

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
        </>
    )
}

export default Layout