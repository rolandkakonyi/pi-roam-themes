import assert from "node:assert/strict";
import { it } from "node:test";
import { componentPage } from "@earendil-works/pi-roam/v1/testing/component";
import { RowList, ValueRow } from "@earendil-works/pi-roam/v1/web";

it("wraps pinned Git sources inside the Plugins list on phones", async () => {
	const page = await componentPage({ viewport: { phone: true, width: 375, height: 812 } });
	const source = `git:github.com/example/command-center@${"ca83f60e".repeat(5)}`;
	page.render(
		<main style={{ overflow: "auto" }}>
			<RowList data={{ "data-chrome-plugins-list": "" }}>
				<ValueRow label="Command Center" href="#plugin" description={source} />
			</RowList>
		</main>,
	);
	const description = await page.screen.findByText(source);
	const main = page.screen.getByRole("main");
	assert.ok(description.clientWidth > 0);
	assert.equal(description.scrollWidth, description.clientWidth);
	assert.equal(main.scrollWidth, main.clientWidth);
});
