import type { ComposerPart } from "@earendil-works/pi-roam/v1/web/transcript";

export type Usage = { percent?: number; cost?: string; tone?: string };

export function readUsage(root: Element): Usage {
	const context = root.querySelector('[data-figure="context"]');
	const meter = context?.querySelector('[role="meter"]');
	const raw = meter?.getAttribute("aria-valuenow");
	const value = context?.querySelector("[data-figure-value]")?.textContent;
	const usage: Usage = {};
	// The meter also reads zero during loading or when Pi shows a dash for used tokens or window size.
	if (raw && value && !value.includes("–") && Number.isFinite(Number(raw))) usage.percent = Number(raw);
	const tone = meter?.getAttribute("data-semantic");
	if (tone) usage.tone = tone;
	const cost = root.querySelector('[data-figure="cost"] [data-figure-value]')?.textContent;
	if (cost) usage.cost = cost;
	return usage;
}

// On phones Pi sends every footer part after the first two to More. In an existing
// session the remote start picker renders nothing and Diff Support is a hidden observer.
export function overflow(parts: readonly ComposerPart[]) {
	const more = parts.filter((part) => part.slot === "footer").slice(2);
	const empty = more.length > 0 && more.every(({ part }) =>
		part === "rolandkakonyi.remotes.pi-picker" || part === "rolandk.diffs.diffs",
	);
	// Even when other actions need More, its portal is outside the transcript scope
	// the diff observer watches. Mount the observer in the footer itself.
	const diff = more.find(({ part }) => part === "rolandk.diffs.diffs");
	return { empty, diff: diff?.component };
}
