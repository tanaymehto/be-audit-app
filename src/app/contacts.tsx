import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Alert, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { contactGroups, type Contact } from '../../content/content';
import { Banner } from '../components/Banner';
import { Page, ui } from '../components/ui';
import { color, font } from '../lib/theme';

const call = (phone: string) =>
  Linking.openURL(`tel:${phone}`).catch(() => Alert.alert('Could not start the call', `Dial ${phone} from your phone app.`));

function ContactRow({ contact, first }: { contact: Contact; first: boolean }) {
  return (
    <View style={[styles.row, !first && styles.divider]}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{contact.name}</Text>
        {contact.role && <Text style={ui.small}>{contact.role}</Text>}
        {contact.extensions && <Text style={ui.small}>Internal: {contact.extensions.join(', ')}</Text>}
      </View>
      <View style={{ gap: 6 }}>
        {contact.phones.map((p) => (
          <Pressable key={p} onPress={() => call(p)} accessibilityRole="button" accessibilityLabel={`Call ${contact.name}, ${p}`} style={({ pressed }) => [styles.call, pressed && { opacity: 0.7 }]}>
            <MaterialCommunityIcons name="phone" size={18} color="#fff" />
            <Text maxFontSizeMultiplier={1.2} style={styles.number}>{p}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export default function Contacts() {
  return (
    <Page>
      <Banner source={require('../../assets/contacts/banner.jpg')} ratio={1055 / 291} label="NTPC Singrauli, Important Contacts" />
      {contactGroups.map((g) => (
        <View key={g.title} style={styles.group}>
          <Text style={styles.title}>{g.title}</Text>
          {g.contacts.map((c, i) => <ContactRow key={c.name} contact={c} first={i === 0} />)}
        </View>
      ))}
    </Page>
  );
}

const styles = StyleSheet.create({
  group: { backgroundColor: color.card, borderRadius: 14, borderWidth: 1, borderColor: color.line, overflow: 'hidden' },
  title: { backgroundColor: color.navy, color: '#fff', fontFamily: font.bold, fontSize: 16, lineHeight: 24, paddingVertical: 9, paddingHorizontal: 14, borderBottomWidth: 3, borderBottomColor: '#F5B800' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 14 },
  divider: { borderTopWidth: 1, borderTopColor: color.line },
  name: { fontFamily: font.bold, fontSize: 15, lineHeight: 22, color: color.ink },
  call: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, minHeight: 44, paddingHorizontal: 12, borderRadius: 10, backgroundColor: color.link },
  number: { fontFamily: font.bold, fontSize: 14, lineHeight: 21, color: '#fff' },
});
