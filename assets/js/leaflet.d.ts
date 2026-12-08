// The theme ships Leaflet itself and loads it as a plain script, so it lives on
// the global object rather than in an import. The types come from @types/leaflet, which
// a project that type-checks this theme brings along.
import type * as Leaflet from 'leaflet'

declare global {
    const L: typeof Leaflet
}

declare module 'leaflet' {
    interface Map {
        // null lifts the restriction again, which @types/leaflet leaves out
        setMaxBounds(bounds: LatLngBoundsExpression | null): this
    }
}
