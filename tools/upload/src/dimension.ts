export function resizedDimensions(width: number, height: number, maxLongEdge: number): {width: number, height: number} {
    if (width === 0 || height === 0) {
        throw new Error('You cannot have a dimension that equals 0')
    }
    
    const maxDimension = Math.max(width, height)
    
    if (maxDimension <= maxLongEdge) {
        return {width, height}
    }

    const scaleFactor = maxDimension / maxLongEdge 

    return {width: Math.round(width / scaleFactor), height: Math.round(height / scaleFactor)}
}