import type { WorkspaceId } from "@earendil-works/pi-roam/v1";
import { createPortal, useLocate, useNames } from "@earendil-works/pi-roam/v1/web";
import { useCallback, useState } from "react";

// Pi owns pin paging, placement and row menus. Decorate the rows it mounts,
// including pins older than the sessions loaded in Recent.
export function usePinnedProjects() {
	const [items, setItems] = useState<HTMLElement[]>([]);
	const watch = useCallback((controls: HTMLDivElement | null) => {
		const section = controls?.closest("[data-coding-rail]")?.querySelector('[data-coding-section="pi.coding.pinned-section"]');
		if (!section) return;
		const scan = () => {
			const next = [...section.querySelectorAll<HTMLElement>("[data-coding-pinned-item]")];
			setItems((old) => old.length === next.length && old.every((item, i) => item === next[i]) ? old : next);
		};
		const observer = new MutationObserver(scan);
		observer.observe(section, { childList: true, subtree: true });
		scan();
		return () => observer.disconnect();
	}, []);
	const subtitles = items.map((item) => {
		const id = item.dataset.codingPinnedItem as WorkspaceId;
		return createPortal(<PinnedProject id={id} />, item, id);
	});
	return { watch, subtitles };
}

function PinnedProject({ id }: { id: WorkspaceId }) {
	const location = useLocate({ kind: "workspace", workspace: id });
	const names = useNames();
	if (location.kind !== "ready" || location.placement !== "workspace") return null;
	const parent = location.path.at(-2);
	return parent ? <small>{names.place(parent.kind, parent.name)}</small> : null;
}
