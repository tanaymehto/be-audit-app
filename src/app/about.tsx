import { about } from '../../content/content';
import { Page, Pending, Sections } from '../components/ui';

export default function About() {
  return <Page>{about.length ? <Sections items={about} /> : <Pending icon="information-outline" what="Information about the station" />}</Page>;
}
