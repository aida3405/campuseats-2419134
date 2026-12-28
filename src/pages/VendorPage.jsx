import { useEffect, useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'

function SavedSpiceSlider({ uid, maxSpice, urlMaxSpice, onChangeMaxSpice }) {
    const [savedSpice, setSavedSpice] = useLocalStorage(`ce-spice-${uid}`, maxSpice)

    useEffect(() => {
        if (urlMaxSpice !== null) {
            onChangeMaxSpice(urlMaxSpice)
        } else {
            onChangeMaxSpice(Number(savedSpice ?? 3))
        }
    }, [savedSpice, urlMaxSpice, onChangeMaxSpice])

    function handleChange(e) {
        const next = Number(e.target.value)
        setSavedSpice(next)
        onChangeMaxSpice(next)
    }

    return (
        <input type="range" id="spiceRange" min="0" max="3" value={maxSpice} onChange={handleChange} 
        style={{ display: 'block', width: '100%', maxWidth: '300px', marginTop: '0.5rem' }}/>
    )
}

export default function VendorPage() {
    const { id } = useParams()
    const [searchParams, setSearchParams] = useSearchParams()
    const { user } = useAuth()

    const maxSpiceParam = searchParams.get('maxSpice')
    const parsed = maxSpiceParam !== null ? Number(maxSpiceParam) : NaN
    const urlMaxSpice = !Number.isNaN(parsed)
        ? Math.min(3, Math.max(0, parsed))
        : null

    //const [maxSpice, setMaxSpice] = useLocalStorage('campuseats-max-spice', 3)
    //login in
    const [userMaxSpice, setUserMaxSpice] = useState(urlMaxSpice ?? 3)
    //initial state set 3
    const [guestMaxSpice, setGuestMaxSpice] = useState(urlMaxSpice ?? 3)

    useEffect(() => {
        if (urlMaxSpice !== null) {
            setGuestMaxSpice(urlMaxSpice)
        }
    }, [urlMaxSpice])
    
    const activeMaxSpice = user ? userMaxSpice : guestMaxSpice
    const { vendor, menu, loading, error } = useVendor(id, activeMaxSpice)

    function handleSpiceChange(next) {
        if (searchParams.has('maxSpice')) {
            const nextParams = new URLSearchParams(searchParams)
            nextParams.delete('maxSpice')
            setSearchParams(nextParams, { replace: true })
        } if (user) {
            setUserMaxSpice(next)
        } else {
            setGuestMaxSpice(next)
        }
    }

    if (loading) return <Loading />
    if (error) {
        return <ErrorMessage message={error} onRetry={() => 
        window.location.reload()} />
    }

    if (!vendor) {
        return (
            <div className="box">
                <h2>Vendor not found</h2>
                <p>The vendor you are looking for does not exist.</p>
                <Link to="/">Back to Vendors</Link>
            </div>
        )
    }

    const itemsWithVendor = menu.map((item) => ({
        ...item,
        vendorName: vendor.name,
        vendorOwnerUid: vendor.ownerUid ?? null
    }))

    return (
        <div key={id}>
            <Link to="/" style={{ display: 'inline-block', marginBottom: '1rem'}}>
            &larr; All vendors</Link>
            <h2 className="section-title">Menu: {vendor.name}</h2>

            <div className="filter-container" style={{ margin: '1rem 0' }}>
                <label htmlFor="spiceRange">
                    <img src="/chilli.svg" alt="" className="spice-icon" width="16" height="16" />
                    Max Spice Level: <strong>{activeMaxSpice}</strong>
                </label>
                {user ? (
                    <SavedSpiceSlider
                        uid={user.uid}
                        maxSpice={activeMaxSpice}
                        urlMaxSpice={urlMaxSpice}
                        onChangeMaxSpice={handleSpiceChange}
                        />
                ) : (
                <input
                type = "range"
                id = "spiceRange"
                min = "0"
                max = "3"
                value = {guestMaxSpice}
                onChange = {(e) => handleSpiceChange(Number(e.target.value))}
                style={{ display: 'block', width: '100%', maxWidth: '300px', marginTop: '0.5rem' }}
                />
                )}
            </div>
            <MenuList items={itemsWithVendor} />
        </div>
    )
}