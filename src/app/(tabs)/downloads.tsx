import { Text } from 'react-native';
import { documents } from '../../../content/content';
import { DocumentCard } from '../../components/DocumentCard';
import { Page, ui } from '../../components/ui';

export default function Downloads() {
  return (
    <Page>
      <Text style={ui.body}>These documents are stored in the app and open without internet.</Text>
      {documents.map((d) => <DocumentCard key={d.id} doc={d} />)}
    </Page>
  );
}
