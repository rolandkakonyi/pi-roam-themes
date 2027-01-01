import assert from "node:assert/strict";
import { it } from "node:test";
import { Composer } from "@earendil-works/elanor-react";
import { componentPage } from "@earendil-works/pi-roam/v1/testing/component";
import "../focus.css";

it("places the native caret when clicking the edges of an empty session composer", async () => {
	const page = await componentPage();
	page.render(
		<div data-coding-app="phone">
			<div data-coding-session="test">
				<Composer.Root toText={value => value.join("")}>
					<Composer.InputGroup data-composer-field="">
						<Composer.Prompt data-message="" aria-label="Message" placeholder="Message Pi…" />
						<Composer.Controls>
							<Composer.Attach data-composer-attach="" aria-label="Attach" />
							<Composer.Submit data-composer-send="" aria-label="Send" />
						</Composer.Controls>
					</Composer.InputGroup>
				</Composer.Root>
			</div>
		</div>,
	);
	const prompt = await page.screen.findByRole("textbox", { name: "Message" });
	const field = prompt.closest("[data-composer-field]");
	assert.ok(field);
	const { left, width, top, bottom } = field.getBoundingClientRect();
	for (const y of [top + 5, bottom - 5]) {
		prompt.blur();
		await page.user.mouse.move({ x: left + width / 2, y });
		await page.user.mouse.down();
		await page.user.mouse.up();
		assert.equal(document.activeElement, prompt);
		assert.equal(document.getSelection()?.anchorNode, prompt);
		assert.equal(document.getSelection()?.anchorOffset, 0);
	}
	await page.user.keyboard("Hello");
	assert.equal(prompt.textContent, "Hello");
	assert.equal(field.getBoundingClientRect().height, bottom - top);
});
