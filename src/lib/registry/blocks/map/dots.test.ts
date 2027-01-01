import { describe, it, expect } from "vitest";
import { buildDots } from "./dots.js";

const square = (r: number) => [
	[-r, -r],
	[r, -r],
	[r, r],
	[-r, r],
	[-r, -r],
];
const data: GeoJSON.FeatureCollection<GeoJSON.Polygon> = {
	type: "FeatureCollection",
	features: [
		{
			type: "Feature",
			id: 7,
			properties: { code: "A" },
			geometry: { type: "Polygon", coordinates: [square(4), square(1)] },
		},
	],
};
describe("buildDots", () => {
	it.each([false, true])(
		"preserves properties, closes rings and excludes holes (globe %s)",
		(globe) => {
			const [feature] = buildDots(data, 3, 0.6, globe).features;
			expect(feature).toMatchObject({ id: 7, properties: { code: "A" } });
			expect(feature.geometry.coordinates).toHaveLength(8);
			for (const [ring] of feature.geometry.coordinates) {
				expect(ring).toHaveLength(17);
				expect(ring[0]).toEqual(ring.at(-1));
				expect(Math.hypot(...ring[0])).toBeGreaterThan(1);
			}
		}
	);
	it("skips invalid spacing", () =>
		expect(buildDots(data, 0, 1, false).features[0].geometry.coordinates).toEqual([]));
});
