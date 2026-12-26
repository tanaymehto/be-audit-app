import { Text, View } from 'react-native';
import { assessmentDays } from '../../content/content';
import { Card, Page, ui } from '../components/ui';
import { formatDay, formatTime, istDayKey } from '../lib/schedule';
import { useSchedule } from '../lib/ScheduleProvider';

export default function Schedule() {
  const { schedule } = useSchedule();
  const days = [...new Set([...assessmentDays, ...schedule.events.map((e) => istDayKey(Date.parse(e.start)))])].sort();
  return (
    <Page>
      {days.map((day) => {
        const events = schedule.events
          .filter((e) => istDayKey(Date.parse(e.start)) === day)
          .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
        return (
          <View key={day} style={{ gap: 8 }}>
            <Text style={ui.heading}>{formatDay(Date.parse(`${day}T12:00:00+05:30`))}</Text>
            {events.length === 0 && <Text style={ui.small}>Programme not added yet</Text>}
            {events.map((e) => (
              <Card key={e.id}>
                <Text style={ui.time}>{formatTime(Date.parse(e.start))}{e.end ? ` – ${formatTime(Date.parse(e.end))}` : ''}</Text>
                <Text style={ui.h2}>{e.title}</Text>
                {e.venue && <Text style={ui.body}>{e.venue}</Text>}
                {e.details && <Text style={ui.small}>{e.details}</Text>}
              </Card>
            ))}
          </View>
        );
      })}
    </Page>
  );
}
