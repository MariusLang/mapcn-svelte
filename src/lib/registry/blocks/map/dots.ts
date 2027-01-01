import type * as GeoJSON from "geojson";
export function buildDots<P extends GeoJSON.GeoJsonProperties>(
	data: GeoJSON.FeatureCollection<GeoJSON.Geometry, P>,
	spacing: number,
	size: number,
	isGlobe: boolean
): GeoJSON.FeatureCollection<GeoJSON.MultiPolygon, P> {
	return {
		type: "FeatureCollection",
		features: data.features.map(({ id, geometry, properties }) => {
			const rings =
				geometry?.type === "Polygon"
					? geometry.coordinates
					: geometry?.type === "MultiPolygon"
						? geometry.coordinates.flat()
						: [];

			return {
				type: "Feature",
				id,
				properties,
				geometry: {
					type: "MultiPolygon",
					coordinates: fillWithDots(rings, spacing, size, isGlobe),
				},
			};
		}),
	};
}

const RAD = Math.PI / 180;

// Dots are drawn as polygons because circle layers shrink near a globe's poles.
const DOT_SHAPE = Array.from({ length: 17 }, (_, i) => {
	const angle = ((i % 16) * Math.PI) / 8;
	return [Math.cos(angle), Math.sin(angle)];
});

// Walks a straight grid row by row, placing dots between the rings' borders.
function fillWithDots(
	rings: GeoJSON.Position[][],
	spacing: number,
	size: number,
	isGlobe: boolean
) {
	if (!Number.isFinite(spacing) || spacing <= 0 || size <= 0) return [];

	// Rows are even in degrees on a globe, in Mercator when flat.
	const toLat = (y: number) => (isGlobe ? y : (2 * Math.atan(Math.exp(y * RAD))) / RAD - 90);

	const dots: GeoJSON.Position[][][] = [];
	const radius = (size * spacing) / 2;
	// MapLibre smears fills past 85 degrees into the poles.
	const rows = Math.floor(((isGlobe ? 85 : 180) - radius) / spacing);
	for (let row = -rows; row <= rows; row++) {
		const y = row * spacing;
		const lat = toLat(y);
		const stretch = isGlobe ? 1 / Math.cos(lat * RAD) : 1;
		// On a globe, an odd number of dots keeps the row even across 180 degrees.
		const step = isGlobe ? 360 / (2 * Math.floor(180 / (spacing * stretch)) + 1) : spacing;

		// Each pair of crossings marks where the row enters and leaves a polygon.
		const crossings = getCrossings(lat, rings);
		for (let i = 0; i < crossings.length; i += 2) {
			const [enter, leave] = [crossings[i], crossings[i + 1]];
			for (let col = Math.ceil(enter / step); col * step < leave; col++) {
				dots.push([
					DOT_SHAPE.map(([dx, dy]) => [col * step + dx * radius * stretch, toLat(y + dy * radius)]),
				]);
			}
		}
	}
	return dots;
}

// Longitudes where a row crosses the rings, west to east.
function getCrossings(lat: number, rings: GeoJSON.Position[][]) {
	const crossings: number[] = [];
	for (const ring of rings) {
		for (let i = 1; i < ring.length; i++) {
			const a = ring[i - 1];
			const b = ring[i];
			if (a[1] > lat !== b[1] > lat) {
				crossings.push(a[0] + ((lat - a[1]) * (b[0] - a[0])) / (b[1] - a[1]));
			}
		}
	}
	return crossings.sort((a, b) => a - b);
}
