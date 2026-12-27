import { LinearGradient } from 'expo-linear-gradient';
import { Image, StyleSheet, Text, View } from 'react-native';
import { station, team, type Person } from '../../content/content';
import { Page, Pending } from '../components/ui';
import { color, font } from '../lib/theme';

const LEADS = 2;
const GOLD = ['#FFE27A', '#D99A12', '#FFD75E'] as const;

function Portrait({ person, ring }: { person: Person; ring: number }) {
  return (
    <LinearGradient colors={GOLD} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.ring, { padding: ring }]}>
      <Image source={person.photo} style={styles.photo} accessibilityLabel={person.name} />
    </LinearGradient>
  );
}

function Lead({ person }: { person: Person }) {
  return (
    <View style={styles.lead}>
      <View style={styles.leadPhoto}><Portrait person={person} ring={4} /></View>
      <Text maxFontSizeMultiplier={1.2} style={styles.leadName}>{person.name}</Text>
      <View style={styles.badge}>
        <Text maxFontSizeMultiplier={1.1} style={styles.badgeText}>{person.role}</Text>
        <Text maxFontSizeMultiplier={1.1} style={styles.badgeText}>{person.year}</Text>
      </View>
    </View>
  );
}

function Member({ person }: { person: Person }) {
  return (
    <View style={styles.member}>
      <View style={styles.memberPhoto}><Portrait person={person} ring={2.5} /></View>
      <Text maxFontSizeMultiplier={1.1} style={styles.memberName}>{person.name}</Text>
      <Text maxFontSizeMultiplier={1.1} style={styles.memberRole}>{person.role}{'\n'}{person.year}</Text>
    </View>
  );
}

export default function Team() {
  if (team.length === 0) return <Page><Pending icon="account-group-outline" what="The assessment team" /></Page>;
  return (
    <Page>
      <View style={styles.banner}>
        <Text style={styles.bannerSmall}>{station.name} welcomes</Text>
        <Text style={styles.bannerBig}>BE Assessment Team</Text>
      </View>
      <View style={styles.leads}>
        {team.slice(0, LEADS).map((p) => <Lead key={p.name} person={p} />)}
      </View>
      <View style={styles.members}>
        {team.slice(LEADS).map((p) => <Member key={p.name} person={p} />)}
      </View>
    </Page>
  );
}

const card = { backgroundColor: color.card, borderRadius: 14, borderWidth: 1, borderColor: color.line } as const;

const styles = StyleSheet.create({
  banner: { backgroundColor: color.navy, borderRadius: 14, borderBottomWidth: 4, borderBottomColor: '#E8B021', paddingVertical: 12, alignItems: 'center' },
  bannerSmall: { fontFamily: font.semi, fontSize: 14, lineHeight: 21, color: '#fff' },
  bannerBig: { fontFamily: font.bold, fontSize: 20, lineHeight: 29, color: color.yellow },
  ring: { width: '100%', aspectRatio: 1, borderRadius: 999 },
  photo: { width: '100%', height: '100%', borderRadius: 999 },
  leads: { flexDirection: 'row', gap: 12 },
  lead: { ...card, flex: 1, alignItems: 'center', paddingVertical: 14, paddingHorizontal: 8, gap: 8 },
  leadPhoto: { width: '88%', maxWidth: 220 },
  leadName: { fontFamily: font.bold, fontSize: 16, lineHeight: 22, color: '#A8121C', textAlign: 'center', flexGrow: 1 },
  badge: { alignSelf: 'stretch', backgroundColor: color.navy, borderRadius: 8, paddingVertical: 5, alignItems: 'center' },
  badgeText: { fontFamily: font.semi, fontSize: 13, lineHeight: 18, color: '#fff' },
  members: { ...card, flexDirection: 'row', paddingVertical: 14, paddingHorizontal: 4 },
  member: { flex: 1, alignItems: 'center', paddingHorizontal: 3, gap: 5 },
  memberPhoto: { width: '94%', maxWidth: 130 },
  memberName: { fontFamily: font.bold, fontSize: 12, lineHeight: 16, color: '#A8121C', textAlign: 'center', flexGrow: 1 },
  memberRole: { fontFamily: font.semi, fontSize: 11.5, lineHeight: 16, color: color.navy, textAlign: 'center' },
});
