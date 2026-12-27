import { Image, StyleSheet, Text, View } from 'react-native';
import { welcome } from '../../content/content';
import { Banner } from '../components/Banner';
import { Card, Page, ui } from '../components/ui';
import { color, font } from '../lib/theme';

function Paragraph({ text }: { text: string }) {
  return (
    <Text style={styles.paragraph}>
      {text.split('**').map((part, i) => (i % 2 ? <Text key={i} style={styles.strong}>{part}</Text> : part))}
    </Text>
  );
}

export default function Welcome() {
  return (
    <Page>
      <Banner source={require('../../assets/welcome/banner.jpg')} ratio={1199 / 236} label="Welcome BE Assessment Team. Business Excellence Assessment 2025–26." />
      <View style={styles.portrait}>
        <Image source={welcome.photo} style={styles.photo} accessibilityLabel={welcome.name} />
        <View style={styles.plate}>
          <Text style={styles.name}>{welcome.name}</Text>
          <Text style={styles.designation}>{welcome.designation}</Text>
        </View>
      </View>
      <Card>
        <Text style={styles.greeting}>{welcome.greeting}</Text>
        {welcome.paragraphs.map((p) => <Paragraph key={p} text={p} />)}
        <View style={styles.highlight}><Text style={styles.highlightText}>{welcome.highlight}</Text></View>
        <Paragraph text={welcome.closing} />
        <Text style={styles.signOff}>{welcome.signOff}</Text>
        <Text style={ui.h2}>{welcome.name}</Text>
        <Text style={ui.small}>{welcome.designation}</Text>
      </Card>
    </Page>
  );
}

const styles = StyleSheet.create({
  portrait: { alignItems: 'center' },
  photo: { width: 270, height: 300, borderRadius: 24, borderWidth: 3, borderColor: '#F5B800' },
  plate: { backgroundColor: color.navy, borderRadius: 12, borderWidth: 2, borderColor: '#F5B800', paddingVertical: 8, paddingHorizontal: 22, marginTop: -22, alignItems: 'center' },
  name: { fontFamily: font.bold, fontSize: 17, lineHeight: 25, color: '#fff' },
  designation: { fontFamily: font.semi, fontSize: 14, lineHeight: 21, color: color.yellow },
  greeting: { fontFamily: font.bold, fontSize: 17, lineHeight: 25, color: color.navy, marginBottom: 4 },
  paragraph: { ...StyleSheet.flatten(ui.body), marginBottom: 8 },
  strong: { fontFamily: font.bold, color: color.navy },
  highlight: { backgroundColor: '#FFE58A', borderRadius: 12, padding: 12, marginBottom: 8 },
  highlightText: { fontFamily: font.slogan, fontSize: 15, lineHeight: 23, color: color.navy, textAlign: 'center' },
  signOff: { fontFamily: font.slogan, fontSize: 15, lineHeight: 23, color: color.navy },
});
