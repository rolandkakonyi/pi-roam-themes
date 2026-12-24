import assert from "node:assert/strict";
import { it } from "node:test";
import { overflow, readUsage } from "../usage.ts";

it("distinguishes loading or unknown context from real zero and follows Pi's warnings and formatted cost", () => {
	const root = document.createElement("div");
	root.innerHTML = `<button data-figure="context"><span role="meter" aria-valuenow="0"></span>
		<span data-figure-loading>0.0K/000K</span></button>
		<button data-figure="cost"><span data-figure-loading>$0.00</span></button>`;
	assert.deepEqual(readUsage(root), {});
	const [value, cost] = root.querySelectorAll("[data-figure-loading]");
	assert.ok(value && cost);
	value.setAttribute("data-figure-value", "");
	cost.setAttribute("data-figure-value", "");
	cost.textContent = "<$0.01";
	for (const unknown of ["–/128K", "7K/–"]) {
		value.textContent = unknown;
		assert.deepEqual(readUsage(root), { cost: "<$0.01" });
	}
	value.textContent = "0/128K";
	assert.equal(readUsage(root).percent, 0);
	const meter = root.querySelector('[role="meter"]');
	assert.ok(meter);
	meter.setAttribute("aria-valuenow", "95.2");
	meter.setAttribute("data-semantic", "negative");
	value.textContent = "122K/128K";
	cost.textContent = "$8.42";
	assert.deepEqual(readUsage(root), { percent: 95.2, tone: "negative", cost: "$8.42" });
});

it("keeps More for unknown actions and mounts an overflowed diff observer only once", () => {
	const button = (part: string) => ({ slot: "footer" as const, part, component: () => null });
	const notes = button("rolandk.quote.annotations");
	const remote = button("rolandkakonyi.remotes.pi-picker");
	const diff = button("rolandk.diffs.diffs");
	const control = { ...button("draft"), slot: "controls" as const };
	assert.deepEqual(overflow([notes, control, remote, diff]), { empty: true, diff: diff.component });
	assert.deepEqual(overflow([notes, diff, remote]), { empty: true, diff: undefined });
	assert.deepEqual(overflow([notes, remote, diff, button("extra")]), { empty: false, diff: diff.component });
	assert.equal(overflow([remote, diff, notes]).empty, false);
});
