import { Text } from 'react-native';
import { welcome } from '../../content/content';
import { Card, Page, Pending, ui } from '../components/ui';

export default function Welcome() {
  if (welcome.paragraphs.length === 0) return <Page><Pending icon="message-text-outline" what="The welcome message from the BUH" /></Page>;
  return (
    <Page>
      <Card>
        {welcome.paragraphs.map((p) => <Text key={p} style={[ui.body, { marginBottom: 8 }]}>{p}</Text>)}
        <Text style={ui.h2}>{welcome.name}</Text>
        <Text style={ui.small}>{welcome.designation}</Text>
      </Card>
    </Page>
  );
}
