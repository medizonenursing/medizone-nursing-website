export interface ServiceFaq {
  question: string;
  answer: string;
}

/** FAQs keyed by service page folder / service id */
export const serviceFaqsById: Record<string, ServiceFaq[]> = {
  "patient-care-at-home": [
    {
      question: "What is included in Patient Care At Home?",
      answer:
        "Patient Care At Home includes skilled nursing, medication management, vital monitoring, personal care support, and recovery assistance in the comfort of your home.",
    },
    {
      question: "Is Patient Care At Home available 24/7?",
      answer:
        "Yes. Medizone offers 24/7 Patient Care At Home with day, night, and continuous care options based on the patient's medical needs.",
    },
    {
      question: "Who provides Patient Care At Home services?",
      answer:
        "Certified and experienced nurses and caregivers provide Patient Care At Home after assessing the patient's condition and care plan.",
    },
    {
      question: "Can Patient Care At Home be customized?",
      answer:
        "Yes. Care plans for Patient Care At Home can be customized for short-term recovery or long-term support, including hourly and full-day schedules.",
    },
    {
      question: "How quickly can Patient Care At Home start?",
      answer:
        "In most cases, Patient Care At Home can begin quickly after requirement confirmation and caregiver matching.",
    },
  ],
  "male-female-nurses": [
    {
      question: "Do you provide both Male and Female Nurses?",
      answer:
        "Yes. Medizone provides Male/Female Nurses based on patient preference, medical needs, and caregiver availability.",
    },
    {
      question: "What tasks can Male/Female Nurses handle at home?",
      answer:
        "Our Male/Female Nurses can manage medication, wound care, injections, vital monitoring, post-operative care, and doctor-prescribed nursing procedures.",
    },
    {
      question: "Are your Male/Female Nurses certified?",
      answer:
        "Yes. All Male/Female Nurses are trained, certified, and background-verified before assignment.",
    },
    {
      question: "Can I request a specific gender nurse?",
      answer:
        "Yes. Families can request Male or Female Nurses, and we try to match preference subject to availability.",
    },
    {
      question: "Is Male/Female Nurses service available for night duty?",
      answer:
        "Yes. Male/Female Nurses are available for day, night, and 24/7 shifts as per patient requirements.",
    },
  ],
  "male-female-nursing-attendants": [
    {
      question: "What do Nursing Attendants / Caregivers do?",
      answer:
        "Nursing Attendants / Caregivers assist with daily living activities, mobility support, hygiene, medication reminders, and companionship.",
    },
    {
      question: "Difference between nurses and nursing attendants?",
      answer:
        "Nurses handle clinical procedures, while Nursing Attendants focus on personal care, comfort, and day-to-day support under care guidelines.",
    },
    {
      question: "Can I book Male/Female Nursing Attendants for elderly patients?",
      answer:
        "Yes. Male/Female Nursing Attendants are commonly booked for elderly care, bedridden patients, and recovery support at home.",
    },
    {
      question: "Are Nursing Attendants available for long-term care?",
      answer:
        "Yes. We provide both short-term and long-term Nursing Attendants / Caregivers based on patient needs.",
    },
    {
      question: "How are Nursing Attendants selected?",
      answer:
        "Attendants are selected based on experience, patient condition, family preference, and verified background checks.",
    },
  ],
  "elder-senior-citizens-caretaker": [
    {
      question: "What is included in Elderly Care Services?",
      answer:
        "Elderly Care Services include personal care, medication support, mobility assistance, companionship, and health monitoring for senior citizens.",
    },
    {
      question: "Do you provide caretakers for bedridden elderly patients?",
      answer:
        "Yes. Our Elderly Care Services include trained caretakers for bedridden and high-dependency senior patients.",
    },
    {
      question: "Can Elderly Care Services be arranged for night shifts?",
      answer:
        "Yes. Elderly Care Services are available for day, night, and 24/7 schedules.",
    },
    {
      question: "Are Elderly Care caretakers experienced with dementia patients?",
      answer:
        "Yes. We assign experienced caretakers for seniors needing memory-care support, subject to assessment and availability.",
    },
    {
      question: "How do I start Elderly Care Services?",
      answer:
        "Share patient details and care needs; we match a suitable caretaker and begin Elderly Care Services at home.",
    },
  ],
  "dementia-care-at-home": [
    {
      question: "Can people with dementia receive care at home?",
      answer:
        "Yes. Many people can receive appropriate dementia support at home, depending on their medical condition, safety needs, and care plan. Medizone provides trained caregivers for personal care, supervision, and daily routines.",
    },
    {
      question: "What does a dementia caregiver do?",
      answer:
        "A dementia caregiver may assist with personal care, mobility, meals, companionship, daily routines, and safety supervision according to the patient's care plan.",
    },
    {
      question: "Is dementia the same as Alzheimer's disease?",
      answer:
        "No. Dementia is a broad term for a decline in cognitive function. Alzheimer's disease is a specific neurological condition and a common cause of dementia.",
    },
    {
      question: "When should I hire a professional caregiver?",
      answer:
        "Professional support can help when a loved one needs regular help with daily activities, personal hygiene, mobility, companionship, or safety supervision, especially when family members are working.",
    },
    {
      question: "Can home nursing replace a doctor's treatment?",
      answer:
        "No. Home nursing and caregiving provide supportive care. They do not replace diagnosis, medical treatment, or advice from qualified healthcare professionals.",
    },
  ],
  "alzheimers-care-at-home": [
    {
      question: "Can Alzheimer's patients receive care at home?",
      answer:
        "Yes. Many Alzheimer's patients can receive appropriate support at home, depending on their condition, safety requirements, and family support. We match caregivers to the level of help needed.",
    },
    {
      question: "How do caregivers help with Alzheimer's medicines?",
      answer:
        "Caregivers remind and supervise prescribed doses, help keep a simple medication list, and report missed doses or unusual symptoms to the family. They do not change medicines without a doctor's advice.",
    },
    {
      question: "Do you provide night care for wandering or restlessness?",
      answer:
        "Yes. Alzheimer's Care at Home can be arranged for day, night, or 24/7 shifts when supervision is needed for safety, sundowning, or wandering.",
    },
    {
      question: "How is Alzheimer's care different from general elderly care?",
      answer:
        "Alzheimer's care focuses more on memory support, calm communication, home safety, wandering supervision, and structured routines, in addition to personal care.",
    },
    {
      question: "Does Alzheimer's home care replace a neurologist?",
      answer:
        "No. Caregivers support daily living. Diagnosis, medicines, and treatment decisions remain with the patient's doctor.",
    },
  ],
  "parkinsons-care-at-home": [
    {
      question: "What is included in Parkinson's disease care at home?",
      answer:
        "Parkinson's care at home includes personal care, mobility and transfer help, on-time medication support, meal assistance, fall-prevention habits, and coordination with home physiotherapy when needed.",
    },
    {
      question: "Why does medication timing matter in Parkinson's?",
      answer:
        "Parkinson's medicines, including levodopa, often need to be taken on a strict schedule. Delayed doses can worsen stiffness, slowness, and fall risk. Caregivers follow the doctor's prescribed timing.",
    },
    {
      question: "Can you help prevent falls at home?",
      answer:
        "Yes. Caregivers help with walking and transfers, keep walkways clear, avoid rushing, and support habits such as night-lights and removing throw rugs. A walking aid is used if the doctor recommends it.",
    },
    {
      question: "Is physiotherapy available with Parkinson's home care?",
      answer:
        "Yes. We can arrange home physiotherapy focused on balance, stretching, and walking, alongside caregiver support for daily activities.",
    },
    {
      question: "Does Parkinson's home care replace a neurologist?",
      answer:
        "No. Home care supports the medical plan. Treatment, medicine changes, and specialist follow-up stay with the treating doctor.",
    },
  ],
  physiotherapy: [
    {
      question: "What does Physiotherapy & Rehabilitation include?",
      answer:
        "Physiotherapy & Rehabilitation Services include pain management, mobility exercises, post-surgery rehab, and personalized therapy sessions at home.",
    },
    {
      question: "Is home physiotherapy available?",
      answer:
        "Yes. Physiotherapy & Rehabilitation Services are provided at home by trained physiotherapists.",
    },
    {
      question: "How many physiotherapy sessions are usually needed?",
      answer:
        "Session count depends on the condition. Your physiotherapist will recommend a plan after the initial assessment.",
    },
    {
      question: "Can physiotherapy help after surgery or stroke?",
      answer:
        "Yes. Physiotherapy & Rehabilitation is commonly used for post-operative recovery, stroke rehab, and chronic pain management.",
    },
    {
      question: "Do I need a doctor referral for physiotherapy?",
      answer:
        "A referral helps, but you can also book Physiotherapy & Rehabilitation Services directly and share medical history with the therapist.",
    },
  ],
  "ayahs-baby-elder-care": [
    {
      question: "What is Ayahs for Baby/Elder Care?",
      answer:
        "Ayahs for Baby/Elder Care provides trained caregivers for newborn support, infant care, and elderly companionship with daily assistance.",
    },
    {
      question: "Can ayahs support both baby and elderly care?",
      answer:
        "Yes. Depending on experience, ayahs can be assigned for baby care, elder care, or combined family support needs.",
    },
    {
      question: "Are ayahs available for night duty?",
      answer:
        "Yes. Ayahs for Baby/Elder Care can be arranged for day, night, or round-the-clock support.",
    },
    {
      question: "How experienced are your ayahs?",
      answer:
        "We assign trained and experienced ayahs based on the care requirement and verify suitability before placement.",
    },
    {
      question: "How soon can Ayahs for Baby/Elder Care start?",
      answer:
        "Service can usually start quickly after confirming care needs, timings, and caregiver availability.",
    },
  ],
  "baby-care-newborn": [
    {
      question: "What is included in Mother & Baby Care Services?",
      answer:
        "Mother & Baby Care Services include newborn care, feeding support, bathing, hygiene, postpartum assistance, and mother recovery support.",
    },
    {
      question: "Do you provide newborn baby care at home?",
      answer:
        "Yes. Our Mother & Baby Care Services include trained caregivers for newborn and infant care at home.",
    },
    {
      question: "Can caregivers help with breastfeeding and lactation support?",
      answer:
        "Yes. Mother & Baby Care Services can include lactation guidance and feeding support as part of postpartum care.",
    },
    {
      question: "Are Mother & Baby Care Services available 24/7?",
      answer:
        "Yes. Day, night, and 24/7 Mother & Baby Care options are available based on family needs.",
    },
    {
      question: "How do I book Mother & Baby Care Services?",
      answer:
        "Share mother and baby care requirements, preferred timings, and location; we match a suitable caregiver promptly.",
    },
  ],
  "tracheostomy-care-nurses": [
    {
      question: "What do Tracheostomy Care Nurses provide?",
      answer:
        "Tracheostomy Care Nurses provide tube care, suctioning, stoma cleaning, dressing, and emergency response support at home.",
    },
    {
      question: "Are Tracheostomy Care Nurses specially trained?",
      answer:
        "Yes. Tracheostomy Care Nurses are trained in airway management and specialized tracheostomy procedures.",
    },
    {
      question: "Can tracheostomy tube change be done at home?",
      answer:
        "Yes. Tracheostomy Care Nurses can perform tube changes and maintenance at home as per medical guidance.",
    },
    {
      question: "Is 24/7 tracheostomy nursing available?",
      answer:
        "Yes. Continuous and shift-based Tracheostomy Care Nurses can be arranged for critical home care needs.",
    },
    {
      question: "Do families get training for tracheostomy care?",
      answer:
        "Yes. Nurses educate family members on basic care, hygiene, and emergency signs related to tracheostomy.",
    },
  ],
  "injection-on-call": [
    {
      question: "What is included in Injection/IV Infusion & On-Call Services?",
      answer:
        "Injection/IV Infusion & On-Call Services include injections, IV drips, medication administration, and urgent nursing procedures at home.",
    },
    {
      question: "How fast can an injection on-call nurse arrive?",
      answer:
        "Depending on location and availability, Injection On-Call Services can usually be arranged quickly for same-day support.",
    },
    {
      question: "Are on-call nurses qualified to give IV infusions?",
      answer:
        "Yes. Trained nurses administer injections and IV infusions safely as prescribed by your doctor.",
    },
    {
      question: "Do I need a prescription for Injection On-Call Services?",
      answer:
        "Yes. A valid doctor prescription is required for injections and IV medications.",
    },
    {
      question: "Is Injection On-Call available at night?",
      answer:
        "Yes. Injection/IV Infusion & On-Call Services are available round the clock based on nurse availability.",
    },
  ],
  "medical-equipment-rent-sale": [
    {
      question: "What medical equipment can I rent or buy?",
      answer:
        "Medical Equipment Rent & Sales includes hospital beds, wheelchairs, oxygen concentrators, monitors, and other home-care devices.",
    },
    {
      question: "Do you deliver and install medical equipment?",
      answer:
        "Yes. We provide delivery, setup guidance, and support for Medical Equipment Rent & Sales.",
    },
    {
      question: "Is short-term equipment rental available?",
      answer:
        "Yes. You can rent medical equipment for short-term recovery or longer home-care needs.",
    },
    {
      question: "Are rented medical devices sanitized?",
      answer:
        "Yes. All rental equipment is cleaned, checked, and prepared before delivery.",
    },
    {
      question: "Can I get both rental and purchase options?",
      answer:
        "Yes. Medizone offers flexible Medical Equipment Rent & Sales options based on your budget and care duration.",
    },
  ],
  "lab-tests": [
    {
      question: "Do you offer Lab Tests with home sample collection?",
      answer:
        "Yes. Lab Tests include home sample collection for blood, urine, and other diagnostic tests with timely reports.",
    },
    {
      question: "Which Lab Tests are available at home?",
      answer:
        "We support a wide range of Lab Tests including blood tests, urine tests, cardiac markers, and microbiology tests.",
    },
    {
      question: "How soon do Lab Test reports come?",
      answer:
        "Report turnaround depends on the test type. Most routine Lab Tests are available quickly after sample processing.",
    },
    {
      question: "Do I need to fast before Lab Tests?",
      answer:
        "Some Lab Tests require fasting. Our team will guide you on preparation before sample collection.",
    },
    {
      question: "Are home Lab Tests accurate?",
      answer:
        "Yes. Samples are collected by trained staff and processed through reliable laboratory partners for accurate results.",
    },
  ],
  "critical-care": [
    {
      question: "What is Critical Care at home?",
      answer:
        "Critical Care provides intensive monitoring, specialized nursing, and advanced support for seriously ill patients at home.",
    },
    {
      question: "Who needs Critical Care services?",
      answer:
        "Patients with serious medical conditions, post-ICU transition needs, or continuous monitoring requirements may need Critical Care.",
    },
    {
      question: "Is Critical Care available 24/7?",
      answer:
        "Yes. Critical Care nursing and monitoring support can be arranged around the clock.",
    },
    {
      question: "What equipment is used in Critical Care at home?",
      answer:
        "Depending on needs, Critical Care may include monitors, oxygen support, infusion pumps, and emergency-ready nursing setup.",
    },
    {
      question: "How is Critical Care planned for a patient?",
      answer:
        "We assess medical history, doctor advice, and home setup, then assign a Critical Care plan with trained staff.",
    },
  ],
  "post-operative-care": [
    {
      question: "What does Post Operative Care include?",
      answer:
        "Post Operative Care includes wound care, medication management, mobility support, pain monitoring, and recovery guidance at home.",
    },
    {
      question: "When should Post Operative Care start after surgery?",
      answer:
        "Post Operative Care usually starts soon after hospital discharge, based on the surgeon's recommendations.",
    },
    {
      question: "Can nurses manage surgical wound dressing?",
      answer:
        "Yes. Post Operative Care nurses provide sterile dressing changes and wound monitoring.",
    },
    {
      question: "Is Post Operative Care available for all surgeries?",
      answer:
        "Yes. Care plans can be tailored for general, orthopedic, cardiac, and other surgical recoveries.",
    },
    {
      question: "How long is Post Operative Care needed?",
      answer:
        "Duration depends on surgery type and recovery progress. Many patients need support from a few days to several weeks.",
    },
  ],
  "pediatric-care": [
    {
      question: "What is Pediatric Care at home?",
      answer:
        "Pediatric Care provides age-appropriate nursing and medical support for infants, children, and adolescents at home.",
    },
    {
      question: "Do you provide pediatric nurses?",
      answer:
        "Yes. Pediatric Care is delivered by nurses experienced in child-friendly care and monitoring.",
    },
    {
      question: "Can Pediatric Care help after child surgery or illness?",
      answer:
        "Yes. Pediatric Care supports recovery, medication, and monitoring after illness, hospitalization, or procedures.",
    },
    {
      question: "Are parents guided during Pediatric Care?",
      answer:
        "Yes. Caregivers educate parents on care routines, feeding, medication, and warning signs.",
    },
    {
      question: "Is Pediatric Care available for night shifts?",
      answer:
        "Yes. Pediatric Care can be arranged for day, night, or continuous support based on the child's needs.",
    },
  ],
  "rehabilitation-services": [
    {
      question: "What are Rehabilitation Services?",
      answer:
        "Rehabilitation Services help patients regain mobility, strength, and independence through physical and supportive therapy programs.",
    },
    {
      question: "Who can benefit from Rehabilitation Services?",
      answer:
        "Patients recovering from surgery, stroke, injury, or long illness can benefit from Rehabilitation Services.",
    },
    {
      question: "Are Rehabilitation Services provided at home?",
      answer:
        "Yes. Medizone offers home-based Rehabilitation Services with guided therapy sessions.",
    },
    {
      question: "How is a rehabilitation plan created?",
      answer:
        "Therapists assess the patient's condition and create a personalized Rehabilitation Services plan with goals and exercises.",
    },
    {
      question: "Can Rehabilitation Services run with nursing care?",
      answer:
        "Yes. Rehabilitation Services can be combined with nursing or attendant care for complete recovery support.",
    },
  ],
  "icu-setup-at-home": [
    {
      question: "What is ICU Setup at Home?",
      answer:
        "ICU Setup at Home provides intensive-care level monitoring, equipment, and trained nursing support in a home environment.",
    },
    {
      question: "What equipment is included in ICU Setup at Home?",
      answer:
        "Depending on needs, ICU Setup at Home may include monitors, oxygen support, hospital bed, suction, and infusion equipment.",
    },
    {
      question: "Is 24/7 nursing included with ICU Setup at Home?",
      answer:
        "Yes. ICU Setup at Home typically includes continuous nursing support for critical monitoring.",
    },
    {
      question: "Who decides if ICU Setup at Home is suitable?",
      answer:
        "Suitability is based on doctor advice, patient condition, and home readiness assessed by our care team.",
    },
    {
      question: "How quickly can ICU Setup at Home be arranged?",
      answer:
        "Setup time depends on equipment and staffing needs, but we prioritize urgent ICU Setup at Home requests.",
    },
  ],
  "doctor-consultation": [
    {
      question: "What is Doctor Consultation at home?",
      answer:
        "Doctor Consultation provides physician evaluation, diagnosis guidance, and treatment advice at your home.",
    },
    {
      question: "Can I book a home Doctor Consultation for elderly patients?",
      answer:
        "Yes. Doctor Consultation at home is ideal for elderly, mobility-limited, and post-recovery patients.",
    },
    {
      question: "Do doctors prescribe medicines during consultation?",
      answer:
        "Yes. Based on assessment, doctors can recommend treatment plans and prescriptions during Doctor Consultation.",
    },
    {
      question: "Is follow-up Doctor Consultation available?",
      answer:
        "Yes. Follow-up Doctor Consultation can be scheduled to monitor progress and adjust care.",
    },
    {
      question: "How do I prepare for a Doctor Consultation at home?",
      answer:
        "Keep medical history, previous reports, current medicines, and symptom notes ready for the Doctor Consultation.",
    },
  ],
  "on-call-services": [
    {
      question: "What On Call Services do you provide?",
      answer:
        "On Call Services include wound & bed sore dressing, injection & drip, tracheostomy tube change, Ryle's tube change, urine catheter change, and cannulation.",
    },
    {
      question: "What is the price range for On Call Services?",
      answer:
        "On Call Services are generally priced between ₹700-1500 per visit, depending on the procedure and requirements.",
    },
    {
      question: "Are On Call Services available 24/7?",
      answer:
        "Yes. On Call Services are available round the clock based on nurse availability and location.",
    },
    {
      question: "Do On Call Services require a doctor's prescription?",
      answer:
        "Clinical procedures like injections and infusions require a valid prescription. Our team will guide you before the visit.",
    },
    {
      question: "How soon can an On Call nurse reach my home?",
      answer:
        "Response time depends on your location and nurse availability. Same-day On Call Services are often possible.",
    },
  ],
  corporatehealthcheckup: [
    {
      question: "What is Corporate Health Checkup?",
      answer:
        "Corporate Health Checkup provides organized employee wellness screenings, preventive tests, and workplace health packages.",
    },
    {
      question: "Can Corporate Health Checkup be done at the office?",
      answer:
        "Yes. We can arrange on-site Corporate Health Checkup camps at your workplace for employee convenience.",
    },
    {
      question: "Are Corporate Health Checkup packages customizable?",
      answer:
        "Yes. Corporate Health Checkup packages can be tailored by company size, employee age groups, and wellness goals.",
    },
    {
      question: "What tests are included in Corporate Health Checkup?",
      answer:
        "Packages may include blood tests, vitals, lifestyle screening, and additional diagnostics based on the selected plan.",
    },
    {
      question: "How do companies book Corporate Health Checkup?",
      answer:
        "Share employee count and preferred dates; our corporate team will propose a Corporate Health Checkup plan and schedule.",
    },
  ],
  AirAmbulance: [
    {
      question: "What is Air Ambulance service?",
      answer:
        "Air Ambulance provides emergency medical air transfer with trained medical staff for critical patient relocation.",
    },
    {
      question: "When should Air Ambulance be used?",
      answer:
        "Air Ambulance is used for time-critical transfers, long-distance medical evacuation, and patients needing continuous care in transit.",
    },
    {
      question: "Is medical staff included in Air Ambulance transfers?",
      answer:
        "Yes. Air Ambulance transfers include trained medical personnel and monitoring support based on patient condition.",
    },
    {
      question: "How do I request an Air Ambulance?",
      answer:
        "Contact our emergency team with patient details, pickup and destination locations, and medical requirements for Air Ambulance coordination.",
    },
    {
      question: "Can Air Ambulance be arranged for intercity transfers?",
      answer:
        "Yes. Air Ambulance can be arranged for intercity and long-distance medical transfers subject to availability and clearances.",
    },
  ],
};

export function getServiceFaqs(serviceId: string): ServiceFaq[] {
  return serviceFaqsById[serviceId] ?? [];
}
