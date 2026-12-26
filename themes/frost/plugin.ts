import { oneOf, plugin } from "@earendil-works/pi-roam/v1";

export const frostPlugin = plugin("rolandk.frost");

export const palettes = ["graphite", "silver", "iris", "pacific", "azure", "blue"] as const;

export const Palette = frostPlugin.preference<(typeof palettes)[number]>("palette", {
	version: 1,
	schema: oneOf(...palettes),
	default: "graphite",
});
