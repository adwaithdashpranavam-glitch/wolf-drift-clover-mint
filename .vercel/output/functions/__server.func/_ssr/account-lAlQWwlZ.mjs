import { o as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, b as Navigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as createServerFn } from "./ssr.mjs";
import { i as signOut, t as authClient } from "./client-1vAx-gM_.mjs";
import { a as hasGateSessionMarker } from "./server-B-nBDUk2.mjs";
import { a as authMiddleware, n as CENTRES, o as customerCanEdit, r as CHECKLIST, s as statusLabel, t as CATEGORIES } from "./case-BqmYlo8g.mjs";
import { i as createSsrRpc } from "./router-B6fhyLpv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-lAlQWwlZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	const { data, isPending } = authClient.useSession();
	const user = data?.user;
	return {
		user: user ? {
			id: user.id,
			displayName: user.name ?? null,
			primaryEmail: user.email ?? null,
			profileImageUrl: user.image ?? null,
			isDevFallback: false
		} : null,
		isPending
	};
}
/**
* Convenience view of `useCurrentUserState().user` for display (e.g.
* `user?.displayName ?? "Guest"`). NOTE: `null` means *loading OR signed out* —
* for redirects/guards use `useCurrentUserState()` and check `isPending`.
*/
function useCurrentUser() {
	return useCurrentUserState().user;
}
var subscribeToNothing = () => () => {};
var noGateSessionOnServer = () => false;
/**
* Auth state components — plain wrappers around `useCurrentUserState()`.
*
* With auth on, visitors are signed out until they authenticate — in the sandbox
* live preview too, which does real sign-in. The shared dev user appears only
* when auth is disabled (`VITE_AUTH_ENABLED=false`, the shipped default).
* While the session is still resolving, gates that care about signed-out state
* render nothing so there's no signed-out flash on hard reload.
*/
/** Where `RedirectToSignIn` sends signed-out visitors. Create this route. */
var SIGN_IN_PATH = "/login";
/**
* Client-side redirect to the sign-in route (TanStack `<Navigate>` — NOT a full
* `window.location` reload). A hard navigation re-bootstraps the SPA and re-runs
* session loading, which feels like a second "Loading…" on /login.
*
* Guard routes by waiting out `isPending` first (see `use-current-user`), then
* render this.
*/
function RedirectToSignIn({ to = SIGN_IN_PATH }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to });
}
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of) and the session is not
* gate-materialized — behind the gate the next request signs the viewer
* straight back in, so a sign-out control there is a broken loop.
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const gateSession = (0, import_react.useSyncExternalStore)(subscribeToNothing, hasGateSessionMarker, noGateSessionOnServer);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-white/20",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			!gateSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
var STAFF_STATUSES = [
	"in_review",
	"documents_needed",
	"appointment_guidance",
	"with_centre",
	"closed"
];
var loadDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("a8aad188d77305b34c23c91a717fc9031db10b7fd8772e4d121ca283595c35ca"));
var saveCase = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const destination = input.destination.trim().slice(0, 80);
	const travelMonth = input.travelMonth.trim().slice(0, 7);
	if (!destination) throw new Error("Enter a destination.");
	if (!CATEGORIES.includes(input.category)) throw new Error("Choose a category.");
	if (!CENTRES.includes(input.centre)) throw new Error("Choose Dubai or Abu Dhabi.");
	if (travelMonth && !/^\d{4}-\d{2}$/.test(travelMonth)) throw new Error("Use a month like 2026-11.");
	return {
		destination,
		category: input.category,
		centre: input.centre,
		travelMonth
	};
}).handler(createSsrRpc("e7337891837127a7b0c005f4cc5ec372b3b51c8f819119013b364a309b53f3fc"));
var submitCase = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("680120aef989ee76e781b5ca38b6974c30a59ac1239192a150d4672317876228"));
var toggleDocument = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (!CHECKLIST.some((item) => item.key === input.key)) throw new Error("Unknown document.");
	return {
		key: input.key,
		ready: input.ready === true
	};
}).handler(createSsrRpc("afa039e836495c896b94cb16232f3fea1b90c3c04b42a518365cae8f896ebb76"));
var claimDesk = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("4ee0999ae754051b59c33aaadc886760efdf5ad288e05b3589dcc131ac49f0ef"));
var setCaseStatus = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (!/^[0-9a-f-]{36}$/i.test(input.id)) throw new Error("Unknown case.");
	if (!STAFF_STATUSES.includes(input.status)) throw new Error("That status cannot be set.");
	return {
		id: input.id,
		status: input.status,
		staffNote: input.staffNote.trim().slice(0, 500)
	};
}).handler(createSsrRpc("c78d3da7b2d47a08044062c151c0387b6cc452778a36ef4a79d9ad0ed40cc677"));
function Account() {
	const { user, isPending } = useCurrentUserState();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto min-h-screen max-w-3xl px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Opening your account…"
		})
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, { to: "/login" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskScreen, { name: user.displayName ?? "Your account" });
}
function DeskScreen({ name }) {
	const [desk, setDesk] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function refresh() {
		const next = await loadDesk();
		setDesk(next);
	}
	(0, import_react.useEffect)(() => {
		refresh().catch((reason) => setError(reason instanceof Error ? reason.message : "Could not open the case."));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-screen max-w-3xl px-4 py-6 sm:px-6 sm:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-4 border-b border-copper/30 pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl font-semibold text-fg",
					children: "Eshaare Tours"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 text-base font-medium text-muted",
					children: name
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "text-sm font-medium text-copper",
						children: "Slot monitor"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "This is your file with Eshaare. A status here is not an embassy decision, and marking a document ready does not mean it has been checked."
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-2xl bg-surface px-4 py-3 text-sm text-fg",
				children: error
			}) : null,
			!desk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm text-muted",
				children: "Loading your case…"
			}) : null,
			desk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-6",
				children: [
					desk.deskOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl bg-surface px-4 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-semibold",
								children: "Eshaare desk"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: "No staff account exists yet. Claim this only on the company account. It can update case status. It cannot approve a visa."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy,
								onClick: () => {
									setBusy(true);
									claimDesk().then(() => refresh()).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not claim the desk.")).finally(() => setBusy(false));
								},
								className: "mt-4 min-h-11 rounded-full bg-copper px-4 text-sm font-semibold text-bg disabled:opacity-60",
								children: "Use this account as the desk"
							})
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CaseForm, {
						desk,
						busy,
						onError: setError,
						onBusy: setBusy,
						onSaved: () => void refresh()
					}),
					desk.role === "staff" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffQueue, {
						desk,
						onChanged: () => void refresh(),
						onError: setError
					}) : null
				]
			}) : null
		]
	});
}
function CaseForm({ desk, busy, onError, onBusy, onSaved }) {
	const mine = desk.mine;
	const locked = mine ? !customerCanEdit(mine.status) : false;
	const [destination, setDestination] = (0, import_react.useState)(mine?.destination ?? "");
	const [category, setCategory] = (0, import_react.useState)(mine?.category ?? "Short stay");
	const [centre, setCentre] = (0, import_react.useState)(mine?.centre ?? "Dubai");
	const [travelMonth, setTravelMonth] = (0, import_react.useState)(mine?.travelMonth ?? "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-2xl bg-surface px-4 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-semibold",
					children: "Your case"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-full border border-copper/40 px-3 py-1 text-sm font-semibold text-copper",
					children: mine ? statusLabel(mine.status) : "Not started"
				})]
			}),
			mine?.staffNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-fg",
				children: ["Note from Eshaare: ", mine.staffNote]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 grid gap-3",
				onSubmit: (event) => {
					event.preventDefault();
					onBusy(true);
					onError(null);
					saveCase({ data: {
						destination,
						category,
						centre,
						travelMonth
					} }).then(() => onSaved()).catch((reason) => onError(reason instanceof Error ? reason.message : "Could not save.")).finally(() => onBusy(false));
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm text-muted",
						children: ["Destination country", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: destination,
							disabled: locked || busy,
							onChange: (event) => setDestination(event.target.value),
							className: "mt-1 min-h-11 w-full rounded-xl border border-copper/30 bg-bg px-3 text-fg outline-none disabled:opacity-60"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm text-muted",
						children: ["Category", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: category,
							disabled: locked || busy,
							onChange: (event) => setCategory(event.target.value),
							className: "mt-1 min-h-11 w-full rounded-xl border border-copper/30 bg-bg px-3 text-fg outline-none disabled:opacity-60",
							children: CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm text-muted",
						children: ["Centre", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: centre,
							disabled: locked || busy,
							onChange: (event) => setCentre(event.target.value),
							className: "mt-1 min-h-11 w-full rounded-xl border border-copper/30 bg-bg px-3 text-fg outline-none disabled:opacity-60",
							children: CENTRES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm text-muted",
						children: ["Travel month", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: travelMonth,
							disabled: locked || busy,
							placeholder: "2026-11",
							onChange: (event) => setTravelMonth(event.target.value),
							className: "mt-1 min-h-11 w-full rounded-xl border border-copper/30 bg-bg px-3 text-fg outline-none placeholder:text-muted disabled:opacity-60"
						})]
					}),
					locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Details are locked while Eshaare has the file."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: busy,
						className: "min-h-11 rounded-full bg-copper px-4 text-sm font-semibold text-bg disabled:opacity-60",
						children: "Save case"
					})
				]
			}),
			mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 grid gap-2",
				children: desk.checklist.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 border-t border-copper/20 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-fg",
						children: item.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy,
						onClick: () => {
							onBusy(true);
							toggleDocument({ data: {
								key: item.key,
								ready: !item.ready
							} }).then(() => onSaved()).catch((reason) => onError(reason instanceof Error ? reason.message : "Could not update the checklist.")).finally(() => onBusy(false));
						},
						className: "min-h-11 rounded-full border border-copper/40 px-4 text-sm font-semibold text-fg",
						children: item.ready ? "Marked ready" : "Not ready"
					})]
				}, item.key))
			}) : null,
			mine && customerCanEdit(mine.status) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: busy,
				onClick: () => {
					onBusy(true);
					submitCase().then(() => onSaved()).catch((reason) => onError(reason instanceof Error ? reason.message : "Could not send the case.")).finally(() => onBusy(false));
				},
				className: "mt-4 min-h-11 rounded-full border border-copper/40 px-4 text-sm font-semibold text-fg disabled:opacity-60",
				children: "Send to Eshaare"
			}) : null
		]
	});
}
function StaffQueue({ desk, onChanged, onError }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-xl font-semibold",
			children: "Cases on the desk"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: "Status changes are staff-only. Do not write that a visa is approved."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 grid gap-3",
			children: desk.queue.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffRow, {
				item,
				onChanged,
				onError
			}, item.id))
		}),
		desk.queue.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "No cases yet."
		}) : null
	] });
}
function StaffRow({ item, onChanged, onError }) {
	const [status, setStatus] = (0, import_react.useState)(item.status);
	const [note, setNote] = (0, import_react.useState)(item.staffNote);
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-2xl bg-surface px-4 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-medium text-fg",
				children: [
					item.destination,
					" · ",
					item.category,
					" · ",
					item.centre
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: statusLabel(item.status)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 block text-sm text-muted",
				children: ["Status", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: status,
					onChange: (event) => setStatus(event.target.value),
					className: "mt-1 min-h-11 w-full rounded-xl border border-copper/30 bg-bg px-3 text-fg outline-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "in_review",
							children: "Eshaare is reviewing"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "documents_needed",
							children: "Documents still needed"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "appointment_guidance",
							children: "Appointment guidance"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "with_centre",
							children: "File is with the centre"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "closed",
							children: "Closed"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 block text-sm text-muted",
				children: ["Note to the customer", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: note,
					onChange: (event) => setNote(event.target.value),
					className: "mt-1 min-h-24 w-full rounded-xl border border-copper/30 bg-bg px-3 py-2 text-fg outline-none"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: busy,
				onClick: () => {
					setBusy(true);
					setCaseStatus({ data: {
						id: item.id,
						status,
						staffNote: note
					} }).then(() => onChanged()).catch((reason) => onError(reason instanceof Error ? reason.message : "Could not update the case.")).finally(() => setBusy(false));
				},
				className: "mt-3 min-h-11 rounded-full bg-copper px-4 text-sm font-semibold text-bg disabled:opacity-60",
				children: "Save status"
			})
		]
	});
}
//#endregion
export { Account as component };
