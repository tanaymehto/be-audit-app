import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import type { AppDocument } from '../../content/content';
import { openDocument, shareDocument } from '../lib/openDocument';
import { color } from '../lib/theme';
import { Button, Card, ui } from './ui';

export function DocumentCard({ doc }: { doc: AppDocument }) {
  const [busy, setBusy] = useState(false);
  const run = (action: (d: AppDocument) => Promise<void>) => async () => {
    if (busy) return;
    setBusy(true);
    try {
      await action(doc);
    } catch {
      Alert.alert('Could not open the file', 'Install a PDF viewer, then try again.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <Card>
      <View style={ui.row}>
        <MaterialCommunityIcons name="file-pdf-box" size={36} color={doc.file ? '#D3362B' : '#A9B8CD'} />
        <View style={{ flex: 1 }}>
          <Text style={ui.h2}>{doc.title}</Text>
          <Text style={ui.small}>{doc.file ? doc.description : 'Not added yet'}</Text>
        </View>
      </View>
      {doc.file !== null && (
        <View style={{ gap: 8, marginTop: 8 }}>
          <Button label={busy ? 'Opening…' : 'Open'} icon="book-open-variant" onPress={run(openDocument)} />
          <Button label="Save or share" icon="tray-arrow-down" secondary onPress={run(shareDocument)} />
        </View>
      )}
    </Card>
  );
}
