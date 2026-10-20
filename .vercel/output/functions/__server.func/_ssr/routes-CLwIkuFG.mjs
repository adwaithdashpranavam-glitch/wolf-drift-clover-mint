import { o as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Copy, c as CalendarCheck, i as ExternalLink, l as Bell, n as RefreshCw, o as Clock, r as MapPin, s as CalendarX, u as BellOff } from "../_libs/lucide-react.mjs";
import { n as Route$3, r as loadSlots } from "./router-B6fhyLpv.mjs";
import { i as diffRoutes, n as OFFICIAL_CENTRES, r as clientBrief, s as routeKey } from "./slots-TEyI2Ydt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CLwIkuFG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ALERT_KEY = "eshaare-slot-alert";
var WATCH_KEY = "eshaare-slot-watch";
var LOG_KEY = "eshaare-slot-log";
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
function statusLabel(route) {
	if (route.source === "second-board" && route.status === "date") return "Unconfirmed date";
	if (route.status === "date") return "Date published";
	if (route.status === "waitlist") return "Waitlist only";
	if (route.status === "unpublished") return "Date not on free board";
	return "No date";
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
	const initial = Route$3.useLoaderData();
	const [snapshot, setSnapshot] = (0, import_react.useState)(initial);
	const [refreshing, setRefreshing] = (0, import_react.useState)(false);
	const [refreshError, setRefreshError] = (0, import_react.useState)(null);
	const [city, setCity] = (0, import_react.useState)("all");
	const [status, setStatus] = (0, import_react.useState)("actionable");
	const [query, setQuery] = (0, import_react.useState)("");
	const [alertOn, setAlertOn] = (0, import_react.useState)(false);
	const [watched, setWatched] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const [alertLog, setAlertLog] = (0, import_react.useState)([]);
	const [changes, setChanges] = (0, import_react.useState)([]);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [age, setAge] = (0, import_react.useState)("just now");
	const [seenDates, setSeenDates] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const [notifyNote, setNotifyNote] = (0, import_react.useState)(null);
	const previousRef = (0, import_react.useRef)(initial);
	(0, import_react.useEffect)(() => {
		setAlertOn(window.localStorage.getItem(ALERT_KEY) === "1");
		setWatched(new Set(readList(WATCH_KEY)));
		setAlertLog(readLog());
		setSeenDates(new Set(dateKeys(initial)));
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
	(0, import_react.useEffect)(() => {
		document.title = confirmedDates.length ? `${confirmedDates.length} date${confirmedDates.length === 1 ? "" : "s"} open · Eshaare` : secondDates.length ? `${secondDates.length} unconfirmed · Eshaare` : "Eshaare slot monitor";
	}, [confirmedDates.length, secondDates.length]);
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
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/account",
							className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-medium text-fg",
							children: "My case"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void toggleAlerts(),
							className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-medium text-fg",
							children: [alertOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4 text-copper" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "size-4 text-muted" }), alertOn ? "Alerts on" : "Alerts off"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: testAlert,
							className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-medium text-fg",
							children: "Test alert"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void copyBrief(),
							className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-medium text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), copied ? "Copied" : "Copy brief"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void refresh(true),
							disabled: refreshing,
							className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-copper px-4 text-sm font-semibold text-bg disabled:opacity-60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: refreshing ? "size-4 animate-spin" : "size-4" }), "Refresh"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 flex items-start gap-2 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "mt-0.5 size-4 shrink-0 text-copper" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Read at ",
					formatStamp(snapshot.fetchedAt),
					" GST (",
					age,
					") from Visa Catcher and a second public tourism board. This page checks again every 30 seconds. A second-board date is not confirmed. If a board and the centre disagree, the centre site wins."
				] })]
			}),
			notifyNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: notifyNote
			}) : null,
			failed.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 rounded-2xl border border-copper/40 bg-surface px-4 py-3 text-sm text-fg",
				children: [failed.map((board) => `${board.label}: ${board.error}`).join(" "), " Previous dates were not invented."]
			}) : null,
			snapshot.notes.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 rounded-2xl border border-copper/40 bg-surface px-4 py-3 text-sm text-fg",
				children: [snapshot.notes.join(" "), " No dates were filled in for a board that failed."]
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
						value: String(confirmedDates.length),
						note: confirmedDates.length === 0 ? secondDates.length ? `${secondDates.length} unconfirmed on the second board` : "None right now" : confirmedDates.map((route) => `${route.cityLabel} → ${route.country}`).join(", ")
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
						note: `${watched.size} watched. Sharjah and Ajman have no public board.`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-semibold",
					children: "Changes since last refresh"
				}), changes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "None yet. Refresh to compare against the previous reading."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 grid gap-2",
					children: changes.map((change) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl bg-surface px-4 py-3 text-sm text-fg",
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
				})]
			}),
			confirmedDates.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 rounded-2xl bg-surface px-4 py-4 text-sm text-fg",
				children: "Visa Catcher has no published date for Dubai or Abu Dhabi. Do not quote a date from that board."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 grid gap-3",
				children: confirmedDates.map((route) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RouteCard, {
					route,
					featured: true,
					watched: watched.has(routeKey(route)),
					onWatch: () => toggleWatch(routeKey(route))
				}) }, routeKey(route)))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-semibold",
						children: "Second board — not confirmed"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Tourism dates from schengenappointments.com. These are leads. Open the official calendar before telling a client."
					}),
					secondDates.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "No tourism date listed on the second board."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 grid gap-3",
						children: secondDates.map((route) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RouteCard, {
							route,
							watched: watched.has(routeKey(route)),
							onWatch: () => toggleWatch(routeKey(route))
						}) }, routeKey(route)))
					})
				]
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
							className: "mt-1 min-h-11 w-full rounded-xl border border-copper/30 bg-surface px-3 text-fg outline-none placeholder:text-muted"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid gap-3",
				children: routes.filter((route) => route.status !== "date").map((route) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RouteCard, {
					route,
					watched: watched.has(routeKey(route)),
					onWatch: () => toggleWatch(routeKey(route))
				}) }, routeKey(route)))
			}),
			routes.filter((route) => route.status !== "date").length === 0 && status !== "date" && status !== "actionable" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 flex items-center gap-2 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarX, { className: "size-4" }), "Nothing in this filter."]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-semibold",
						children: "Recent alerts"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-sm text-muted",
						children: "Fired in this browser when a published date is new, or a watched waitlist opens. Watch a country to limit them. Leave the watchlist empty and every new date or waitlist alerts. The tab has to stay open."
					}),
					alertLog.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "No new dates since alerts were turned on."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 grid gap-2",
						children: alertLog.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl bg-surface px-4 py-3 text-sm text-fg",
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
									className: "mt-1 inline-flex items-center gap-1 text-copper",
									children: ["Open official site", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5" })]
								}) : null
							]
						}, `${entry.at}:${entry.city}:${entry.country}:${entry.date}`))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-semibold",
						children: "Official VFS pages"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-sm text-muted",
						children: "UAE applicant pages. Open one to check and book yourself. This monitor does not sign in and does not read the centre calendar, so a date is real only when the public board or that page shows it."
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
								className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/30 px-4 text-sm font-medium text-fg",
								children: [centre.country, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5 text-copper" })]
							}) }, centre.country))
						})]
					}, group))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "mt-10 border-t border-copper/30 pt-4 text-sm text-muted",
				children: "Each row is one category the public board publishes. An empty date is for that category only. Spain is not on these city pages. Eshaare does not issue visas and does not guarantee a slot."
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
function RouteCard({ route, featured = false, watched, onWatch }) {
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
					children: statusLabel(route)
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
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onWatch,
						className: featured ? "inline-flex min-h-11 items-center gap-2 rounded-full bg-bg px-4 text-sm font-semibold text-copper" : "inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-semibold text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" }), watched ? "Watching" : "Watch"]
					}), route.portalUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: route.portalUrl,
						target: "_blank",
						rel: "noreferrer",
						className: featured ? "inline-flex min-h-11 items-center gap-2 rounded-full bg-bg px-4 text-sm font-semibold text-copper" : "inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-semibold text-fg",
						children: ["Open official site", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-4" })]
					}) : null]
				})]
			})
		]
	});
}
//#endregion
export { Home as component };
