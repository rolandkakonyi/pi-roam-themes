import { Button, SideNavigation } from "@earendil-works/elanor-react";
import { defineFacet, type SelectionRow, type WorkspaceId } from "@earendil-works/pi-roam/v1";
import { CodingApp } from "@earendil-works/pi-roam/v1/coding";
import {
	CloseIcon, Components, componentOf, ErrorLine, FolderIcon, plugin, SearchIcon,
	useAction, useNames, usePageSlot, useSelection, useTargetNames,
} from "@earendil-works/pi-roam/v1/web";
import { CodingRailSections, type RailModel, type RailRow, RailRowView } from "@earendil-works/pi-roam/v1/web/coding";
import { ComposerFooterView, composerPart } from "@earendil-works/pi-roam/v1/web/transcript";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import { groups, midnight } from "./groups.ts";
import { ConversationHeader } from "./header.tsx";
import { usePinnedProjects } from "./pins.tsx";
import { focus, Sessions } from "./plugin.ts";
import { StartOverflow, Toolbar } from "./toolbar.tsx";
import "./focus.css";

const filter = plugin(focus.name).pageSlot<{ view: string; query: string }>("filter", {
	initial: { view: "All", query: "" },
});

export default defineFacet((_host, self) => {
	composerPart(self, { slot: "below", part: focus.id("start-overflow"), component: StartOverflow });
	self.contribute(Components, [componentOf(ComposerFooterView, Toolbar, { replaces: true })]);
	self.contribute(CodingRailSections, [
		{ slot: "header", part: focus.id("controls"), order: 3, component: Controls },
		{ slot: "body", part: focus.id("recent"), order: 15, component: Recent },
	]);
});

function Controls({ model }: { model: RailModel }) {
	const pins = usePinnedProjects();
	const [{ view, query }, set] = usePageSlot(filter);
	const remote = model.sections.some(({ part }) => part === "rolandkakonyi.remotes.sessions");
	const search = view !== "Remote" && view !== "Projects";
	return (
		<div ref={pins.watch} data-focus-view={view} data-searching={query.trim() ? "" : undefined}>
			<ConversationHeader model={model} />
			{pins.subtitles}
			<h2>Sessions</h2>
			{search && <SessionSearch remote={remote} query={query} onChange={(query) => set({ view, query })} />}
			<div data-focus-filters="" role="group" aria-label="Session sources">
				{(remote ? ["All", "Local", "Remote"] : ["All"]).map((label) => (
					<button type="button" key={label} aria-pressed={view === label} onClick={() => set({ view: label, query: "" })}>
						{label}
					</button>
				))}
				<button type="button" title="Projects and archive" aria-label="Projects and archive" aria-pressed={view === "Projects"}
					onClick={() => set({ view: view === "Projects" ? "All" : "Projects", query: "" })}>
					<FolderIcon />{!remote && "Projects"}
				</button>
			</div>
		</div>
	);
}

export function SessionSearch({ remote, query, onChange }: {
	remote: boolean; query: string; onChange: (query: string) => void;
}) {
	const input = useRef<HTMLInputElement>(null);
	return (
		<div data-focus-search="">
			<label>
				<SearchIcon />
				<input ref={input} type="search" aria-label="Search local sessions"
					placeholder={remote ? "Search local sessions" : "Search sessions"} value={query}
					onChange={(event) => onChange(event.target.value)} />
			</label>
			{query !== "" && (
				<button type="button" aria-label="Clear session search"
					onMouseDown={(event) => event.preventDefault()}
					onClick={() => {
						onChange("");
						input.current?.focus();
					}}>
					<CloseIcon />
				</button>
			)}
		</div>
	);
}

function Recent({ model }: { model: RailModel }) {
	const [{ view, query }] = usePageSlot(filter);
	return view === "All" || view === "Local" ? <Local model={model} query={query} /> : null;
}

const date = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });

function Local({ model, query }: { model: RailModel; query: string }) {
	const result = useSelection(Sessions, { workspace: model.root, screen: CodingApp });
	const action = useAction();
	const names = useNames();
	const rows = result.kind === "ready" ? result.rows : [];
	const { workspaces } = useTargetNames({ workspaces: [...new Set(rows.map((row) => row.parent))] });
	const [now, setNow] = useState(() => new Date());
	useEffect(() => {
		const timer = setTimeout(() => setNow(new Date()), midnight(now, 1) - Date.now());
		return () => clearTimeout(timer);
	}, [now]);
	if (result.kind === "failed") return <ErrorLine text={result.error} />;
	if (result.kind !== "ready") return null;
	const days = groups(rows.flatMap((row) => {
		// Pi's Pinned section owns pinned rows, except when searching across pins and recent sessions.
		if (!query.trim() && row.marks["pi.coding.pinned"] === true) return [];
		const parent = workspaces.get(row.parent);
		const project = parent ? names.place(parent.kind, parent.name) : "";
		return [{ row, name: names.place(row.kind, row.name), project, touchedAt: row.touchedAt }];
	}), query);
	return (
		<SideNavigation.Root aria-label="Recent sessions" data-focus-days="">
			{Array.from(days, ([day, items]) => (
				<details key={`${day}:${!!query.trim()}`} open>
					<summary>{day === midnight(now) ? "Today" : day === midnight(now, -1) ? "Yesterday" : date.format(day)}</summary>
					<SideNavigation.List>
						{items.map(({ row, project }) => <Session key={row.row} model={model} row={row} project={project} />)}
					</SideNavigation.List>
				</details>
			))}
			{!days.size && query.trim() && <p role="status">No matches in loaded sessions</p>}
			{result.moreAfter && (
				<Button hierarchy="tertiary" pending={action.pending} onClick={() => action.run((ctx) => result.more(ctx))}>
					Load older sessions
				</Button>
			)}
			<ErrorLine text={action.error} />
		</SideNavigation.Root>
	);
}

const Session = memo(function Session({ model, row, project }: {
	model: RailModel; row: SelectionRow<WorkspaceId>; project: string;
}) {
	const railRow = useMemo<RailRow>(() => {
		const { touchedAt, attention, summary, marks } = row;
		return {
			kind: "workspace", workspace: row.row, workspaceKind: row.kind, name: row.name,
			path: [row.parent, row.row], presence: { kind: "present", touchedAt, attention, summary, marks }, access: undefined,
		};
	}, [row]);
	return (
		<SideNavigation.Item data-focus-session="">
			<RailRowView model={model} row={railRow} />
			<small>{project}</small>
		</SideNavigation.Item>
	);
});
