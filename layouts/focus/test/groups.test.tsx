import assert from "node:assert/strict";
import { it } from "node:test";
import { groups, midnight } from "../groups.ts";

const today = new Date(2026, 2, 9);
const yesterday = new Date(2026, 2, 8);
const rows = [
	{ name: "Inspect menu", project: "Sidebar", touchedAt: today.getTime() + 1 },
	{ name: "Test motion", project: "Sidebar", touchedAt: today.getTime() },
	{ name: "Motion", project: "Composer", touchedAt: today.getTime() - 1 },
];

it("groups by local date, retaining activity order at midnight", () => {
	assert.equal(midnight(today, -1), yesterday.getTime());
	assert.deepEqual([...groups(rows, "")], [
		[today.getTime(), rows.slice(0, 2)],
		[yesterday.getTime(), rows.slice(2)],
	]);
});

it("matches projects and titles case-insensitively without empty days", () => {
	assert.deepEqual([...groups(rows, "  SIDEbar ").values()], [rows.slice(0, 2)]);
	assert.deepEqual([...groups(rows, "motion").values()].flat(), rows.slice(1));
	assert.equal(groups(rows, "unknown").size, 0);
});
