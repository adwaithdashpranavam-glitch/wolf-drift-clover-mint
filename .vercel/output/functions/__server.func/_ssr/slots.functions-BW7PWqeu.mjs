import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { d as parseCityBoard, f as parseSecondBoard, t as CITY_LABEL } from "./slots-DmqLNzgY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/slots.functions-BW7PWqeu.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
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
			error: `Visa Catcher returned ${response.status}.`,
			routes: []
		};
		const html = await response.text();
		const routes = parseCityBoard(html, city);
		if (routes.length === 0) return {
			id: city,
			label,
			ok: false,
			error: "The Visa Catcher board changed shape. No dates were filled in.",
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
			error: error instanceof Error ? error.message : "Could not reach Visa Catcher.",
			routes: []
		};
	}
}
async function fetchSecond(city) {
	try {
		const response = await fetch(`https://schengenappointments.com/in/${city}/tourism`, {
			headers: {
				"user-agent": "Mozilla/5.0 (compatible; EshaareSlotMonitor/1.0)",
				accept: "text/html"
			},
			signal: AbortSignal.timeout(12e3)
		});
		if (!response.ok) return {
			routes: [],
			note: `${CITY_LABEL[city]} second board returned ${response.status}.`
		};
		const routes = parseSecondBoard(await response.text(), city);
		if (routes.length === 0) return {
			routes: [],
			note: `${CITY_LABEL[city]} second board changed shape. No dates were filled in.`
		};
		return {
			routes,
			note: null
		};
	} catch (error) {
		const message = error instanceof Error ? error.message : "Could not reach the second board.";
		return {
			routes: [],
			note: `${CITY_LABEL[city]} second board: ${message}`
		};
	}
}
async function readSlots() {
	if (cache && Date.now() - cache.at < CACHE_MS) return cache.data;
	const [cities, second] = await Promise.all([Promise.all(CITIES.map((city) => fetchCity(city))), Promise.all(CITIES.map((city) => fetchSecond(city)))]);
	const notes = second.flatMap((board) => board.note ? [board.note] : []);
	cities.forEach((city, index) => {
		city.routes = [...city.routes, ...second[index]?.routes ?? []];
	});
	const data = {
		fetchedAt: (/* @__PURE__ */ new Date()).toISOString(),
		cities,
		notes
	};
	if (cities.some((city) => city.ok) || second.some((board) => board.routes.length > 0)) cache = {
		at: Date.now(),
		data
	};
	return data;
}
var loadSlots = createServerFn({ method: "GET" }).handler(createSsrRpc("b0a83da1a609be103df18f1985ceb0b2e4a0ec68db95cf8f897f47b193637993"));
//#endregion
export { loadSlots as n, readSlots as r, createSsrRpc as t };
