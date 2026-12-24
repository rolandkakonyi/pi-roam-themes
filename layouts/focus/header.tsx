import { type WorkspaceId } from "@earendil-works/pi-roam/v1";
import { createPortal, KeyboardArrowDownIcon, useLocate, useNames } from "@earendil-works/pi-roam/v1/web";
import { useLayoutEffect, useState } from "react";

// The desktop tab band has no leading slot, and the phone strip's Add picker is private.
// Decorate those surfaces only when present; never replace the native tab models or handlers.
const band = '[data-coding-app="desktop"] > main > [data-coding-session] [data-pane-tabs]:has([data-pane-tab="transcript"])';
const title = '[data-title-bar][data-standalone-phone-bar] [data-title-bar-title]:has([data-coding-title="session"])';
const strip = '[data-coding-app="phone"] > main > [data-coding-session] [data-coding-strip]';
const anchors = "[data-pane-tab], [data-coding-title], [data-coding-strip], [data-coding-session]";

export function ConversationHeader() {
	const [target, setTarget] = useState<HTMLElement | null>(null);
	useLayoutEffect(() => {
		const scan = () => setTarget(document.querySelector<HTMLElement>(document.querySelector(strip) ? title : band));
		const observer = new MutationObserver((changes) => {
			for (const { addedNodes, removedNodes } of changes) {
				for (const node of [...addedNodes, ...removedNodes]) {
					if (node instanceof Element && (node.matches(anchors) || node.querySelector(anchors))) return scan();
				}
			}
		});
		observer.observe(document.body, { childList: true, subtree: true });
		scan();
		return () => observer.disconnect();
	}, []);
	if (!target) return null;
	const id = target.closest<HTMLElement>("[data-coding-session]")?.dataset.codingSession;
	return createPortal(id ? <DesktopTitle id={id as WorkspaceId} /> : <Views />, target);
}

function DesktopTitle({ id }: { id: WorkspaceId }) {
	const names = useNames();
	const location = useLocate({ kind: "workspace", workspace: id });
	if (location.kind !== "ready" || location.placement !== "workspace") return null;
	const parent = location.path.at(-2);
	return (
		<div data-focus-heading="">
			<strong>{names.place(location.row.kind, location.row.name)}</strong>
			{parent && <small>{names.place(parent.kind, parent.name)}</small>}
		</div>
	);
}

function Views() {
	const [open, setOpen] = useState(false);
	return (
		<button type="button" data-focus-views="" aria-label="Session tabs" aria-expanded={open} onClick={() => setOpen(!open)}>
			<KeyboardArrowDownIcon />
		</button>
	);
}
