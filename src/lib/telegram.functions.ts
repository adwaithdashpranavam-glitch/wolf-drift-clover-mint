import { createServerFn } from "@tanstack/react-start";

const TOKEN = /^\d{6,12}:[A-Za-z0-9_-]{30,}$/;
let lastSend = 0;

export const sendSlotsToTelegram = createServerFn({ method: "POST" })
  .validator((input: { token: string }) => {
    const token = input.token.trim();
    if (!TOKEN.test(token)) throw new Error("That does not look like a bot token from BotFather.");
    return { token };
  })
  .handler(async ({ data }): Promise<{ chat: string; button: boolean }> => {
    const now = Date.now();
    if (now - lastSend < 20_000) throw new Error("Wait a few seconds before sending again.");
    lastSend = now;
    const { connectAndSend } = await import("@/lib/telegram.server");
    return connectAndSend(data.token);
  });
