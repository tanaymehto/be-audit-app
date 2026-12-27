import { StyleSheet, Text, View } from 'react-native';
import { assessmentDays } from '../../content/content';
import { Card, Page, ui } from '../components/ui';
import { eventDay, eventTime, formatDay, type ScheduleEvent } from '../lib/schedule';
import { useSchedule } from '../lib/ScheduleProvider';
import { color, font } from '../lib/theme';

function EventCard({ event }: { event: ScheduleEvent }) {
  const time = eventTime(event);
  return (
    <Card>
      {time && <Text style={ui.time}>{time}</Text>}
      <Text style={ui.h2}>{event.title}</Text>
      {event.venue && <Text style={ui.body}>{event.venue}</Text>}
      {event.details && <Text style={ui.small}>{event.details}</Text>}
      {event.teams && (
        <View style={styles.teams}>
          {event.teams.map((t) => (
            <View key={t.name} style={styles.team}>
              <Text style={styles.teamName}>{t.name}</Text>
              <Text style={styles.teamTitle}>{t.title}</Text>
              {t.venue && <Text style={ui.small}>{t.venue}</Text>}
            </View>
          ))}
        </View>
      )}
    </Card>
  );
}

export default function Schedule() {
  const { schedule } = useSchedule();
  const days = [...new Set([...assessmentDays, ...schedule.events.map(eventDay)])].sort();
  return (
    <Page>
      {days.map((day, i) => {
        const events = schedule.events
          .filter((e) => eventDay(e) === day)
          .sort((a, b) => (a.start ? Date.parse(a.start) : 0) - (b.start ? Date.parse(b.start) : 0));
        return (
          <View key={day} style={{ gap: 8 }}>
            <View style={styles.day}>
              <Text style={styles.dayNumber}>Day {i}</Text>
              <Text style={styles.dayDate}>{formatDay(Date.parse(`${day}T12:00:00+05:30`))}</Text>
            </View>
            {events.length === 0 && <Text style={ui.small}>Programme not added yet</Text>}
            {events.map((e) => <EventCard key={e.id} event={e} />)}
          </View>
        );
      })}
    </Page>
  );
}

const styles = StyleSheet.create({
  day: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: color.navy, borderRadius: 10, paddingVertical: 8, paddingHorizontal: 14, marginTop: 6 },
  dayNumber: { fontFamily: font.bold, fontSize: 15, lineHeight: 22, color: color.yellow },
  dayDate: { fontFamily: font.semi, fontSize: 14, lineHeight: 21, color: '#fff' },
  teams: { flexDirection: 'row', gap: 8, marginTop: 4 },
  team: { flex: 1, backgroundColor: color.page, borderRadius: 10, padding: 10, gap: 2 },
  teamName: { fontFamily: font.bold, fontSize: 13, lineHeight: 19, color: color.link },
  teamTitle: { fontFamily: font.semi, fontSize: 14, lineHeight: 20, color: color.ink },
});
