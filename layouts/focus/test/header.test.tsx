import assert from "node:assert/strict";
import { it } from "node:test";
import { componentPage } from "@earendil-works/pi-roam/v1/testing/component";
import { waitFor } from "@testing-library/dom";
import { useConversationHeading } from "../header.tsx";

it("reclaims the install shortcut's space only when the phone session menu is available", async () => {
	const page = await componentPage({ viewport: { phone: true, width: 393, height: 852 } });
	page.render(
		<header data-title-bar="" data-top-bar="phone">
			<div data-title-bar-item=""><button data-desktop-apps-install="">Install as app</button></div>
			<div data-title-bar-item=""><button>Sidebar</button></div>
			<div data-focus-session-actions=""><button>More</button></div>
		</header>,
	);
	const bar = await page.screen.findByRole("banner");
	const item = page.screen.getByText("Install as app").parentElement;
	assert.ok(item);
	assert.equal(item.getClientRects().length, 0);
	assert.ok(page.screen.getByRole("button", { name: "Sidebar" }));
	assert.ok(page.screen.getByRole("button", { name: "More" }));
	bar.dataset.topBar = "row";
	assert.ok(item.getClientRects().length);
	bar.dataset.topBar = "phone";
	bar.querySelector("[data-focus-session-actions]")?.remove();
	assert.ok(item.getClientRects().length);
});

function Heading() {
	const heading = useConversationHeading();
	return <output>{heading?.phone ? heading.id : ""}</output>;
}

it("targets the current mobile session when the title and tab strip are reused", async () => {
	const page = await componentPage();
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
