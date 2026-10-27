import { createServerFn } from "@tanstack/react-start";
import {
  CITY_LABEL,
  parseCityBoard,
  parseSecondBoard,
  type CityBoard,
  type CityId,
  type SlotSnapshot,
} from "@/lib/slots";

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
      return { id: city, label, ok: false, error: `Visa Catcher returned ${response.status}.`, routes: [] };
    }
    const html = await response.text();
    const routes = parseCityBoard(html, city);
    if (routes.length === 0) {
      return {
        id: city,
        label,
        ok: false,
        error: "The Visa Catcher board changed shape. No dates were filled in.",
        routes: [],
      };
    }
    return { id: city, label, ok: true, routes };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not reach Visa Catcher.";
    return { id: city, label, ok: false, error: message, routes: [] };
  }
}

async function fetchSecond(city: CityId): Promise<{ routes: ReturnType<typeof parseSecondBoard>; note: string | null }> {
  try {
    const response = await fetch(`https://schengenappointments.com/in/${city}/tourism`, {
      headers: {
        "user-agent": "Mozilla/5.0 (compatible; EshaareSlotMonitor/1.0)",
        accept: "text/html",
      },
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok) return { routes: [], note: `${CITY_LABEL[city]} second board returned ${response.status}.` };
    const routes = parseSecondBoard(await response.text(), city);
    if (routes.length === 0) return { routes: [], note: `${CITY_LABEL[city]} second board changed shape. No dates were filled in.` };
    return { routes, note: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not reach the second board.";
    return { routes: [], note: `${CITY_LABEL[city]} second board: ${message}` };
  }
}

export async function readSlots(): Promise<SlotSnapshot> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.data;
  const [cities, second] = await Promise.all([
    Promise.all(CITIES.map((city) => fetchCity(city))),
    Promise.all(CITIES.map((city) => fetchSecond(city))),
  ]);
  const notes = second.flatMap((board) => (board.note ? [board.note] : []));
  cities.forEach((city, index) => {
    city.routes = [...city.routes, ...(second[index]?.routes ?? [])];
  });
  const data: SlotSnapshot = { fetchedAt: new Date().toISOString(), cities, notes };
  if (cities.some((city) => city.ok) || second.some((board) => board.routes.length > 0)) {
    cache = { at: Date.now(), data };
  }
  return data;
}

export const loadSlots = createServerFn({ method: "GET" }).handler(async (): Promise<SlotSnapshot> => {
  return readSlots();
});