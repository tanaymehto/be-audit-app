import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Alert, BackHandler, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { color, font } from '../lib/theme';
import type { IconName } from './ui';

const items: { route: string; label: string; icon: IconName; active: IconName }[] = [
  { route: 'index', label: 'Home', icon: 'home', active: 'home' },
  { route: 'updates', label: 'Updates', icon: 'bell-outline', active: 'bell' },
  { route: 'downloads', label: 'Downloads', icon: 'tray-arrow-down', active: 'tray-arrow-down' },
  { route: 'help', label: 'Help', icon: 'information-outline', active: 'information' },
];

const exit = () =>
  Alert.alert('Exit the app?', undefined, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Exit', onPress: () => BackHandler.exitApp() },
  ]);

type Props = { current: string; onSelect: (route: string) => void };

export function BottomBar({ current, onSelect }: Props) {
  const { bottom } = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingBottom: Math.max(bottom, 6) }]}>
      {items.map((it, i) => {
        const on = it.route === current;
        return (
          <Item key={it.route} label={it.label} icon={on ? it.active : it.icon} on={on} divider={i > 0} onPress={() => onSelect(it.route)} />
        );
      })}
      {/* Apple doesn't let apps close themselves, so Exit is Android only. */}
      {Platform.OS !== 'ios' && <Item label="Exit" icon="logout" on={false} divider onPress={exit} />}
    </View>
  );
}

function Item({ label, icon, on, divider, onPress }: { label: string; icon: IconName; on: boolean; divider: boolean; onPress: () => void }) {
  const tint = on ? color.yellow : '#fff';
  return (
    <Pressable style={styles.item} onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: on }} accessibilityLabel={label}>
      {divider && <View style={styles.divider} />}
      <MaterialCommunityIcons name={icon} size={25} color={tint} />
      <Text maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={[styles.label, { color: tint }]}>{label}</Text>
      <View style={[styles.underline, on && { backgroundColor: color.yellow }]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: color.navy, borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingTop: 7 },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 50 },
  label: { fontFamily: font.semi, fontSize: 11, lineHeight: 16 },
  underline: { height: 2.5, width: 44, borderRadius: 2, marginTop: 2 },
  divider: { position: 'absolute', left: 0, top: 10, height: 26, width: 1, backgroundColor: '#8FB0DE' },
});
