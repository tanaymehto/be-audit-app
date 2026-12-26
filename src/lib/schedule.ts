// Plain logic with no React Native imports, so it can be tested with Node.

export type ScheduleEvent = { id: string; start: string; title: string; end?: string; venue?: string; details?: string };
export type Announcement = { id: string; date: string; title: string; body?: string };
export type Schedule = { version: number; events: ScheduleEvent[]; announcements: Announcement[] };
export type Reminder = { eventId: string; fireAt: number; title: string; body: string };

export const DAY_MS = 24 * 60 * 60 * 1000;
/** iOS keeps at most 64 pending local notifications per app. */
export const MAX_REMINDERS = 60;

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Times are always shown in India time, whatever the phone's own time zone is.
const ist = (ms: number) => new Date(ms + IST_OFFSET_MS);

export const istDayKey = (ms: number) => ist(ms).toISOString().slice(0, 10);

export function formatDay(ms: number): string {
  const d = ist(ms);
  return `${WEEKDAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

export function formatTime(ms: number): string {
  const d = ist(ms);
  const h = d.getUTCHours();
  return `${h % 12 || 12}:${String(d.getUTCMinutes()).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

/** One reminder per event, exactly 24 hours before it starts. Reminders already due are left out. */
export function planReminders(schedule: Schedule, now: number): Reminder[] {
  return schedule.events
    .map((e) => {
      const start = Date.parse(e.start);
      const where = e.venue ? ` · ${e.venue}` : '';
      return {
        eventId: e.id,
        fireAt: start - DAY_MS,
        title: `Tomorrow: ${e.title}`,
        body: `${formatDay(start)} at ${formatTime(start)}${where}`,
      };
    })
    .filter((r) => r.fireAt > now)
    .sort((a, b) => a.fireAt - b.fireAt)
    .slice(0, MAX_REMINDERS);
}

const isText = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
const optionalText = (v: unknown) => v === undefined || typeof v === 'string';
// A time without an offset would be read in each phone's own time zone, so an offset is required.
const isStamp = (v: unknown): v is string =>
  isText(v) && /T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$/.test(v) && !Number.isNaN(Date.parse(v));

/** Returns the schedule if every entry is valid, otherwise null. */
export function parseSchedule(data: unknown): Schedule | null {
  if (typeof data !== 'object' || data === null) return null;
  const { version, events, announcements = [] } = data as Record<string, unknown>;
  if (typeof version !== 'number' || !Array.isArray(events) || !Array.isArray(announcements)) return null;
  const ids = new Set<string>();
  for (const e of events) {
    if (!e || !isText(e.id) || ids.has(e.id) || !isText(e.title) || !isStamp(e.start)) return null;
    if (e.end !== undefined && !isStamp(e.end)) return null;
    if (!optionalText(e.venue) || !optionalText(e.details)) return null;
    ids.add(e.id);
  }
  for (const a of announcements) {
    if (!a || !isText(a.id) || !isText(a.title) || !isStamp(a.date) || !optionalText(a.body)) return null;
  }
  return { version, events, announcements };
}
