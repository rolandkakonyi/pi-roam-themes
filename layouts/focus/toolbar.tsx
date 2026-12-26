import { Composer } from "@earendil-works/elanor-react";
import { CloseIcon, Popover, useNarrowViewport, usePopup, useRegistry } from "@earendil-works/pi-roam/v1/web";
import { useMachines } from "@earendil-works/pi-roam/v1/web/environments";
import { type SessionLocation, useConversationLocation } from "@earendil-works/pi-roam/v1/web/sessions";
import { type ComposerButtonProps, type ComposerFooterViewProps, ComposerParts } from "@earendil-works/pi-roam/v1/web/transcript";
import { type ComponentProps, isValidElement, type ReactNode, useCallback, useState } from "react";
import { overflow, readUsage, type Usage } from "./usage.ts";
import "./toolbar.css";

type Place = ComponentProps<typeof SessionLocation>;

function useOverflow(narrow: boolean) {
	const parts = useRegistry(ComposerParts);
	return narrow ? overflow([...(parts?.values() ?? [])].map(({ value }) => value)) : undefined;
}

// A new session skips ComposerFooterView. Its below slot still gets the native
// draft actions and workspace, so an overflowed Pi picker can render directly.
export function StartOverflow(props: ComposerButtonProps) {
	const phone = useNarrowViewport();
	const extra = useOverflow(phone && !props.where.session);
	if (!extra?.handled) return null;
	const Picker = extra.remote;
	return (
		<>
			<span hidden data-focus-start-overflow="" />
			{Picker && <Picker {...props} />}
		</>
	);
}

export function Toolbar(props: ComposerFooterViewProps) {
	const { pickers, location, figures, BuiltIn } = props;
	const phone = useNarrowViewport();
	const extra = useOverflow(phone);
	const actions = Composer.useActions();
	if (!isValidElement<Place>(location) || !location.props.session) return <BuiltIn {...props} />;
	const { session, conversation } = location.props;
	const Diff = extra?.diff;
	const machine = <Machine session={session} conversation={conversation}>{location}</Machine>;
	return (
		<>
			{Diff && (
				<Diff
					where={{ workspace: session, session, conversation }}
					focus={() => actions.focus({ at: "caret" })}
					insert={(value) => actions.insert(typeof value === "string" ? value : [...value], { space: true })}
				/>
			)}
			<div data-focus-pickers="" data-focus-empty-more={extra?.handled ? "" : undefined}>{pickers}</div>
			{!phone && machine}
			<UsageButton figures={figures}>{phone && machine}</UsageButton>
		</>
	);
}

function Machine({ session, conversation, children }: Place & { children: ReactNode }) {
	const where = useConversationLocation(session, conversation);
	const machines = useMachines(session);
	const chosen = where.kind === "ready" ? where.chosen : null;
	const name = machines.kind === "ready" ? machines.rows.find((row) => row.machine === chosen?.machine)?.name : undefined;
	return (
		<label data-focus-machine="">
			{children}
			{name && <span>{name}</span>}
		</label>
	);
}

function UsageButton({ figures, children }: { figures: ReactNode; children: ReactNode }) {
	const popup = usePopup();
	const [usage, setUsage] = useState<Usage>({});
	// Pi provides the live figures as one opaque element. Keep that single instance and its
	// drill-downs mounted, mirroring only the accessible meter and the formatted cost.
	const rows = useCallback((root: HTMLDivElement | null) => {
		if (!root) return;
		const update = () => setUsage(readUsage(root));
		const observer = new MutationObserver(update);
		observer.observe(root, { subtree: true, childList: true, characterData: true, attributeFilter: ["aria-valuenow", "data-semantic"] });
		update();
		return () => observer.disconnect();
	}, []);
	const { percent, cost, tone } = usage;
	const context = percent === undefined ? undefined : `${Math.round(percent)}%`;
	return (
		<Popover.Root popup={popup}>
			<Popover.Trigger
				data-focus-usage=""
				data-tone={tone}
				aria-label={`Session details, context ${context ?? "unknown"}, cost ${cost ?? "unknown"}`}
			>
				<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" strokeWidth="3">
					<circle cx="10" cy="10" r="8" stroke="currentColor" opacity="0.2" />
					<circle cx="10" cy="10" r="8" pathLength="100" strokeDasharray={`${percent ?? 0} 100`} />
				</svg>
				<span>Context</span>
				{context ?? "–"}
				<span aria-hidden="true">·</span>
				{cost ?? "–"}
			</Popover.Trigger>
			<Popover.Portal keepMounted>
				<Popover.Positioner align="end" side="top" sideOffset={66}>
					<Popover.Popup data-focus-details="">
						<div data-focus-heading-row="">
							<Popover.Title>Session details</Popover.Title>
							<Popover.Close aria-label="Close session details"><CloseIcon /></Popover.Close>
						</div>
						<div ref={rows}>{figures}</div>
						{children}
					</Popover.Popup>
				</Popover.Positioner>
			</Popover.Portal>
		</Popover.Root>
	);
}
