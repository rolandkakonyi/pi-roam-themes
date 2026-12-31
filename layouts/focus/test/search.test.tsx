import assert from "node:assert/strict";
import { it } from "node:test";
import { componentPage } from "@earendil-works/pi-roam/v1/testing/component";
import { useState } from "react";
import { SessionSearch } from "../web.tsx";

function Search() {
	const [query, set] = useState("");
	return <SessionSearch remote query={query} onChange={set} />;
}

it("clears the session search and returns focus for the next query", async () => {
	const page = await componentPage();
	page.render(<Search />);
	const input = await page.screen.findByRole<HTMLInputElement>("searchbox");
	const clear = { name: "Clear session search" };
	assert.equal(page.screen.queryByRole("button", clear), null);
	await page.user.type(input, "Add");
	await page.user.click(await page.screen.findByRole("button", clear));
	assert.equal(input.value, "");
	assert.equal(document.activeElement, input);
	assert.equal(page.screen.queryByRole("button", clear), null);
	await page.user.keyboard(" ");
	await page.user.tab();
	assert.equal(document.activeElement, await page.screen.findByRole("button", clear));
	await page.user.keyboard("{Enter}");
	assert.equal(input.value, "");
	assert.equal(document.activeElement, input);
});
