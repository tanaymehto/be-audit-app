import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { color, font } from '../lib/theme';
import { TileIcon, type TileIconName } from './TileIcon';

type Props = {
  label: string; icon: TileIconName; tint: [string, string]; accent: string;
  width: number; height: number; scale: number; onPress: () => void;
};

export function Tile({ label, icon, tint, accent, width, height, scale: s, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label.replace(/\n/g, ' ')}
      style={({ pressed }) => [styles.shadow, { width, height, borderRadius: 14 * s, transform: [{ scale: pressed ? 0.97 : 1 }] }]}
    >
      <LinearGradient colors={tint} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.card, { borderRadius: 14 * s }]}>
        <Svg style={{ position: 'absolute', right: 0, bottom: 0 }} width={width * 0.44} height={height * 0.32} viewBox="0 0 100 60" preserveAspectRatio="none">
          <Path d="M100 0 C84 34 48 54 0 60 L100 60 Z" fill={accent} />
        </Svg>
        <View style={{ alignItems: 'center', gap: 5 * s }}>
          <TileIcon name={icon} size={Math.min(height * 0.47, 62 * s)} />
          <Text maxFontSizeMultiplier={1.15} style={[styles.label, { fontSize: 13 * s, lineHeight: 16.5 * s }]}>{label}</Text>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  shadow: {
    backgroundColor: '#fff', elevation: 3,
    shadowColor: '#23406B', shadowOpacity: 0.2, shadowRadius: 4, shadowOffset: { width: 0, height: 2 },
  },
  card: { flex: 1, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#C3D6EC', paddingHorizontal: 3 },
  label: { color: color.ink, fontFamily: font.bold, textAlign: 'center' },
});
