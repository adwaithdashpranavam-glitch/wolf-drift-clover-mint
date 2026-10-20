import { r as createServerFn } from "./ssr.mjs";
import { r as getSql } from "./db-CaBNEYSW.mjs";
import { a as authMiddleware, i as STATUSES, n as CENTRES, r as CHECKLIST, t as CATEGORIES } from "./case-BqmYlo8g.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/case.functions-DDdWhsUE.js
var STAFF_STATUSES = [
	"in_review",
	"documents_needed",
	"appointment_guidance",
	"with_centre",
	"closed"
];
function asStatus(value) {
	return STATUSES.includes(value) ? value : "draft";
}
function mapCase(row) {
	return {
		id: row.id,
		destination: row.destination,
		category: row.category,
		centre: row.centre,
		travelMonth: row.travel_month,
		status: asStatus(row.status),
		staffNote: row.staff_note,
		updatedAt: new Date(row.updated_at).toISOString()
	};
}
async function roleOf(userId) {
	const sql = await getSql();
	await sql`insert into app_profiles (user_id, role) values (${userId}, 'customer') on conflict (user_id) do nothing`;
	return (await sql`select role from app_profiles where user_id = ${userId}`)[0]?.role === "staff" ? "staff" : "customer";
}
var loadDesk_createServerFn_handler = createServerRpc({
	id: "a8aad188d77305b34c23c91a717fc9031db10b7fd8772e4d121ca283595c35ca",
	name: "loadDesk",
	filename: "src/lib/case.functions.ts"
}, (opts) => loadDesk.__executeServer(opts));
var loadDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(loadDesk_createServerFn_handler, async ({ context }) => {
	const sql = await getSql();
	const role = await roleOf(context.userId);
	const staffRows = await sql`select count(*)::int as n from app_profiles where role = 'staff'`;
	const mineRows = await sql`select id, destination, category, centre, travel_month, status, staff_note, updated_at from visa_cases where user_id = ${context.userId}`;
	const mine = mineRows[0] ? mapCase(mineRows[0]) : null;
	const docs = mine ? await sql`
          select doc_key, customer_ready from case_documents where case_id = ${mine.id} and user_id = ${context.userId}
        ` : [];
	const ready = new Map(docs.map((doc) => [doc.doc_key, doc.customer_ready]));
	const queue = role === "staff" ? (await sql`select id, destination, category, centre, travel_month, status, staff_note, updated_at from visa_cases order by updated_at desc`).map(mapCase) : [];
	return {
		role,
		deskOpen: Number(staffRows[0]?.n ?? 0) === 0,
		mine,
		checklist: CHECKLIST.map((item) => ({
			key: item.key,
			label: item.label,
			ready: ready.get(item.key) === true
		})),
		queue
	};
});
var saveCase_createServerFn_handler = createServerRpc({
	id: "e7337891837127a7b0c005f4cc5ec372b3b51c8f819119013b364a309b53f3fc",
	name: "saveCase",
	filename: "src/lib/case.functions.ts"
}, (opts) => saveCase.__executeServer(opts));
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
}).handler(saveCase_createServerFn_handler, async ({ context, data }) => {
	const sql = await getSql();
	const existing = await sql`select id, status from visa_cases where user_id = ${context.userId}`;
	if (existing[0] && existing[0].status !== "draft" && existing[0].status !== "documents_needed") throw new Error("This case is with Eshaare. Details stay locked until staff asks for a change.");
	if (!existing[0]) {
		const id = crypto.randomUUID();
		await sql`insert into visa_cases (id, user_id, destination, category, centre, travel_month) values (${id}, ${context.userId}, ${data.destination}, ${data.category}, ${data.centre}, ${data.travelMonth})`;
		for (const item of CHECKLIST) await sql`insert into case_documents (id, case_id, user_id, doc_key) values (${crypto.randomUUID()}, ${id}, ${context.userId}, ${item.key})`;
		return { id };
	}
	await sql`update visa_cases set destination = ${data.destination}, category = ${data.category}, centre = ${data.centre}, travel_month = ${data.travelMonth}, updated_at = now() where id = ${existing[0].id} and user_id = ${context.userId}`;
	return { id: existing[0].id };
});
var submitCase_createServerFn_handler = createServerRpc({
	id: "680120aef989ee76e781b5ca38b6974c30a59ac1239192a150d4672317876228",
	name: "submitCase",
	filename: "src/lib/case.functions.ts"
}, (opts) => submitCase.__executeServer(opts));
var submitCase = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(submitCase_createServerFn_handler, async ({ context }) => {
	const sql = await getSql();
	const row = (await sql`select id, status from visa_cases where user_id = ${context.userId}`)[0];
	if (!row) throw new Error("Save the case first.");
	if (row.status !== "draft" && row.status !== "documents_needed") throw new Error("This case is already with Eshaare.");
	await sql`update visa_cases set status = 'submitted', updated_at = now() where id = ${row.id} and user_id = ${context.userId}`;
	return { ok: true };
});
var toggleDocument_createServerFn_handler = createServerRpc({
	id: "afa039e836495c896b94cb16232f3fea1b90c3c04b42a518365cae8f896ebb76",
	name: "toggleDocument",
	filename: "src/lib/case.functions.ts"
}, (opts) => toggleDocument.__executeServer(opts));
var toggleDocument = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (!CHECKLIST.some((item) => item.key === input.key)) throw new Error("Unknown document.");
	return {
		key: input.key,
		ready: input.ready === true
	};
}).handler(toggleDocument_createServerFn_handler, async ({ context, data }) => {
	const sql = await getSql();
	const caseId = (await sql`select id from visa_cases where user_id = ${context.userId}`)[0]?.id;
	if (!caseId) throw new Error("Save the case first.");
	await sql`update case_documents set customer_ready = ${data.ready} where case_id = ${caseId} and user_id = ${context.userId} and doc_key = ${data.key}`;
	return { ok: true };
});
var claimDesk_createServerFn_handler = createServerRpc({
	id: "4ee0999ae754051b59c33aaadc886760efdf5ad288e05b3589dcc131ac49f0ef",
	name: "claimDesk",
	filename: "src/lib/case.functions.ts"
}, (opts) => claimDesk.__executeServer(opts));
var claimDesk = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(claimDesk_createServerFn_handler, async ({ context }) => {
	const sql = await getSql();
	const open = await sql`select count(*)::int as n from app_profiles where role = 'staff'`;
	if (Number(open[0]?.n ?? 0) > 0) throw new Error("The Eshaare desk is already assigned.");
	await sql`insert into app_profiles (user_id, role) values (${context.userId}, 'staff') on conflict (user_id) do update set role = 'staff'`;
	return { ok: true };
});
var setCaseStatus_createServerFn_handler = createServerRpc({
	id: "c78d3da7b2d47a08044062c151c0387b6cc452778a36ef4a79d9ad0ed40cc677",
	name: "setCaseStatus",
	filename: "src/lib/case.functions.ts"
}, (opts) => setCaseStatus.__executeServer(opts));
var setCaseStatus = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (!/^[0-9a-f-]{36}$/i.test(input.id)) throw new Error("Unknown case.");
	if (!STAFF_STATUSES.includes(input.status)) throw new Error("That status cannot be set.");
	return {
		id: input.id,
		status: input.status,
		staffNote: input.staffNote.trim().slice(0, 500)
	};
}).handler(setCaseStatus_createServerFn_handler, async ({ context, data }) => {
	if (await roleOf(context.userId) !== "staff") throw new Error("Only the Eshaare desk can change a case status.");
	if (!(await (await getSql())`update visa_cases set status = ${data.status}, staff_note = ${data.staffNote}, updated_at = now() where id = ${data.id} returning id`)[0]) throw new Error("Case not found.");
	return { ok: true };
});
//#endregion
export { claimDesk_createServerFn_handler, loadDesk_createServerFn_handler, saveCase_createServerFn_handler, setCaseStatus_createServerFn_handler, submitCase_createServerFn_handler, toggleDocument_createServerFn_handler };
