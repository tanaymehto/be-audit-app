import type { Reminder } from './schedule';
import type { ReminderStatus } from './notifications';
export type { ReminderStatus };

// The browser preview has no scheduled notifications; only the phone apps do.
export const syncReminders = async (_reminders: Reminder[], _enabled: boolean): Promise<ReminderStatus> => 'unsupported';
export const sendTestReminder = async () => false;
export const useTappedReminder = (): string | null => null;
