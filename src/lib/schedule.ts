// Plain logic with no React Native imports, so it can be tested with Node.

export type TeamSession = { name: string; title: string; venue?: string };
/** Has either a `start` time, which gets a reminder, or just a `day`, which doesn't. */
export type ScheduleEvent = {
  id: string; title: string; start?: string; day?: string; end?: string; onwards?: boolean;
  venue?: string; details?: string; teams?: TeamSession[];
};
export type Announcement = { id: string; date: string; title: string; body?: string };
export type Schedule = { version: number; events: ScheduleEvent[]; announcements: Announcement[] };
export type Reminder = { eventId: string; fireAt: number; title: string; body: string };

export const REMINDER_MINUTES = 5;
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

export const eventDay = (e: ScheduleEvent) => e.day ?? istDayKey(Date.parse(e.start!));

export function eventTime(e: ScheduleEvent): string | null {
  if (!e.start) return null;
  const start = formatTime(Date.parse(e.start));
  if (e.end) return `${start} – ${formatTime(Date.parse(e.end))}`;
  return e.onwards ? `${start} onwards` : start;
}

/** One reminder per timed event, shortly before it starts. Reminders already due are left out. */
export function planReminders(schedule: Schedule, now: number): Reminder[] {
  return schedule.events
    .filter((e) => e.start)
    .map((e) => {
      const start = Date.parse(e.start!);
      const time = `Starts at ${formatTime(start)}`;
      const teams = e.teams?.map((t) => `${t.name}: ${t.title}${t.venue ? `, ${t.venue}` : ''}`);
      return {
        eventId: e.id,
        fireAt: start - REMINDER_MINUTES * 60 * 1000,
        title: `In ${REMINDER_MINUTES} minutes: ${e.title}`,
        body: teams ? [time, ...teams].join('\n') : e.venue ? `${time} · ${e.venue}` : time,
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

const isDay = (v: unknown) => isText(v) && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));

/** Returns the schedule if every entry is valid, otherwise null. */
export function parseSchedule(data: unknown): Schedule | null {
  if (typeof data !== 'object' || data === null) return null;
  const { version, events, announcements = [] } = data as Record<string, unknown>;
  if (typeof version !== 'number' || !Array.isArray(events) || !Array.isArray(announcements)) return null;
  const ids = new Set<string>();
  for (const e of events) {
    if (!e || !isText(e.id) || ids.has(e.id) || !isText(e.title)) return null;
    if (e.day === undefined ? !isStamp(e.start) : e.start !== undefined || !isDay(e.day)) return null;
    if (e.end !== undefined && !isStamp(e.end)) return null;
    if (!optionalText(e.venue) || !optionalText(e.details)) return null;
    if (e.teams !== undefined) {
      if (!Array.isArray(e.teams)) return null;
      if (!e.teams.every((t: any) => t && isText(t.name) && isText(t.title) && optionalText(t.venue))) return null;
    }
    ids.add(e.id);
  }
  for (const a of announcements) {
    if (!a || !isText(a.id) || !isText(a.title) || !isStamp(a.date) || !optionalText(a.body)) return null;
  }
  return { version, events, announcements };
}
