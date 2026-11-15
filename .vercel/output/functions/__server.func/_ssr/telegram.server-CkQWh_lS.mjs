import { i as getRequest } from "./ssr.mjs";
import { a as clientBrief, i as cityText, o as diffMemory, p as radarText, r as changesText, u as memoryRows } from "./slots-DmqLNzgY.mjs";
import { r as readSlots } from "./slots.functions-BW7PWqeu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/telegram.server-CkQWh_lS.js
var _0002_telegram_default = "create table if not exists telegram_link (\n  id integer primary key check (id = 1),\n  token text not null,\n  secret text not null,\n  chat_id text not null,\n  updated_at timestamptz not null default now()\n);\n";
var _0003_radar_default = "alter table telegram_link add column if not exists window_from text;\nalter table telegram_link add column if not exists window_to text;\n\ncreate table if not exists board_memory (\n  id integer primary key check (id = 1),\n  snapshot jsonb not null,\n  read_at timestamptz not null default now()\n);\n";
/**
* Migration bookkeeping shared by the two appliers — `scripts/migrate.mjs`
* (deploy, `readdir`) and `src/lib/db.ts` (PGLite preview, `import.meta.glob`).
*
* Applied files are keyed by BASENAME, so the same file applies once no matter
* which directory it is globbed from. That is what makes the auth schema safe to
* copy from `migrations/auth/` into `migrations/` when an app turns sign-in on:
* a database that already has `0001_auth.sql` will not re-run it.
*
* Neither applier descends into subdirectories, so `migrations/auth/*.sql` is
* out of scope for both until it is copied up.
*/
/**
* The `_migrations` key for a migration path (or bare filename).
* @param {string} path
* @returns {string}
*/
function migrationName(path) {
	return path.split("/").pop() ?? path;
}
/**
* @param {string} path
* @returns {boolean}
*/
function isMigrationFile(path) {
	return path.endsWith(".sql");
}
/**
* Migrations in `paths` that are not yet in `applied`, in apply order.
* Non-`.sql` entries (a `readdir` also yields `migrations/auth/`) are dropped.
* @param {Iterable<string>} paths
* @param {Iterable<string>} applied
* @returns {Array<{ name: string, path: string }>}
*/
function pendingMigrations(paths, applied) {
	const done = new Set(applied);
	return [...paths].filter(isMigrationFile).map((path) => ({
		name: migrationName(path),
		path
	})).sort((a, b) => a.name.localeCompare(b.name)).filter(({ name }) => !done.has(name));
}
var rawDatabaseUrl = typeof process !== "undefined" ? process.env.DATABASE_URL : void 0;
var databaseUrl = rawDatabaseUrl && rawDatabaseUrl.trim() ? rawDatabaseUrl : void 0;
/**
* Active backend: real **Neon** when `DATABASE_URL` is set (deployed / configured
* sandbox), otherwise a local embedded **PGLite** (Postgres compiled to WASM) so
* the app has a working database even with nothing configured — the live preview
* included. Swap in Neon later by just setting `DATABASE_URL`; no code changes.
*/
var dbSource = databaseUrl ? "neon" : "pglite";
/**
* Init state lives on globalThis as promises: dev HMR creates new instances of
* this module, and two instances racing module-level state would open a second
* pool or run two concurrent PGLite migration passes (whose duplicate
* `_migrations` insert rejects — and would get memoized, poisoning every later
* `getSql()`). A failed init clears its slot so the next call retries.
*/
var globalRef = globalThis;
/**
* Result-type parity: Postgres sends every value as text plus a type OID — the
* JS value is the DRIVER's parsing choice, and pg and PGLite disagree (pg:
* int8 -> string, date -> local-midnight Date; PGLite: int8 -> BigInt, which
* JSON.stringify rejects, date -> UTC Date). Normalize both so preview and
* production return identical, JSON-safe shapes:
*   int8/bigint (incl. count(*)) -> number (past 2^53 loses precision — cast
*                                   `::text` if you ever need huge integers)
*   date                         -> 'YYYY-MM-DD' string
*   interval                     -> Postgres interval text
* numeric already comes back as a string on both (arbitrary precision).
*/
var OID_INT8 = 20;
var OID_DATE = 1082;
var OID_INTERVAL = 1186;
var identity = (v) => v;
/** Wrap a query runner in the tagged-template + `.query()` `Sql` surface. */
function toSql(run) {
	const sql = (async (strings, ...values) => {
		let text = strings[0];
		for (let i = 0; i < values.length; i += 1) text += `$${i + 1}${strings[i + 1]}`;
		return run(text, values);
	});
	sql.query = (text, params = []) => run(text, params);
	return sql;
}
function createNeonSql() {
	globalRef.__pgSqlPromise__ ??= (async () => {
		const { Pool, types } = await import("../_libs/pg.mjs").then((n) => n.t);
		types.setTypeParser(OID_INT8, Number);
		types.setTypeParser(OID_DATE, identity);
		types.setTypeParser(OID_INTERVAL, identity);
		const pool = new Pool({ connectionString: databaseUrl });
		return toSql(async (text, params) => {
			return (await pool.query(text, params)).rows;
		});
	})().catch((err) => {
		globalRef.__pgSqlPromise__ = void 0;
		throw err;
	});
	return globalRef.__pgSqlPromise__;
}
async function createPgliteSql() {
	globalRef.__pgliteInstance__ ??= (async () => {
		const { PGlite } = await import("../_libs/electric-sql__pglite.mjs").then((n) => n.t);
		const pg = new PGlite({ parsers: {
			[OID_INT8]: Number,
			[OID_DATE]: identity,
			[OID_INTERVAL]: identity
		} });
		await pg.waitReady;
		await pg.exec("create table if not exists _migrations (name text primary key, applied_at timestamptz not null default now())");
		return pg;
	})().catch((err) => {
		globalRef.__pgliteInstance__ = void 0;
		throw err;
	});
	const pg = await globalRef.__pgliteInstance__;
	const migrate = async () => {
		const migrations = /* #__PURE__ */ Object.assign({
			"/migrations/0002_telegram.sql": _0002_telegram_default,
			"/migrations/0003_radar.sql": _0003_radar_default
		});
		const done = (await pg.query("select name from _migrations")).rows.map((r) => r.name);
		for (const { name, path } of pendingMigrations(Object.keys(migrations), done)) await pg.transaction(async (tx) => {
			await tx.exec(migrations[path]);
			await tx.query("insert into _migrations (name) values ($1)", [name]);
		});
	};
	const pass = (globalRef.__pgliteMigrateChain__ ?? Promise.resolve()).catch(() => void 0).then(migrate);
	globalRef.__pgliteMigrateChain__ = pass;
	await pass;
	return toSql(async (text, params) => {
		return (await pg.query(text, params)).rows;
	});
}
var sqlPromise = null;
async function createSql() {
	if (typeof window !== "undefined") throw new Error("@/lib/db is server-only — call getSql() from a createServerFn handler or a server route loader, never from client code.");
	return dbSource === "neon" ? createNeonSql() : createPgliteSql();
}
/**
* Get the shared, **server-only** SQL client. Neon when `DATABASE_URL` is set,
* otherwise the local PGLite fallback. Memoized — safe to call per request.
*
* Schema comes from `migrations/*.sql`, auto-applied before the first query on
* both backends — define tables there, never inline in server functions.
*/
function getSql() {
	sqlPromise ??= createSql().catch((err) => {
		sqlPromise = null;
		throw err;
	});
	return sqlPromise;
}
/**
* Finish DB bootstrap before the server handles traffic.
*
* - **PGLite** (preview / no `DATABASE_URL`): open the in-memory DB and apply
*   `migrations/*.sql`. Idempotent — concurrent callers share one promise.
* - **Neon**: no-op (pool is created lazily on first query).
*
* Vite `configureServer` awaits this at dev startup; production imports of this
* module kick it off immediately (see bottom of file).
*/
function ensureDbReady() {
	if (dbSource !== "pglite") return Promise.resolve();
	return getSql().then(() => void 0);
}
var globalBoot = globalThis;
if (typeof window === "undefined" && dbSource === "pglite") globalBoot.__pgBootstrapPromise__ ??= ensureDbReady().catch((err) => {
	globalBoot.__pgBootstrapPromise__ = void 0;
	console.error("[db] PGLite bootstrap failed:", err);
	throw err;
});
var keyboard = { inline_keyboard: [
	[{
		text: "Check slots",
		callback_data: "slots"
	}, {
		text: "What changed",
		callback_data: "changes"
	}],
	[{
		text: "Dubai",
		callback_data: "dubai"
	}, {
		text: "Abu Dhabi",
		callback_data: "abu-dhabi"
	}],
	[{
		text: "Boards disagree",
		callback_data: "clash"
	}, {
		text: "Fits my trip",
		callback_data: "window"
	}]
] };
async function connectAndSend(token) {
	await telegram(token, "deleteWebhook", { drop_pending_updates: false });
	const fromUpdate = [...(await telegram(token, "getUpdates", {
		limit: 10,
		timeout: 0
	})).result ?? []].reverse().find((item) => item.message?.chat?.id != null)?.message?.chat;
	const sql = await getSql();
	const saved = await sql`select chat_id from telegram_link where id = 1`;
	const chatId = fromUpdate?.id ?? Number(saved[0]?.chat_id);
	if (!chatId) throw new Error("Open t.me/Eshjarvisbot, tap Start, send any message, then try again.");
	const secret = crypto.randomUUID().replace(/-/g, "");
	await sql`
    insert into telegram_link (id, token, secret, chat_id)
    values (1, ${token}, ${secret}, ${String(chatId)})
    on conflict (id) do update set token = excluded.token, secret = excluded.secret, chat_id = excluded.chat_id, updated_at = now()
  `;
	const button = await registerWebhook(token, secret);
	await deliver(token, chatId, "slots");
	return {
		chat: fromUpdate?.title || fromUpdate?.username || fromUpdate?.first_name || "your chat",
		button
	};
}
async function handleTelegramUpdate(request) {
	const update = await request.json().catch(() => null);
	const sql = await getSql();
	const link = (await sql`select token, secret from telegram_link where id = 1`)[0];
	if (!link) return new Response("ok");
	if (request.headers.get("x-telegram-bot-api-secret-token") !== link.secret) return new Response("no", { status: 401 });
	const callback = update?.callback_query;
	const text = update?.message?.text?.trim() ?? "";
	const windowSet = /^\/window\s+(\d{4}-\d{2})\s+(\d{4}-\d{2})$/i.exec(text);
	if (windowSet) await sql`update telegram_link set window_from = ${windowSet[1]}, window_to = ${windowSet[2]} where id = 1`;
	else if (text === "/window clear") await sql`update telegram_link set window_from = null, window_to = null where id = 1`;
	const mode = modeFrom(callback?.data, text);
	if (!mode && !windowSet && text !== "/window clear") return new Response("ok");
	const chatId = callback?.message?.chat?.id ?? update?.message?.chat?.id;
	if (!chatId) return new Response("ok");
	if (callback?.id) await telegram(link.token, "answerCallbackQuery", {
		callback_query_id: callback.id,
		text: "Reading the public boards"
	});
	if (text === "/window clear") {
		await telegram(link.token, "sendMessage", {
			chat_id: chatId,
			text: "Trip window cleared.",
			reply_markup: keyboard
		});
		return new Response("ok");
	}
	await deliver(link.token, chatId, windowSet ? "window" : mode ?? "slots");
	return new Response("ok");
}
function modeFrom(data, text) {
	if (data === "slots" || data === "changes" || data === "dubai" || data === "abu-dhabi" || data === "clash" || data === "window") return data;
	if (text === "/slots" || text === "/start") return "slots";
	if (text === "/changes") return "changes";
	if (text === "/dubai") return "dubai";
	if (text === "/abudhabi") return "abu-dhabi";
	if (text === "/clash") return "clash";
	if (text === "/window") return "window";
	return null;
}
async function deliver(token, chatId, mode) {
	const snapshot = await readSlots();
	const sql = await getSql();
	const previous = parseMemory((await sql.query("select snapshot from board_memory where id = 1"))[0]?.snapshot);
	const current = memoryRows(snapshot);
	let body = clientBrief(snapshot);
	if (mode === "changes") body = previous.length === 0 ? "This is the first reading. Ask again after the next check." : changesText(diffMemory(previous, current));
	else if (mode === "dubai" || mode === "abu-dhabi") body = cityText(snapshot, mode);
	else if (mode === "clash" || mode === "window") {
		const window = await sql`
      select window_from, window_to from telegram_link where id = 1
    `;
		body = radarText(snapshot, window[0]?.window_from ?? "", window[0]?.window_to ?? "");
	}
	await sql.query("insert into board_memory (id, snapshot, read_at) values (1, $1::jsonb, now()) on conflict (id) do update set snapshot = excluded.snapshot, read_at = now()", [JSON.stringify(current)]);
	const hint = mode === "slots" ? "\n\nButtons: what changed, one city, where the boards disagree, or dates inside /window 2026-11 2027-02. This does not book." : "\n\nThe centre site wins. This does not book.";
	await telegram(token, "sendMessage", {
		chat_id: chatId,
		text: `${body.slice(0, 3800)}${hint}`,
		disable_web_page_preview: true,
		reply_markup: keyboard
	});
}
function parseMemory(value) {
	if (!value) return [];
	const parsed = typeof value === "string" ? JSON.parse(value) : value;
	return Array.isArray(parsed) ? parsed : [];
}
async function registerWebhook(token, secret) {
	const host = publicHost(getRequest());
	if (!host) return false;
	await telegram(token, "setWebhook", {
		url: `https://${host}/api/telegram`,
		secret_token: secret,
		allowed_updates: ["message", "callback_query"],
		drop_pending_updates: false
	});
	return true;
}
function publicHost(request) {
	const chosen = [
		process.env.VITE_PUBLIC_HOSTNAME?.trim().toLowerCase() ?? "",
		request?.headers.get("x-forwarded-host")?.split(",")[0]?.trim().split(":")[0]?.toLowerCase() ?? "",
		request?.headers.get("host")?.split(":")[0]?.toLowerCase() ?? ""
	].find((item) => item.includes(".") && !item.endsWith(".vercel.app") && item !== "localhost");
	return chosen && /^[a-z0-9.-]+$/.test(chosen) ? chosen : "";
}
async function telegram(token, method, body) {
	const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(body),
		signal: AbortSignal.timeout(2e4)
	});
	const payload = await response.json().catch(() => null);
	if (!response.ok || !payload?.ok) {
		const description = payload?.description ?? "Telegram did not accept the request.";
		if (/unauthorized/i.test(description)) throw new Error("Telegram rejected that bot token.");
		throw new Error(description.slice(0, 180));
	}
	return payload;
}
//#endregion
export { connectAndSend, handleTelegramUpdate };
