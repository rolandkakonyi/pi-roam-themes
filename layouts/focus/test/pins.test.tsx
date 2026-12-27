import assert from "node:assert/strict";
import { it } from "node:test";
import { BACKGROUND_CONTEXT as context, PI_WORKSPACE, type WorkspaceId } from "@earendil-works/pi-roam/v1";
import { Project } from "@earendil-works/pi-roam/v1/coding";
import { SessionWorkspace } from "@earendil-works/pi-roam/v1/sessions";
import { pageStandIns } from "@earendil-works/pi-roam/v1/testing/page";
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

it("follows native pins and project renames without a Recent session list", async (test) => {
	const page = await pageStandIns({ builtIns: ["things"] }, context);
	test.after(() => page.close(context));
	const project = crypto.randomUUID() as WorkspaceId;
	const session = crypto.randomUUID() as WorkspaceId;
	page.behavior.addChild(PI_WORKSPACE, {
		workspace: project, kind: Project.name, name: "Northstar",
		children: [{ workspace: session, kind: SessionWorkspace.name, name: "Sidebar" }],
	});
	page.render(<Rail />);
	const section = await page.screen.findByRole("region", { name: "Pinned" });
	const pin = document.createElement("li");
	pin.dataset.codingPinnedItem = session;
	section.append(pin);
	await waitFor(() => assert.equal(pin.textContent, "Northstar"));
	page.behavior.rename(project, "Orbit");
	await waitFor(() => assert.equal(pin.textContent, "Orbit"));
	pin.remove();
	await waitFor(() => assert.equal(pin.childElementCount, 0));
	assert.deepEqual(page.errors, []);
});
