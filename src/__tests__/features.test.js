import { describe, it, expect } from 'vitest'
import { filterByMaxSpice } from '../features.js'

const menuItems = [
    { id: 'x1', name: 'Plain Rice', spiceLevel: 0 },
    { id: 'x2', name: 'Mild Curry', spiceLevel: 2 },
    { id: 'x3', name: 'Spicy Sambal', spiceLevel: 3 },
    { id: 'x4', name: 'No Spice Field Item' },
]

describe('filterByMaxSpice', () => {
    it('filters items when max spice is 0', () => {
        const result = filterByMaxSpice(menuItems, 0)
        expect(result.map((i) => i.id)).toEqual(['x1', 'x4'])
    })

    it('includes items up to max spice 3', () => {
        const result = filterByMaxSpice(menuItems, 3)
        expect(result.map((i) => i.id)).toEqual(['x1', 'x2', 'x3', 'x4'])
    })

    it('handles items with no spiceLevel without crashing', () => {
        const onlyMissingSpice = [{ id: 'x', name: 'Mystery Dish' }]
        expect(filterByMaxSpice(onlyMissingSpice, 0)).toEqual([{ id: 'x', name: 'Mystery Dish'}])
    })
})