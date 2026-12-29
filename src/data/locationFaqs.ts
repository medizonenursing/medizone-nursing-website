/**
 * Service-focused FAQs for location detail pages.
 * At least 5 FAQs, named after real services, personalized by city.
 */
export interface LocationFaq {
  question: string;
  answer: string;
}

export function getLocationServiceFaqs(cityName: string): LocationFaq[] {
  return [
    {
      question: `Is Patient Care At Home available in ${cityName}?`,
      answer: `Yes. Medizone provides professional Patient Care At Home in ${cityName} with personalized treatment plans, medication support, and 24/7 monitoring by certified nurses.`,
    },
    {
      question: `Can I book Male/Female Nurses and Nursing Attendants in ${cityName}?`,
      answer: `Yes. We provide Male/Female Nurses and Nursing Attendants / Caregivers in ${cityName} based on your preference, patient needs, and caregiver availability.`,
    },
    {
      question: `Do you offer Elderly Care Services and Mother & Baby Care in ${cityName}?`,
      answer: `Yes. Our Elderly Care Services and Mother & Baby Care Services in ${cityName} include daily assistance, medication management, newborn support, and postpartum care at home.`,
    },
    {
      question: `Are Physiotherapy & Rehabilitation Services available at home in ${cityName}?`,
      answer: `Yes. Medizone offers Physiotherapy & Rehabilitation Services at home in ${cityName} for pain management, post-surgery recovery, mobility improvement, and long-term rehab support.`,
    },
    {
      question: `Can I get Injection/IV Infusion & On-Call Services in ${cityName}?`,
      answer: `Yes. Our trained nurses provide Injection/IV Infusion & On-Call Services in ${cityName}, including wound & bed sore dressing, drip service, catheter change, Ryle's tube change, and cannulation insertion.`,
    },
    {
      question: `Do you provide Lab Tests and Doctor Consultation at home in ${cityName}?`,
      answer: `Yes. We offer Lab Tests (including blood, urine, cardiac, and microbiology tests) with home sample collection, plus Doctor Consultation at home in ${cityName} for diagnosis and follow-up care.`,
    },
    {
      question: `Is Medical Equipment Rent & Sales and ICU Setup at Home available in ${cityName}?`,
      answer: `Yes. Medizone provides Medical Equipment Rent & Sales and complete ICU Setup at Home in ${cityName}, including hospital beds, oxygen support, monitoring devices, and trained nursing staff.`,
    },
    {
      question: `Are Critical Care, Post Operative Care, and Pediatric Care available in ${cityName}?`,
      answer: `Yes. We provide Critical Care, Post Operative Care, Pediatric Care, and Tracheostomy Care Nurses in ${cityName} for specialized recovery and intensive home healthcare needs.`,
    },
  ];
}
