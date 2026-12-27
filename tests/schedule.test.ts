import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { eventDay, formatDay, formatTime, istDayKey, MAX_REMINDERS, parseSchedule, planReminders } from '../src/lib/schedule.ts';

const event = (id: string, start: string, extra = {}) => ({ id, start, title: id, ...extra });
const schedule = (...events: ReturnType<typeof event>[]) => ({ version: 1, events, announcements: [] });

test('the schedule shipped in the app is valid', () => {
  assert.ok(parseSchedule(JSON.parse(readFileSync(new URL('../content/schedule.json', import.meta.url), 'utf8'))));
});

test('a reminder fires exactly 5 minutes before the event', () => {
  const [r] = planReminders(schedule(event('Opening', '2027-01-05T09:15:00+05:30', { venue: 'Main hall' })), Date.parse('2026-12-26T00:00:00Z'));
  assert.equal(new Date(r.fireAt).toISOString(), '2027-01-05T03:40:00.000Z');
  assert.equal(r.title, 'In 5 minutes: Opening');
  assert.equal(r.body, 'Starts at 9:15 AM · Main hall');
});

test('reminders that are already due are left out', () => {
  const s = schedule(event('a', '2027-01-03T08:30:00+05:30'));
  const due = Date.parse('2027-01-03T08:25:00+05:30');
  assert.equal(planReminders(s, due - 1).length, 1);
  assert.equal(planReminders(s, due).length, 0);
});

test('every timed session in the shipped schedule gets its own reminder', () => {
  const s = parseSchedule(JSON.parse(readFileSync(new URL('../content/schedule.json', import.meta.url), 'utf8')))!;
  const r = planReminders(s, Date.parse('2026-12-27T00:00:00Z'));
  assert.equal(r.length, s.events.filter((e) => e.start).length);
  assert.equal(new Set(r.map((x) => x.fireAt)).size, r.length);
  assert.ok(s.events.every((e) => !e.start || !e.end || Date.parse(e.end) > Date.parse(e.start)));
  const parallel = r.find((x) => x.eventId === 'd5-1500')!;
  assert.equal(parallel.body, 'Starts at 3:00 PM\nTeam A: Maintenance & MTP, MTP Hall\nTeam B: Interaction with EMG Department, Sankalp Hall');
});

test('items without a time show on their day and get no reminder', () => {
  const s = parseSchedule({ version: 1, events: [{ id: 'a', title: 'Arrival', day: '2027-01-03' }] })!;
  assert.equal(eventDay(s.events[0]), '2027-01-03');
  assert.equal(planReminders(s, 0).length, 0);
});

test('reminders are in time order and stay under the iOS limit', () => {
  const base = Date.parse('2027-01-03T00:00:00Z');
  const many = Array.from({ length: 80 }, (_, i) => event(`e${i}`, new Date(base + (80 - i) * 3600000).toISOString()));
  const r = planReminders(schedule(...many), base - 10 * 86400000);
  assert.equal(r.length, MAX_REMINDERS);
  assert.equal(r[0].eventId, 'e79');
  assert.ok(r.every((x, i) => i === 0 || r[i - 1].fireAt <= x.fireAt));
});

test('dates use India time whatever the phone time zone', () => {
  const late = Date.parse('2027-01-03T20:00:00Z');
  assert.equal(istDayKey(late), '2027-01-04');
  assert.equal(formatDay(late), 'Mon, 4 Jan');
  assert.equal(formatTime(late), '1:30 AM');
  assert.equal(formatTime(Date.parse('2027-01-03T12:00:00+05:30')), '12:00 PM');
});

test('a broken schedule is rejected as a whole', () => {
  const ok = event('a', '2027-01-03T08:30:00+05:30');
  assert.ok(parseSchedule(schedule(ok)));
  assert.equal(parseSchedule(schedule(ok, ok)), null, 'duplicate id');
  assert.equal(parseSchedule(schedule(event('b', '2027-01-03T08:30:00'))), null, 'no time zone');
  assert.equal(parseSchedule({ version: 1 }), null);
  assert.equal(parseSchedule('x'), null);
});
