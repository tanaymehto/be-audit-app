import { Linking, Text, View } from 'react-native';
import { contacts } from '../../content/content';
import { Button, Card, Page, Pending, ui } from '../components/ui';

export default function Contacts() {
  return (
    <Page>
      {contacts.length === 0 && <Pending icon="phone-outline" what="Important contact numbers" />}
      {contacts.map((c) => (
        <Card key={c.name + c.phone}>
          <Text style={ui.h2}>{c.name}</Text>
          {c.role && <Text style={ui.small}>{c.role}</Text>}
          <View style={{ marginTop: 6 }}>
            <Button label={c.phone} icon="phone" onPress={() => Linking.openURL(`tel:${c.phone.replace(/[^\d+]/g, '')}`)} />
          </View>
        </Card>
      ))}
    </Page>
  );
}
