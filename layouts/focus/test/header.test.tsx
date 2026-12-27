import assert from "node:assert/strict";
import { it } from "node:test";
import { BACKGROUND_CONTEXT as context } from "@earendil-works/pi-roam/v1";
import { pageStandIns } from "@earendil-works/pi-roam/v1/testing/page";
import { waitFor } from "@testing-library/dom";
import { useConversationHeading } from "../header.tsx";

function Heading() {
	const heading = useConversationHeading();
	return <output>{heading?.phone ? heading.id : ""}</output>;
}

it("targets the current mobile session when the title and tab strip are reused", async (test) => {
	const page = await pageStandIns({}, context);
	test.after(() => page.close(context));
	page.render(
		<>
			<Heading />
			<header data-title-bar="" data-standalone-phone-bar="">
				<div data-title-bar-title=""><span data-coding-title="session">Chat</span></div>
			</header>
			<div data-coding-app="phone">
				<main><div data-coding-session="first"><div data-coding-strip="" /></div></main>
			</div>
		</>,
	);
	const target = await page.screen.findByText("first", {}, { timeout: 1500 });
	const session = document.querySelector<HTMLElement>("[data-coding-session]");
	assert.ok(session);
	session.dataset.codingSession = "second";
	await waitFor(() => assert.equal(target.textContent, "second"));
	session.remove();
	await waitFor(() => assert.equal(target.textContent, ""));
	assert.deepEqual(page.errors, []);
});
