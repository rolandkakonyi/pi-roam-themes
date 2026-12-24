import { defineFacet } from "@earendil-works/pi-roam/v1";
import { serveSelections } from "@earendil-works/pi-roam/v1/server";
import { Sessions } from "./plugin.ts";

export default defineFacet((host) => serveSelections(host, [Sessions]));
