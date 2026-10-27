export type CityId = "dubai" | "abu-dhabi";

export type SlotStatus = "date" | "waitlist" | "none" | "unpublished";

export type SlotSource = "visa-catcher" | "second-board";

export type SlotRoute = {
  city: CityId;
  cityLabel: string;
  country: string;
  slug: string;
  category: string;
  status: SlotStatus;
  earliestDate: string | null;
  sourceChecked: string;
  lastSeen: string | null;
  portalUrl: string | null;
  centre: string;
  source: SlotSource;
};

export type CityBoard = {
  id: CityId;
  label: string;
  ok: boolean;
  error?: string;
  routes: SlotRoute[];
};

export type SlotSnapshot = {
  fetchedAt: string;
  cities: CityBoard[];
  notes: string[];
};

export const CITY_LABEL: Record<CityId, string> = {
  dubai: "Dubai",
  "abu-dhabi": "Abu Dhabi",
};

/** Public VFS Global centre pages for applicants in the UAE. Opened by the person booking. */
const PORTALS: Record<string, string> = {
  austria: "https://visa.vfsglobal.com/are/en/aut/",
  belgium: "https://visa.vfsglobal.com/are/en/bel/",
  bulgaria: "https://visa.vfsglobal.com/are/en/bgr/login",
  croatia: "https://visa.vfsglobal.com/are/en/hrv/",
  cyprus: "https://visa.vfsglobal.com/are/en/cyp/login",
  "czech republic": "https://visa.vfsglobal.com/are/en/cze/",
  czechia: "https://visa.vfsglobal.com/are/en/cze/",
  denmark: "https://visa.vfsglobal.com/are/en/dnk/",
  estonia: "https://visa.vfsglobal.com/are/en/est/",
  finland: "https://visa.vfsglobal.com/are/en/fin/",
  france: "https://visa.vfsglobal.com/are/en/fra/login",
  germany: "https://visa.vfsglobal.com/are/en/deu/",
  greece: "https://visa.vfsglobal.com/are/en/grc/",
  hungary: "https://visa.vfsglobal.com/are/en/hun/",
  iceland: "https://visa.vfsglobal.com/are/en/isl/login",
  ireland: "https://visa.vfsglobal.com/are/en/irl/login",
  israel: "https://visa.vfsglobal.com/are/en/isr/login",
  italy: "https://visa.vfsglobal.com/are/en/ita/",
  japan: "https://visa.vfsglobal.com/are/en/jpn/",
  latvia: "https://visa.vfsglobal.com/are/en/lva/",
  lithuania: "https://visa.vfsglobal.com/are/en/ltu/login",
  luxembourg: "https://visa.vfsglobal.com/are/en/lux/login",
  malta: "https://visa.vfsglobal.com/are/en/mlt/",
  netherlands: "https://visa.vfsglobal.com/are/en/nld/",
  "the netherlands": "https://visa.vfsglobal.com/are/en/nld/",
  "new zealand": "https://visa.vfsglobal.com/are/en/nzl/login",
  norway: "https://visa.vfsglobal.com/are/en/nor/",
  portugal: "https://visa.vfsglobal.com/are/en/prt/",
  "south africa": "https://visa.vfsglobal.com/are/en/zaf/",
  sweden: "https://visa.vfsglobal.com/are/en/swe/",
  switzerland: "https://visa.vfsglobal.com/are/en/che/",
  uk: "https://visa.vfsglobal.com/are/en/gbr/",
  "united kingdom": "https://visa.vfsglobal.com/are/en/gbr/",
  britain: "https://visa.vfsglobal.com/are/en/gbr/",
  "great britain": "https://visa.vfsglobal.com/are/en/gbr/",
  canada: "https://visa.vfsglobal.com/are/en/can/",
  australia: "https://visa.vfsglobal.com/are/en/aus/",
  turkey: "https://visa.vfsglobal.com/are/en/tur/",
  turkiye: "https://visa.vfsglobal.com/are/en/tur/",
  ukraine: "https://visa.vfsglobal.com/are/en/ukr/",
};

/** Centre homepages the applicant opens. Not a date source. */
export const OFFICIAL_CENTRES: { group: "Schengen and UK" | "Other"; country: string; href: string }[] = [
  { group: "Schengen and UK", country: "United Kingdom", href: PORTALS["united kingdom"] },
  { group: "Schengen and UK", country: "Germany", href: PORTALS.germany },
  { group: "Schengen and UK", country: "Italy", href: PORTALS.italy },
  { group: "Schengen and UK", country: "Netherlands", href: PORTALS.netherlands },
  { group: "Schengen and UK", country: "Austria", href: PORTALS.austria },
  { group: "Schengen and UK", country: "Switzerland", href: PORTALS.switzerland },
  { group: "Schengen and UK", country: "Denmark", href: PORTALS.denmark },
  { group: "Schengen and UK", country: "Norway", href: PORTALS.norway },
  { group: "Schengen and UK", country: "Sweden", href: PORTALS.sweden },
  { group: "Schengen and UK", country: "Finland", href: PORTALS.finland },
  { group: "Schengen and UK", country: "Belgium", href: PORTALS.belgium },
  { group: "Schengen and UK", country: "Portugal", href: PORTALS.portugal },
  { group: "Schengen and UK", country: "Croatia", href: PORTALS.croatia },
  { group: "Schengen and UK", country: "Czech Republic", href: PORTALS["czech republic"] },
  { group: "Schengen and UK", country: "Greece", href: PORTALS.greece },
  { group: "Schengen and UK", country: "Hungary", href: PORTALS.hungary },
  { group: "Schengen and UK", country: "Malta", href: PORTALS.malta },
  { group: "Schengen and UK", country: "Estonia", href: PORTALS.estonia },
  { group: "Schengen and UK", country: "Latvia", href: PORTALS.latvia },
  { group: "Other", country: "Canada", href: PORTALS.canada },
  { group: "Other", country: "Australia", href: PORTALS.australia },
  { group: "Other", country: "Japan", href: PORTALS.japan },
  { group: "Other", country: "South Africa", href: PORTALS["south africa"] },
  { group: "Other", country: "Turkey", href: PORTALS.turkey },
  { group: "Other", country: "Ukraine", href: PORTALS.ukraine },
];

function textOf(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&/g, "&")
    .replace(/&#39;|'/g, "'")
    .replace(/"/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function countryName(raw: string): string {
  return raw
    .replace(/[\u{1F1E6}-\u{1F1FF}]/gu, "")
    .replace(/\b(Excellent|Good|Fair|Poor|Average)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function slugFromHref(href: string): string {
  const last = href.split("?")[0]?.split("/").filter(Boolean).pop() ?? "";
  try {
    return decodeURIComponent(last).replace(/-/g, " ").toLowerCase();
  } catch {
    return last.toLowerCase();
  }
}

function parseDate(raw: string): string | null {
  const value = raw.trim();
  if (!value || value === "-" || value === "—" || /paid/i.test(value)) return null;
  if (/waitlist|availability|service|checked/i.test(value)) return null;
  return value;
}

function classify(availability: string, earliestDate: string | null): SlotStatus {
  if (earliestDate) return "date";
  if (/waitlist/i.test(availability)) return "waitlist";
  if (/paid service/i.test(availability)) return "unpublished";
  return "none";
}

export function parseCityBoard(html: string, city: CityId): SlotRoute[] {
  const routes: SlotRoute[] = [];
  const rows = html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi);
  for (const row of rows) {
    const cells = [...row[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((cell) => cell[1]);
    if (cells.length < 6) continue;
    const href = /href="([^"]+)"/.exec(cells[5] ?? "")?.[1] ?? "";
    if (!href.includes(`/appointments/${city}/`)) continue;
    const slug = slugFromHref(href);
    const availability = textOf(cells[2] ?? "");
    const earliestDate = parseDate(textOf(cells[3] ?? ""));
    const checkedRaw = textOf(cells[4] ?? "");
    const lastSeen = /Last seen\s+(.+)$/i.exec(availability)?.[1]?.trim() ?? null;
    const portalUrl = PORTALS[slug] ?? null;
    routes.push({
      city,
      cityLabel: CITY_LABEL[city],
      country: countryName(textOf(cells[0] ?? "")) || slug,
      slug,
      category: textOf(cells[1] ?? "") || "Unspecified",
      status: classify(availability, earliestDate),
      earliestDate,
      sourceChecked: /paid/i.test(checkedRaw) ? "Not published" : checkedRaw || "Unknown",
      lastSeen,
      portalUrl,
      centre: portalUrl?.includes("vfsglobal.com") ? "VFS Global" : "Official centre",
      source: "visa-catcher",
    });
  }
  return routes;
}

const MONTHS = "Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec";
const DATE_RE = new RegExp(`^\\d{1,2}\\s+(?:${MONTHS})$`, "i");

/** Tourism rows from schengenappointments.com. A date here is not confirmed. */
export function parseSecondBoard(html: string, city: CityId): SlotRoute[] {
  const routes: SlotRoute[] = [];
  const seen = new Set<string>();
  const rows = html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi);
  for (const row of rows) {
    const body = row[1] ?? "";
    const href = new RegExp(`/in/${city}/([a-z0-9-]+)/tourism`, "i").exec(body)?.[0];
    const slug = new RegExp(`/in/${city}/([a-z0-9-]+)/tourism`, "i").exec(body)?.[1]?.toLowerCase();
    if (!href || !slug || seen.has(slug)) continue;
    seen.add(slug);
    const countryRaw = textOf(/<th\b[^>]*>[\s\S]*?<a\b[^>]*>([\s\S]*?)<\/a\s*>/i.exec(body)?.[1] ?? "");
    const country = countryName(countryRaw);
    if (!country) continue;
    const signal = textOf(
      /<span class="font-bold[^"]*">([\s\S]*?)<\/span>/i.exec(body)?.[1] ??
        /<span class="text-xs text-error">([\s\S]*?)<\/span>/i.exec(body)?.[1] ??
        "",
    );
    const checked = textOf(/checked\s+([\s\S]*?)<\/span>/i.exec(body)?.[1] ?? "") || "unknown";
    const earliestDate = DATE_RE.test(signal) ? signal : null;
    const status: SlotStatus = earliestDate ? "date" : /waitlist/i.test(signal) ? "waitlist" : "none";
    const portalUrl = PORTALS[slug] ?? PORTALS[country.toLowerCase()] ?? null;
    routes.push({
      city,
      cityLabel: CITY_LABEL[city],
      country,
      slug,
      category: "Tourism",
      status,
      earliestDate,
      sourceChecked: `Second board, checked ${checked}`,
      lastSeen: null,
      portalUrl,
      centre: "VFS Global",
      source: "second-board",
    });
  }
  return routes;
}

export function routeKey(route: SlotRoute): string {
  return `${route.source}:${route.city}:${route.slug}:${route.category}`;
}

export type BoardChange = {
  key: string;
  city: string;
  country: string;
  category: string;
  from: SlotStatus | "new";
  to: SlotStatus;
  earliestDate: string | null;
};

export function diffRoutes(previous: SlotRoute[], current: SlotRoute[]): BoardChange[] {
  const before = new Map(previous.map((route) => [routeKey(route), route]));
  const changes: BoardChange[] = [];
  for (const route of current) {
    const prior = before.get(routeKey(route));
    if (!prior) {
      if (route.status === "date" || route.status === "waitlist") {
        changes.push({
          key: routeKey(route),
          city: route.cityLabel,
          country: route.country,
          category: route.category,
          from: "new",
          to: route.status,
          earliestDate: route.earliestDate,
        });
      }
      continue;
    }
    if (prior.status !== route.status || prior.earliestDate !== route.earliestDate) {
      changes.push({
        key: routeKey(route),
        city: route.cityLabel,
        country: route.country,
        category: route.category,
        from: prior.status,
        to: route.status,
        earliestDate: route.earliestDate,
      });
    }
  }
  return changes;
}

export function clientBrief(snapshot: SlotSnapshot): string {
  const stamp = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dubai",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(snapshot.fetchedAt));
  const lines = ["Eshaare Tours — Dubai and Abu Dhabi slot check", `Read ${stamp} GST`, ""];
  for (const city of snapshot.cities) {
    const own = city.routes.filter((route) => route.source === "visa-catcher");
    const second = city.routes.filter((route) => route.source === "second-board");
    lines.push(city.ok ? `${city.label} — Visa Catcher` : `${city.label} — Visa Catcher not read (${city.error ?? "error"})`);
    const dates = own.filter((route) => route.status === "date");
    const waits = own.filter((route) => route.status === "waitlist");
    if (dates.length === 0) lines.push("  No published appointment date.");
    for (const route of dates) lines.push(`  DATE  ${route.country} (${route.category}): ${route.earliestDate}`);
    for (const route of waits) lines.push(`  WAITLIST  ${route.country} (${route.category}) — not a booking`);
    lines.push(`${city.label} — second board, not confirmed`);
    const secondDates = second.filter((route) => route.status === "date");
    const secondWaits = second.filter((route) => route.status === "waitlist");
    if (second.length === 0) lines.push("  Second board not read.");
    else if (secondDates.length === 0) lines.push("  No date listed.");
    for (const route of secondDates) lines.push(`  UNCONFIRMED  ${route.country} (${route.category}): ${route.earliestDate}`);
    for (const route of secondWaits) lines.push(`  WAITLIST  ${route.country} (${route.category}) — not a booking`);
    lines.push("");
  }
  if (snapshot.notes.length > 0) {
    for (const note of snapshot.notes) lines.push(note);
    lines.push("");
  }
  lines.push("A date here is not a visa. A second-board date is not confirmed. Book only on the official centre site.");
  return lines.join("\n");
}

const MONTH_INDEX: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
};

/** "12 Mar" as a UTC date. A date well in the past rolls to next year. */
export function parseBoardDate(label: string, now = new Date()): Date | null {
  const match = /^(\d{1,2})\s+([A-Za-z]{3})/.exec(label.trim());
  if (!match) return null;
  const day = Number(match[1]);
  const month = MONTH_INDEX[match[2].toLowerCase()];
  if (month == null || day < 1 || day > 31) return null;
  const gst = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Dubai" }));
  let year = gst.getFullYear();
  let candidate = new Date(Date.UTC(year, month, day));
  const today = Date.UTC(gst.getFullYear(), gst.getMonth(), gst.getDate());
  if (candidate.getTime() < today - 20 * 86_400_000) {
    year += 1;
    candidate = new Date(Date.UTC(year, month, day));
  }
  return candidate;
}

export type TripFit = "inside" | "before" | "after";

export function tripFit(label: string | null, from: string, to: string, now?: Date): TripFit | null {
  if (!label || !/^\d{4}-\d{2}$/.test(from) || !/^\d{4}-\d{2}$/.test(to)) return null;
  const date = parseBoardDate(label, now);
  const start = monthStart(from);
  const end = monthEnd(to);
  if (!date || !start || !end || start > end) return null;
  if (date < start) return "before";
  if (date > end) return "after";
  return "inside";
}

function monthStart(ym: string): Date | null {
  const match = /^(\d{4})-(\d{2})$/.exec(ym);
  if (!match) return null;
  const month = Number(match[2]);
  if (month < 1 || month > 12) return null;
  return new Date(Date.UTC(Number(match[1]), month - 1, 1));
}

function monthEnd(ym: string): Date | null {
  const start = monthStart(ym);
  if (!start) return null;
  return new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0));
}

export type Clash = { city: string; country: string; primary: string; second: string };

/** Tourism rows where Visa Catcher and the second board do not say the same thing. */
export function findClashes(routes: SlotRoute[]): Clash[] {
  const clashes: Clash[] = [];
  const leads = routes.filter((route) => route.source === "second-board");
  for (const lead of leads) {
    const primary = routes.find(
      (route) =>
        route.source === "visa-catcher" &&
        route.city === lead.city &&
        route.slug === lead.slug &&
        /tour/i.test(route.category),
    );
    if (!primary) continue;
    const left = routeSignal(primary);
    const right = routeSignal(lead);
    if (left === right) continue;
    clashes.push({ city: primary.cityLabel, country: primary.country, primary: left, second: right });
  }
  return clashes.sort((a, b) => a.city.localeCompare(b.city) || a.country.localeCompare(b.country));
}

export type CitySplit = { country: string; category: string; openCity: string; closedCity: string; date: string };

/** Same category has a published Visa Catcher date in one UAE city and not the other. */
export function findCitySplits(routes: SlotRoute[]): CitySplit[] {
  const groups = new Map<string, SlotRoute[]>();
  for (const route of routes) {
    if (route.source !== "visa-catcher") continue;
    const key = `${route.slug}:${route.category.toLowerCase()}`;
    groups.set(key, [...(groups.get(key) ?? []), route]);
  }
  const splits: CitySplit[] = [];
  for (const list of groups.values()) {
    const dubai = list.find((route) => route.city === "dubai");
    const abu = list.find((route) => route.city === "abu-dhabi");
    if (!dubai || !abu) continue;
    const dubaiDate = dubai.status === "date" ? dubai.earliestDate : null;
    const abuDate = abu.status === "date" ? abu.earliestDate : null;
    if (dubaiDate && !abuDate) {
      splits.push({ country: dubai.country, category: dubai.category, openCity: "Dubai", closedCity: "Abu Dhabi", date: dubaiDate });
    }
    if (abuDate && !dubaiDate) {
      splits.push({ country: abu.country, category: abu.category, openCity: "Abu Dhabi", closedCity: "Dubai", date: abuDate });
    }
  }
  return splits.sort((a, b) => a.country.localeCompare(b.country) || a.category.localeCompare(b.category));
}

export type MemoryRow = {
  key: string;
  status: SlotStatus;
  earliestDate: string | null;
  city: string;
  country: string;
  category: string;
  source: SlotSource;
};

export function memoryRows(snapshot: SlotSnapshot): MemoryRow[] {
  return snapshot.cities.flatMap((city) =>
    city.routes.map((route) => ({
      key: routeKey(route),
      status: route.status,
      earliestDate: route.earliestDate,
      city: route.cityLabel,
      country: route.country,
      category: route.category,
      source: route.source,
    })),
  );
}

export function diffMemory(previous: MemoryRow[], current: MemoryRow[]): BoardChange[] {
  return diffRoutes(
    previous.map(memoryToRoute),
    current.map(memoryToRoute),
  );
}

function memoryToRoute(row: MemoryRow): SlotRoute {
  const city: CityId = row.city === "Abu Dhabi" ? "abu-dhabi" : "dubai";
  return {
    city,
    cityLabel: row.city,
    country: row.country,
    slug: row.key,
    category: row.category,
    status: row.status,
    earliestDate: row.earliestDate,
    sourceChecked: "",
    lastSeen: null,
    portalUrl: null,
    centre: "Official centre",
    source: row.source,
  };
}

function routeSignal(route: SlotRoute): string {
  if (route.status === "date" && route.earliestDate) return route.earliestDate;
  if (route.status === "waitlist") return "waitlist";
  return "no date";
}

export function changesText(changes: BoardChange[]): string {
  if (changes.length === 0) return "Nothing moved since the last reading.";
  const lines = ["What changed since the last reading", ""];
  for (const change of changes.slice(0, 40)) {
    const source = change.key.startsWith("second-board:") ? "unconfirmed" : "Visa Catcher";
    lines.push(`${change.city} → ${change.country} (${change.category}) · ${source}`);
    lines.push(`  ${change.from} → ${change.to}${change.earliestDate ? ` · ${change.earliestDate}` : ""}`);
  }
  if (changes.length > 40) lines.push(`…and ${changes.length - 40} more`);
  lines.push("", "A change on a public board is not a booking.");
  return lines.join("\n");
}

export function radarText(snapshot: SlotSnapshot, from = "", to = ""): string {
  const routes = snapshot.cities.flatMap((city) => city.routes);
  const clashes = findClashes(routes);
  const splits = findCitySplits(routes);
  const lines = ["Radar — do not quote a date the boards do not agree on", ""];
  lines.push(clashes.length === 0 ? "Boards agree on every tourism row they both list." : "Boards disagree:");
  for (const clash of clashes.slice(0, 20)) {
    lines.push(`  ${clash.city} → ${clash.country}: Visa Catcher ${clash.primary} · second board ${clash.second}`);
  }
  lines.push("");
  lines.push(splits.length === 0 ? "No city is open while the other is shut." : "Open in one city only:");
  for (const split of splits.slice(0, 20)) {
    lines.push(`  ${split.country} (${split.category}): ${split.date} in ${split.openCity}, not in ${split.closedCity}`);
  }
  if (from && to) {
    lines.push("", `Trip window ${from} to ${to}:`);
    const dated = routes.filter((route) => route.status === "date" && route.earliestDate);
    const inside = dated.filter((route) => tripFit(route.earliestDate, from, to) === "inside");
    if (inside.length === 0) lines.push("  No published date falls inside that window.");
    for (const route of inside.slice(0, 20)) {
      const tag = route.source === "second-board" ? "unconfirmed" : "Visa Catcher";
      lines.push(`  ${route.cityLabel} → ${route.country} (${route.category}): ${route.earliestDate} · ${tag}`);
    }
  } else {
    lines.push("", "Set a trip window with /window 2026-11 2027-02");
  }
  lines.push("", "The centre calendar still wins.");
  return lines.join("\n");
}

export function cityText(snapshot: SlotSnapshot, cityId: CityId): string {
  const city = snapshot.cities.find((board) => board.id === cityId);
  if (!city) return "That city is not on this board.";
  const lines = [`${city.label} only`, ""];
  const dates = city.routes.filter((route) => route.status === "date");
  const waits = city.routes.filter((route) => route.status === "waitlist");
  if (dates.length === 0) lines.push("No published date.");
  for (const route of dates) {
    const tag = route.source === "second-board" ? "UNCONFIRMED" : "DATE";
    lines.push(`${tag}  ${route.country} (${route.category}): ${route.earliestDate}`);
  }
  for (const route of waits) lines.push(`WAITLIST  ${route.country} (${route.category})`);
  lines.push("", "This does not book.");
  return lines.join("\n");
}

