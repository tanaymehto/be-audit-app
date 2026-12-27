import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps, ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Section } from '../../content/content';
import { color, font } from '../lib/theme';

export const PAGE_PADDING = 16;
export const PAGE_MAX_WIDTH = 680;

export type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export function Page({ children }: { children: ReactNode }) {
  const { bottom } = useSafeAreaInsets();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: color.page }} contentContainerStyle={[ui.page, { paddingBottom: bottom + 24 }]}>
      {children}
    </ScrollView>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return <View style={ui.card}>{children}</View>;
}

export function Pending({ icon, what }: { icon: IconName; what: string }) {
  return (
    <View style={ui.pending}>
      <MaterialCommunityIcons name={icon} size={44} color="#8FA6C6" />
      <Text style={ui.pendingTitle}>Not added yet</Text>
      <Text style={[ui.body, { textAlign: 'center' }]}>{what} will appear here.</Text>
    </View>
  );
}

export function Button({ label, icon, onPress, secondary }: { label: string; icon: IconName; onPress: () => void; secondary?: boolean }) {
  const tint = secondary ? color.navy : '#fff';
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [ui.button, secondary && ui.secondary, pressed && { opacity: 0.75 }]}>
      <MaterialCommunityIcons name={icon} size={20} color={tint} />
      <Text style={[ui.buttonText, { color: tint }]}>{label}</Text>
    </Pressable>
  );
}

export function Sections({ items }: { items: Section[] }) {
  return items.map((s) => (
    <Card key={s.heading}>
      <Text style={ui.h2}>{s.heading}</Text>
      <Text style={ui.body}>{s.body}</Text>
    </Card>
  ));
}

export const ui = StyleSheet.create({
  page: { padding: PAGE_PADDING, gap: 12, width: '100%', maxWidth: PAGE_MAX_WIDTH, alignSelf: 'center' },
  card: { backgroundColor: color.card, borderRadius: 14, borderWidth: 1, borderColor: color.line, padding: 16, gap: 6 },
  h2: { fontFamily: font.bold, fontSize: 16, lineHeight: 23, color: color.ink },
  body: { fontFamily: font.regular, fontSize: 15, lineHeight: 23, color: color.text },
  small: { fontFamily: font.regular, fontSize: 13, lineHeight: 19, color: color.muted },
  time: { fontFamily: font.bold, fontSize: 14, lineHeight: 20, color: color.link },
  heading: { fontFamily: font.bold, fontSize: 15, lineHeight: 22, color: color.navy, marginTop: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  pending: { alignItems: 'center', gap: 6, paddingVertical: 56, paddingHorizontal: 24 },
  pendingTitle: { fontFamily: font.bold, fontSize: 17, lineHeight: 25, color: color.ink, marginTop: 6 },
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 48, paddingHorizontal: 18, borderRadius: 12, backgroundColor: color.navy },
  secondary: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: color.navy },
  buttonText: { fontFamily: font.bold, fontSize: 15, lineHeight: 22 },
});
