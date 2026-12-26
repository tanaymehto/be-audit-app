import { Asset } from 'expo-asset';
import { File, Paths } from 'expo-file-system';
import * as IntentLauncher from 'expo-intent-launcher';
import * as Sharing from 'expo-sharing';
import { Linking, Platform } from 'react-native';
import type { AppDocument } from '../../content/content';

const share = (uri: string, title: string) =>
  Sharing.shareAsync(uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: title });

/** Copies the bundled PDF out under a readable name. The files ship inside the app, so this works offline. */
async function prepare(doc: AppDocument) {
  const asset = await Asset.fromModule(doc.file!).downloadAsync();
  const uri = asset.localUri ?? asset.uri;
  if (Platform.OS === 'web') return { uri, contentUri: uri };
  const copy = new File(Paths.cache, doc.fileName);
  await new File(uri).copy(copy, { overwrite: true });
  return { uri: copy.uri, contentUri: copy.contentUri };
}

export async function openDocument(doc: AppDocument) {
  const { uri, contentUri } = await prepare(doc);
  if (Platform.OS === 'web') return void Linking.openURL(uri);
  if (Platform.OS === 'ios') return share(uri, doc.title);
  try {
    await IntentLauncher.startActivityAsync('android.intent.action.VIEW', {
      data: contentUri,
      type: 'application/pdf',
      flags: 1, // FLAG_GRANT_READ_URI_PERMISSION
    });
  } catch {
    await share(uri, doc.title); // no PDF viewer installed
  }
}

export async function shareDocument(doc: AppDocument) {
  const { uri } = await prepare(doc);
  if (Platform.OS === 'web') return void Linking.openURL(uri);
  await share(uri, doc.title);
}
