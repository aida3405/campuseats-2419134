export function filterByMaxSpice(items, maxSpice) {
    if (maxSpice === '' || maxSpice == null || maxSpice === 'any') {
        return [...items]
    }
    const limit = Number(maxSpice)
    if (Number.isNaN(limit)) {
        return [...items]
    }
    return items.filter((item) => {
        const level = item.spiceLevel ?? 0
        return level <= limit
    })
}