import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';
import bundledJson from '../../content/schedule.json';
import { syncReminders, type ReminderStatus } from './notifications';
import { parseSchedule, planReminders, type Reminder, type Schedule } from './schedule';

const CACHE_KEY = 'schedule';
const ENABLED_KEY = 'remindersEnabled';
const url: string = Constants.expoConfig?.extra?.scheduleUrl ?? '';
const bundled: Schedule = parseSchedule(bundledJson) ?? { version: 0, events: [], announcements: [] };

type Value = {
  schedule: Schedule;
  reminders: Reminder[];
  status: ReminderStatus | null;
  enabled: boolean;
  setEnabled: (on: boolean) => void;
  refresh: () => Promise<void>;
};

const Context = createContext<Value | null>(null);

export function useSchedule(): Value {
  const value = use(Context);
  if (!value) throw new Error('useSchedule needs ScheduleProvider');
  return value;
}

async function fetchSchedule(): Promise<Schedule | null> {
  if (!url) return null;
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 8000);
  try {
    const res = await fetch(`${url}${url.includes('?') ? '&' : '?'}t=${Date.now()}`, { signal: abort.signal });
    return res.ok ? parseSchedule(await res.json()) : null;
  } catch {
    return null; // offline: keep the schedule the phone already has
  } finally {
    clearTimeout(timer);
  }
}

export function ScheduleProvider({ children }: { children: ReactNode }) {
  const [schedule, setSchedule] = useState(bundled);
  const [enabled, setEnabledState] = useState(true);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<ReminderStatus | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const refresh = useCallback(async () => {
    const latest = await fetchSchedule();
    if (latest) {
      setSchedule((current) => (latest.version > current.version ? latest : current));
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(latest)).catch(() => undefined);
    }
    setNow(Date.now());
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(CACHE_KEY);
        const cached = saved ? parseSchedule(JSON.parse(saved)) : null;
        if (cached && cached.version > bundled.version) setSchedule(cached);
        setEnabledState((await AsyncStorage.getItem(ENABLED_KEY)) !== 'false');
      } catch {
        // unreadable storage: carry on with the schedule built into the app
      }
      setReady(true);
      refresh();
    })();
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') refresh();
    });
    return () => sub.remove();
  }, [refresh]);

  const reminders = useMemo(() => planReminders(schedule, now), [schedule, now]);

  useEffect(() => {
    if (!ready) return;
    let live = true;
    syncReminders(reminders, enabled)
      .then((s) => live && setStatus(s))
      .catch(() => live && setStatus('blocked'));
    return () => {
      live = false;
    };
  }, [ready, reminders, enabled]);

  const setEnabled = useCallback((on: boolean) => {
    setEnabledState(on);
    AsyncStorage.setItem(ENABLED_KEY, String(on)).catch(() => undefined);
  }, []);

  return <Context value={{ schedule, reminders, status, enabled, setEnabled, refresh }}>{children}</Context>;
}
