import { useState } from 'react';
import { Linking, Switch, Text, View } from 'react-native';
import { Button, Card, Page, ui } from '../../components/ui';
import { sendTestReminder } from '../../lib/notifications';
import { formatDay, formatTime } from '../../lib/schedule';
import { useSchedule } from '../../lib/ScheduleProvider';
import { color } from '../../lib/theme';

const SHOWN = 4;

const statusText = {
  on: 'You get a notification 5 minutes before each session on the schedule.',
  off: 'Reminders are turned off on this phone.',
  blocked: 'Notifications are blocked for this app. Allow them in your phone settings to get reminders.',
  unsupported: 'Reminders work in the Android and iPhone apps, not in this browser preview.',
};

export default function Updates() {
  const { schedule, reminders, status, enabled, setEnabled } = useSchedule();
  const [testSent, setTestSent] = useState(false);
  const news = [...schedule.announcements].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  return (
    <Page>
      <Card>
        <View style={ui.row}>
          <Text style={[ui.h2, { flex: 1 }]}>Schedule reminders</Text>
          <Switch value={enabled} onValueChange={setEnabled} accessibilityLabel="Schedule reminders" trackColor={{ true: color.link, false: '#B8C4D6' }} thumbColor="#fff" />
        </View>
        {status && <Text style={ui.body}>{statusText[status]}</Text>}
        {status === 'blocked' && <Button label="Open settings" icon="cog-outline" onPress={() => Linking.openSettings()} />}
        {status === 'on' && (
          <View style={{ marginTop: 6 }}>
            <Button label={testSent ? 'Sent, wait 5 seconds' : 'Send a test reminder'} icon="bell-ring-outline" secondary onPress={async () => setTestSent(await sendTestReminder())} />
          </View>
        )}
      </Card>

      {enabled && status !== 'blocked' && (
        <>
          <Text style={ui.heading}>Upcoming reminders</Text>
          {reminders.length === 0 && <Text style={ui.body}>No reminders left to send.</Text>}
          {reminders.slice(0, SHOWN).map((r) => (
            <Card key={r.eventId}>
              <Text style={ui.time}>{formatDay(r.fireAt)}, {formatTime(r.fireAt)}</Text>
              <Text style={ui.h2}>{r.title}</Text>
              <Text style={ui.small}>{r.body}</Text>
            </Card>
          ))}
          {reminders.length > SHOWN && <Text style={ui.small}>And {reminders.length - SHOWN} more, one for each session on the schedule.</Text>}
        </>
      )}

      <Text style={ui.heading}>Announcements</Text>
      {news.length === 0 && <Text style={ui.body}>No announcements yet.</Text>}
      {news.map((a) => (
        <Card key={a.id}>
          <Text style={ui.time}>{formatDay(Date.parse(a.date))}</Text>
          <Text style={ui.h2}>{a.title}</Text>
          {a.body && <Text style={ui.body}>{a.body}</Text>}
        </Card>
      ))}
    </Page>
  );
}
