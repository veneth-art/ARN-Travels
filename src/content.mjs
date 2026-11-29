/**
 * Single source of truth for every business fact on the site.
 * Edit this file, then run `npm run build`.
 * Source of each fact is recorded in docs/CONTENT-GAPS.md.
 */

export const business = {
  name: 'ARN Travels',
  url: 'https://www.arntravels.com',
  notice: 'Online booking available.',
  tagline: 'Spend your time with family with ARN Travels and make the trip a memorable one.',
  hours: {
    label: 'Open 24 hours',
    days: 'Monday to Sunday',
    /** Machine-readable copy of the same hours, for search engines. Keep both in step. */
    schema: { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' },
  },
  email: 'arntravelsho@gmail.com',
  address: {
    street: 'Teppam East Bazaar',
    city: 'Virudhunagar',
    postalCode: '626001',
    region: 'Tamil Nadu',
  },
  phones: [
    { label: 'Mobile', display: '+91 88832 99000', tel: '+918883299000' },
    { label: 'Landline', display: '04562 22 66 00', tel: '+914562226600' },
  ],
  customerCare: { label: 'Customer care', display: '+91 99629 91166', tel: '+919962991166' },
  /** CONFIRM BEFORE LAUNCH: assumes the main mobile number receives WhatsApp messages. */
  whatsappNumber: '918883299000',
  mapUrl: 'https://maps.app.goo.gl/T99MnHtFSQhGwemg6',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3934.114337065762!2d77.95177611427954!3d9.58541188266631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b012d6d17e6096d%3A0xe0f608df2b700e51!2sARN%20TRAVELS!5e0!3m2!1sen!2sin!4v1644673951545!5m2!1sen!2sin',
  social: [
    { name: 'WhatsApp channel', icon: 'whatsapp-logo', url: 'https://whatsapp.com/channel/0029VaBtiN9LtOj7IE0geH3A' },
    { name: 'Instagram', icon: 'instagram-logo', url: 'https://www.instagram.com/arntravelsho/' },
    { name: 'Facebook', icon: 'facebook-logo', url: 'https://www.facebook.com/share/1Ch3d1YQKD/' },
  ],
  /**
   * Optional. Set to an HTTPS endpoint that accepts a JSON POST to receive
   * enquiries directly. Left empty, the form hands off to WhatsApp or email.
   */
  formEndpoint: '',
};

/**
 * `rate` is intentionally null: no verified price exists yet.
 * To publish one, use for example: rate: { amount: '₹00', unit: 'per km', note: '' }
 */
export const vehicles = [
  { id: 'etios', name: 'Toyota Etios', icon: 'car-profile', seats: 4, ac: true, group: '1 to 4', rate: null },
  { id: 'innova', name: 'Toyota Innova', icon: 'car-profile', seats: 7, ac: true, group: '5 to 7', rate: null },
  { id: 'tempo', name: 'Tempo Traveller', icon: 'van', seats: 12, ac: true, group: '8 to 12', rate: null },
  { id: 'tourister', name: 'King Tourister', icon: 'bus', seats: 23, ac: true, group: '13 to 23', rate: null },
];

/** `ask` is booking guidance (what to send us), not a claim about what a package includes. */
export const services = [
  { id: 'tour', name: 'Tour packages', icon: 'compass', rate: null, ask: 'Send us the places, your dates and the group size.' },
  { id: 'day', name: 'Day packages', icon: 'sun-horizon', rate: null, ask: 'Send us the date, pickup point and places for the day.' },
  { id: 'family', name: 'Family combo packages', icon: 'users-three', rate: null, ask: 'Tell us who is travelling, including children and elders.' },
  { id: 'historical', name: 'Historical place packages', icon: 'bank', rate: null, ask: 'List the places you want to see and your travel dates.' },
  { id: 'education', name: 'Education tour planners', icon: 'graduation-cap', rate: null, ask: 'Share the number of students and staff, and the dates.' },
  { id: 'business', name: 'Business trip packages', icon: 'briefcase', rate: null, ask: 'Share the schedule, pickup points and number of travellers.' },
  { id: 'airport', name: 'Airport packages', icon: 'airplane-tilt', rate: null, ask: 'Send the flight time, pickup point and luggage count.' },
];

export const reasons = [
  { title: 'Experienced drivers', icon: 'steering-wheel', text: 'We have an experienced driver with twenty years of experience on the line.' },
  { title: 'Affordable price', icon: 'wallet', text: 'ARN Travels provides services for everyone to enjoy their experience at an affordable price.' },
  { title: '24/7 support', icon: 'headset', text: 'ARN Travels provides 24/7 support.' },
];

export const about = {
  intro: [
    'ARN Travels is a premium car and coach rental company.',
    'We have more than 10 years of experience in car and coach rental.',
  ],
  destination:
    'ARN is located in Virudhunagar. We offer entire destination management for both domestic and foreign guests.',
  journeys: [
    'Our trips and travels are meant to provide an insight into India’s culture and history.',
    'An exclusive tour for you to visit the places of your choice on your timetable.',
    'Each location has a pleasant experience to offer that we would like you to discover.',
  ],
  cars: 'We have premium luxury cars and coaches for sophisticated travel to anywhere.',
};

/** Customer words are kept exactly as published on the current site. */
export const testimonials = [
  {
    name: 'Renuka Devi',
    quote:
      'Safe driving which made us feel travelling with a family member’s driving. We have decided to opt for ARN travels for all our outings. Happy with the best service rendered by them. Trusted travels. Thumbs up!',
  },
  { name: 'Regina Arun', quote: 'I use 4months before it’s a good experience for me. Time keeping is best. Comfortable journey.' },
  { name: 'Regan Vinnarasi', quote: 'Everything is awesome... Good Service and Good quality works' },
];
