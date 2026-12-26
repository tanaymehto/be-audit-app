import { StyleSheet, Text, View } from 'react-native';
import Svg, { Ellipse, G, Path } from 'react-native-svg';
import { station } from '../../content/content';
import { color, font } from '../lib/theme';

const leaves = [
  [9, 40, -20], [6, 31, 0], [7, 22, 18], [11, 14, 36], [18, 8, 55], [15, 48, -45],
];

export function Slogan({ scale: s }: { scale: number }) {
  return (
    <View style={[styles.card, { height: 52 * s, borderRadius: 12 * s, paddingHorizontal: 12 * s, gap: 11 * s }]}>
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" viewBox="0 0 360 52" preserveAspectRatio="none">
        <Path d="M176 52 C230 42 300 42 344 52 Z" fill={color.yellow} />
      </Svg>
      <Svg width={42 * s} height={38 * s} viewBox="0 0 60 56">
        {[1, -1].map((dir) => (
          <G key={dir} transform={dir === 1 ? undefined : 'translate(60 0) scale(-1 1)'}>
            <Path d="M22 6 C4 14 2 40 24 52" stroke={color.yellow} strokeWidth={1.8} fill="none" />
            {leaves.map(([x, y, r]) => (
              <Ellipse key={y} cx={x} cy={y} rx={2.6} ry={5} fill={color.yellow} transform={`rotate(${r} ${x} ${y})`} />
            ))}
          </G>
        ))}
        <Path d="M21 40 v-9 M30 40 v-16 M39 40 v-23" stroke={color.yellow} strokeWidth={6} />
      </Svg>
      <View style={{ width: 1.2, height: 32 * s, backgroundColor: '#fff' }} />
      <Text maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={[styles.text, { fontSize: 15.5 * s, lineHeight: 24 * s }]}>
        {station.slogan}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
    backgroundColor: color.navyDeep, borderWidth: 2, borderColor: '#fff',
  },
  text: { color: color.yellow, fontFamily: font.slogan, flexShrink: 1, marginTop: -3 },
});
