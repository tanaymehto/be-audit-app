import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { Reminder } from './schedule';

export type ReminderStatus = 'on' | 'off' | 'blocked' | 'unsupported';

const CHANNEL = 'schedule';
const PREFIX = 'reminder:';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function prepare(): Promise<boolean> {
  if (Platform.OS === 'android') {
    // Android 13+ only shows the permission prompt once a channel exists.
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: 'Schedule reminders',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  return (await Notifications.requestPermissionsAsync()).granted;
}

async function clear() {
  const pending = await Notifications.getAllScheduledNotificationsAsync();
  await Promise.all(
    pending
      .filter((n) => n.identifier.startsWith(PREFIX))
      .map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)),
  );
}

async function apply(reminders: Reminder[], enabled: boolean): Promise<ReminderStatus> {
  if (!enabled) {
    await clear();
    return 'off';
  }
  if (!(await prepare())) return 'blocked';
  await clear();
  for (const r of reminders) {
    await Notifications.scheduleNotificationAsync({
      identifier: PREFIX + r.eventId,
      content: { title: r.title, body: r.body, sound: true, data: { screen: 'schedule' } },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: r.fireAt,
        channelId: CHANNEL,
        // Ordinary Android alarms can run minutes late to save battery, too late for a 5-minute reminder.
        delivery: 'alarmClock',
      },
    });
  }
  return 'on';
}

// Runs one sync at a time, so two quick refreshes can't leave duplicates or gaps.
let queue: Promise<unknown> = Promise.resolve();
export function syncReminders(reminders: Reminder[], enabled: boolean): Promise<ReminderStatus> {
  const next = queue.then(() => apply(reminders, enabled));
  queue = next.catch(() => undefined);
  return next;
}

export async function sendTestReminder(): Promise<boolean> {
  if (!(await prepare())) return false;
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Test reminder',
      body: 'Schedule reminders are working on this phone.',
      sound: true,
      data: { screen: 'schedule' },
    },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 5, channelId: CHANNEL },
  });
  return true;
}

/** The id of the reminder the user last tapped, once per tap. */
export function useTappedReminder(): string | null {
  const response = Notifications.useLastNotificationResponse();
  const request = response?.notification.request;
  return request?.content.data?.screen === 'schedule' ? `${request.identifier}@${response?.notification.date}` : null;
}
