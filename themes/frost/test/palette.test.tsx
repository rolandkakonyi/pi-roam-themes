import assert from "node:assert/strict";
import { it } from "node:test";
import { BACKGROUND_CONTEXT as context } from "@earendil-works/pi-roam/v1";
import { componentPage } from "@earendil-works/pi-roam/v1/testing/component";
import { PreferenceViews } from "@earendil-works/pi-roam/v1/web/preferences";
import { waitFor } from "@testing-library/dom";
import { Palette } from "../plugin.ts";

it("defaults to Graphite and follows the person's palette independently of Pi's theme", async () => {
	const page = await componentPage({ builtIns: ["things", "preferences"] });
	const views = await page.host.registry(PreferenceViews, context);
	const Picker = views.value.find((view) => view.preference.name === Palette.name)?.component;
	assert.ok(Picker);
	const root = document.documentElement;
	root.dataset.colorScheme = "dark";
	page.render(<Picker label="Frost palette" description={undefined} />);
	await page.loaded();
	await waitFor(() => assert.equal(root.dataset.frostPalette, "graphite"));
	for (const palette of ["Silver", "Iris", "Pacific", "Azure", "Blue", "Graphite"]) {
		await page.user.click(page.screen.getByText("Frost palette"));
		await page.user.click(await page.screen.findByText(palette));
		await waitFor(() => assert.equal(root.dataset.frostPalette, palette.toLowerCase()));
	}
	assert.equal(root.dataset.colorScheme, "dark");
	assert.deepEqual(page.errors, []);
});
