import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Bell,
  BellOff,
  CalendarCheck,
  CalendarX,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  RefreshCw,
} from "lucide-react";
import { loadSlots } from "@/lib/slots.functions";
import {
  clientBrief,
  diffRoutes,
  routeKey,
  OFFICIAL_CENTRES,
  type BoardChange,
  type CityId,
  type SlotRoute,
  type SlotSnapshot,
  type SlotStatus,
} from "@/lib/slots";

export const Route = createFileRoute("/")({
  loader: () => loadSlots(),
  component: Home,
});

type CityFilter = "all" | CityId;
type StatusFilter = "actionable" | "watched" | SlotStatus | "all";
type AppTab = "board" | "alerts" | "centres";

const ALERT_KEY = "eshaare-slot-alert";
const WATCH_KEY = "eshaare-slot-watch";
const LOG_KEY = "eshaare-slot-log";

type AlertEntry = {
  at: string;
  city: string;
  country: string;
  category: string;
  date: string;
  portal: string | null;
};

function ago(iso: string): string {
  const seconds = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (seconds < 5) return "just now";
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.round(seconds / 60);
  return `${minutes}m ago`;
}

function formatStamp(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dubai",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(new Date(iso));
}

function statusLabel(route: SlotRoute): string {
  if (route.source === "second-board" && route.status === "date") return "Unconfirmed date";
  if (route.status === "date") return "Date published";
  if (route.status === "waitlist") return "Waitlist only";
  if (route.status === "unpublished") return "Date not on free board";
  return "No date";
}

function actionCopy(route: SlotRoute): string {
  if (route.source === "second-board" && route.status === "date" && route.earliestDate) {
    return `A second public board lists ${route.earliestDate} for tourism. Not confirmed. Open the official site. If that calendar is empty, this date is already gone.`;
  }
  if (route.status === "date" && route.earliestDate) {
    return `Earliest published date is ${route.earliestDate}. Book on the official ${route.centre} site. Dates often disappear in minutes.`;
  }
  if (route.status === "waitlist") {
    return "No appointment date. The waitlist is open. Joining it is not a booking.";
  }
  if (route.status === "unpublished") {
    return "The free public board does not show a date for this category. Open the official site to check. A blank here is not proof the centre is closed.";
  }
  if (route.lastSeen) {
    return `No date right now. A date was last seen ${route.lastSeen}. The board was checked ${route.sourceChecked}.`;
  }
  return `No date published. The board was checked ${route.sourceChecked}.`;
}

function Home() {
  const initial = Route.useLoaderData();
  const [snapshot, setSnapshot] = useState<SlotSnapshot>(initial);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);
  const [city, setCity] = useState<CityFilter>("all");
  const [status, setStatus] = useState<StatusFilter>("actionable");
  const [tab, setTab] = useState<AppTab>("board");
  const [query, setQuery] = useState("");
  const [alertOn, setAlertOn] = useState(false);
  const [watched, setWatched] = useState<Set<string>>(() => new Set());
  const [alertLog, setAlertLog] = useState<AlertEntry[]>([]);
  const [changes, setChanges] = useState<BoardChange[]>([]);
  const [copied, setCopied] = useState(false);
  const [age, setAge] = useState("just now");
  const [seenDates, setSeenDates] = useState<Set<string>>(() => new Set());
  const [notifyNote, setNotifyNote] = useState<string | null>(null);
  const previousRef = useRef<SlotSnapshot>(initial);

  useEffect(() => {
    setAlertOn(window.localStorage.getItem(ALERT_KEY) === "1");
    setWatched(new Set(readList(WATCH_KEY)));
    setAlertLog(readLog());
    setSeenDates(new Set(dateKeys(initial)));
  }, [initial]);

  const alertRef = useRef(alertOn);
  const seenRef = useRef(seenDates);
  const watchRef = useRef(watched);
  alertRef.current = alertOn;
  seenRef.current = seenDates;
  watchRef.current = watched;

  useEffect(() => {
    const tick = () => setAge(ago(snapshot.fetchedAt));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [snapshot.fetchedAt]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      void refresh(false);
    }, 30_000);
    return () => window.clearInterval(timer);
    // refresh reads the latest alert, watch, and seen dates through refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function refresh(manual: boolean) {
    if (manual) setRefreshing(true);
    try {
      const next = await loadSlots();
      setSnapshot(next);
      setRefreshError(null);
      const nextChanges = diffRoutes(
        previousRef.current.cities.flatMap((board) => board.routes),
        next.cities.flatMap((board) => board.routes),
      );
      setChanges(nextChanges);
      previousRef.current = next;

      const nextDated = datedRoutes(next);
      const nextKeys = nextDated.map(dateKey);
      const nextWaits = next.cities.flatMap((board) => board.routes).filter((route) => route.status === "waitlist");
      if (alertRef.current) {
        const fresh = nextDated.filter((route) => !seenRef.current.has(dateKey(route)));
        const dateTargets =
          watchRef.current.size === 0 ? fresh : fresh.filter((route) => watchRef.current.has(routeKey(route)));
        const waitTargets = nextChanges
          .filter((change) => change.to === "waitlist" && change.from !== "waitlist")
          .map((change) => nextWaits.find((route) => routeKey(route) === change.key))
          .filter((route): route is SlotRoute => Boolean(route))
          .filter((route) => watchRef.current.size === 0 || watchRef.current.has(routeKey(route)));
        const targets = [...dateTargets, ...waitTargets];
        if (targets.length > 0 && seenRef.current.size > 0) {
          chime();
          const entries = targets.map(toAlert);
          setAlertLog((current) => {
            const merged = [...entries, ...current].slice(0, 20);
            window.localStorage.setItem(LOG_KEY, JSON.stringify(merged));
            return merged;
          });
          for (const route of targets) notify(route);
        }
      }
      setSeenDates(new Set(nextKeys));
    } catch (error) {
      setRefreshError(error instanceof Error ? error.message : "Refresh failed.");
    } finally {
      if (manual) setRefreshing(false);
    }
  }

  async function copyBrief() {
    const text = clientBrief(snapshot);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  function testAlert() {
    chime();
    if (!("Notification" in window)) {
      setNotifyNote("Chime played. This browser has no notifications.");
      return;
    }
    if (Notification.permission !== "granted") {
      setNotifyNote("Chime played. Allow notifications, then test again for a desktop alert.");
      return;
    }
    new Notification("Eshaare slot monitor", { body: "Test alert. No new date was published." });
    setNotifyNote("Test alert sent. No date was invented.");
  }

  function toggleWatch(key: string) {
    setWatched((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      window.localStorage.setItem(WATCH_KEY, JSON.stringify([...next]));
      return next;
    });
  }

  async function toggleAlerts() {
    const next = !alertOn;
    setAlertOn(next);
    window.localStorage.setItem(ALERT_KEY, next ? "1" : "0");
    if (!next) {
      setNotifyNote(null);
      return;
    }
    if (!("Notification" in window)) {
      setNotifyNote("This browser has no notifications. A chime still plays while this tab is open.");
      return;
    }
    const permission = await Notification.requestPermission();
    setNotifyNote(
      permission === "granted"
        ? "Alerts are on. Keep this tab open. A notification fires when a watched date is newly published."
        : "Browser notifications are blocked. A chime still plays while this tab is open.",
    );
  }

  const routes = useMemo(() => {
    const all = snapshot.cities.flatMap((board) => board.routes);
    const needle = query.trim().toLowerCase();
    return all
      .filter((route) => (city === "all" ? true : route.city === city))
      .filter((route) => {
        if (status === "all") return true;
        if (status === "watched") return watched.has(routeKey(route));
        if (status === "actionable") return route.status === "date" || route.status === "waitlist";
        return route.status === status;
      })
      .filter((route) => {
        if (!needle) return true;
        return `${route.country} ${route.category} ${route.cityLabel}`.toLowerCase().includes(needle);
      })
      .sort((a, b) => rank(a.status) - rank(b.status) || a.country.localeCompare(b.country));
  }, [snapshot, city, status, query, watched]);

  const dated = snapshot.cities.flatMap((board) => board.routes).filter((route) => route.status === "date");
  const waitlisted = snapshot.cities
    .flatMap((board) => board.routes)
    .filter((route) => route.status === "waitlist");
  const confirmedDates = dated.filter((route) => route.source === "visa-catcher");
  const secondDates = dated.filter((route) => route.source === "second-board");
  const failed = snapshot.cities.filter((board) => !board.ok);

  useEffect(() => {
    document.title = confirmedDates.length
      ? `${confirmedDates.length} date${confirmedDates.length === 1 ? "" : "s"} open · Eshaare`
      : secondDates.length
        ? `${secondDates.length} unconfirmed · Eshaare`
        : "Eshaare slot monitor";
  }, [confirmedDates.length, secondDates.length]);

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-10 border-b border-copper/30 bg-bg px-4 py-3">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div>
            <p className="font-display text-xl font-semibold tracking-tight text-fg">Eshaare Slots</p>
            <h1 className="text-sm font-medium text-muted">Dubai and Abu Dhabi · updated {age}</h1>
          </div>
          <button
            type="button"
            onClick={() => void refresh(true)}
            disabled={refreshing}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-copper px-4 text-sm font-semibold text-bg disabled:opacity-60"
          >
            <RefreshCw className={refreshing ? "size-4 animate-spin" : "size-4"} />
            Refresh
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 pt-4 pb-28">

      <p className="mt-4 flex items-start gap-2 text-sm text-muted">
        <Clock className="mt-0.5 size-4 shrink-0 text-copper" />
        <span>
          Read at {formatStamp(snapshot.fetchedAt)} GST ({age}) from Visa Catcher and a second public tourism board. This page checks again every 30 seconds. A second-board date is not confirmed. If a board and the centre disagree, the centre site wins.
        </span>
      </p>
      {notifyNote ? <p className="mt-3 text-sm text-muted">{notifyNote}</p> : null}

      {failed.length > 0 ? (
        <p className="mt-4 rounded-2xl border border-copper/40 bg-surface px-4 py-3 text-sm text-fg">
          {failed.map((board) => `${board.label}: ${board.error}`).join(" ")} Previous dates were not invented.
        </p>
      ) : null}
      {snapshot.notes.length > 0 ? (
        <p className="mt-4 rounded-2xl border border-copper/40 bg-surface px-4 py-3 text-sm text-fg">
          {snapshot.notes.join(" ")} No dates were filled in for a board that failed.
        </p>
      ) : null}
      {refreshError ? (
        <p className="mt-4 rounded-2xl border border-copper/40 bg-surface px-4 py-3 text-sm text-fg">{refreshError}</p>
      ) : null}

      {tab === "board" && (
      <>
      <section className="mt-6 grid gap-3 sm:grid-cols-3">
        <Stat
          icon={<CalendarCheck className="size-5 text-bg" />}
          tone="solid"
          label="Dates published"
          value={String(confirmedDates.length)}
          note={
            confirmedDates.length === 0
              ? secondDates.length
                ? `${secondDates.length} unconfirmed on the second board`
                : "None right now"
              : confirmedDates.map((route) => `${route.cityLabel} → ${route.country}`).join(", ")
          }
        />
        <Stat
          icon={<Clock className="size-5 text-copper" />}
          label="Waitlist only"
          value={String(waitlisted.length)}
          note="No appointment date"
        />
        <Stat
          icon={<MapPin className="size-5 text-copper" />}
          label="Centres"
          value="2"
          note={`${watched.size} watched. Sharjah and Ajman have no public board.`}
        />
      </section>

      {confirmedDates.length === 0 ? (
        <p className="mt-6 rounded-2xl bg-surface px-4 py-4 text-sm text-fg">
          Visa Catcher has no published date for Dubai or Abu Dhabi. Do not quote a date from that board.
        </p>
      ) : (
        <ul className="mt-6 grid gap-3">
          {confirmedDates.map((route) => (
            <li key={routeKey(route)}>
              <RouteCard
                route={route}
                featured
                watched={watched.has(routeKey(route))}
                onWatch={() => toggleWatch(routeKey(route))}
              />
            </li>
          ))}
        </ul>
      )}

      <section className="mt-6">
        <h2 className="font-display text-xl font-semibold">Second board — not confirmed</h2>
        <p className="mt-2 text-sm text-muted">
          Tourism dates from schengenappointments.com. These are leads. Open the official calendar before telling a client.
        </p>
        {secondDates.length === 0 ? (
          <p className="mt-3 text-sm text-muted">No tourism date listed on the second board.</p>
        ) : (
          <ul className="mt-3 grid gap-3">
            {secondDates.map((route) => (
              <li key={routeKey(route)}>
                <RouteCard
                  route={route}
                  watched={watched.has(routeKey(route))}
                  onWatch={() => toggleWatch(routeKey(route))}
                />
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mt-8 flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          <Filter active={city === "all"} onClick={() => setCity("all")}>
            Both cities
          </Filter>
          <Filter active={city === "dubai"} onClick={() => setCity("dubai")}>
            Dubai
          </Filter>
          <Filter active={city === "abu-dhabi"} onClick={() => setCity("abu-dhabi")}>
            Abu Dhabi
          </Filter>
        </div>
        <div className="flex flex-wrap gap-2">
          <Filter active={status === "actionable"} onClick={() => setStatus("actionable")}>
            Dates and waitlists
          </Filter>
          <Filter active={status === "watched"} onClick={() => setStatus("watched")}>
            Watched ({watched.size})
          </Filter>
          <Filter active={status === "date"} onClick={() => setStatus("date")}>
            Dates
          </Filter>
          <Filter active={status === "waitlist"} onClick={() => setStatus("waitlist")}>
            Waitlist
          </Filter>
          <Filter active={status === "none"} onClick={() => setStatus("none")}>
            No date
          </Filter>
          <Filter active={status === "unpublished"} onClick={() => setStatus("unpublished")}>
            Not on free board
          </Filter>
          <Filter active={status === "all"} onClick={() => setStatus("all")}>
            All
          </Filter>
        </div>
        <label className="block text-sm text-muted">
          Country or category
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Germany, tourist, Switzerland"
            className="mt-1 min-h-11 w-full rounded-xl border border-copper/30 bg-surface px-3 text-fg outline-none placeholder:text-muted"
          />
        </label>
      </div>

      <ul className="mt-4 grid gap-3">
        {routes
          .filter((route) => route.status !== "date")
          .map((route) => (
            <li key={routeKey(route)}>
              <RouteCard
                route={route}
                watched={watched.has(routeKey(route))}
                onWatch={() => toggleWatch(routeKey(route))}
              />
            </li>
          ))}
      </ul>
      {routes.filter((route) => route.status !== "date").length === 0 && status !== "date" && status !== "actionable" ? (
        <p className="mt-4 flex items-center gap-2 text-sm text-muted">
          <CalendarX className="size-4" />
          Nothing in this filter.
        </p>
      ) : null}

      <footer className="mt-10 border-t border-copper/30 pt-4 text-sm text-muted">
        Each row is one category the public board publishes. An empty date is for that category only. Spain is not on
        these city pages. Eshaare does not issue visas and does not guarantee a slot.
      </footer>
      </>
      )}

      {tab === "alerts" && (
      <section>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void toggleAlerts()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-medium text-fg"
          >
            {alertOn ? <Bell className="size-4 text-copper" /> : <BellOff className="size-4 text-muted" />}
            {alertOn ? "Alerts on" : "Alerts off"}
          </button>
          <button
            type="button"
            onClick={testAlert}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-medium text-fg"
          >
            Test alert
          </button>
          <button
            type="button"
            onClick={() => void copyBrief()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-medium text-fg"
          >
            <Copy className="size-4" />
            {copied ? "Copied" : "Copy brief"}
          </button>
        </div>
        <h2 className="mt-6 font-display text-xl font-semibold">Changes since last refresh</h2>
        {changes.length === 0 ? (
          <p className="mt-2 text-sm text-muted">None yet. Refresh on the Slots tab, then come back here.</p>
        ) : (
          <ul className="mt-2 grid gap-2">
            {changes.map((change) => (
              <li key={change.key} className="rounded-2xl bg-surface px-4 py-3 text-sm text-fg">
                {change.city} → {change.country} ({change.category}): {change.from} → {change.to}
                {change.earliestDate ? ` · ${change.earliestDate}` : ""}
              </li>
            ))}
          </ul>
        )}
        <h2 className="mt-8 font-display text-xl font-semibold">Recent alerts</h2>
        <p className="mt-2 text-sm text-muted">
          A chime plays in this browser when a new date or waitlist appears. Leave this app open. Add it to your home
          screen if you want the icon. A second-board date is not confirmed.
        </p>
        {alertLog.length === 0 ? (
          <p className="mt-3 text-sm text-muted">No new dates since alerts were turned on.</p>
        ) : (
          <ul className="mt-3 grid gap-2">
            {alertLog.map((entry) => (
              <li key={`${entry.at}:${entry.city}:${entry.country}:${entry.date}`} className="rounded-2xl bg-surface px-4 py-3 text-sm text-fg">
                <p className="font-medium">
                  {entry.city} → {entry.country}
                </p>
                <p className="text-muted">
                  {entry.date} · {entry.category} · {formatStamp(entry.at)} GST
                </p>
                {entry.portal ? (
                  <a href={entry.portal} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-copper">
                    Open official site
                    <ExternalLink className="size-3.5" />
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>
      )}

      {tab === "centres" && (
      <section>
        <h2 className="font-display text-xl font-semibold">Official centre pages</h2>
        <p className="mt-2 text-sm text-muted">
          Open a page to check and book yourself. This app does not sign in and does not read the centre calendar.
        </p>
        {(["Schengen and UK", "Other"] as const).map((group) => (
          <div key={group} className="mt-4">
            <p className="text-sm font-medium text-muted">{group}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {OFFICIAL_CENTRES.filter((centre) => centre.group === group).map((centre) => (
                <li key={centre.country}>
                  <a
                    href={centre.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/30 px-4 text-sm font-medium text-fg"
                  >
                    {centre.country}
                    <ExternalLink className="size-3.5 text-copper" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      )}
      </main>
      <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-copper/30 bg-bg px-2 py-2">
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-2">
          <TabButton active={tab === "board"} onClick={() => setTab("board")} icon={<CalendarCheck className="size-4" />} label="Slots" />
          <TabButton active={tab === "alerts"} onClick={() => setTab("alerts")} icon={alertOn ? <Bell className="size-4" /> : <BellOff className="size-4" />} label="Alerts" />
          <TabButton active={tab === "centres"} onClick={() => setTab("centres")} icon={<MapPin className="size-4" />} label="Centres" />
        </div>
      </nav>
    </div>
  );
}

function dateKeys(snapshot: SlotSnapshot): string[] {
  return datedRoutes(snapshot).map(dateKey);
}

function datedRoutes(snapshot: SlotSnapshot): SlotRoute[] {
  return snapshot.cities.flatMap((board) => board.routes.filter((route) => route.status === "date"));
}

function dateKey(route: SlotRoute): string {
  return `${routeKey(route)}:${route.earliestDate}`;
}

function toAlert(route: SlotRoute): AlertEntry {
  return {
    at: new Date().toISOString(),
    city: route.cityLabel,
    country: route.country,
    category: route.category,
    date: route.source === "second-board" && route.earliestDate ? `Unconfirmed ${route.earliestDate}` : route.status === "date" && route.earliestDate ? route.earliestDate : "Waitlist opened",
    portal: route.portalUrl,
  };
}

function readList(key: string): string[] {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function readLog(): AlertEntry[] {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(LOG_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function notify(route: SlotRoute) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const dated = route.status === "date" && route.earliestDate;
  const unconfirmed = dated && route.source === "second-board";
  const title = unconfirmed ? `${route.country} unconfirmed date` : dated ? `${route.country} date published` : `${route.country} waitlist opened`;
  const body = unconfirmed
    ? `${route.cityLabel} · tourism. Second board lists ${route.earliestDate}. Not confirmed. Check the official calendar.`
    : dated
      ? `${route.cityLabel} · ${route.category}. Earliest published ${route.earliestDate}. Book on the official site.`
      : `${route.cityLabel} · ${route.category}. Waitlist is open. That is not a booking.`;
  const note = new Notification(title, { body });
  if (route.portalUrl) note.onclick = () => window.open(route.portalUrl ?? "", "_blank");
}

function rank(status: SlotStatus): number {
  if (status === "date") return 0;
  if (status === "waitlist") return 1;
  if (status === "none") return 2;
  return 3;
}

function chime() {
  const audio = new AudioContext();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.frequency.value = 880;
  oscillator.connect(gain);
  gain.connect(audio.destination);
  gain.gain.setValueAtTime(0.04, audio.currentTime);
  oscillator.start();
  oscillator.stop(audio.currentTime + 0.18);
  oscillator.onended = () => void audio.close();
}

function Stat({
  icon,
  label,
  value,
  note,
  tone,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  note: string;
  tone?: "solid";
}) {
  const solid = tone === "solid";
  return (
    <article className={solid ? "rounded-2xl bg-copper px-4 py-4 text-bg" : "rounded-2xl bg-surface px-4 py-4 text-fg"}>
      <div className="flex items-center justify-between gap-3">
        <p className={solid ? "text-sm font-medium" : "text-sm font-medium text-muted"}>{label}</p>
        {icon}
      </div>
      <p className="mt-2 font-display text-4xl font-semibold leading-none">{value}</p>
      <p className={solid ? "mt-2 text-sm" : "mt-2 text-sm text-muted"}>{note}</p>
    </article>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        active
          ? "inline-flex min-h-11 flex-col items-center justify-center gap-1 rounded-2xl bg-copper text-sm font-semibold text-bg"
          : "inline-flex min-h-11 flex-col items-center justify-center gap-1 rounded-2xl text-sm font-medium text-muted"
      }
    >
      {icon}
      {label}
    </button>
  );
}

function Filter({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        active
          ? "min-h-11 rounded-full bg-copper px-4 text-sm font-semibold text-bg"
          : "min-h-11 rounded-full border border-copper/30 px-4 text-sm font-medium text-fg"
      }
    >
      {children}
    </button>
  );
}

function RouteCard({
  route,
  featured = false,
  watched,
  onWatch,
}: {
  route: SlotRoute;
  featured?: boolean;
  watched: boolean;
  onWatch: () => void;
}) {
  return (
    <article className={featured ? "rounded-2xl bg-copper px-4 py-4 text-bg" : "rounded-2xl bg-surface px-4 py-4 text-fg"}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className={featured ? "text-sm font-medium" : "text-sm font-medium text-muted"}>
            {route.cityLabel} · {route.centre}
          </p>
          <h2 className="font-display text-2xl font-semibold leading-tight">{route.country}</h2>
          <p className={featured ? "text-sm" : "text-sm text-muted"}>Category: {route.category}</p>
        </div>
        <p
          className={
            featured
              ? "rounded-full bg-bg px-3 py-1 text-sm font-semibold text-copper"
              : "rounded-full border border-copper/40 px-3 py-1 text-sm font-semibold text-copper"
          }
        >
          {statusLabel(route)}
        </p>
      </div>
      <p className="mt-4 font-display text-3xl font-semibold leading-tight">
        {route.earliestDate ?? "No appointment date"}
      </p>
      <p className={featured ? "mt-2 text-sm" : "mt-2 text-sm text-muted"}>{actionCopy(route)}</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className={featured ? "text-sm" : "text-sm text-muted"}>Source checked {route.sourceChecked}</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onWatch}
            className={
              featured
                ? "inline-flex min-h-11 items-center gap-2 rounded-full bg-bg px-4 text-sm font-semibold text-copper"
                : "inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-semibold text-fg"
            }
          >
            <Bell className="size-4" />
            {watched ? "Watching" : "Watch"}
          </button>
          {route.portalUrl ? (
            <a
              href={route.portalUrl}
              target="_blank"
              rel="noreferrer"
              className={
                featured
                  ? "inline-flex min-h-11 items-center gap-2 rounded-full bg-bg px-4 text-sm font-semibold text-copper"
                  : "inline-flex min-h-11 items-center gap-2 rounded-full border border-copper/40 px-4 text-sm font-semibold text-fg"
              }
            >
              Open official site
              <ExternalLink className="size-4" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
