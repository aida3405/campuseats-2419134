import { describe, it, expect, vi, beforeEach} from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MenuItemCard from '../components/MenuItemCard.jsx'
import { useCart } from '../hooks/useCart.js'

vi.mock('../hooks/useCart.js', () => ({ useCart: vi.fn() })) //no real Firebase in tests
const addToCart = vi.fn() //a fake function that records its calls
//use this because I use addToCart through my code

const item = {
    id: 'x1', name: 'Nasi Lemak Ayam', description: 'Coconut rice', price: 7.5, category: 'Rice', available: true
}

beforeEach(() => {
    addToCart.mockReset()
    useCart.mockReturnValue({ addToCart})
})

describe('MenuItemCard', () => {
    it('shows the name and the price with two decimals', () => {
        render(<MenuItemCard item={item} />)
        expect(screen.getByText('Nasi Lemak Ayam')).toBeInTheDocument()
        expect(screen.getByText('RM 7.50')).toBeInTheDocument()
    })

    it('calls addToCart with the item when Add to cart is clicked', async () => {
        render(<MenuItemCard item={item} />)
        await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
        expect(addToCart).toHaveBeenCalledWith(item)
    })

    it('disables the button when the item is sold out', () => {
        render(<MenuItemCard item={{ ...item, available: false }} />)
        expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
    })
})