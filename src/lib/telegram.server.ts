import { getRequest } from "@tanstack/react-start/server";
import { getSql } from "@/lib/db";
import {
  changesText,
  cityText,
  clientBrief,
  diffMemory,
  memoryRows,
  radarText,
  type CityId,
  type MemoryRow,
} from "@/lib/slots";
import { readSlots } from "@/lib/slots.functions";

const keyboard = {
  inline_keyboard: [
    [
      { text: "Check slots", callback_data: "slots" },
      { text: "What changed", callback_data: "changes" },
    ],
    [
      { text: "Dubai", callback_data: "dubai" },
      { text: "Abu Dhabi", callback_data: "abu-dhabi" },
    ],
    [
      { text: "Boards disagree", callback_data: "clash" },
      { text: "Fits my trip", callback_data: "window" },
    ],
  ],
};

type Mode = "slots" | "changes" | "dubai" | "abu-dhabi" | "clash" | "window";
type Chat = { id?: number; title?: string; username?: string; first_name?: string };
type Update = {
  message?: { text?: string; chat?: Chat };
  callback_query?: { id?: string; data?: string; message?: { chat?: Chat } };
};

export async function connectAndSend(token: string): Promise<{ chat: string; button: boolean }> {
  await telegram(token, "deleteWebhook", { drop_pending_updates: false });
  const updates = await telegram<{ result?: Update[] }>(token, "getUpdates", { limit: 10, timeout: 0 });
  const fromUpdate = [...(updates.result ?? [])].reverse().find((item) => item.message?.chat?.id != null)?.message?.chat;
  const sql = await getSql();
  const saved = await sql<{ chat_id: string }>`select chat_id from telegram_link where id = 1`;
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
  const name = fromUpdate?.title || fromUpdate?.username || fromUpdate?.first_name || "your chat";
  return { chat: name, button };
}

export async function handleTelegramUpdate(request: Request): Promise<Response> {
  const update = (await request.json().catch(() => null)) as Update | null;
  const sql = await getSql();
  const rows = await sql<{ token: string; secret: string }>`select token, secret from telegram_link where id = 1`;
  const link = rows[0];
  if (!link) return new Response("ok");
  if (request.headers.get("x-telegram-bot-api-secret-token") !== link.secret) {
    return new Response("no", { status: 401 });
  }
  const callback = update?.callback_query;
  const text = update?.message?.text?.trim() ?? "";
  const windowSet = /^\/window\s+(\d{4}-\d{2})\s+(\d{4}-\d{2})$/i.exec(text);
  if (windowSet) {
    await sql`update telegram_link set window_from = ${windowSet[1]}, window_to = ${windowSet[2]} where id = 1`;
  } else if (text === "/window clear") {
    await sql`update telegram_link set window_from = null, window_to = null where id = 1`;
  }
  const mode = modeFrom(callback?.data, text);
  if (!mode && !windowSet && text !== "/window clear") return new Response("ok");
  const chatId = callback?.message?.chat?.id ?? update?.message?.chat?.id;
  if (!chatId) return new Response("ok");
  if (callback?.id) {
    await telegram(link.token, "answerCallbackQuery", { callback_query_id: callback.id, text: "Reading the public boards" });
  }
  if (text === "/window clear") {
    await telegram(link.token, "sendMessage", {
      chat_id: chatId,
      text: "Trip window cleared.",
      reply_markup: keyboard,
    });
    return new Response("ok");
  }
  await deliver(link.token, chatId, windowSet ? "window" : mode ?? "slots");
  return new Response("ok");
}

function modeFrom(data: string | undefined, text: string): Mode | null {
  if (data === "slots" || data === "changes" || data === "dubai" || data === "abu-dhabi" || data === "clash" || data === "window") {
    return data;
  }
  if (text === "/slots" || text === "/start") return "slots";
  if (text === "/changes") return "changes";
  if (text === "/dubai") return "dubai";
  if (text === "/abudhabi") return "abu-dhabi";
  if (text === "/clash") return "clash";
  if (text === "/window") return "window";
  return null;
}

async function deliver(token: string, chatId: number, mode: Mode) {
  const snapshot = await readSlots();
  const sql = await getSql();
  const prior = await sql.query<{ snapshot: MemoryRow[] | string }>("select snapshot from board_memory where id = 1");
  const previous = parseMemory(prior[0]?.snapshot);
  const current = memoryRows(snapshot);
  let body = clientBrief(snapshot);
  if (mode === "changes") {
    body = previous.length === 0 ? "This is the first reading. Ask again after the next check." : changesText(diffMemory(previous, current));
  } else if (mode === "dubai" || mode === "abu-dhabi") {
    body = cityText(snapshot, mode as CityId);
  } else if (mode === "clash" || mode === "window") {
    const window = await sql<{ window_from: string | null; window_to: string | null }>`
      select window_from, window_to from telegram_link where id = 1
    `;
    body = radarText(snapshot, window[0]?.window_from ?? "", window[0]?.window_to ?? "");
  }
  await sql.query(
    "insert into board_memory (id, snapshot, read_at) values (1, $1::jsonb, now()) on conflict (id) do update set snapshot = excluded.snapshot, read_at = now()",
    [JSON.stringify(current)],
  );
  const hint =
    mode === "slots"
      ? "\n\nButtons: what changed, one city, where the boards disagree, or dates inside /window 2026-11 2027-02. This does not book."
      : "\n\nThe centre site wins. This does not book.";
  await telegram(token, "sendMessage", {
    chat_id: chatId,
    text: `${body.slice(0, 3800)}${hint}`,
    disable_web_page_preview: true,
    reply_markup: keyboard,
  });
}

function parseMemory(value: MemoryRow[] | string | undefined): MemoryRow[] {
  if (!value) return [];
  const parsed = typeof value === "string" ? (JSON.parse(value) as unknown) : value;
  return Array.isArray(parsed) ? parsed : [];
}

async function registerWebhook(token: string, secret: string): Promise<boolean> {
  const request = getRequest();
  const host = publicHost(request);
  if (!host) return false;
  await telegram(token, "setWebhook", {
    url: `https://${host}/api/telegram`,
    secret_token: secret,
    allowed_updates: ["message", "callback_query"],
    drop_pending_updates: false,
  });
  return true;
}

function publicHost(request: Request | undefined): string {
  const fromEnv = process.env.VITE_PUBLIC_HOSTNAME?.trim().toLowerCase() ?? "";
  const forwarded = request?.headers.get("x-forwarded-host")?.split(",")[0]?.trim().split(":")[0]?.toLowerCase() ?? "";
  const host = request?.headers.get("host")?.split(":")[0]?.toLowerCase() ?? "";
  const chosen = [fromEnv, forwarded, host].find((item) => item.includes(".") && !item.endsWith(".vercel.app") && item !== "localhost");
  return chosen && /^[a-z0-9.-]+$/.test(chosen) ? chosen : "";
}

async function telegram<T>(token: string, method: string, body: Record<string, unknown>): Promise<T> {
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20_000),
  });
  const payload = (await response.json().catch(() => null)) as { ok?: boolean; description?: string } | null;
  if (!response.ok || !payload?.ok) {
    const description = payload?.description ?? "Telegram did not accept the request.";
    if (/unauthorized/i.test(description)) throw new Error("Telegram rejected that bot token.");
    throw new Error(description.slice(0, 180));
  }
  return payload as T;
}
