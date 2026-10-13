import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { n as parseCityBoard, t as CITY_LABEL } from "./slots-DcbEystg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/slots.functions-Dxy7GEX0.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var CITIES = ["dubai", "abu-dhabi"];
var CACHE_MS = 3e4;
var cache = null;
async function fetchCity(city) {
	const label = CITY_LABEL[city];
	try {
		const response = await fetch(`https://visacatcher.bot/appointments/${city}`, {
			headers: {
				"user-agent": "Mozilla/5.0 (compatible; EshaareSlotMonitor/1.0)",
				accept: "text/html"
			},
			signal: AbortSignal.timeout(12e3)
		});
		if (!response.ok) return {
			id: city,
			label,
			ok: false,
			error: `Source returned ${response.status}.`,
			routes: []
		};
		const html = await response.text();
		const routes = parseCityBoard(html, city);
		if (routes.length === 0) return {
			id: city,
			label,
			ok: false,
			error: "The public board changed shape. No dates were filled in.",
			routes: []
		};
		return {
			id: city,
			label,
			ok: true,
			routes
		};
	} catch (error) {
		return {
			id: city,
			label,
			ok: false,
			error: error instanceof Error ? error.message : "Could not reach the public board.",
			routes: []
		};
	}
}
var loadSlots_createServerFn_handler = createServerRpc({
	id: "b0a83da1a609be103df18f1985ceb0b2e4a0ec68db95cf8f897f47b193637993",
	name: "loadSlots",
	filename: "src/lib/slots.functions.ts"
}, (opts) => loadSlots.__executeServer(opts));
var loadSlots = createServerFn({ method: "GET" }).handler(loadSlots_createServerFn_handler, async () => {
	if (cache && Date.now() - cache.at < CACHE_MS) return cache.data;
	const cities = await Promise.all(CITIES.map((city) => fetchCity(city)));
	const data = {
		fetchedAt: (/* @__PURE__ */ new Date()).toISOString(),
		cities
	};
	if (cities.some((city) => city.ok)) cache = {
		at: Date.now(),
		data
	};
	return data;
});
//#endregion
export { loadSlots_createServerFn_handler };
