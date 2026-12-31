import assert from "node:assert/strict";
import { it } from "node:test";
import { Project } from "@earendil-works/pi-roam/v1/coding";
import { SessionWorkspace } from "@earendil-works/pi-roam/v1/sessions";
import { componentPage } from "@earendil-works/pi-roam/v1/testing/component";
import { waitFor } from "@testing-library/dom";
import { usePinnedProjects } from "../pins.tsx";

function Rail() {
	const { watch, subtitles } = usePinnedProjects();
	return (
		<nav data-coding-rail="">
			<div ref={watch}>{subtitles}</div>
			<section aria-label="Pinned" data-coding-section="pi.coding.pinned-section" />
		</nav>
	);
}

it("follows native pins and project renames without a Recent session list", async () => {
	const page = await componentPage();
	const by = { kind: "person", person: page.person } as const;
	const project = await page.things.makeWorkspace({
		workspace: page.team, kind: Project.name, name: "Northstar", input: { folder: "/tmp" }, by,
	});
	const session = await page.things.makeWorkspace({
		workspace: project, kind: SessionWorkspace.name, name: "Sidebar", input: {}, by,
	});
	page.render(<Rail />);
	const section = await page.screen.findByRole("region", { name: "Pinned" });
	const pin = document.createElement("li");
	pin.dataset.codingPinnedItem = session;
	section.append(pin);
	await waitFor(() => assert.equal(pin.textContent, "Northstar"));
	await page.things.renameWorkspace({ workspace: project, name: "Orbit" });
	await waitFor(() => assert.equal(pin.textContent, "Orbit"));
	pin.remove();
	await waitFor(() => assert.equal(pin.childElementCount, 0));
	assert.deepEqual(page.errors, []);
});
