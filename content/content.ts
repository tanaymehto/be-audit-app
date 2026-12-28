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
/** `extensions` are short internal numbers, shown as text because a mobile phone can't dial them. */
export type Contact = { name: string; role?: string; phones: string[]; extensions?: string[] };
export type ContactGroup = { title: string; contacts: Contact[] };
export type Section = { heading: string; body: string };
/** `mapId` is the Google Maps place ID, so the link opens that exact pin. Without it the link is a search for `mapQuery`. */
export type Place = { name: string; description?: string; photo: number; mapQuery: string; mapId?: string };

export const welcome = {
  name: 'Evani Prabhakara Rao',
  designation: 'ED & HOP (Singrauli)',
  photo: require('../assets/welcome/head.jpg') as number,
  greeting: 'Dear BE Assessment Team,',
  // Text between ** marks is shown in bold.
  paragraphs: [
    'It gives me immense pleasure to welcome you and the entire Peer Assessment Team to NTPC Singrauli for the **Business Excellence Assessment 2025–26.**',
    'Guided by our motto, **“Singrauli Shines Excellence Defines”**, we continuously strive for excellence through innovation, operational performance, sustainability and stakeholder engagement.',
    'We consider this assessment a valuable opportunity for introspection and learning. Your experience, objective evaluation and constructive insights will help us identify areas for improvement and further strengthen our Business Excellence journey.',
    'We look forward to meaningful interactions during your visit and hope your stay at Singrauli will be both professionally enriching and personally pleasant.',
    'It is our privilege to host you, and we sincerely appreciate your valuable time and contribution.',
  ],
  highlight: 'Together, let us learn, evolve and set new benchmarks of excellence.',
  closing: 'Wishing you and the entire team a productive and memorable visit to NTPC Singrauli.',
  signOff: 'Warm regards,',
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
export const contactGroups: ContactGroup[] = [
  {
    title: 'Station Leadership',
    contacts: [
      { name: 'E. Prabhakara Rao', role: 'ED (Head of Project)', phones: ['9650990168'] },
      { name: 'Rasmiranjan Mohanty', role: 'GM (Project)', phones: ['9437049116'] },
      { name: 'Agam Prakash Tiwari', role: 'GM (O&M)', phones: ['9650996227'] },
      { name: 'Avaneesh Kumar Singh', role: 'GM (TS)', phones: ['9650993433'] },
      { name: 'Anjan Pal', role: 'GM (Opn & FM)', phones: ['9650993022'] },
      { name: 'Soumitra Ghosh', role: 'GM (Maint & Adm)', phones: ['6290444386'] },
      { name: 'Dr Vertika Kulshrestha', role: 'CMO', phones: ['8004948976'] },
      { name: 'Pranav Verma', role: 'HOHR', phones: ['9431005999'] },
    ],
  },
  {
    title: 'BE Coordinators',
    contacts: [
      { name: 'Anjana Bhardwaj', role: 'DGM (Chemistry)', phones: ['9406712727'] },
      { name: 'Khushboo Yadav', role: 'Chemistry', phones: ['9711479606'] },
      { name: 'Atul Kumar Tiwari', role: 'Chemistry', phones: ['9806330987', '6261804986'] },
    ],
  },
  {
    title: 'Shadow Officers',
    contacts: [
      { name: 'Ashish Mehto', role: 'DGM (P&S)', phones: ['9424141722'] },
      { name: 'Prashant Mishra', role: 'DGM (AHD)', phones: ['9650025046'] },
      { name: 'Rahul Prasad', role: 'DGM (HR)', phones: ['9434097892'] },
      { name: 'Vikram Pratap', role: 'DGM (C&M)', phones: ['9471001348'] },
      { name: 'Chetan Shukla', role: 'Sr. Asst. Eng. (MGR)', phones: ['7588691244'] },
    ],
  },
  {
    title: 'Other Important Numbers',
    contacts: [
      { name: 'IT Support', phones: ['8417931403'] },
      { name: 'Hospital Emergency', phones: ['7521001704'] },
      { name: 'Fire Station', phones: ['8188054605'], extensions: ['6101', '6666', '7555', '6794'] },
      { name: 'Ambulance (Plant)', phones: ['7521001702'], extensions: ['6102', '6852'] },
      { name: 'Ambulance (Township)', phones: ['7521001703'], extensions: ['6800', '7800'] },
      { name: 'Safety Control Room', phones: [], extensions: ['6103'] },
      { name: 'Shift In-Charge / Control Room', phones: ['9696953340', '8188040102'], extensions: ['6099', '6009', '6660'] },
    ],
  },
];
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
  { name: "Ram Mandir, Ayodhya", photo: require('../assets/places/ram.jpg'), mapQuery: "Shree Ram Janmabhoomi Temple, Ayodhya", mapId: "ChIJv_B5MM0HmjkR3Kk7siPoiVU" },
];
// Facts come from the BE Position Report 2025-26 (PDF pages 4 and 8).
export const about = {
  title: 'About NTPC Singrauli',
  subtitle: 'Mother Plant of NTPC',
  sections: [
    {
      heading: 'Our Location',
      body: 'Located at Shaktinagar, Sonbhadra (Uttar Pradesh), NTPC Singrauli stands in India’s energy-rich Singrauli region, approximately 230 km from Varanasi. With coal sourced from neighbouring NCL mines and water from Govind Ballabh Pant Sagar (Rihand Reservoir), the station benefits from a strategically important location.',
    },
    {
      heading: 'Our Proud Legacy',
      body: 'On 13 February 1982, NTPC’s first generating unit began its journey at Singrauli, marking a historic milestone in India’s power sector. As NTPC’s first power station, Singrauli laid the foundation for an organisation that would grow into one of India’s leading power producers.',
    },
    {
      heading: 'Powering Tomorrow',
      body: 'With 2,000 MW of installed capacity, NTPC Singrauli continues to demonstrate the strength of its legacy through operational excellence, disciplined maintenance and continuous modernisation. Building on over four decades of experience, the station is preparing for its next chapter with the addition of 2 × 800 MW units under Stage III.',
    },
  ],
  tagline: 'Singrauli Shines Excellence Defines',
};

export type DocumentId = 'nbem' | 'position-report' | 'shakti';
export type AppDocument = { id: DocumentId; title: string; description: string; fileName: string; file: number | null };

// To add a PDF: put it in /documents and set file: require('../documents/<name>.pdf')
export const documents: AppDocument[] = [
  { id: 'nbem', title: 'NBEM-2021 Model', description: 'NTPC Business Excellence Model 2021', fileName: 'NBEM-2021 Model.pdf', file: require('../documents/nbem-2021.pdf') },
  { id: 'position-report', title: 'Singrauli Position Report', description: 'Station position report for the assessment', fileName: 'Singrauli Position Report.pdf', file: require('../documents/position-report.pdf') },
  { id: 'shakti', title: 'Singrauli Shakti Doc', description: 'Companion reference to the Position Report, FY 2025-26', fileName: 'Singrauli Shakti Doc.pdf', file: require('../documents/shakti.pdf') },
];
