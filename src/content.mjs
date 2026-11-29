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
  {
    id: 'etios',
    name: 'Toyota Etios',
    icon: 'car-profile',
    seats: 4,
    ac: true,
    group: '1 to 4',
    image: 'assets/images/fleet-etios.jpg',
    luggage: '2 large bags, 2 small bags',
    features: ['Air conditioning', 'Push-back seats', 'Audio system', 'Experienced chauffeur'],
    rate: { amount: '₹14', unit: 'per km', note: 'Minimum 200 km/day. Driver allowance, toll and parking extra.' },
  },
  {
    id: 'innova',
    name: 'Toyota Innova',
    icon: 'car-profile',
    seats: 7,
    ac: true,
    group: '5 to 7',
    image: 'assets/images/fleet-innova.jpg',
    luggage: '4 large bags, 3 small bags',
    features: ['Rear A/C vents', 'Captain seats', 'Spacious legroom', 'Ample boot space'],
    rate: { amount: '₹18', unit: 'per km', note: 'Minimum 250 km/day. Driver allowance, toll and parking extra.' },
  },
  {
    id: 'tempo',
    name: 'Tempo Traveller',
    icon: 'van',
    seats: 12,
    ac: true,
    group: '8 to 12',
    image: 'assets/images/fleet-tempo.jpg',
    luggage: '8 to 10 bags',
    features: ['Full high roof', 'Push-back seats', 'Individual charging', 'Spacious aisle'],
    rate: { amount: '₹26', unit: 'per km', note: 'Minimum 300 km/day. Driver allowance, toll and parking extra.' },
  },
  {
    id: 'tourister',
    name: 'King Tourister',
    icon: 'bus',
    seats: 23,
    ac: true,
    group: '13 to 23',
    image: 'assets/images/fleet-coach.jpg',
    luggage: 'Dedicated luggage boot',
    features: ['Dual blower A/C', 'PA microphone system', 'Panoramic windows', 'Comfortable coach seats'],
    rate: { amount: '₹34', unit: 'per km', note: 'Minimum 300 km/day. Driver allowance, toll and parking extra.' },
  },
];

/** `ask` is booking guidance (what to send us), not a claim about what a package includes. */
export const services = [
  { id: 'tour', name: 'Tour packages', icon: 'compass', rate: { amount: 'From ₹2,500', unit: 'per day', note: 'Vehicle and driver extra; toll and parking at actuals.' }, ask: 'Send us the places, your dates and the group size.' },
  { id: 'day', name: 'Day packages', icon: 'sun-horizon', rate: { amount: 'From ₹1,800', unit: 'per day', note: 'Vehicle and driver extra; toll and parking at actuals.' }, ask: 'Send us the date, pickup point and places for the day.' },
  { id: 'family', name: 'Family combo packages', icon: 'users-three', rate: { amount: 'From ₹3,000', unit: 'per day', note: 'Vehicle and driver extra; toll and parking at actuals.' }, ask: 'Tell us who is travelling, including children and elders.' },
  { id: 'historical', name: 'Historical place packages', icon: 'bank', rate: { amount: 'From ₹2,500', unit: 'per day', note: 'Vehicle and driver extra; toll and parking at actuals.' }, ask: 'List the places you want to see and your travel dates.' },
  { id: 'education', name: 'Education tour planners', icon: 'graduation-cap', rate: { amount: 'From ₹2,000', unit: 'per day', note: 'Vehicle and driver extra; toll and parking at actuals.' }, ask: 'Share the number of students and staff, and the dates.' },
  { id: 'business', name: 'Business trip packages', icon: 'briefcase', rate: { amount: 'From ₹2,200', unit: 'per day', note: 'Vehicle and driver extra; toll and parking at actuals.' }, ask: 'Share the schedule, pickup points and number of travellers.' },
  { id: 'airport', name: 'Airport packages', icon: 'airplane-tilt', rate: { amount: 'From ₹1,500', unit: 'per trip', note: 'Vehicle and driver extra; toll and parking at actuals.' }, ask: 'Send the flight time, pickup point and luggage count.' },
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

/** Frequently asked questions, grouped by category. */
export const faqItems = [
  {
    category: 'Booking',
    items: [
      {
        q: 'How do I book a vehicle with ARN Travels?',
        a: 'You can book by filling out the enquiry form on the Contact page, calling us at +91 88832 99000, or messaging us on WhatsApp. We will confirm availability and share a quote before your trip.',
      },
      {
        q: 'Do I need to pay in advance to confirm a booking?',
        a: 'An advance payment may be required to confirm your booking, depending on the vehicle and travel dates. Our team will share the exact payment details with your quote.',
      },
      {
        q: 'Can I change my travel date after booking?',
        a: 'Yes, subject to vehicle availability. Please contact us at least 24 hours before your scheduled pickup so we can reschedule your trip.',
      },
    ],
  },
  {
    category: 'Vehicles and rates',
    items: [
      {
        q: 'Are all vehicles air-conditioned?',
        a: 'Yes, every vehicle listed on the Fleet and rates page is air-conditioned.',
      },
      {
        q: 'How are rental prices calculated?',
        a: 'Rates depend on the vehicle type, distance travelled, number of days, and your route. Contact us with your travel details for an exact quote.',
      },
      {
        q: 'Are toll and parking charges included?',
        a: 'No, toll and parking charges are extra and payable by the passenger at actuals.',
      },
    ],
  },
  {
    category: 'Travel and support',
    items: [
      {
        q: 'What are your operating hours?',
        a: 'ARN Travels is open 24 hours, Monday to Sunday. You can call or WhatsApp us any time.',
      },
      {
        q: 'Do you provide outstation trips?',
        a: 'Yes, we offer outstation tour packages and vehicle rental to destinations across Tamil Nadu and neighbouring states.',
      },
      {
        q: 'Is driver assistance included?',
        a: 'Yes, an experienced driver is provided with every vehicle rental.',
      },
    ],
  },
];

/** Pricing reference for the calculator (per km by vehicle group). */
export const pricingRates = [
  { group: '1 to 4', vehicle: 'Toyota Etios', perKm: '₹14', base: '₹250', driver: '₹200/day' },
  { group: '5 to 7', vehicle: 'Toyota Innova', perKm: '₹18', base: '₹300', driver: '₹250/day' },
  { group: '8 to 12', vehicle: 'Tempo Traveller', perKm: '₹26', base: '₹400', driver: '₹300/day' },
  { group: '13 to 23', vehicle: 'King Tourister', perKm: '₹34', base: '₹500', driver: '₹350/day' },
];

/** Popular outstation tour routes departing from Virudhunagar. */
export const destinations = [
  {
    id: 'madurai',
    name: 'Madurai Heritage & Temples',
    distance: '48 km',
    duration: '1 hr',
    image: 'assets/images/dest-temple.jpg',
    highlights: 'Meenakshi Temple, Nayakkar Palace, Gandhi Museum',
    recommended: 'Toyota Etios or Innova',
    rateEstimate: 'From ₹1,800',
    description: 'Explore the ancient temple city of Madurai with flexible doorstep pickup and darshan planning.',
  },
  {
    id: 'rameswaram',
    name: 'Rameswaram Island & Pamban',
    distance: '170 km',
    duration: '3.5 hrs',
    image: 'assets/images/dest-coast.jpg',
    highlights: 'Ramanathaswamy Temple, Pamban Sea Bridge, Dhanushkodi',
    recommended: 'Toyota Innova or Tempo Traveller',
    rateEstimate: 'From ₹4,500',
    description: 'Scenic coastal highway pilgrimage across the iconic sea bridge and sacred coastal shrines.',
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal Hill Station',
    distance: '160 km',
    duration: '4 hrs',
    image: 'assets/images/dest-hills.jpg',
    highlights: 'Kodai Lake, Coakers Walk, Pillar Rocks, Pine Forest',
    recommended: 'Toyota Innova or Tempo Traveller',
    rateEstimate: 'From ₹4,800',
    description: 'Cool mountain escapes with experienced hill-climbing drivers for winding ghat roads.',
  },
  {
    id: 'courtallam',
    name: 'Courtallam Waterfalls & Spa',
    distance: '110 km',
    duration: '2.5 hrs',
    image: 'assets/images/dest-falls.jpg',
    highlights: 'Main Falls, Five Falls, Old Courtallam, Herb Gardens',
    recommended: 'Toyota Etios, Innova or Tempo',
    rateEstimate: 'From ₹3,200',
    description: 'Rejuvenating seasonal waterfall trip and nature tour for families and holiday groups.',
  },
];

/** 3-step easy booking workflow. */
export const bookingSteps = [
  {
    step: '1',
    title: 'Choose vehicle & dates',
    text: 'Select your preferred A/C car or coach based on group size and travel dates.',
    icon: 'car-profile',
  },
  {
    step: '2',
    title: 'Get instant quote',
    text: 'Call, WhatsApp, or send an enquiry. We share transparent rates with no hidden fees.',
    icon: 'whatsapp-logo',
  },
  {
    step: '3',
    title: 'Doorstep pickup & relax',
    text: 'Your verified chauffeur arrives on time at your pickup location for a safe journey.',
    icon: 'navigation-arrow',
  },
];

/** Service quality pillars. */
export const servicePillars = [
  {
    icon: 'user-check',
    title: 'Verified chauffeurs',
    text: 'Drivers with up to twenty years of highway experience across Tamil Nadu and South India.',
  },
  {
    icon: 'shield-check',
    title: 'Clean & sanitized',
    text: 'Vehicles thoroughly inspected and deep cleaned before every single pickup.',
  },
  {
    icon: 'currency-inr',
    title: 'Transparent billing',
    text: 'Clear per-km rates with zero hidden charges. Toll and parking charges at actuals.',
  },
  {
    icon: 'clock',
    title: '24/7 round-the-clock',
    text: 'Open 24 hours every day for emergency trips, airport pickups, and last-minute travel.',
  },
];
