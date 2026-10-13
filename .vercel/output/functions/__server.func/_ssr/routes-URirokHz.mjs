import { i as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Clock, c as Bell, i as ExternalLink, l as BellOff, n as RefreshCw, o as CalendarX, r as MapPin, s as CalendarCheck } from "../_libs/lucide-react.mjs";
import { n as Route, r as loadSlots } from "./router-BvB_ymcj.mjs";
import { r as routeKey } from "./slots-DcbEystg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-URirokHz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ALERT_KEY = "eshaare-slot-alert";
function formatStamp(iso) {
	return new Intl.DateTimeFormat("en-GB", {
		timeZone: "Asia/Dubai",
		day: "numeric",
		month: "short",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hourCycle: "h23"
	}).format(new Date(iso));
}
function statusLabel(status) {
	if (status === "date") return "Date published";
	if (status === "waitlist") return "Waitlist only";
	if (status === "unpublished") return "Date not on free board";
	return "No date";
}
function actionCopy(route) {
	if (route.status === "date" && route.earliestDate) return `Earliest published date is ${route.earliestDate}. Book on the official ${route.centre} site. Dates often disappear in minutes.`;
	if (route.status === "waitlist") return "No appointment date. The waitlist is open. Joining it is not a booking.";
	if (route.status === "unpublished") return "The free public board does not show a date for this category. Open the official site to check. A blank here is not proof the centre is closed.";
	if (route.lastSeen) return `No date right now. A date was last seen ${route.lastSeen}. The board was checked ${route.sourceChecked}.`;
	return `No date published. The board was checked ${route.sourceChecked}.`;
}
function Home() {
	const initial = Route.useLoaderData();
	const [snapshot, setSnapshot] = (0, import_react.useState)(initial);
	const [refreshing, setRefreshing] = (0, import_react.useState)(false);
	const [refreshError, setRefreshError] = (0, import_react.useState)(null);
	const [city, setCity] = (0, import_react.useState)("all");
	const [status, setStatus] = (0, import_react.useState)("actionable");
	const [query, setQuery] = (0, import_react.useState)("");
	const [alertOn, setAlertOn] = (0, import_react.useState)(false);
	const [seenDates, setSeenDates] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		setAlertOn(window.localStorage.getItem(ALERT_KEY) === "1");
		setSeenDates(new Set(dateKeys(initial)));
	}, [initial]);
	const alertRef = (0, import_react.useRef)(alertOn);
	const seenRef = (0, import_react.useRef)(seenDates);
	alertRef.current = alertOn;
	seenRef.current = seenDates;
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => {
			refresh(false);
		}, 6e4);
		return () => window.clearInterval(timer);
	}, []);
	async function refresh(manual) {
		if (manual) setRefreshing(true);
		try {
			const next = await loadSlots();
			setSnapshot(next);
			setRefreshError(null);
			const nextDates = dateKeys(next);
			if (alertRef.current) {
				if (nextDates.filter((key) => !seenRef.current.has(key)).length > 0 && seenRef.current.size > 0) chime();
			}
			setSeenDates(new Set(nextDates));
		} catch (error) {
			setRefreshError(error instanceof Error ? error.message : "Refresh failed.");
		} finally {
			if (manual) setRefreshing(false);
		}
	}
	const routes = (0, import_react.useMemo)(() => {
		const all = snapshot.cities.flatMap((board) => board.routes);
		const needle = query.trim().toLowerCase();
		return all.filter((route) => city === "all" ? true : route.city === city).filter((route) => {
			if (status === "all") return true;
			if (status === "actionable") return route.status === "date" || route.status === "waitlist";
			return route.status === status;
		}).filter((route) => {
			if (!needle) return true;
			return `${route.country} ${route.category} ${route.cityLabel}`.toLowerCase().includes(needle);
		}).sort((a, b) => rank(a.status) - rank(b.status) || a.country.localeCompare(b.country));
	}, [
		snapshot,
		city,
		status,
		query
	]);
	const dated = snapshot.cities.flatMap((board) => board.routes).filter((route) => route.status === "date");
	const waitlisted = snapshot.cities.flatMap((board) => board.routes).filter((route) => route.status === "waitlist");
	const failed = snapshot.cities.filter((board) => !board.ok);
	(0, import_react.useEffect)(() => {
		document.title = dated.length ? `${dated.length} date${dated.length === 1 ? "" : "s"} open · Eshaare` : "Eshaare slot monitor";
	}, [dated.length]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-screen max-w-5xl px-4 py-6 sm:px-6 sm:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-col gap-6 border-b border-copper/30 pb-6 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl font-semibold tracking-tight text-fg",
					children: "Eshaare Tours"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 text-base font-medium text-muted",
					children: "Dubai and Abu Dhabi slot monitor"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							const next = !alertOn;
							setAlertOn(next);
							window.localStorage.setItem(ALERT_KEY, next ? "1" : "0");
						},
						className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-medium text-fg",
						children: [alertOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4 text-copper" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "size-4 text-muted" }), alertOn ? "Alert on" : "Alert off"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void refresh(true),
						disabled: refreshing,
						className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-copper px-4 text-sm font-semibold text-bg disabled:opacity-60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: refreshing ? "size-4 animate-spin" : "size-4" }), "Refresh"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 flex items-start gap-2 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "mt-0.5 size-4 shrink-0 text-copper" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Read at ",
					formatStamp(snapshot.fetchedAt),
					" GST from the public Visa Catcher city boards, which watch VFS Global. This is not the embassy, and a date here is not a visa. If this board and the centre disagree, the centre site wins."
				] })]
			}),
			failed.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 rounded-2xl border border-copper/40 bg-surface px-4 py-3 text-sm text-fg",
				children: [failed.map((board) => `${board.label}: ${board.error}`).join(" "), " Previous dates were not invented."]
			}) : null,
			refreshError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-2xl border border-copper/40 bg-surface px-4 py-3 text-sm text-fg",
				children: refreshError
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "size-5 text-bg" }),
						tone: "solid",
						label: "Dates published",
						value: String(dated.length),
						note: dated.length === 0 ? "None right now" : dated.map((route) => `${route.cityLabel} → ${route.country}`).join(", ")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-5 text-copper" }),
						label: "Waitlist only",
						value: String(waitlisted.length),
						note: "No appointment date"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-5 text-copper" }),
						label: "Centres",
						value: "2",
						note: "Dubai and Abu Dhabi only"
					})
				]
			}),
			dated.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 rounded-2xl bg-surface px-4 py-4 text-sm text-fg",
				children: "No bookable date is published for Dubai or Abu Dhabi at this reading. Do not quote a date to a client until one appears here or on the official centre site."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 grid gap-3",
				children: dated.map((route) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RouteCard, {
					route,
					featured: true
				}) }, routeKey(route)))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
								active: city === "all",
								onClick: () => setCity("all"),
								children: "Both cities"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
								active: city === "dubai",
								onClick: () => setCity("dubai"),
								children: "Dubai"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
								active: city === "abu-dhabi",
								onClick: () => setCity("abu-dhabi"),
								children: "Abu Dhabi"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
								active: status === "actionable",
								onClick: () => setStatus("actionable"),
								children: "Dates and waitlists"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
								active: status === "date",
								onClick: () => setStatus("date"),
								children: "Dates"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
								active: status === "waitlist",
								onClick: () => setStatus("waitlist"),
								children: "Waitlist"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
								active: status === "none",
								onClick: () => setStatus("none"),
								children: "No date"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
								active: status === "unpublished",
								onClick: () => setStatus("unpublished"),
								children: "Not on free board"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
								active: status === "all",
								onClick: () => setStatus("all"),
								children: "All"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm text-muted",
						children: ["Country or category", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: query,
							onChange: (event) => setQuery(event.target.value),
							placeholder: "Germany, tourist, Switzerland",
							className: "mt-1 min-h-11 w-full rounded-xl border border-copper/30 bg-surface px-3 text-fg outline-none placeholder:text-muted"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid gap-3",
				children: routes.filter((route) => route.status !== "date").map((route) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RouteCard, { route }) }, routeKey(route)))
			}),
			routes.filter((route) => route.status !== "date").length === 0 && status !== "date" && status !== "actionable" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 flex items-center gap-2 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarX, { className: "size-4" }), "Nothing in this filter."]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "mt-10 border-t border-copper/30 pt-4 text-sm text-muted",
				children: "Each row is one category the public board publishes. An empty date is for that category only. Spain is not on these city pages. Eshaare does not issue visas and does not guarantee a slot."
			})
		]
	});
}
function dateKeys(snapshot) {
	return snapshot.cities.flatMap((board) => board.routes.filter((route) => route.status === "date").map((route) => `${routeKey(route)}:${route.earliestDate}`));
}
function rank(status) {
	if (status === "date") return 0;
	if (status === "waitlist") return 1;
	if (status === "none") return 2;
	return 3;
}
function chime() {
	const audio = new AudioContext();
	const oscillator = audio.createOscillator();
	const gain = audio.createGain();
	oscillator.frequency.value = 880;
	oscillator.connect(gain);
	gain.connect(audio.destination);
	gain.gain.setValueAtTime(.04, audio.currentTime);
	oscillator.start();
	oscillator.stop(audio.currentTime + .18);
	oscillator.onended = () => void audio.close();
}
function Stat({ icon, label, value, note, tone }) {
	const solid = tone === "solid";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: solid ? "rounded-2xl bg-copper px-4 py-4 text-bg" : "rounded-2xl bg-surface px-4 py-4 text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: solid ? "text-sm font-medium" : "text-sm font-medium text-muted",
					children: label
				}), icon]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-display text-4xl font-semibold leading-none",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: solid ? "mt-2 text-sm" : "mt-2 text-sm text-muted",
				children: note
			})
		]
	});
}
function Filter({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: active ? "min-h-11 rounded-full bg-copper px-4 text-sm font-semibold text-bg" : "min-h-11 rounded-full border border-copper/30 px-4 text-sm font-medium text-fg",
		children
	});
}
function RouteCard({ route, featured = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: featured ? "rounded-2xl bg-copper px-4 py-4 text-bg" : "rounded-2xl bg-surface px-4 py-4 text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: featured ? "text-sm font-medium" : "text-sm font-medium text-muted",
						children: [
							route.cityLabel,
							" · ",
							route.centre
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-semibold leading-tight",
						children: route.country
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: featured ? "text-sm" : "text-sm text-muted",
						children: ["Category: ", route.category]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: featured ? "rounded-full bg-bg px-3 py-1 text-sm font-semibold text-copper" : "rounded-full border border-copper/40 px-3 py-1 text-sm font-semibold text-copper",
					children: statusLabel(route.status)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 font-display text-3xl font-semibold leading-tight",
				children: route.earliestDate ?? "No appointment date"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: featured ? "mt-2 text-sm" : "mt-2 text-sm text-muted",
				children: actionCopy(route)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: featured ? "text-sm" : "text-sm text-muted",
					children: ["Source checked ", route.sourceChecked]
				}), route.portalUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: route.portalUrl,
					target: "_blank",
					rel: "noreferrer",
					className: featured ? "inline-flex min-h-11 items-center gap-2 rounded-full bg-bg px-4 text-sm font-semibold text-copper" : "inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-semibold text-fg",
					children: ["Open official site", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-4" })]
				}) : null]
			})
		]
	});
}
//#endregion
export { Home as component };
