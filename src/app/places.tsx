import { Linking, Text, View } from 'react-native';
import { places } from '../../content/content';
import { Button, Card, Page, Pending, ui } from '../components/ui';

export default function Places() {
  return (
    <Page>
      {places.length === 0 && <Pending icon="camera-outline" what="Places to visit near the station" />}
      {places.map((p) => (
        <Card key={p.name}>
          <Text style={ui.h2}>{p.name}</Text>
          {p.distance && <Text style={ui.time}>{p.distance}</Text>}
          <Text style={ui.body}>{p.description}</Text>
          <View style={{ marginTop: 6 }}>
            <Button label="Show on map" icon="map-search-outline" secondary onPress={() => Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.mapQuery ?? p.name)}`)} />
          </View>
        </Card>
      ))}
    </Page>
  );
}
