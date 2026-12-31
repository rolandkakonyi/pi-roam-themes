import { type WorkspaceId } from "@earendil-works/pi-roam/v1";
import { createPortal, KeyboardArrowDownIcon, useLocate, useNames } from "@earendil-works/pi-roam/v1/web";
import { type RailModel, RailRowView } from "@earendil-works/pi-roam/v1/web/coding";
import { useLayoutEffect, useMemo, useState } from "react";

// The desktop tab band has no leading slot, and the phone strip's Add picker is private.
// Decorate those surfaces only when present; never replace the native tab models or handlers.
const band = '[data-coding-app="desktop"] > main > [data-coding-session] [data-pane-tabs]:has([data-pane-tab="transcript"])';
const title = '[data-title-bar][data-standalone-phone-bar] [data-title-bar-title]:has([data-coding-title="session"])';
const strip = '[data-coding-app="phone"] > main > [data-coding-session] [data-coding-strip]';
const anchors = "[data-pane-tab], [data-coding-title], [data-coding-strip], [data-coding-session]";

type Heading = { target: HTMLElement; id: WorkspaceId; phone: boolean };

export function useConversationHeading() {
	const [heading, setHeading] = useState<Heading>();
	useLayoutEffect(() => {
		const scan = () => {
			const tabs = document.querySelector(strip);
			const target = document.querySelector<HTMLElement>(tabs ? title : band);
			const id = (tabs ?? target)?.closest<HTMLElement>("[data-coding-session]")?.dataset.codingSession;
			setHeading(target && id ? { target, id: id as WorkspaceId, phone: !!tabs } : undefined);
		};
		const observer = new MutationObserver((changes) => {
			for (const { type, addedNodes, removedNodes } of changes) {
				if (type === "attributes") return scan();
				for (const node of [...addedNodes, ...removedNodes]) {
					if (node instanceof Element && (node.matches(anchors) || node.querySelector(anchors))) return scan();
				}
			}
		});
		observer.observe(document.body, { childList: true, subtree: true, attributeFilter: ["data-coding-session"] });
		scan();
		return () => observer.disconnect();
	}, []);
	return heading;
}

export function ConversationHeader({ model }: { model: RailModel }) {
	const heading = useConversationHeading();
	if (!heading) return null;
	const { target, id, phone } = heading;
	if (!phone) return createPortal(<DesktopTitle id={id} />, target);
	const slot = target.closest('[data-title-bar-slot="title"]');
	return (
		<>
			{createPortal(<Views />, target)}
			{slot && createPortal(<SessionActions model={model} id={id} />, slot, id)}
		</>
	);
}

// Stay in the rail's pin and menu contexts. The parent level supplies the
// native row even when search, folds or pagination keep it out of the list.
function SessionActions({ model, id }: { model: RailModel; id: WorkspaceId }) {
	const location = useLocate({ kind: "workspace", workspace: id });
	const path = useMemo(() => location.kind === "ready" && location.placement === "workspace"
		? location.path.slice(0, -1).map((part) => part.workspace)
		: [], [location]);
	const level = model.source.useLevel(path.at(-1), path);
	if (level.kind !== "ready") return null;
	const row = model.level(level.value).sessions.find((session) => session.workspace === id);
	if (!row || row.kind !== "workspace" || row.presence.kind !== "present") return null;
	return (
		<div data-focus-session-actions="">
			<RailRowView model={model} row={row} />
		</div>
	);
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
