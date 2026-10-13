import { createServerFn } from "@tanstack/react-start";
import { CITY_LABEL, parseCityBoard, type CityBoard, type CityId, type SlotSnapshot } from "@/lib/slots";

const CITIES: CityId[] = ["dubai", "abu-dhabi"];
const CACHE_MS = 30_000;

let cache: { at: number; data: SlotSnapshot } | null = null;

async function fetchCity(city: CityId): Promise<CityBoard> {
  const label = CITY_LABEL[city];
  try {
    const response = await fetch(`https://visacatcher.bot/appointments/${city}`, {
      headers: {
        "user-agent": "Mozilla/5.0 (compatible; EshaareSlotMonitor/1.0)",
        accept: "text/html",
      },
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok) {
      return { id: city, label, ok: false, error: `Source returned ${response.status}.`, routes: [] };
    }
    const html = await response.text();
    const routes = parseCityBoard(html, city);
    if (routes.length === 0) {
      return {
        id: city,
        label,
        ok: false,
        error: "The public board changed shape. No dates were filled in.",
        routes: [],
      };
    }
    return { id: city, label, ok: true, routes };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not reach the public board.";
    return { id: city, label, ok: false, error: message, routes: [] };
  }
}

export const loadSlots = createServerFn({ method: "GET" }).handler(async (): Promise<SlotSnapshot> => {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.data;
  const cities = await Promise.all(CITIES.map((city) => fetchCity(city)));
  const data: SlotSnapshot = { fetchedAt: new Date().toISOString(), cities };
  if (cities.some((city) => city.ok)) cache = { at: Date.now(), data };
  return data;
});
