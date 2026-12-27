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

export type Person = { name: string; role: string; photo: number };
export type Contact = { name: string; role?: string; phone: string };
export type Section = { heading: string; body: string };
/** `mapId` is the Google Maps place ID, so the link opens that exact pin. Without it the link is a search for `mapQuery`. */
export type Place = { name: string; description?: string; photo: number; mapQuery: string; mapId?: string };

export const welcome: { name: string; designation: string; paragraphs: string[] } = {
  name: '',
  designation: 'Business Unit Head, NTPC Singrauli',
  paragraphs: [],
};

/** The first two are shown large; everyone after them shares one row. */
export const team: Person[] = [
  { name: 'Mr. Purshotam Mujumdar', role: 'Quality Champion', photo: require('../assets/team/mujumdar.jpg') },
  { name: 'Mr. J C Narayanappa', role: 'Senior Assessor', photo: require('../assets/team/narayanappa.jpg') },
  { name: 'Mr. Lingam Venkat Reddy', role: 'Assessor', photo: require('../assets/team/reddy.jpg') },
  { name: 'Mr. Gaurav Kumar', role: 'Assessor', photo: require('../assets/team/kumar.jpg') },
  { name: 'Mr. Amar Kumar Prasad', role: 'Assessor', photo: require('../assets/team/prasad.jpg') },
  { name: 'Mr. Shailendra Bhardwaj', role: 'Assessor', photo: require('../assets/team/bhardwaj.jpg') },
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
export const places: Place[] = [
  { name: "Jwalamukhi Temple", description: "Revered spiritual destination for peace and divine blessings", photo: require('../assets/places/jwalamukhi.jpg'), mapQuery: "Jwalamukhi Temple, Shaktinagar", mapId: "ChIJSQU5a00wjzkRZI0rh-Idy5E" },
  { name: "Mada Caves", description: "A historical treasure with ancient rock-cut caves", photo: require('../assets/places/mada.jpg'), mapQuery: "Caves of Mada, Singrauli", mapId: "ChIJefzSeB61iDkRj-sjyfRZCLs" },
  { name: "Mudwani Dam", description: "A scenic eco-park and picnic spot amidst nature", photo: require('../assets/places/mudwani.jpg'), mapQuery: "Mudwani Dam Eco Park, Jayant", mapId: "ChIJsdi8NeAxjzkRSj3FASi9IKw" },
  { name: "Rihand Dam", description: "An engineering marvel with breathtaking views", photo: require('../assets/places/rihand.jpg'), mapQuery: "Rihand Dam, Pipari", mapId: "ChIJL7ttEzzajjkRoBaDut_GJZ4" },
  { name: "Rakasganda Waterfall", description: "A refreshing retreat in nature's lap", photo: require('../assets/places/rakasganda.jpg'), mapQuery: "Rakasganda Waterfall, Chhattisgarh", mapId: "ChIJTRDwOgfSiDkRdZT5N_5wuso" },
  { name: "Rose Garden", description: "A vibrant garden to relax and rejuvenate", photo: require('../assets/places/rose.jpg'), mapQuery: "Rose Garden, Jayant, Singrauli", mapId: "ChIJSXONI9EwjzkRw2YS7713lE4" },
  { name: "Vindhyachal Lake Park", description: "A serene waterfront for leisure and recreation", photo: require('../assets/places/vindhyachal.jpg'), mapQuery: "Lake Park NTPC Vindhyanagar", mapId: "ChIJxZy9BDQxjzkRjiR7hiGzlzA" },
  { name: "Buddha Park", description: "A tranquil place for peace and positivity", photo: require('../assets/places/buddha.jpg'), mapQuery: "Buddha temple, Sasan power plant, Singrauli", mapId: "ChIJYzOeWQDLiDkRPfOrVNJxvgc" },
];

export const excursions: Place[] = [
  { name: "Shri Kashi Vishwanath Temple, Varanasi", photo: require('../assets/places/kashi.jpg'), mapQuery: "Shri Kashi Vishwanath Temple, Varanasi", mapId: "ChIJFwuU7iEujjkRE3v7zU8OYEg" },
  { name: "Ram Mandir, Lucknow", photo: require('../assets/places/ram.jpg'), mapQuery: "Ram Mandir, Lucknow" },
];
export const about: Section[] = [];

export type DocumentId = 'nbem' | 'position-report' | 'shakti';
export type AppDocument = { id: DocumentId; title: string; description: string; fileName: string; file: number | null };

// To add a PDF: put it in /documents and set file: require('../documents/<name>.pdf')
export const documents: AppDocument[] = [
  { id: 'nbem', title: 'NBEM-2021 Model', description: 'NTPC Business Excellence Model 2021', fileName: 'NBEM-2021 Model.pdf', file: require('../documents/nbem-2021.pdf') },
  { id: 'position-report', title: 'Singrauli Position Report', description: 'Station position report for the assessment', fileName: 'Singrauli Position Report.pdf', file: require('../documents/position-report.pdf') },
  { id: 'shakti', title: 'Singrauli Shakti Doc', description: 'Singrauli Shakti document', fileName: 'Singrauli Shakti Doc.pdf', file: null },
];
