import { Image, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { about } from '../../content/content';
import { Banner } from '../components/Banner';
import { Page, Sections } from '../components/ui';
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
  footer: { backgroundColor: color.navyDeep, borderTopWidth: 3, borderTopColor: GOLD, paddingTop: 10, paddingHorizontal: 12 },
  tagline: { fontFamily: font.slogan, fontSize: 17, lineHeight: 25, color: color.yellow, textAlign: 'center' },
});
