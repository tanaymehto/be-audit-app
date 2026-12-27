import Constants from 'expo-constants';
import { Text } from 'react-native';
import { Page, Sections, ui } from '../../components/ui';

const topics = [
  { heading: 'Schedule reminders', body: 'The app sends a notification 5 minutes before each session on the schedule, even when it is closed. Items without a time, such as arrival and departure, have no reminder. Turn reminders on or off in Updates.' },
  { heading: 'Not getting reminders?', body: 'Open Updates and send a test reminder. If nothing arrives, allow notifications for this app in your phone settings. On some Android phones you also need to turn off battery saving for the app.' },
  { heading: 'Opening documents', body: 'Go to Downloads and tap Open. Use Save or share to keep a copy on your phone or send it to someone.' },
  { heading: 'Schedule times', body: 'All times in the app are India Standard Time.' },
];

export default function Help() {
  return (
    <Page>
      <Sections items={topics} />
      <Text style={[ui.small, { textAlign: 'center' }]}>Version {Constants.expoConfig?.version}</Text>
    </Page>
  );
}
