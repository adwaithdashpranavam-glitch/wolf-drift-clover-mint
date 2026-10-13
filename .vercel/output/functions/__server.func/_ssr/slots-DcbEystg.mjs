//#region node_modules/.nitro/vite/services/ssr/assets/slots-DcbEystg.js
var CITY_LABEL = {
	dubai: "Dubai",
	"abu-dhabi": "Abu Dhabi"
};
var PORTALS = {
	austria: "https://visa.vfsglobal.com/are/en/aut/login",
	belgium: "https://visa.vfsglobal.com/are/en/bel/login",
	bulgaria: "https://visa.vfsglobal.com/are/en/bgr/login",
	croatia: "https://visa.vfsglobal.com/are/en/hrv/login",
	cyprus: "https://visa.vfsglobal.com/are/en/cyp/login",
	"czech republic": "https://visa.vfsglobal.com/are/en/cze/login",
	denmark: "https://visa.vfsglobal.com/are/en/dnk/login",
	estonia: "https://visa.vfsglobal.com/are/en/est/login",
	finland: "https://visa.vfsglobal.com/are/en/fin/login",
	france: "https://visa.vfsglobal.com/are/en/fra/login",
	germany: "https://visa.vfsglobal.com/are/en/deu/login",
	greece: "https://visa.vfsglobal.com/are/en/grc/login",
	hungary: "https://visa.vfsglobal.com/are/en/hun/login",
	iceland: "https://visa.vfsglobal.com/are/en/isl/login",
	ireland: "https://visa.vfsglobal.com/are/en/irl/login",
	israel: "https://visa.vfsglobal.com/are/en/isr/login",
	italy: "https://visa.vfsglobal.com/are/en/ita/application-detail",
	japan: "https://visa.vfsglobal.com/are/en/jpn/login",
	latvia: "https://visa.vfsglobal.com/are/en/lva/login",
	lithuania: "https://visa.vfsglobal.com/are/en/ltu/login",
	luxembourg: "https://visa.vfsglobal.com/are/en/lux/login",
	malta: "https://visa.vfsglobal.com/are/en/mlt/login",
	netherlands: "https://visa.vfsglobal.com/are/en/nld/login",
	"new zealand": "https://visa.vfsglobal.com/are/en/nzl/login",
	norway: "https://visa.vfsglobal.com/are/en/nor/login",
	portugal: "https://visa.vfsglobal.com/are/en/prt/login",
	"south africa": "https://visa.vfsglobal.com/are/en/zaf/login",
	sweden: "https://visa.vfsglobal.com/are/en/swe/login",
	switzerland: "https://visa.vfsglobal.com/are/en/che/login"
};
function textOf(html) {
	return html.replace(/<[^>]+>/g, " ").replace(/&/g, "&").replace(/&#39;|'/g, "'").replace(/"/g, "\"").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}
function countryName(raw) {
	return raw.replace(/[\u{1F1E6}-\u{1F1FF}]/gu, "").replace(/\b(Excellent|Good|Fair|Poor|Average)\b/gi, "").replace(/\s+/g, " ").trim();
}
function slugFromHref(href) {
	const last = href.split("?")[0]?.split("/").filter(Boolean).pop() ?? "";
	try {
		return decodeURIComponent(last).replace(/-/g, " ").toLowerCase();
	} catch {
		return last.toLowerCase();
	}
}
function parseDate(raw) {
	const value = raw.trim();
	if (!value || value === "-" || value === "—" || /paid/i.test(value)) return null;
	if (/waitlist|availability|service|checked/i.test(value)) return null;
	return value;
}
function classify(availability, earliestDate) {
	if (earliestDate) return "date";
	if (/waitlist/i.test(availability)) return "waitlist";
	if (/paid service/i.test(availability)) return "unpublished";
	return "none";
}
function parseCityBoard(html, city) {
	const routes = [];
	const rows = html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi);
	for (const row of rows) {
		const cells = [...row[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((cell) => cell[1]);
		if (cells.length < 6) continue;
		const href = /href="([^"]+)"/.exec(cells[5] ?? "")?.[1] ?? "";
		if (!href.includes(`/appointments/${city}/`)) continue;
		const slug = slugFromHref(href);
		const availability = textOf(cells[2] ?? "");
		const earliestDate = parseDate(textOf(cells[3] ?? ""));
		const checkedRaw = textOf(cells[4] ?? "");
		const lastSeen = /Last seen\s+(.+)$/i.exec(availability)?.[1]?.trim() ?? null;
		const portalUrl = PORTALS[slug] ?? null;
		routes.push({
			city,
			cityLabel: CITY_LABEL[city],
			country: countryName(textOf(cells[0] ?? "")) || slug,
			slug,
			category: textOf(cells[1] ?? "") || "Unspecified",
			status: classify(availability, earliestDate),
			earliestDate,
			sourceChecked: /paid/i.test(checkedRaw) ? "Not published" : checkedRaw || "Unknown",
			lastSeen,
			portalUrl,
			centre: portalUrl?.includes("vfsglobal.com") ? "VFS Global" : "Official centre"
		});
	}
	return routes;
}
function routeKey(route) {
	return `${route.city}:${route.slug}:${route.category}`;
}
//#endregion
export { parseCityBoard as n, routeKey as r, CITY_LABEL as t };
