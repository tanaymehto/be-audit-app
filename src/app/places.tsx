import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Alert, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { excursions, places, type Place } from '../../content/content';
import { Page, ui } from '../components/ui';
import { placeUrl } from '../lib/geo';
import { color, font } from '../lib/theme';

const openMap = (p: Place) =>
  Linking.openURL(placeUrl(p.mapQuery, p.mapId)).catch(() =>
    Alert.alert('Could not open the map', 'Install Google Maps or a web browser, then try again.'),
  );

function MapLink() {
  return (
    <View style={styles.map}>
      <MaterialCommunityIcons name="map-marker" size={16} color={color.link} />
      <Text maxFontSizeMultiplier={1.2} style={styles.mapText}>Open map</Text>
    </View>
  );
}

function PlaceCard({ place, wide }: { place: Place; wide?: boolean }) {
  return (
    <Pressable
      onPress={() => openMap(place)}
      accessibilityRole="button"
      accessibilityLabel={`${place.name}, open map`}
      style={({ pressed }) => [styles.card, wide ? styles.wide : styles.half, pressed && { opacity: 0.8 }]}
    >
      {!wide && <Text maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={styles.title}>{place.name}</Text>}
      <View style={wide ? styles.widePhoto : styles.photo}>
        <Image source={place.photo} style={styles.fill} resizeMode="cover" />
      </View>
      <View style={wide ? styles.wideText : styles.text}>
        {wide && <Text style={ui.h2}>{place.name}</Text>}
        {place.description && <Text style={styles.description}>{place.description}</Text>}
        <MapLink />
      </View>
    </Pressable>
  );
}

export default function Places() {
  return (
    <Page>
      <View style={styles.banner}>
        <Image source={require('../../assets/places/banner.jpg')} style={styles.fill} accessibilityLabel="Discover Singrauli, Local Gateways. Nestled with faith, heritage, nature and tranquility." />
      </View>
      <View style={styles.grid}>
        {places.map((p) => <PlaceCard key={p.name} place={p} />)}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionText}>Pilgrim & City Excursions</Text>
      </View>
      {excursions.map((p) => <PlaceCard key={p.name} place={p} wide />)}
    </Page>
  );
}

const GOLD = '#E8B021';

const styles = StyleSheet.create({
  // Runs edge to edge, past the page padding.
  banner: { aspectRatio: 1199 / 213, marginTop: -16, marginHorizontal: -16 },
  fill: { width: '100%', height: '100%' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  card: { backgroundColor: '#FFFDF5', borderRadius: 14, borderWidth: 1.5, borderColor: GOLD, overflow: 'hidden' },
  half: { width: '48.4%' },
  wide: { flexDirection: 'row' },
  title: { backgroundColor: color.navy, color: '#fff', fontFamily: font.bold, fontSize: 14, lineHeight: 21, textAlign: 'center', paddingVertical: 5, paddingHorizontal: 6 },
  photo: { width: '100%', aspectRatio: 2.05 },
  widePhoto: { width: '48%', aspectRatio: 1.5 },
  text: { flexGrow: 1, padding: 10, gap: 6, justifyContent: 'space-between' },
  wideText: { flex: 1, padding: 12, gap: 6, justifyContent: 'center' },
  description: { fontFamily: font.regular, fontSize: 13, lineHeight: 19, color: color.text },
  map: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  mapText: { fontFamily: font.bold, fontSize: 13, lineHeight: 19, color: color.link },
  section: { backgroundColor: color.navy, borderRadius: 999, borderWidth: 2, borderColor: GOLD, paddingVertical: 8, marginTop: 6 },
  sectionText: { fontFamily: font.slogan, fontSize: 17, lineHeight: 25, color: '#fff', textAlign: 'center' },
});
