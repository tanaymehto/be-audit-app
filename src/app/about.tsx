import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { about } from '../../content/content';
import { Banner } from '../components/Banner';
import { Card, Page, Sections, ui } from '../components/ui';
import { color, font } from '../lib/theme';

const GOLD = '#F5B800';

export default function About() {
  const { bottom } = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: color.page }}>
      <Page>
        <Banner source={require('../../assets/about/plant.jpg')} ratio={1599 / 1097} label="NTPC Singrauli power station" />
        <View style={styles.header}>
          <View style={styles.logo}>
            <Image source={require('../../assets/logo.png')} style={{ width: 64, height: 33 }} resizeMode="contain" accessibilityLabel="NTPC" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{about.title}</Text>
            <Text style={styles.subtitle}>{about.subtitle}</Text>
          </View>
        </View>

        <Sections items={about.sections} />

        <Text style={ui.heading}>{about.highlightsTitle}</Text>
        <View style={styles.grid}>
          {about.highlights.map((h) => (
            <View key={h.label} style={styles.stat}>
              <Text style={styles.value}>{h.value}</Text>
              <Text style={styles.label}>{h.label}</Text>
            </View>
          ))}
        </View>

        <Card>
          <Text style={ui.h2}>{about.awardsTitle}</Text>
          {about.awards.map((a) => (
            <View key={a} style={styles.award}>
              <MaterialCommunityIcons name="trophy" size={20} color="#D99A12" />
              <Text style={[ui.body, { flex: 1 }]}>{a}</Text>
            </View>
          ))}
        </Card>

        <Sections items={[about.future]} />
      </Page>
      <View style={[styles.footer, { paddingBottom: Math.max(bottom, 10) }]}>
        <Text maxFontSizeMultiplier={1.2} style={styles.tagline}>{about.tagline}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: color.navy, borderRadius: 14, borderBottomWidth: 4, borderBottomColor: GOLD, padding: 12 },
  logo: { backgroundColor: '#fff', borderRadius: 8, padding: 6 },
  title: { fontFamily: font.bold, fontSize: 18, lineHeight: 26, color: '#fff' },
  subtitle: { fontFamily: font.semi, fontSize: 13, lineHeight: 19, color: color.yellow },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
  stat: { width: '48.4%', backgroundColor: '#fff', borderRadius: 14, borderWidth: 1, borderColor: color.line, borderTopWidth: 4, borderTopColor: GOLD, padding: 12, alignItems: 'center' },
  value: { fontFamily: font.heavy, fontSize: 22, lineHeight: 32, color: color.navy, textAlign: 'center' },
  label: { fontFamily: font.regular, fontSize: 13, lineHeight: 19, color: color.text, textAlign: 'center' },
  award: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  footer: { backgroundColor: color.navyDeep, borderTopWidth: 3, borderTopColor: GOLD, paddingTop: 10, paddingHorizontal: 12 },
  tagline: { fontFamily: font.slogan, fontSize: 17, lineHeight: 25, color: color.yellow, textAlign: 'center' },
});
