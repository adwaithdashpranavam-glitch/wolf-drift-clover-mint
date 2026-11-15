import { t as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/telegram.functions-B-WiEwLe.js
var TOKEN = /^\d{6,12}:[A-Za-z0-9_-]{30,}$/;
var lastSend = 0;
var sendSlotsToTelegram_createServerFn_handler = createServerRpc({
	id: "6433c94a960cf60f288616eef42771893a3202e16915fc2ab2dba237f6cb573f",
	name: "sendSlotsToTelegram",
	filename: "src/lib/telegram.functions.ts"
}, (opts) => sendSlotsToTelegram.__executeServer(opts));
var sendSlotsToTelegram = createServerFn({ method: "POST" }).validator((input) => {
	const token = input.token.trim();
	if (!TOKEN.test(token)) throw new Error("That does not look like a bot token from BotFather.");
	return { token };
}).handler(sendSlotsToTelegram_createServerFn_handler, async ({ data }) => {
	const now = Date.now();
	if (now - lastSend < 2e4) throw new Error("Wait a few seconds before sending again.");
	lastSend = now;
	const { connectAndSend } = await import("./telegram.server-CkQWh_lS.mjs");
	return connectAndSend(data.token);
});
//#endregion
export { sendSlotsToTelegram_createServerFn_handler };
