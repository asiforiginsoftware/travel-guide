// Service catalogue shared by the listing and detail pages.
const services = [
  {
    slug: 'umrah',     number: '01', title: 'Umrah Packages',
    description: 'Comfortable and guided Umrah journeys for all travelers.',
    duration: '9–12 days', image: '/umrah-package.jpg', imagePosition: '50% 50%', imageAlt: 'Pilgrims gathered around the Kaaba in Makkah', icon: 'kaaba',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Kaaba2.JPG',
    imageCredit: 'Aiman titi / Wikimedia Commons',
    imageLicense: 'CC BY-SA 3.0',
    imageLicenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    imageChange: 'Resized for display',
    features: ['Hotels in Makkah & Madinah', 'Full transportation', 'Guided ziyarah tours'],
    overview: 'Travel with confidence through every stage of Umrah. Our team handles accommodation, airport transfers, local transport, visa support, and guided visits to important sites.',
    includes: ['Visa and document assistance', '4 or 5-star hotel options', 'Makkah and Madinah transfers', 'Daily group guidance', 'Ziyarat in Makkah and Madinah', '24/7 on-ground support'],
    idealFor: 'Families, first-time pilgrims, and small groups seeking a calm, organized journey.',
  },
  {
    slug: 'hajj', number: '02', title: 'Hajj Programs',
    description: 'Structured and compliant Hajj programs with full support.',
    duration: '20–30 days', image: '/hajj-package.jpg', imagePosition: '50% 50%', imageAlt: 'Pilgrims performing tawaf around the Kaaba during Hajj', icon: 'calendar',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Pilgrims_begin_this_year%27s_Hajj_rituals_with_a_circumambulation_of_the_Kaaba_(2025)_(2).jpg',
    imageCredit: 'Saudi Press Agency / Wikimedia Commons',
    imageLicense: 'CC BY-SA 4.0',
    imageLicenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    imageChange: 'Resized for display',
    features: ['Tent arrangements (Mina–Arafah)', 'Experienced mutawwif', 'Full movement management'],
    overview: 'Our Hajj programs provide clear preparation, experienced leadership, and dependable movement management from arrival through the final rites.',
    includes: ['Pre-departure orientations', 'Licensed Hajj support team', 'Mina and Arafah arrangements', 'Accommodation and meals', 'Religious guidance', 'Complete movement coordination'],
    idealFor: 'Pilgrims who value structured schedules and an experienced group leader throughout Hajj.',
  },
  {
    slug: 'visa', number: '03', title: 'Visa & Documentation',
    description: 'Practical guidance for visa applications and travel documentation.',
    duration: 'Timing varies', image: '/visa-documents.svg', imagePosition: '50% 50%', imageAlt: 'Illustration of a passport and travel document with an approval mark', icon: 'file',
    features: ['Application guidance', 'Document verification', 'Family & senior assistance'],
    overview: 'Get step-by-step guidance with document checks and visa applications for individuals and families. Processing times and decisions are set by the relevant authorities.',
    includes: ['Visa eligibility check', 'Document review', 'Passport requirement guidance', 'Application preparation', 'Family application support', 'Status updates'],
    idealFor: 'Individuals and families who need accurate, timely documentation support.',
  },
];

export default services;
