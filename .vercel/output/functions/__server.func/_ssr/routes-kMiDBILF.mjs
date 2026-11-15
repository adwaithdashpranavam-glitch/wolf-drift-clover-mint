import { o as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as createServerFn } from "./ssr.mjs";
import { a as clientBrief, c as findCitySplits, h as tripFit, l as findClashes, m as routeKey, n as OFFICIAL_CENTRES, s as diffRoutes } from "./slots-DmqLNzgY.mjs";
import { n as loadSlots, t as createSsrRpc } from "./slots.functions-BW7PWqeu.mjs";
import { a as ExternalLink, c as Bell, i as MapPin, l as BellOff, n as Scale, o as Copy, r as RefreshCw, s as CalendarCheck } from "../_libs/lucide-react.mjs";
import { n as Route$1 } from "./router-D2Bp_SzM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-kMiDBILF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TOKEN = /^\d{6,12}:[A-Za-z0-9_-]{30,}$/;
var sendSlotsToTelegram = createServerFn({ method: "POST" }).validator((input) => {
	const token = input.token.trim();
	if (!TOKEN.test(token)) throw new Error("That does not look like a bot token from BotFather.");
	return { token };
}).handler(createSsrRpc("6433c94a960cf60f288616eef42771893a3202e16915fc2ab2dba237f6cb573f"));
var ALERT_KEY = "eshaare-slot-alert";
var WATCH_KEY = "eshaare-slot-watch";
var LOG_KEY = "eshaare-slot-log";
var WINDOW_KEY = "eshaare-slot-window";
function ago(iso) {
	const seconds = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1e3));
	if (seconds < 5) return "just now";
	if (seconds < 60) return `${seconds}s ago`;
	return `${Math.round(seconds / 60)}m ago`;
}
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
function actionCopy(route) {
	if (route.source === "second-board" && route.status === "date" && route.earliestDate) return `A second public board lists ${route.earliestDate} for tourism. Not confirmed. Open the official site. If that calendar is empty, this date is already gone.`;
	if (route.status === "date" && route.earliestDate) return `Earliest published date is ${route.earliestDate}. Book on the official ${route.centre} site. Dates often disappear in minutes.`;
	if (route.status === "waitlist") return "No appointment date. The waitlist is open. Joining it is not a booking.";
	if (route.status === "unpublished") return "The free public board does not show a date for this category. Open the official site to check. A blank here is not proof the centre is closed.";
	if (route.lastSeen) return `No date right now. A date was last seen ${route.lastSeen}. The board was checked ${route.sourceChecked}.`;
	return `No date published. The board was checked ${route.sourceChecked}.`;
}
function Home() {
	const initial = Route$1.useLoaderData();
	const [snapshot, setSnapshot] = (0, import_react.useState)(initial);
	const [refreshing, setRefreshing] = (0, import_react.useState)(false);
	const [refreshError, setRefreshError] = (0, import_react.useState)(null);
	const [city, setCity] = (0, import_react.useState)("all");
	const [status, setStatus] = (0, import_react.useState)("actionable");
	const [tab, setTab] = (0, import_react.useState)("board");
	const [query, setQuery] = (0, import_react.useState)("");
	const [alertOn, setAlertOn] = (0, import_react.useState)(false);
	const [watched, setWatched] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const [alertLog, setAlertLog] = (0, import_react.useState)([]);
	const [changes, setChanges] = (0, import_react.useState)([]);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [botToken, setBotToken] = (0, import_react.useState)("");
	const [telegramNote, setTelegramNote] = (0, import_react.useState)(null);
	const [telegramBusy, setTelegramBusy] = (0, import_react.useState)(false);
	const [tripFrom, setTripFrom] = (0, import_react.useState)("");
	const [tripTo, setTripTo] = (0, import_react.useState)("");
	const [age, setAge] = (0, import_react.useState)("just now");
	const [seenDates, setSeenDates] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const [notifyNote, setNotifyNote] = (0, import_react.useState)(null);
	const previousRef = (0, import_react.useRef)(initial);
	(0, import_react.useEffect)(() => {
		setAlertOn(window.localStorage.getItem(ALERT_KEY) === "1");
		setWatched(new Set(readList(WATCH_KEY)));
		setAlertLog(readLog());
		setSeenDates(new Set(dateKeys(initial)));
		const [from, to] = (window.localStorage.getItem(WINDOW_KEY) ?? "").split("|");
		if (from && to) {
			setTripFrom(from);
			setTripTo(to);
		}
	}, [initial]);
	const alertRef = (0, import_react.useRef)(alertOn);
	const seenRef = (0, import_react.useRef)(seenDates);
	const watchRef = (0, import_react.useRef)(watched);
	alertRef.current = alertOn;
	seenRef.current = seenDates;
	watchRef.current = watched;
	(0, import_react.useEffect)(() => {
		const tick = () => setAge(ago(snapshot.fetchedAt));
		tick();
		const timer = window.setInterval(tick, 1e3);
		return () => window.clearInterval(timer);
	}, [snapshot.fetchedAt]);
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => {
			refresh(false);
		}, 3e4);
		return () => window.clearInterval(timer);
	}, []);
	async function refresh(manual) {
		if (manual) setRefreshing(true);
		try {
			const next = await loadSlots();
			setSnapshot(next);
			setRefreshError(null);
			const nextChanges = diffRoutes(previousRef.current.cities.flatMap((board) => board.routes), next.cities.flatMap((board) => board.routes));
			setChanges(nextChanges);
			previousRef.current = next;
			const nextDated = datedRoutes(next);
			const nextKeys = nextDated.map(dateKey);
			const nextWaits = next.cities.flatMap((board) => board.routes).filter((route) => route.status === "waitlist");
			if (alertRef.current) {
				const fresh = nextDated.filter((route) => !seenRef.current.has(dateKey(route)));
				const dateTargets = watchRef.current.size === 0 ? fresh : fresh.filter((route) => watchRef.current.has(routeKey(route)));
				const waitTargets = nextChanges.filter((change) => change.to === "waitlist" && change.from !== "waitlist").map((change) => nextWaits.find((route) => routeKey(route) === change.key)).filter((route) => Boolean(route)).filter((route) => watchRef.current.size === 0 || watchRef.current.has(routeKey(route)));
				const targets = [...dateTargets, ...waitTargets];
				if (targets.length > 0 && seenRef.current.size > 0) {
					chime();
					const entries = targets.map(toAlert);
					setAlertLog((current) => {
						const merged = [...entries, ...current].slice(0, 20);
						window.localStorage.setItem(LOG_KEY, JSON.stringify(merged));
						return merged;
					});
					for (const route of targets) notify(route);
				}
			}
			setSeenDates(new Set(nextKeys));
		} catch (error) {
			setRefreshError(error instanceof Error ? error.message : "Refresh failed.");
		} finally {
			if (manual) setRefreshing(false);
		}
	}
	async function copyBrief() {
		const text = clientBrief(snapshot);
		await navigator.clipboard.writeText(text);
		setCopied(true);
		window.setTimeout(() => setCopied(false), 2e3);
	}
	function testAlert() {
		chime();
		if (!("Notification" in window)) {
			setNotifyNote("Chime played. This browser has no notifications.");
			return;
		}
		if (Notification.permission !== "granted") {
			setNotifyNote("Chime played. Allow notifications, then test again for a desktop alert.");
			return;
		}
		new Notification("Eshaare slot monitor", { body: "Test alert. No new date was published." });
		setNotifyNote("Test alert sent. No date was invented.");
	}
	function toggleWatch(key) {
		setWatched((current) => {
			const next = new Set(current);
			if (next.has(key)) next.delete(key);
			else next.add(key);
			window.localStorage.setItem(WATCH_KEY, JSON.stringify([...next]));
			return next;
		});
	}
	async function toggleAlerts() {
		const next = !alertOn;
		setAlertOn(next);
		window.localStorage.setItem(ALERT_KEY, next ? "1" : "0");
		if (!next) {
			setNotifyNote(null);
			return;
		}
		if (!("Notification" in window)) {
			setNotifyNote("This browser has no notifications. A chime still plays while this tab is open.");
			return;
		}
		const permission = await Notification.requestPermission();
		setNotifyNote(permission === "granted" ? "Alerts are on. Keep this tab open. A notification fires when a watched date is newly published." : "Browser notifications are blocked. A chime still plays while this tab is open.");
	}
	const routes = (0, import_react.useMemo)(() => {
		const all = snapshot.cities.flatMap((board) => board.routes);
		const needle = query.trim().toLowerCase();
		return all.filter((route) => city === "all" ? true : route.city === city).filter((route) => {
			if (status === "all") return true;
			if (status === "watched") return watched.has(routeKey(route));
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
		query,
		watched
	]);
	const dated = snapshot.cities.flatMap((board) => board.routes).filter((route) => route.status === "date");
	const waitlisted = snapshot.cities.flatMap((board) => board.routes).filter((route) => route.status === "waitlist");
	const confirmedDates = dated.filter((route) => route.source === "visa-catcher");
	const secondDates = dated.filter((route) => route.source === "second-board");
	const failed = snapshot.cities.filter((board) => !board.ok);
	const allRoutes = snapshot.cities.flatMap((board) => board.routes);
	const clashes = findClashes(allRoutes);
	const splits = findCitySplits(allRoutes);
	const tripDates = allRoutes.filter((route) => route.status === "date" && route.earliestDate && tripFit(route.earliestDate, tripFrom, tripTo) === "inside");
	(0, import_react.useEffect)(() => {
		document.title = confirmedDates.length ? `${confirmedDates.length} date${confirmedDates.length === 1 ? "" : "s"} open · Eshaare` : secondDates.length ? `${secondDates.length} unconfirmed · Eshaare` : "Eshaare slot monitor";
	}, [confirmedDates.length, secondDates.length]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-10 border-b border-line bg-surface px-4 py-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg font-semibold tracking-tight text-fg",
						children: "Eshaare Slots"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-sm font-medium text-muted",
						children: ["Live check · Dubai and Abu Dhabi · ", age]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void refresh(true),
						disabled: refreshing,
						className: "inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white disabled:opacity-60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: refreshing ? "size-4 animate-spin" : "size-4" }), "Refresh"]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-5xl px-4 pt-4 pb-28",
				children: [
					tab === "board" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-2 text-fg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "size-2 rounded-full bg-brand",
									"aria-hidden": true
								}), refreshing ? "Checking public boards" : `Last read ${formatStamp(snapshot.fetchedAt)} GST`]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted",
								children: [
									confirmedDates.length,
									" published · ",
									secondDates.length,
									" unconfirmed · ",
									waitlisted.length,
									" waitlist"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "Two public boards, rechecked every 30 seconds. A second-board date is not confirmed. The centre calendar wins."
						}),
						notifyNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: notifyNote
						}) : null,
						failed.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg",
							children: [failed.map((board) => `${board.label}: ${board.error}`).join(" "), " Previous dates were not invented."]
						}) : null,
						snapshot.notes.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg",
							children: [snapshot.notes.join(" "), " No dates were filled in for a board that failed."]
						}) : null,
						refreshError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg",
							children: refreshError
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-col gap-3",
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Filter, {
											active: status === "watched",
											onClick: () => setStatus("watched"),
											children: [
												"Watched (",
												watched.size,
												")"
											]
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
										className: "mt-1 min-h-11 w-full rounded-lg border border-line bg-surface px-3 text-fg outline-none placeholder:text-muted"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 overflow-x-auto rounded-xl border border-line bg-surface",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full min-w-[760px] border-collapse text-left text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "border-b border-line text-xs font-medium uppercase tracking-wide text-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2 font-medium",
											children: "Status"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2 font-medium",
											children: "City"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2 font-medium",
											children: "Country"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2 font-medium",
											children: "Category"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2 font-medium",
											children: "Earliest"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2 font-medium",
											children: "Source"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2 font-medium",
											children: " "
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: routes.map((route) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-line last:border-0",
									title: actionCopy(route),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { route })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2",
											children: route.cityLabel
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 font-medium",
											children: route.country
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2",
											children: route.category
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 font-medium",
											children: route.earliestDate ?? "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-3 py-2 text-muted",
											children: [route.source === "visa-catcher" ? "Visa Catcher" : "Second board", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs",
												children: route.sourceChecked
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex justify-end gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => toggleWatch(routeKey(route)),
													className: "min-h-9 rounded-lg border border-line px-3 text-xs font-medium",
													children: watched.has(routeKey(route)) ? "Watching" : "Watch"
												}), route.portalUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: route.portalUrl,
													target: "_blank",
													rel: "noreferrer",
													className: "inline-flex min-h-9 items-center gap-1 rounded-lg border border-line px-3 text-xs font-medium",
													children: ["Official", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5" })]
												}) : null]
											})
										})
									]
								}, routeKey(route))) })]
							}), routes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "px-3 py-4 text-sm text-muted",
								children: "Nothing in this check."
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
							className: "mt-6 text-sm text-muted",
							children: "One row is one category. An empty date is for that category only. Spain is not on these city pages. This check does not book and does not guarantee a slot."
						})
					] }),
					tab === "radar" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-semibold",
							children: "Where the boards disagree"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "Tourism rows only. If Visa Catcher and the second board do not match, do not quote either date. Open the official calendar."
						}),
						clashes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: "No disagreement on the tourism rows both boards list."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 grid gap-2",
							children: clashes.map((clash) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium",
									children: [
										clash.city,
										" → ",
										clash.country
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted",
									children: [
										"Visa Catcher: ",
										clash.primary,
										". Second board: ",
										clash.second,
										"."
									]
								})]
							}, `${clash.city}:${clash.country}`))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-8 font-display text-xl font-semibold",
							children: "Open in one city only"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "A published Visa Catcher date in Dubai or Abu Dhabi, with no published date for the same category in the other city."
						}),
						splits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: "Neither city is open while the other is shut."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 grid gap-2",
							children: splits.map((split) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium",
									children: [
										split.country,
										" · ",
										split.category
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted",
									children: [
										split.date,
										" in ",
										split.openCity,
										". Nothing published in ",
										split.closedCity,
										"."
									]
								})]
							}, `${split.country}:${split.category}`))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-8 font-display text-xl font-semibold",
							children: "Trip window"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "Shows published dates that fall inside the months a client can travel. A date inside the window is still not a booking."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: ["From", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "month",
									value: tripFrom,
									onChange: (event) => {
										setTripFrom(event.target.value);
										window.localStorage.setItem(WINDOW_KEY, `${event.target.value}|${tripTo}`);
									},
									className: "mt-1 min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: ["To", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "month",
									value: tripTo,
									onChange: (event) => {
										setTripTo(event.target.value);
										window.localStorage.setItem(WINDOW_KEY, `${tripFrom}|${event.target.value}`);
									},
									className: "mt-1 min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-fg"
								})]
							})]
						}),
						tripFrom && tripTo ? tripDates.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: "No published date falls inside that window."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 grid gap-2",
							children: tripDates.map((route) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium",
									children: [
										route.cityLabel,
										" → ",
										route.country
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted",
									children: [
										route.earliestDate,
										" · ",
										route.category,
										route.source === "second-board" ? " · unconfirmed" : ""
									]
								})]
							}, routeKey(route)))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: "Set both months."
						})
					] }),
					tab === "alerts" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void toggleAlerts(),
									className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 text-sm font-medium text-fg",
									children: [alertOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4 text-brand" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "size-4 text-muted" }), alertOn ? "Alerts on" : "Alerts off"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: testAlert,
									className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 text-sm font-medium text-fg",
									children: "Test alert"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void copyBrief(),
									className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 text-sm font-medium text-fg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), copied ? "Copied" : "Copy brief"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 rounded-xl border border-line bg-surface px-4 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-semibold",
									children: "Telegram"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted",
									children: "Sends the board to @Eshjarvisbot. The bot then has buttons for a fresh check, what changed, one city, disagreements, and your trip window. In the bot, set the window with /window 2026-11 2027-02. This does not book a slot."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mt-3 block text-sm text-muted",
									children: ["Bot token from BotFather", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "password",
										autoComplete: "off",
										value: botToken,
										onChange: (event) => setBotToken(event.target.value),
										className: "mt-1 min-h-11 w-full rounded-xl border border-line bg-bg px-3 text-fg outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: telegramBusy || botToken.trim().length < 20,
									onClick: () => {
										setTelegramBusy(true);
										setTelegramNote(null);
										sendSlotsToTelegram({ data: { token: botToken.trim() } }).then((result) => setTelegramNote(result.button ? `Sent to ${result.chat}. Use the Check slots button in the bot.` : `Sent to ${result.chat}. The button answers after you publish this app on its public address.`)).catch((reason) => setTelegramNote(reason instanceof Error ? reason.message : "Could not reach Telegram.")).finally(() => setTelegramBusy(false));
									},
									className: "mt-3 min-h-11 rounded-lg bg-brand px-4 text-sm font-semibold text-white disabled:opacity-60",
									children: telegramBusy ? "Sending…" : "Send current slots"
								}),
								telegramNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm text-fg",
									children: telegramNote
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-6 font-display text-xl font-semibold",
							children: "Changes since last refresh"
						}),
						changes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "None yet. Refresh on the Slots tab, then come back here."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 grid gap-2",
							children: changes.map((change) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg",
								children: [
									change.city,
									" → ",
									change.country,
									" (",
									change.category,
									"): ",
									change.from,
									" → ",
									change.to,
									change.earliestDate ? ` · ${change.earliestDate}` : ""
								]
							}, change.key))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-8 font-display text-xl font-semibold",
							children: "Recent alerts"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "A chime plays in this browser when a new date or waitlist appears. Leave this app open. Add it to your home screen if you want the icon. A second-board date is not confirmed."
						}),
						alertLog.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: "No new dates since alerts were turned on."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 grid gap-2",
							children: alertLog.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-medium",
										children: [
											entry.city,
											" → ",
											entry.country
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-muted",
										children: [
											entry.date,
											" · ",
											entry.category,
											" · ",
											formatStamp(entry.at),
											" GST"
										]
									}),
									entry.portal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: entry.portal,
										target: "_blank",
										rel: "noreferrer",
										className: "mt-1 inline-flex items-center gap-1 text-brand",
										children: ["Open official site", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5" })]
									}) : null
								]
							}, `${entry.at}:${entry.city}:${entry.country}:${entry.date}`))
						})
					] }),
					tab === "centres" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-semibold",
							children: "Official centre pages"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "Open a page to check and book yourself. This app does not sign in and does not read the centre calendar."
						}),
						["Schengen and UK", "Other"].map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-muted",
								children: group
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 flex flex-wrap gap-2",
								children: OFFICIAL_CENTRES.filter((centre) => centre.group === group).map((centre) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: centre.href,
									target: "_blank",
									rel: "noreferrer",
									className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 text-sm font-medium text-fg",
									children: [centre.country, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5 text-brand" })]
								}) }, centre.country))
							})]
						}, group))
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-10 border-t border-line bg-surface px-2 py-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-5xl grid-cols-4 gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
							active: tab === "board",
							onClick: () => setTab("board"),
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "size-4" }),
							label: "Slots"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
							active: tab === "radar",
							onClick: () => setTab("radar"),
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "size-4" }),
							label: "Radar"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
							active: tab === "alerts",
							onClick: () => setTab("alerts"),
							icon: alertOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "size-4" }),
							label: "Alerts"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
							active: tab === "centres",
							onClick: () => setTab("centres"),
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4" }),
							label: "Centres"
						})
					]
				})
			})
		]
	});
}
function dateKeys(snapshot) {
	return datedRoutes(snapshot).map(dateKey);
}
function datedRoutes(snapshot) {
	return snapshot.cities.flatMap((board) => board.routes.filter((route) => route.status === "date"));
}
function dateKey(route) {
	return `${routeKey(route)}:${route.earliestDate}`;
}
function toAlert(route) {
	return {
		at: (/* @__PURE__ */ new Date()).toISOString(),
		city: route.cityLabel,
		country: route.country,
		category: route.category,
		date: route.source === "second-board" && route.earliestDate ? `Unconfirmed ${route.earliestDate}` : route.status === "date" && route.earliestDate ? route.earliestDate : "Waitlist opened",
		portal: route.portalUrl
	};
}
function readList(key) {
	try {
		const parsed = JSON.parse(window.localStorage.getItem(key) ?? "[]");
		return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
	} catch {
		return [];
	}
}
function readLog() {
	try {
		const parsed = JSON.parse(window.localStorage.getItem(LOG_KEY) ?? "[]");
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function notify(route) {
	if (!("Notification" in window) || Notification.permission !== "granted") return;
	const dated = route.status === "date" && route.earliestDate;
	const unconfirmed = dated && route.source === "second-board";
	const title = unconfirmed ? `${route.country} unconfirmed date` : dated ? `${route.country} date published` : `${route.country} waitlist opened`;
	const body = unconfirmed ? `${route.cityLabel} · tourism. Second board lists ${route.earliestDate}. Not confirmed. Check the official calendar.` : dated ? `${route.cityLabel} · ${route.category}. Earliest published ${route.earliestDate}. Book on the official site.` : `${route.cityLabel} · ${route.category}. Waitlist is open. That is not a booking.`;
	const note = new Notification(title, { body });
	if (route.portalUrl) note.onclick = () => window.open(route.portalUrl ?? "", "_blank");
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
function StatusPill({ route }) {
	const unconfirmed = route.source === "second-board" && route.status === "date";
	const open = route.status === "date" && !unconfirmed;
	const label = unconfirmed ? "Unconfirmed" : route.status === "date" ? "Open" : route.status === "waitlist" ? "Waitlist" : route.status === "unpublished" ? "Not listed" : "No date";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-flex rounded-md px-2 py-1 text-xs font-semibold ${open ? "bg-brand/10 text-brand" : unconfirmed ? "bg-copper/15 text-copper" : "bg-bg text-muted"}`,
		children: label
	});
}
function TabButton({ active, onClick, icon, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: active ? "inline-flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl bg-brand text-sm font-semibold text-white" : "inline-flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl text-sm font-medium text-muted",
		children: [icon, label]
	});
}
function Filter({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: active ? "min-h-11 rounded-lg bg-brand px-4 text-sm font-semibold text-white" : "min-h-11 rounded-lg border border-line px-4 text-sm font-medium text-fg",
		children
	});
}
//#endregion
export { Home as component };
