import { LinearGradient } from 'expo-linear-gradient';
import { router, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Hero } from '../../components/Hero';
import { Slogan } from '../../components/Slogan';
import { Tile } from '../../components/Tile';
import { TileIcon, type TileIconName } from '../../components/TileIcon';
import { color, font } from '../../lib/theme';

const tiles: { label: string; icon: TileIconName; href: Href; tint: [string, string]; accent: string }[] = [
  { label: 'Welcome\nMessage from\nBUH', icon: 'welcome', href: '/welcome', tint: ['#FFFFFF', '#E3F1FF'], accent: '#46A6FF' },
  { label: 'Assessment\nTeam', icon: 'team', href: '/team', tint: ['#FFFFFF', '#ECE7FC'], accent: '#A483F2' },
  { label: 'BE Assessment\nSchedule', icon: 'schedule', href: '/schedule', tint: ['#FFFDF6', '#FFF3D6'], accent: '#FFCB2E' },
  { label: 'NBEM-2021\nModel', icon: 'model', href: '/document/nbem', tint: ['#FFFFFF', '#E1F2FF'], accent: '#4FDCCB' },
  { label: 'Singrauli\nPosition\nReport', icon: 'report', href: '/document/position-report', tint: ['#FFFFFF', '#DDEEFF'], accent: '#38AEFF' },
  { label: 'Singrauli\nShakti Doc', icon: 'shakti', href: '/document/shakti', tint: ['#FFFFFF', '#FFE6EE'], accent: '#FF76A6' },
  { label: 'Important\nContact Nos', icon: 'contacts', href: '/contacts', tint: ['#FFFFFF', '#F0EAFE'], accent: '#B183FA' },
  { label: 'Site\nInformation\nGuide', icon: 'site', href: '/site', tint: ['#FFFFFF', '#E9FBE6'], accent: '#94E96F' },
  { label: 'Places to\nVisit', icon: 'places', href: '/places', tint: ['#FFFFFF', '#E0F8FF'], accent: '#1FD8FF' },
];

export default function Home() {
  const { width, height } = useWindowDimensions();
  const inset = useSafeAreaInsets().top;
  const [viewport, setViewport] = useState(0);
  const [heroHeight, setHeroHeight] = useState(0);
  // Scale to the screen, but also to its height, so short phones and tablets still fit the menu.
  const s = Math.min(Math.max(Math.min(width / 390, height / 780), 0.86), 1.75);
  const gap = 8 * s;
  const side = 14 * s;
  const tileW = (width - side * 2 - gap * 2) / 3;
  const aboutH = 48 * s;
  // The tiles share whatever height is left, so the whole menu fits one screen where it can.
  const free = viewport - heroHeight - 52 * s - aboutH - gap * 5 - 8 * s;
  const tileH = Math.min(Math.max(free / 3, 122 * s), 150 * s);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView style={{ flex: 1, backgroundColor: '#CFE4F8' }} bounces={false} onLayout={(e) => setViewport(e.nativeEvent.layout.height)}>
        <View onLayout={(e) => setHeroHeight(e.nativeEvent.layout.height)}>
          <Hero width={width} inset={inset} scale={s} />
        </View>
        <LinearGradient colors={['#3E8FDB', '#D8EAFB', '#EEF6FE', '#CFE4F8']} locations={[0, 0.14, 0.5, 1]} style={{ paddingHorizontal: side, paddingTop: gap * 0.6, paddingBottom: gap * 1.4, gap, minHeight: viewport - heroHeight }}>
          <Slogan scale={s} />
          <View style={[styles.grid, { gap }]}>
            {tiles.map((t) => (
              <Tile key={t.icon} {...t} width={tileW} height={tileH} scale={s} onPress={() => router.push(t.href)} />
            ))}
          </View>
          <Pressable accessibilityRole="button" onPress={() => router.push('/about')} style={({ pressed }) => [styles.about, { height: aboutH, borderRadius: aboutH / 2, opacity: pressed ? 0.8 : 1 }]}>
            <LinearGradient colors={['#D9F1FF', '#8CD2FB']} style={StyleSheet.absoluteFill} />
            <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" viewBox="0 0 360 48" preserveAspectRatio="none">
              <Path d="M210 48 C270 44 320 26 360 14 L360 48 Z" fill="#5FBFF7" opacity={0.55} />
            </Svg>
            <View style={styles.aboutRow}>
              <TileIcon name="about" size={42 * s} />
              <Text maxFontSizeMultiplier={1.15} style={[styles.aboutText, { fontSize: 17 * s, lineHeight: 25 * s }]}>About Us</Text>
            </View>
          </Pressable>
        </LinearGradient>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  about: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#7DBCE8' },
  aboutRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  aboutText: { color: color.ink, fontFamily: font.bold },
});
