export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  region: 'Mumbai' | 'Gujarat' | 'Pune' | 'Other Cities';
  productUsed: string;
  engineer?: string;
  photo: string;
  rating: number;
  highlight: string;
  quote: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Kiran Panchal',
    location: 'Vadodara, Gujarat',
    region: 'Gujarat',
    productUsed: 'MIZUQI Water Ionizer',
    photo: '/images/testimonials/customer-1.jpg',
    rating: 5,
    highlight: 'Installation & demo completed in 45 mins',
    quote:
      'This is a very good Water Ionizer in my opinion. The design is elegant and is fitted in my kitchen room. The water test is quite good and tastes like clean, refreshing drinking water. The services of MIZUQI were very good & installation with the demo is just superb. Callback within 2-3 mins, work done in 45 min. Happy & Satisfied!',
  },
  {
    id: 't-2',
    name: 'Divyakant Chawda',
    location: 'Malad, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer Jr.-5',
    engineer: 'Mr. Raj Bahadur',
    photo: '/images/testimonials/customer-2.jpg',
    rating: 5,
    highlight: 'Transparent communication & hygiene standards',
    quote:
      'Today my newly bought MIZUQI Water Ionizer Jr.-5 was installed by engineer Mr. Raj Bahadur. I am thoroughly impressed with the transparent communication, professional attitude, and hygiene standards set by MIZUQI. He explained all features, extended warranty, and safety standards. A big Thank You to Mr. Mukesh Amal.',
  },
  {
    id: 't-3',
    name: 'Shushma Natekar',
    location: 'Jogeshwari, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer',
    engineer: 'Mr. Rohit',
    photo: '/images/testimonials/customer-3.jpg',
    rating: 5,
    highlight: 'Patient, thorough product explanation',
    quote:
      'Mr. Rohit (Service Representative) has done a good job, he explained everything with patience. Highly satisfied with MIZUQI products and services.',
  },
  {
    id: 't-4',
    name: 'Akshay Kadam',
    location: 'Pune, Maharashtra',
    region: 'Pune',
    productUsed: 'MIZUQI Water Ionizer',
    engineer: 'Mr. Raj Bahadur',
    photo: '/images/testimonials/customer-4.jpeg',
    rating: 5,
    highlight: 'Ordering an additional unit for our office',
    quote:
      "We purchased a MIZUQI Water Ionizer, and engineer Mr. Raj Bahadur installed it at our premises. His service quality and professionalism were excellent—we are very happy with the installation and his service, and we have a requirement for an additional Water Ionizer in our office as well.",
  },
  {
    id: 't-5',
    name: 'Dharmesh Gohil',
    location: 'Kharghar, Raigad',
    region: 'Other Cities',
    productUsed: 'MIZUQI Water Ionizer Jr.-5',
    engineer: 'Mr. Mangesh',
    photo: '/images/testimonials/customer-5.jpg',
    rating: 5,
    highlight: 'Prompt Sunday installation support',
    quote:
      'We have purchased MIZUQI Water Ionizer Jr.-5. Sunday was a holiday, yet Mr. Mangesh visited and installed the equipment for our requirements. Very good approach and explained every part and procedure effectively. Highly satisfied with MIZUQI products and services.',
  },
  {
    id: 't-6',
    name: 'Mayur Prajapati',
    location: 'Ghatkopar, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer Jr.-5',
    engineer: 'Mr. Raj Bahadur',
    photo: '/images/testimonials/customer-6.jpg',
    rating: 5,
    highlight: 'Supportive & seamless home installation',
    quote:
      'Recently I purchased a MIZUQI Water Ionizer Jr.-5. I am totally satisfied with the product and the way the installation happened was very good. I would like to thank Mr. Raj Bahadur who came for the installation—he was very supportive. Thank you MIZUQI!',
  },
  {
    id: 't-7',
    name: 'Sandeep Urane',
    location: 'Kandivali, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer',
    engineer: 'Mr. Indresh',
    photo: '/images/testimonials/customer-7.jpg',
    rating: 5,
    highlight: 'Professional installation & live demo',
    quote:
      'I got my MIZUQI Water Ionizer installed today. Mr. Indresh did the installation very professionally and I was highly satisfied with the installation and demo. Thanks for your support.',
  },
  {
    id: 't-8',
    name: 'Mandit Singh',
    location: 'Malad, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer',
    engineer: 'Mr. Raj Bahadur',
    photo: '/images/testimonials/customer-8.jpg',
    rating: 5,
    highlight: 'Detailed walkthrough of filters & operation',
    quote:
      'I am really very happy—I have never gone through this type of detailed installation before. Mr. Raj Bahadur was very friendly and explained in detail about the product and how the filters function.',
  },
  {
    id: 't-9',
    name: 'Gajanand Tatkare',
    location: 'Kandivali, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer',
    engineer: 'Mr. Rohit',
    photo: '/images/testimonials/customer-9.jpg',
    rating: 5,
    highlight: 'Clean & reliable installation',
    quote:
      'Rohit has done a great job in installing the Ionizer. Very happy with the service!',
  },
  {
    id: 't-10',
    name: 'Jayesh Jain',
    location: 'Malad, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer MW-501',
    engineer: 'Mr. Raj Bahadur',
    photo: '/images/testimonials/customer-10.jpg',
    rating: 5,
    highlight: 'Compact design & zero motor noise',
    quote:
      'Wanted to share feedback regarding MIZUQI Water Ionizer MW-501 just installed at my home. Raj Bahadur did an excellent job—very professional, friendly, and cooperative. The design is excellent, compact, and there is absolutely no motor noise.',
  },
  {
    id: 't-11',
    name: 'Nikhil Divekar',
    location: 'Kandivali, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer',
    engineer: 'Mr. Raj Bahadur',
    photo: '/images/testimonials/customer-11.jpg',
    rating: 5,
    highlight: 'Same-day appointment with full hygiene gear',
    quote:
      'Delivery was prompt and the engineer called the same day. Raj Bahadur arrived right on time wearing gloves, head, and leg covers before entering the house. From unpacking, drilling, and fitting to live testing, it was the cleanest, most professional service I have ever received. Already recommended to my colleagues!',
  },
  {
    id: 't-12',
    name: 'Shreya G. Masoorkar',
    location: 'Lower Parel, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer',
    engineer: 'Mr. Rohit',
    photo: '/images/testimonials/customer-12.jpg',
    rating: 5,
    highlight: 'Clear explanation & courteous service',
    quote:
      'I am so pleased with the installation. The technician Mr. Rohit is so nice and explained everything about the Water Ionizer in detail.',
  },
  {
    id: 't-13',
    name: 'Sanjay Parmar',
    location: 'Borivali, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer',
    engineer: 'Mr. Brijesh',
    photo: '/images/testimonials/customer-13.jpg',
    rating: 5,
    highlight: 'Great demo & customer care',
    quote:
      'Nice customer service. Keep it up! Mr. Brijesh did a very good demo and installation.',
  },
  {
    id: 't-14',
    name: 'Vicky Variya',
    location: 'Bengaluru, Karnataka',
    region: 'Other Cities',
    productUsed: 'MIZUQI Water Ionizer Jr.-5',
    engineer: 'Mr. Raj Bahadur',
    photo: '/images/testimonials/customer-14.jpg',
    rating: 5,
    highlight: 'Travelled from Mumbai & maintained spotless kitchen',
    quote:
      'I am fully satisfied by the service of Mr. Raj Bahadur for my MIZUQI Water Ionizer Jr.-5. He came all the way from Mumbai, maintained complete cleanliness in the kitchen, resolved a fitting issue on the spot, and explained every product detail patiently. Highly satisfied with MIZUQI!',
  },
  {
    id: 't-15',
    name: 'Balchandra Bhalerao',
    location: 'Kandivali, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer',
    photo: '/images/testimonials/customer-15.jpg',
    rating: 5,
    highlight: 'Excellent service & product quality',
    quote:
      'MIZUQI service is excellent, expecting the same service going forward. Highly satisfied with MIZUQI products and services.',
  },
  {
    id: 't-16',
    name: 'Preeti Chauhan',
    location: 'Mira Road, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer',
    engineer: 'Mr. Rohit',
    photo: '/images/testimonials/customer-16.jpg',
    rating: 5,
    highlight: 'Cooperative & accurate product guidance',
    quote:
      'Excellent service was given by Rohit—very cooperative and patiently gave us all the correct information. We are well satisfied with his installation.',
  },
  {
    id: 't-17',
    name: 'Vishal Patel',
    location: 'Malad, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer',
    engineer: 'Mr. Indresh',
    photo: '/images/testimonials/customer-17.jpg',
    rating: 5,
    highlight: 'Smooth fitting & usage walkthrough',
    quote:
      'Indresh was good at fitting the ionizer and explaining how to use the Water Ionizer. Installation was done successfully. Thanks for the good service.',
  },
  {
    id: 't-18',
    name: 'Suchit Shinde',
    location: 'Jogeshwari, Mumbai',
    region: 'Mumbai',
    productUsed: 'MIZUQI Water Ionizer',
    engineer: 'Mr. Raj Bahadur',
    photo: '/images/testimonials/customer-18.jpg',
    rating: 5,
    highlight: "Clear Do's & Don'ts post-installation",
    quote:
      "I bought a MIZUQI Water Ionizer and was very happy with service engineer Mr. Raj Bahadur. He explained the process and Do's & Don'ts in detail post-installation. Pleased with the team and will definitely refer MIZUQI to friends and colleagues.",
  },
  {
    id: 't-19',
    name: 'Harikrishna Sondagar',
    location: 'Surat, Gujarat',
    region: 'Gujarat',
    productUsed: 'MIZUQI Water Ionizer',
    engineer: 'Mr. Raj Bahadur',
    photo: '/images/testimonials/customer-19.jpg',
    rating: 5,
    highlight: 'Superlative skills & strict hygiene during setup',
    quote:
      'Very pleased with the pure professional and awesome service by Raj Bahadur in Surat. He listened patiently, explained every feature, button, and usage direction, and ensured strict hygiene throughout the entire installation. Happy & Satisfied!',
  },
];
