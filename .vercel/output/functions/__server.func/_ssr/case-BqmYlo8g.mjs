import { n as createMiddleware } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/case-BqmYlo8g.js
/**
* Auth middleware for server functions — the standard way to get the caller's
* verified user id. When deployed the session cookie is same-origin and rides
* along automatically. In the live preview the client also forwards the bearer
* token (partitioned cookies) via the `.client` hook below — call sites do not
* thread it themselves.
*
*   import { createServerFn } from "@tanstack/react-start";
*   import { getSql } from "@/lib/db";
*   import { authMiddleware } from "@/lib/auth/middleware";
*
*   export const listTodos = createServerFn({ method: "GET" })
*     .middleware([authMiddleware])
*     .handler(async ({ context }) => {
*       const sql = await getSql();
*       return sql`select * from todos where user_id = ${context.userId}`;
*     });
*
* Signed out with auth on (live preview included) -> throws `UnauthorizedError`
* (see `verify.server.ts`). With auth disabled (`VITE_AUTH_ENABLED=false`, the
* shipped default) it resolves the shared dev user — but throws instead when a
* `DATABASE_URL` is also set, so an app without sign-in must not use this at
* all. On the auth-on path, use it on every server function that touches
* per-user data and scope every query by `context.userId`.
*/
var authMiddleware = createMiddleware({ type: "function" }).client(async ({ next }) => {
	const { getBearerToken } = await import("./client-1vAx-gM_.mjs").then((n) => n.n);
	return next({ sendContext: { bearerToken: getBearerToken() ?? void 0 } });
}).server(async ({ next, context }) => {
	const { assertSameSiteRequest } = await import("./isolation.server-CGNg1r0B.mjs");
	const { requireUserId } = await import("./verify.server-zkCTpemy.mjs");
	assertSameSiteRequest();
	return next({ context: { userId: await requireUserId(context.bearerToken) } });
});
var CENTRES = ["Dubai", "Abu Dhabi"];
var CATEGORIES = [
	"Short stay",
	"Business",
	"Work",
	"Other"
];
var CHECKLIST = [
	{
		key: "passport",
		label: "Passport"
	},
	{
		key: "residence",
		label: "UAE residence visa"
	},
	{
		key: "emirates-id",
		label: "Emirates ID"
	},
	{
		key: "photo",
		label: "Photograph"
	},
	{
		key: "bank",
		label: "Bank statement"
	},
	{
		key: "employment",
		label: "Employment letter or NOC"
	},
	{
		key: "insurance",
		label: "Travel insurance"
	}
];
var STATUSES = [
	"draft",
	"submitted",
	"in_review",
	"documents_needed",
	"appointment_guidance",
	"with_centre",
	"closed"
];
function statusLabel(status) {
	if (status === "draft") return "Draft";
	if (status === "submitted") return "Sent to Eshaare";
	if (status === "in_review") return "Eshaare is reviewing";
	if (status === "documents_needed") return "Documents still needed";
	if (status === "appointment_guidance") return "Appointment guidance";
	if (status === "with_centre") return "File is with the centre";
	if (status === "closed") return "Closed";
	return "Unknown";
}
function customerCanEdit(status) {
	return status === "draft" || status === "documents_needed";
}
//#endregion
export { authMiddleware as a, STATUSES as i, CENTRES as n, customerCanEdit as o, CHECKLIST as r, statusLabel as s, CATEGORIES as t };
