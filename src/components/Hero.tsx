import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { station } from '../../content/content';
import { color, font } from '../lib/theme';

const PHOTO_RATIO = 552 / 1612;
const ZOOM = 1.18; // a little wider than the screen, so the plant reads well on a phone

export function Hero({ width, inset, scale: s }: { width: number; inset: number; scale: number }) {
  const photoW = width * ZOOM;
  const photoH = photoW * PHOTO_RATIO;
  // 39% of the photo is open sky; the header text sits on it.
  const skyTop = Math.max(inset + 56 * s, photoH * 0.39);
  const height = skyTop + photoH * 0.61;
  const panel = 70 * s;
  return (
    <View style={{ backgroundColor: '#08428C' }}>
      <View style={{ height, overflow: 'hidden' }}>
        <Image
          source={require('../../assets/hero.jpg')}
          style={{ position: 'absolute', bottom: 0, left: -(photoW - width) / 2, width: photoW, height: photoH }}
          accessibilityLabel="Singrauli Super Thermal Power Station"
        />
        <View style={[styles.header, { top: inset + 6 * s, paddingHorizontal: 14 * s, gap: 11 * s }]}>
          <View style={[styles.logo, { borderRadius: 7 * s, padding: 5 * s }]}>
            <Image source={require('../../assets/logo.png')} style={{ width: 62 * s, height: 32 * s }} resizeMode="contain" accessibilityLabel="NTPC" />
          </View>
          <View style={{ width: 1.5, height: 40 * s, backgroundColor: '#fff' }} />
          <View style={{ flex: 1 }}>
            <Text maxFontSizeMultiplier={1.1} style={[styles.name, { fontSize: 18 * s, lineHeight: 24 * s }]}>{station.name}</Text>
            <Text maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={[styles.full, { fontSize: 12 * s, lineHeight: 17 * s }]}>
              {station.fullName}
            </Text>
          </View>
        </View>
      </View>
      <View style={{ height: panel, backgroundColor: color.navy }}>
        <Svg style={{ position: 'absolute', top: -34 * s, left: 0 }} width={width} height={panel + 34 * s} viewBox="0 0 390 112" preserveAspectRatio="none">
          <Path d="M0 12 C22 28 52 35 84 35 L390 35 L390 112 L0 112 Z" fill={color.navy} />
          <Path d="M0 0 C18 20 46 33 92 35 L58 35 C34 32 14 24 0 14 Z" fill={color.yellow} />
          <Path d="M390 82 C330 104 262 109 210 112 L390 112 Z" fill="#0C56AE" />
          <Path d="M390 70 C340 92 268 106 200 112 L232 112 C290 107 350 98 390 88 Z" fill={color.yellow} />
        </Svg>
        <Text maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={[styles.title, { fontSize: 17 * s, lineHeight: 25 * s, marginTop: 6 * s }]}>
          {station.assessment}
        </Text>
        <View style={styles.dates}>
          <MaterialCommunityIcons name="calendar-month-outline" size={17 * s} color="#fff" />
          <Text maxFontSizeMultiplier={1.1} style={[styles.date, { fontSize: 13.5 * s, lineHeight: 20 * s }]}>{station.dates}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { position: 'absolute', left: 0, right: 0, flexDirection: 'row', alignItems: 'center' },
  logo: { backgroundColor: '#fff' },
  name: { color: '#fff', fontFamily: font.bold },
  full: { color: '#fff', fontFamily: font.semi },
  title: { color: '#fff', fontFamily: font.bold, textAlign: 'center', paddingHorizontal: 12 },
  dates: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 7, marginTop: 1 },
  date: { color: '#fff', fontFamily: font.semi },
});
