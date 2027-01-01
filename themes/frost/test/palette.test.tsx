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
	const colors = getComputedStyle(root);
	const token = (name: string) => colors.getPropertyValue(`--semantic-color-${name}`);
	const accents = ["background-fill-primary", "background-checkbox-selected", "focus-ring", "text-information"];
	const stock = accents.map(token);
	const warning = token("text-warning");
	for (const palette of ["Silver", "Iris", "Pacific", "Azure", "Blue", "Graphite"]) {
		await page.user.click(page.screen.getByText("Frost palette"));
		await page.user.click(await page.screen.findByText(palette));
		await waitFor(() => assert.equal(root.dataset.frostPalette, palette.toLowerCase()));
		if (palette === "Azure") {
			for (const [i, name] of accents.entries()) {
				assert.ok(token(name), name);
				assert.notEqual(token(name), stock[i], name);
			}
			assert.equal(token("background-switch-selected"), token("background-fill-selected"));
		} else {
			assert.deepEqual(accents.map(token), stock);
		}
		assert.equal(token("text-warning"), warning);
	}
	assert.equal(root.dataset.colorScheme, "dark");
	assert.deepEqual(page.errors, []);
});
