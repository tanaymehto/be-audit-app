import { siteInfo } from '../../content/content';
import { Page, Pending, Sections } from '../components/ui';

export default function Site() {
  return <Page>{siteInfo.length ? <Sections items={siteInfo} /> : <Pending icon="map-marker-outline" what="The site information guide" />}</Page>;
}
