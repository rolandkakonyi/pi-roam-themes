import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { pageHold, useMessages } from "@earendil-works/pi-roam/v1/web";
import { messages as chrome } from "@earendil-works/pi-roam/v1/web/chrome";
import {
	PreferenceChoice,
	type PreferenceControlProps,
	preferenceView,
	usePreference,
} from "@earendil-works/pi-roam/v1/web/preferences";
import { useLayoutEffect } from "react";
import { frostPlugin, Palette, palettes } from "./plugin.ts";
import "./frost.css";
import "./annotations.css";
import "./graphite.css";

const messages = frostPlugin.messages({
	en: {
		palette: "Frost palette",
		graphite: "Graphite",
		silver: "Silver",
		iris: "Iris",
		pacific: "Pacific",
		azure: "Azure",
		blue: "Blue",
	},
});

export default defineFacet((_host, self) => {
	self.contribute(Translations, messages.translations);
	pageHold(self, ApplyPalette);
	preferenceView(self, {
		preference: Palette,
		title: messages.message("palette"),
		group: chrome.message("appearance"),
		component: PalettePicker,
	});
});

function ApplyPalette() {
	const [palette] = usePreference(Palette);
	useLayoutEffect(() => {
		const root = document.documentElement;
		root.dataset.frostPalette = palette;
		return () => {
			delete root.dataset.frostPalette;
		};
	}, [palette]);
	return null;
}

function PalettePicker(props: PreferenceControlProps) {
	const [palette, set] = usePreference(Palette);
	const { t } = useMessages(messages);
	return (
		<PreferenceChoice
			{...props}
			value={palette}
			onPick={set}
			options={palettes.map((value) => ({ value, label: t(value) }))}
		/>
	);
}
