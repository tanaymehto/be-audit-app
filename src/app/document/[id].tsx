import { Stack, useLocalSearchParams } from 'expo-router';
import { documents } from '../../../content/content';
import { DocumentCard } from '../../components/DocumentCard';
import { Page, Pending } from '../../components/ui';

export default function DocumentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const doc = documents.find((d) => d.id === id);
  return (
    <Page>
      <Stack.Screen options={{ title: doc?.title ?? 'Document' }} />
      {doc?.file ? <DocumentCard doc={doc} /> : <Pending icon="file-document-outline" what={doc ? `The ${doc.title}` : 'This document'} />}
    </Page>
  );
}
