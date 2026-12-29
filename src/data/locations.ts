import { homeServices } from "./homeServices";

/** Full service list shared by every location (same catalog as home page) */
export const allLocationServices = homeServices.map((service) => service.title);

export interface LocationData {
  id: string;
  name: string;
  displayName: string;
  state: string;
  isMain: boolean;
  phone: string;
  email: string;
  address: string;
  description: string;
  services: string[];
  rating: number;
  reviews: number;
  image: string;
  icon: string;
  color: string;
  desc: string;
  structuredData: {
    name: string;
    description: string;
    url: string;
    telephone: string;
    email: string;
    address: {
      streetAddress: string;
      addressLocality: string;
      postalCode: string;
      addressRegion: string;
      addressCountry: string;
    };
  };
  clientReviews: Array<{
    name: string;
    rating: number;
    review: string;
    location: string;
    photo: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export const locationsData: LocationData[] = [
  {
    id: "lucknow",
    name: "Lucknow",
    displayName: "Lucknow",
    state: "Uttar Pradesh",
    isMain: true,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "C-04, Gayatri Nagar, Indira Nagar, Lucknow-226016",
    description:
      "Professional nursing care services in Lucknow. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Lucknow.",
    services: allLocationServices,
    rating: 4.8,
    reviews: 150,
    image:
      "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "Landmark",
    color: "from-blue-500 to-cyan-500",
    desc: "City of Nawabs",
    structuredData: {
      name: "Medizone Nursing Services - Lucknow",
      description:
        "Professional nursing care services in Lucknow. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Lucknow.",
      url: "https://medizonenursingservices.com/locations/lucknow",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "C-04, Gayatri Nagar, Indira Nagar",
        addressLocality: "Lucknow",
        postalCode: "226016",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Sumit Singh",
        rating: 5,
        review:
          "Medizone Nursing Services provided excellent Male Nursing Services for my grandfather in Lucknow. Their staff was professional, caring, and very patient with all his needs. Highly recommended for nursing care in Lucknow.",
        location: "Lucknow",
        photo:
          "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Amrita Srivastava",
        rating: 5,
        review:
          "For anyone needing Home Nursing Services in Lucknow, Medizone Nursing Services is the best choice. Their team was incredibly supportive and made a real difference in our lives. Professional and caring staff.",
        location: "Lucknow",
        photo:
          "https://images.pexels.com/photos/4173210/pexels-photo-4173210.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone Nursing provide 24/7 nursing care in Lucknow?",
        answer:
          "Yes, Medizone Nursing offers 24/7 nursing care services in Lucknow to cater to patients who require continuous medical attention.",
      },
      {
        question:
          "Can Medizone Nursing nurses administer medications and injections at home in Lucknow?",
        answer:
          "Yes, Medizone Nursing's qualified nurses can administer medications, injections, and IV treatments as prescribed by your doctor in Lucknow.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "gorakhpur",
    name: "Gorakhpur",
    displayName: "Gorakhpur",
    state: "Uttar Pradesh",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Janpriya Vihar Colony, North Humayunpur, Gorakhpur - 273015",
    description:
      "Professional nursing care services in Gorakhpur. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Gorakhpur.",
    services: allLocationServices,
    rating: 4.7,
    reviews: 120,
    image:
      "https://images.pexels.com/photos/4173210/pexels-photo-4173210.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "Mountain",
    color: "from-green-500 to-emerald-500",
    desc: "Gateway to Nepal",
    structuredData: {
      name: "Medizone Nursing Services - Gorakhpur",
      description:
        "Professional nursing care services in Gorakhpur. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Gorakhpur.",
      url: "https://medizonenursingservices.com/locations/gorakhpur",
      telephone: "+918739077780, +919580594899",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Janpriya Vihar Colony, North Humayunpur",
        addressLocality: "Gorakhpur",
        postalCode: "273015",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Karan Goel",
        rating: 5,
        review:
          "Their service is very good, I had hired a female caretaker from Medizone Nursing Services in Gorakhpur. My mother's condition was very critical. Their female caretaker was excellent.",
        location: "Gorakhpur",
        photo:
          "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide 24/7 nursing care in Gorakhpur?",
        answer:
          "Yes, Medizone offers 24/7 nursing care services in Gorakhpur to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "kanpur",
    name: "Kanpur",
    displayName: "Kanpur",
    state: "Uttar Pradesh",
    isMain: false,
    phone: "+918739077780",
    email: "info@medizonenursingservices.com",
    address: "Kanpur Branch, Uttar Pradesh",
    description:
      "Professional nursing care services in Kanpur. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Kanpur.",
    services: allLocationServices,
    rating: 4.6,
    reviews: 95,
    image:
      "https://images.pexels.com/photos/4173258/pexels-photo-4173258.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "Factory",
    color: "from-purple-500 to-violet-500",
    desc: "Leather City",
    structuredData: {
      name: "Medizone Nursing Services - Kanpur",
      description:
        "Professional nursing care services in Kanpur. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Kanpur.",
      url: "https://medizonenursingservices.com/locations/kanpur",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Kanpur Branch",
        addressLocality: "Kanpur",
        postalCode: "208001",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Vikram Singh",
        rating: 5,
        review:
          "Medizone Nursing Services provided excellent nursing care for my father in Kanpur. Their staff was professional, caring, and very patient. Highly recommended for nursing care in Kanpur.",
        location: "Kanpur",
        photo:
          "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide 24/7 nursing care in Kanpur?",
        answer:
          "Yes, Medizone offers 24/7 nursing care services in Kanpur to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "allahabad",
    name: "Allahabad",
    displayName: "Prayagraj (Allahabad)",
    state: "Uttar Pradesh",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Allahabad Branch, Uttar Pradesh",
    description:
      "Professional nursing care services in Allahabad. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Allahabad.",
    services: allLocationServices,
    rating: 4.5,
    reviews: 85,
    image:
      "https://images.pexels.com/photos/4173217/pexels-photo-4173217.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "Heart",
    color: "from-pink-500 to-rose-500",
    desc: "Prayag",
    structuredData: {
      name: "Medizone Nursing Services - Allahabad",
      description:
        "Professional nursing care services in Allahabad. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Allahabad.",
      url: "https://medizonenursingservices.com/locations/allahabad",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Allahabad Branch",
        addressLocality: "Allahabad",
        postalCode: "211001",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Rajesh Kumar",
        rating: 5,
        review:
          "Medizone Nursing Services provided excellent nursing care for my mother in Allahabad. Their staff was professional, caring, and very patient. Highly recommended for nursing care in Allahabad.",
        location: "Allahabad",
        photo:
          "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide 24/7 nursing care in Allahabad?",
        answer:
          "Yes, Medizone offers 24/7 nursing care services in Allahabad to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "noida",
    name: "Noida",
    displayName: "Noida",
    state: "Uttar Pradesh",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Noida Branch, Uttar Pradesh",
    description:
      "Professional nursing care services in Noida. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Noida.",
    services: allLocationServices,
    rating: 4.7,
    reviews: 110,
    image:
      "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "Building2",
    color: "from-orange-500 to-red-500",
    desc: "New Okhla",
    structuredData: {
      name: "Medizone Nursing Services - Noida",
      description:
        "Professional nursing care services in Noida. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Noida.",
      url: "https://medizonenursingservices.com/locations/noida",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Noida Branch",
        addressLocality: "Noida",
        postalCode: "201301",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Rajesh Kumar",
        rating: 5,
        review:
          "Medizone Nursing Services provided excellent nursing care for my mother in Noida. Their staff was professional, caring, and very patient. Highly recommended for nursing care in Noida.",
        location: "Noida",
        photo:
          "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone Nursing provide 24/7 nursing care in Noida?",
        answer:
          "Yes, Medizone Nursing offers 24/7 nursing care services in Noida to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "delhi",
    name: "Delhi",
    displayName: "Delhi-NCR",
    state: "Delhi",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Delhi Branch, New Delhi",
    description:
      "Professional nursing care services in Delhi. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Delhi.",
    services: allLocationServices,
    rating: 4.8,
    reviews: 200,
    image:
      "https://images.pexels.com/photos/4173210/pexels-photo-4173210.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "Building",
    color: "from-indigo-500 to-blue-500",
    desc: "National Capital",
    structuredData: {
      name: "Medizone Nursing Services - Delhi",
      description:
        "Professional nursing care services in Delhi. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Delhi.",
      url: "https://medizonenursingservices.com/locations/delhi",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Delhi Branch",
        addressLocality: "New Delhi",
        postalCode: "110001",
        addressRegion: "Delhi",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Priya Sharma",
        rating: 5,
        review:
          "Excellent nursing services in Delhi. The staff was professional and caring. Highly recommended for anyone needing home healthcare in Delhi.",
        location: "Delhi",
        photo:
          "https://images.pexels.com/photos/4173217/pexels-photo-4173217.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide 24/7 nursing care in Delhi?",
        answer:
          "Yes, Medizone offers 24/7 nursing care services in Delhi to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "varanasi",
    name: "Varanasi",
    displayName: "Varanasi (Banaras)",
    state: "Uttar Pradesh",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Varanasi Branch, Uttar Pradesh",
    description:
      "Professional nursing care services in Varanasi. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Varanasi.",
    services: allLocationServices,
    rating: 4.6,
    reviews: 90,
    image:
      "https://images.pexels.com/photos/4173258/pexels-photo-4173258.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "TreePine",
    color: "from-yellow-500 to-orange-500",
    desc: "Banaras",
    structuredData: {
      name: "Medizone Nursing Services - Varanasi",
      description:
        "Professional nursing care services in Varanasi. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Varanasi.",
      url: "https://medizonenursingservices.com/locations/varanasi",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Varanasi Branch",
        addressLocality: "Varanasi",
        postalCode: "221001",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Amit Kumar",
        rating: 5,
        review:
          "Great nursing services in Varanasi. The team was very professional and provided excellent care for my grandmother.",
        location: "Varanasi",
        photo:
          "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide 24/7 nursing care in Varanasi?",
        answer:
          "Yes, Medizone offers 24/7 nursing care services in Varanasi to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "ghaziabad",
    name: "Ghaziabad",
    displayName: "Ghaziabad",
    state: "Uttar Pradesh",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Ghaziabad Branch, Uttar Pradesh",
    description:
      "Professional nursing care services in Ghaziabad. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Ghaziabad.",
    services: allLocationServices,
    rating: 4.5,
    reviews: 75,
    image:
      "https://images.pexels.com/photos/4173217/pexels-photo-4173217.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "Briefcase",
    color: "from-teal-500 to-green-500",
    desc: "Industrial Hub",
    structuredData: {
      name: "Medizone Nursing Services - Ghaziabad",
      description:
        "Professional nursing care services in Ghaziabad. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Ghaziabad.",
      url: "https://medizonenursingservices.com/locations/ghaziabad",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Ghaziabad Branch",
        addressLocality: "Ghaziabad",
        postalCode: "201001",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Neha Singh",
        rating: 5,
        review:
          "Professional nursing care in Ghaziabad. The staff was very caring and provided excellent service for my father's recovery.",
        location: "Ghaziabad",
        photo:
          "https://images.pexels.com/photos/4173210/pexels-photo-4173210.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide 24/7 nursing care in Ghaziabad?",
        answer:
          "Yes, Medizone offers 24/7 nursing care services in Ghaziabad to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "gurugram",
    name: "Gurugram",
    displayName: "Gurugram (Gurgaon)",
    state: "Haryana",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Gurugram Branch, Haryana",
    description:
      "Professional nursing care services in Gurugram. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Gurugram.",
    services: allLocationServices,
    rating: 4.7,
    reviews: 130,
    image:
      "https://images.pexels.com/photos/4173258/pexels-photo-4173258.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "GraduationCap",
    color: "from-red-500 to-pink-500",
    desc: "Corporate City",
    structuredData: {
      name: "Medizone Nursing Services - Gurugram",
      description:
        "Professional nursing care services in Gurugram. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Gurugram.",
      url: "https://medizonenursingservices.com/locations/gurugram",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Gurugram Branch",
        addressLocality: "Gurugram",
        postalCode: "122001",
        addressRegion: "Haryana",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Vikram Malhotra",
        rating: 5,
        review:
          "Excellent nursing services in Gurugram. The team was professional and provided great care for my mother during her recovery.",
        location: "Gurugram",
        photo:
          "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide 24/7 nursing care in Gurugram?",
        answer:
          "Yes, Medizone offers 24/7 nursing care services in Gurugram to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "mumbai",
    name: "Mumbai",
    displayName: "Mumbai",
    state: "Maharashtra",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Mumbai Branch, Maharashtra",
    description:
      "Professional nursing care services in Mumbai. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Mumbai.",
    services: allLocationServices,
    rating: 4.8,
    reviews: 180,
    image:
      "https://images.pexels.com/photos/4173210/pexels-photo-4173210.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "Plane",
    color: "from-purple-500 to-indigo-500",
    desc: "Financial Capital",
    structuredData: {
      name: "Medizone Nursing Services - Mumbai",
      description:
        "Professional nursing care services in Mumbai. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Mumbai.",
      url: "https://medizonenursingservices.com/locations/mumbai",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Mumbai Branch",
        addressLocality: "Mumbai",
        postalCode: "400001",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Rajesh Patel",
        rating: 5,
        review:
          "Outstanding nursing services in Mumbai. The team was very professional and provided excellent care for my father.",
        location: "Mumbai",
        photo:
          "https://images.pexels.com/photos/4173217/pexels-photo-4173217.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide 24/7 nursing care in Mumbai?",
        answer:
          "Yes, Medizone offers 24/7 nursing care services in Mumbai to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    displayName: "Bengaluru",
    state: "Karnataka",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Bengaluru Branch, Karnataka",
    description:
      "Professional nursing care services in Bengaluru. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Bengaluru.",
    services: allLocationServices,
    rating: 4.7,
    reviews: 160,
    image:
      "https://images.pexels.com/photos/4173258/pexels-photo-4173258.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "GraduationCap",
    color: "from-green-500 to-emerald-500",
    desc: "IT Hub",
    structuredData: {
      name: "Medizone Nursing Services - Bengaluru",
      description:
        "Professional nursing care services in Bengaluru. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Bengaluru.",
      url: "https://medizonenursingservices.com/locations/bengaluru",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Bengaluru Branch",
        addressLocality: "Bengaluru",
        postalCode: "560001",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Priya Reddy",
        rating: 5,
        review:
          "Excellent nursing services in Bengaluru. The staff was very caring and professional. Highly recommended for home healthcare.",
        location: "Bengaluru",
        photo:
          "https://images.pexels.com/photos/4173210/pexels-photo-4173210.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide 24/7 nursing care in Bengaluru?",
        answer:
          "Yes, Medizone offers 24/7 nursing care services in Bengaluru to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "chennai",
    name: "Chennai",
    displayName: "Chennai",
    state: "Tamil Nadu",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Chennai Branch, Tamil Nadu",
    description:
      "Professional nursing care services in Chennai. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Chennai.",
    services: allLocationServices,
    rating: 4.6,
    reviews: 140,
    image:
      "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "Building",
    color: "from-blue-500 to-cyan-500",
    desc: "Gateway South",
    structuredData: {
      name: "Medizone Nursing Services - Chennai",
      description:
        "Professional nursing care services in Chennai. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Chennai.",
      url: "https://medizonenursingservices.com/locations/chennai",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Chennai Branch",
        addressLocality: "Chennai",
        postalCode: "600001",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Suresh Kumar",
        rating: 5,
        review:
          "Great nursing services in Chennai. The team was professional and provided excellent care for my mother's recovery.",
        location: "Chennai",
        photo:
          "https://images.pexels.com/photos/4173217/pexels-photo-4173217.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide 24/7 nursing care in Chennai?",
        answer:
          "Yes, Medizone offers 24/7 nursing care services in Chennai to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    displayName: "Hyderabad",
    state: "Telangana",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Hyderabad Branch, Telangana",
    description:
      "Professional nursing care services in Hyderabad. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Hyderabad.",
    services: allLocationServices,
    rating: 4.7,
    reviews: 150,
    image:
      "https://images.pexels.com/photos/4173258/pexels-photo-4173258.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "Landmark",
    color: "from-orange-500 to-red-500",
    desc: "Pearl City",
    structuredData: {
      name: "Medizone Nursing Services - Hyderabad",
      description:
        "Professional nursing care services in Hyderabad. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Hyderabad.",
      url: "https://medizonenursingservices.com/locations/hyderabad",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Hyderabad Branch",
        addressLocality: "Hyderabad",
        postalCode: "500001",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Anjali Rao",
        rating: 5,
        review:
          "Excellent nursing services in Hyderabad. The staff was very professional and caring. Highly recommended for home healthcare.",
        location: "Hyderabad",
        photo:
          "https://images.pexels.com/photos/4173210/pexels-photo-4173210.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide 24/7 nursing care in Hyderabad?",
        answer:
          "Yes, Medizone offers 24/7 nursing care services in Hyderabad to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "pune",
    name: "Pune",
    displayName: "Pune",
    state: "Maharashtra",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Pune Branch, Maharashtra",
    description:
      "Professional nursing care services in Pune. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Pune.",
    services: allLocationServices,
    rating: 4.6,
    reviews: 120,
    image:
      "https://images.pexels.com/photos/4173217/pexels-photo-4173217.jpeg?auto=compress&cs=tinysrgb&w=600",
    icon: "Mountain",
    color: "from-pink-500 to-rose-500",
    desc: "Oxford East",
    structuredData: {
      name: "Medizone Nursing Services - Pune",
      description:
        "Professional nursing care services in Pune. We provide male/female nurses, patient care, elder care, physiotherapy and medical equipment rental in Pune.",
      url: "https://medizonenursingservices.com/locations/pune",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Pune Branch",
        addressLocality: "Pune",
        postalCode: "411001",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Rahul Deshmukh",
        rating: 5,
        review:
          "Great nursing services in Pune. The team was professional and provided excellent care for my grandmother's recovery.",
        location: "Pune",
        photo:
          "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide 24/7 nursing care in Pune?",
        answer:
          "Yes, Medizone offers 24/7 nursing care services in Pune to cater to patients who require continuous medical attention.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  // New City Added
  {
    id: "greater-noida",
    name: "Greater Noida",
    displayName: "Greater Noida",
    state: "Uttar Pradesh",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Greater Noida Branch, Uttar Pradesh",
    description:
      "Professional nursing care services in Greater Noida. Our certified nurses provide 24/7 patient care, elder care, physiotherapy and medical equipment rental in Greater Noida.",
    services: allLocationServices,
    rating: 4.7,
    reviews: 100,
    image: "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg",
    icon: "Building2",
    color: "from-orange-500 to-red-500",
    desc: "Modern City",
    structuredData: {
      name: "Medizone Nursing Services - Greater Noida",
      description:
        "Professional nursing care services in Greater Noida including patient care, elder care, physiotherapy and medical equipment rental.",
      url: "https://medizonenursingservices.com/locations/greater-noida",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Greater Noida Branch",
        addressLocality: "Greater Noida",
        postalCode: "201310",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Rohit Sharma",
        rating: 5,
        review:
          "Excellent nursing care services in Greater Noida. Very professional and caring staff.",
        location: "Greater Noida",
        photo: "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide home nursing services in Greater Noida?",
        answer:
          "Yes, we provide 24/7 home nursing care services in Greater Noida.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },

  {
    id: "faridabad",
    name: "Faridabad",
    displayName: "Faridabad",
    state: "Haryana",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Faridabad Branch, Haryana",
    description:
      "Professional nursing care services in Faridabad with expert patient care, elderly care, physiotherapy, and medical equipment support.",
    services: allLocationServices,
    rating: 4.6,
    reviews: 95,
    image: "https://images.pexels.com/photos/4173210/pexels-photo-4173210.jpeg",
    icon: "Factory",
    color: "from-green-500 to-emerald-500",
    desc: "Industrial City",
    structuredData: {
      name: "Medizone Nursing Services - Faridabad",
      description:
        "Trusted home nursing and patient care services in Faridabad.",
      url: "https://medizonenursingservices.com/locations/faridabad",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Faridabad Branch",
        addressLocality: "Faridabad",
        postalCode: "121001",
        addressRegion: "Haryana",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Rohit Sharma",
        rating: 5,
        review:
          "Excellent nursing care services in Greater Noida. Very professional and caring staff.",
        location: "Greater Noida",
        photo: "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide home nursing services in Greater Noida?",
        answer:
          "Yes, we provide 24/7 home nursing care services in Greater Noida.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },

  {
    id: "dehradun",
    name: "Dehradun",
    displayName: "Dehradun",
    state: "Uttarakhand",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Dehradun Branch, Uttarakhand",
    description:
      "Professional home nursing services in Dehradun with experienced caregivers and 24/7 patient support.",
    services: allLocationServices,
    rating: 4.7,
    reviews: 90,
    image: "https://images.pexels.com/photos/4173258/pexels-photo-4173258.jpeg",
    icon: "Mountain",
    color: "from-green-500 to-teal-500",
    desc: "City of Hills",
    structuredData: {
      name: "Medizone Nursing Services - Greater Noida",
      description:
        "Professional nursing care services in Greater Noida including patient care, elder care, physiotherapy and medical equipment rental.",
      url: "https://medizonenursingservices.com/locations/greater-noida",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Greater Noida Branch",
        addressLocality: "Greater Noida",
        postalCode: "201310",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Rohit Sharma",
        rating: 5,
        review:
          "Excellent nursing care services in Greater Noida. Very professional and caring staff.",
        location: "Greater Noida",
        photo: "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide home nursing services in Greater Noida?",
        answer:
          "Yes, we provide 24/7 home nursing care services in Greater Noida.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },
  {
    id: "chandigarh",
    name: "Chandigarh",
    displayName: "Chandigarh",
    state: "Punjab/Haryana",
    isMain: false,
    phone: "+918739077780, +919580594899",
    email: "info@medizonenursingservices.com",
    address: "Chandigarh Branch",
    description:
      "Top-quality home nursing services in Chandigarh with trained nurses and complete patient care solutions.",
    services: allLocationServices,
    rating: 4.7,
    reviews: 100,
    image: "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg",
    icon: "LayoutGrid",
    color: "from-blue-500 to-cyan-500",
    desc: "City Beautiful",
    structuredData: {
      name: "Medizone Nursing Services - Greater Noida",
      description:
        "Professional nursing care services in Greater Noida including patient care, elder care, physiotherapy and medical equipment rental.",
      url: "https://medizonenursingservices.com/locations/greater-noida",
      telephone: "+918739077780",
      email: "info@medizonenursingservices.com",
      address: {
        streetAddress: "Greater Noida Branch",
        addressLocality: "Greater Noida",
        postalCode: "201310",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    clientReviews: [
      {
        name: "Rohit Sharma",
        rating: 5,
        review:
          "Excellent nursing care services in Greater Noida. Very professional and caring staff.",
        location: "Greater Noida",
        photo: "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg",
      },
      {
        name: "Vikash Verma",
        rating: 5,
        review: "The nursing staff from Medizone provided exceptional care. Their dedication and professionalism gave us immense peace of mind during a difficult time.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Pooja Gupta",
        rating: 4,
        review: "Very reliable and punctual. The nurses were well-trained and handled the medical equipment with expertise. Great service overall.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173235/pexels-photo-4173235.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
      {
        name: "Arvind Joshi",
        rating: 5,
        review: "Medizone is a lifesaver. Finding 24/7 care for my father was stressful until we found them. The caregivers are compassionate and skilled.",
        location: "Verified Patient",
        photo: "https://images.pexels.com/photos/4173248/pexels-photo-4173248.jpeg?auto=compress&cs=tinysrgb&w=600",
      },
    ],
    faqs: [
      {
        question: "Does Medizone provide home nursing services in Greater Noida?",
        answer:
          "Yes, we provide 24/7 home nursing care services in Greater Noida.",
      },
      {
        question: "How quickly can nursing services be started?",
        answer:
          "In most cases, services can be arranged quickly after your care requirements are confirmed and caregiver availability is matched.",
      },
      {
        question: "Are short-term and long-term home care plans available?",
        answer:
          "Yes, we provide both short-term recovery support and long-term ongoing care plans based on the patient's condition.",
      },
      {
        question: "Do you provide male and female caregivers based on family preference?",
        answer:
          "Yes, we try to accommodate family preference for male or female caregivers, subject to availability and care needs.",
      },
      {
        question: "Can I customize daily care timings for home nursing visits?",
        answer:
          "Yes, visit schedules can be customized for hourly, day, night, or 24/7 support depending on the patient care plan.",
      },
    ],
  },


];

// Helper function to get location by ID
export const getLocationById = (id: string): LocationData | undefined => {
  return locationsData.find((location) => location.id === id);
};

// Helper function to get all location IDs for static generation
export const getAllLocationIds = (): string[] => {
  return locationsData.map((location) => location.id);
};
