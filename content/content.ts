// Everything the app shows, apart from the schedule (schedule.json), is edited here.
// Anything left empty shows a "not added yet" message in the app.

export const station = {
  name: 'NTPC Singrauli',
  fullName: 'Singrauli Super Thermal Power Station',
  assessment: 'Business Excellence Assessment (FY25-26)',
  dates: '03 Jan – 09 Jan 2027',
  slogan: 'Singrauli Shines Excellence Defines',
};

/** First and last assessment day, as shown on the Schedule screen (India time). */
export const assessmentDays = [
  '2027-01-03', '2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07', '2027-01-08', '2027-01-09',
];

export type Person = { name: string; role: string; year: string; photo: number };
export type Contact = { name: string; role?: string; phone: string };
export type Section = { heading: string; body: string };
export type Place = { name: string; description: string; distance?: string; mapQuery?: string };

export const welcome: { name: string; designation: string; paragraphs: string[] } = {
  name: '',
  designation: 'Business Unit Head, NTPC Singrauli',
  paragraphs: [],
};

/** The first two are shown large; everyone after them shares one row. */
export const team: Person[] = [
  { name: 'Mr. Purshotam Mujumdar', role: 'Quality Champion', year: '2025-26', photo: require('../assets/team/mujumdar.jpg') },
  { name: 'Mr. J C Narayanappa', role: 'Senior Assessor', year: '2025-26', photo: require('../assets/team/narayanappa.jpg') },
  { name: 'Mr. Lingam Venkat Reddy', role: 'Assessor', year: '2025-26', photo: require('../assets/team/reddy.jpg') },
  { name: 'Mr. Gaurav Kumar', role: 'Assessor', year: '2025-26', photo: require('../assets/team/kumar.jpg') },
  { name: 'Mr. Amar Kumar Prasad', role: 'Assessor', year: '2025-26', photo: require('../assets/team/prasad.jpg') },
  { name: 'Mr. Shailendra Bhardwaj', role: 'Assessor', year: '2025-26', photo: require('../assets/team/bhardwaj.jpg') },
];
export const contacts: Contact[] = [];
export const siteInfo: Section[] = [];

export type SiteLocation = { id: string; name: string; place: string; address: string; latitude: number; longitude: number };

// Pins taken from the Google Maps links for each place.
export const siteLocations: SiteLocation[] = [
  {
    id: 'plant',
    name: 'Plant (Admin Block)',
    place: 'NTPC Singrauli Admin Building',
    address: '3PX3+VJC, Kota, Uttar Pradesh 231222',
    latitude: 24.0996932,
    longitude: 82.704,
  },
  {
    id: 'guest-house',
    name: 'Guest House',
    place: 'Siddharth Bhawan Guest House',
    address: 'SSTPS, NTPC, Shakti Nagar, Kota, Uttar Pradesh 231222',
    latitude: 24.1136169,
    longitude: 82.6872598,
  },
];
export const places: Place[] = [];
export const about: Section[] = [];

export type DocumentId = 'nbem' | 'position-report' | 'shakti';
export type AppDocument = { id: DocumentId; title: string; description: string; fileName: string; file: number | null };

// To add a PDF: put it in /documents and set file: require('../documents/<name>.pdf')
export const documents: AppDocument[] = [
  { id: 'nbem', title: 'NBEM-2021 Model', description: 'NTPC Business Excellence Model', fileName: 'NBEM-2021 Model.pdf', file: null },
  { id: 'position-report', title: 'Singrauli Position Report', description: 'Station position report for the assessment', fileName: 'Singrauli Position Report.pdf', file: null },
  { id: 'shakti', title: 'Singrauli Shakti Doc', description: 'Singrauli Shakti document', fileName: 'Singrauli Shakti Doc.pdf', file: null },
];
