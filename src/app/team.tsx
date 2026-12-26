import { Text } from 'react-native';
import { team } from '../../content/content';
import { Card, Page, Pending, ui } from '../components/ui';

export default function Team() {
  return (
    <Page>
      {team.length === 0 && <Pending icon="account-group-outline" what="The assessment team" />}
      {team.map((p) => (
        <Card key={p.name}>
          <Text style={ui.h2}>{p.name}</Text>
          <Text style={ui.body}>{p.role}</Text>
          {p.organisation && <Text style={ui.small}>{p.organisation}</Text>}
        </Card>
      ))}
    </Page>
  );
}
