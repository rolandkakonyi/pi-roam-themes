import assert from "node:assert/strict";
import { it } from "node:test";
import { BACKGROUND_CONTEXT as context } from "@earendil-works/pi-roam/v1";
import { pageStandIns } from "@earendil-works/pi-roam/v1/testing/page";
import { waitFor } from "@testing-library/dom";
import { Palette } from "../plugin.ts";
import frost from "../web.tsx";

it("defaults to Graphite and follows the person's palette independently of Pi's theme", async (test) => {
	const page = await pageStandIns(
		{
			builtIns: ["things", "preferences"],
			facets: [{ name: "rolandk.frost", facet: frost }],
		},
		context,
	);
	test.after(() => page.close(context));
	const root = document.documentElement;
	root.dataset.colorScheme = "dark";
	page.render(<div />);
	await waitFor(() => assert.equal(root.dataset.frostPalette, "graphite"));
	for (const palette of ["silver", "iris", "pacific", "azure", "blue", "graphite"] as const) {
		page.behavior.setPreference(Palette, palette);
		await waitFor(() => assert.equal(root.dataset.frostPalette, palette));
	}
	assert.equal(root.dataset.colorScheme, "dark");
	assert.deepEqual(page.errors, []);
});
