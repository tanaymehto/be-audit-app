import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useState } from 'react';
import { Alert, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { siteInfo, siteLocations } from '../../content/content';
import { Button, Card, Page, Sections, ui } from '../components/ui';
import { directionsUrl, distanceBetween, formatDistance } from '../lib/geo';
import { color } from '../lib/theme';
import { useCurrentLocation, type LocationState } from '../lib/useCurrentLocation';

const icons = { plant: 'factory', 'guest-house': 'bed' } as Record<string, 'factory' | 'bed'>;

function describe(state: LocationState): string {
  switch (state.status) {
    case 'finding':
      return 'Finding your location…';
    case 'denied':
      return 'Location is not allowed for this app. You can still get directions in Google Maps.';
    case 'unavailable':
      return 'Could not find your location. Turn on location on your phone, then refresh.';
    case 'found': {
      const { latitude, longitude } = state.point;
      const within = state.accuracy ? `, accurate to ${formatDistance(Math.max(state.accuracy, 10))}` : '';
      return `${latitude.toFixed(5)}, ${longitude.toFixed(5)}${within}`;
    }
  }
}

export default function Site() {
  const { state, refresh } = useCurrentLocation();
  const [selectedId, setSelectedId] = useState(siteLocations[0].id);
  const selected = siteLocations.find((l) => l.id === selectedId) ?? siteLocations[0];

  const showRoute = () =>
    Linking.openURL(directionsUrl(selected)).catch(() =>
      Alert.alert('Could not open the map', 'Install Google Maps or a web browser, then try again.'),
    );

  return (
    <Page>
      <Card>
        <View style={ui.row}>
          <MaterialCommunityIcons name="crosshairs-gps" size={28} color={color.link} />
          <View style={{ flex: 1 }}>
            <Text style={ui.h2}>Your current location</Text>
            <Text style={ui.small}>{describe(state)}</Text>
          </View>
          {state.status !== 'denied' && (
            <Pressable onPress={refresh} disabled={state.status === 'finding'} hitSlop={8} style={styles.refresh} accessibilityRole="button" accessibilityLabel="Refresh your location">
              <MaterialCommunityIcons name="refresh" size={24} color={state.status === 'finding' ? '#A9B8CD' : color.navy} />
            </Pressable>
          )}
        </View>
        {state.status === 'denied' && <Button label="Open settings" icon="cog-outline" secondary onPress={() => Linking.openSettings()} />}
      </Card>

      <Text style={ui.heading}>Where do you want to go?</Text>
      <View style={{ gap: 12 }} accessibilityRole="radiogroup">
        {siteLocations.map((l) => {
          const on = l.id === selected.id;
          return (
            <Pressable key={l.id} onPress={() => setSelectedId(l.id)} accessibilityRole="radio" accessibilityState={{ checked: on }} aria-checked={on} accessibilityLabel={l.name} style={[ui.card, on ? styles.on : styles.off]}>
              <View style={ui.row}>
                <MaterialCommunityIcons name={icons[l.id] ?? 'map-marker'} size={30} color={on ? color.link : color.muted} />
                <View style={{ flex: 1 }}>
                  <Text style={ui.h2}>{l.name}</Text>
                  <Text style={ui.body}>{l.place}</Text>
                  <Text style={ui.small}>{l.address}</Text>
                  {state.status === 'found' && <Text style={ui.time}>{formatDistance(distanceBetween(state.point, l))} away in a straight line</Text>}
                </View>
                <MaterialCommunityIcons name={on ? 'radiobox-marked' : 'radiobox-blank'} size={24} color={on ? color.link : color.muted} />
              </View>
            </Pressable>
          );
        })}
      </View>

      <Button label={`Show route to ${selected.name}`} icon="directions" onPress={showRoute} />
      <Text style={[ui.small, { textAlign: 'center' }]}>Opens Google Maps with directions from where you are now.</Text>

      <Sections items={siteInfo} />
    </Page>
  );
}

const styles = StyleSheet.create({
  refresh: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  on: { borderWidth: 2, borderColor: color.link, backgroundColor: '#F3F9FF' },
  off: { borderWidth: 2 },
});
