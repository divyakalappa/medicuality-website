import fs from "node:fs";
import path from "node:path";

export const metadata = {
  title: "NABH & NABL Accreditation Consultant in India | Medicuality",
  description: "Medicuality provides NABH, NABL, JCI and NQAS accreditation consulting, hospital quality improvement, gap audits, documentation, mock audits, staff training and online or on-site handholding across India.",
  keywords: [
    "NABH consultant India",
    "NABH accreditation consultant",
    "NABH accreditation services",
    "NABH 6th edition standards",
    "NABL consultant",
    "NABL accreditation for medical laboratories",
    "ISO 15189 medical laboratory accreditation",
    "ISO/IEC 17025 testing and calibration laboratories",
    "JCI accreditation consulting",
    "NQAS certification support",
    "hospital accreditation consulting",
    "healthcare quality consultant",
    "hospital quality management system",
    "healthcare quality improvement",
    "patient safety consulting",
    "infection prevention and control training",
    "hospital gap audit",
    "accreditation gap analysis",
    "NABH documentation and SOP development",
    "hospital mock audit",
    "internal auditor training for hospitals",
    "one-to-one NABH training",
    "online NABH accreditation handholding",
    "on-site NABH accreditation handholding",
    "hospital staff training",
    "clinic accreditation",
    "dental hospital accreditation",
    "eye hospital accreditation",
    "blood centre accreditation",
    "AYUSH hospital accreditation",
    "nursing quality and patient safety",
    "digital healthcare accreditation",
    "medical college quality accreditation",
    "healthcare quality consultant Bangalore",
    "NABH consultant Bangalore",
  ],
  alternates: { canonical: "https://www.medicuality.com/" },
};

const faq = [{"@type": "Question", "name": "How long does the NABH accreditation process realistically take for a new hospital?", "acceptedAnswer": {"@type": "Answer", "text": "For a first-time applicant, the realistic timeline for full NABH accreditation is 10 to 14 months. This includes the initial gap analysis, policy documentation, staff training, internal audits and the final assessment. NABH Entry Level certification can typically be achieved in 6 to 9 months, depending on the hospital's baseline compliance."}}, {"@type": "Question", "name": "What is the cost of NABH accreditation in India?", "acceptedAnswer": {"@type": "Answer", "text": "The cost varies significantly based on hospital bed strength and program type. Direct NABH application and assessment fees are only part of the overall investment; consultant support, infrastructure improvements and staff training may also contribute. Medicuality provides a customised quote based on your hospital's requirements."}}, {"@type": "Question", "name": "How do I prepare my hospital staff for the NABH assessor interview?", "acceptedAnswer": {"@type": "Answer", "text": "Assessor interviews focus on whether staff can demonstrate the hospital's policies in practice, not simply memorise them. Medicuality supports mock interviews and role-specific preparation for nursing teams, paramedical staff and housekeeping, including patient identification, hand hygiene and emergency preparedness."}}, {"@type": "Question", "name": "What is a gap analysis and why is it the first step in accreditation?", "acceptedAnswer": {"@type": "Answer", "text": "A gap analysis is a systematic review of your hospital's current processes against the applicable NABH standards. It identifies compliance gaps, strengths and priorities, helping your organisation build a focused action plan before committing resources to implementation."}}, {"@type": "Question", "name": "What are the new requirements in the NABH 6th Edition Standards?", "acceptedAnswer": {"@type": "Answer", "text": "The applicable NABH standards and requirements depend on the programme and edition relevant to your facility. The 6th Edition places emphasis on evolving areas of healthcare quality and patient safety. Confirm the current official standards and applicable transition requirements with NABH before planning implementation."}}, {"@type": "Question", "name": "How does Medicuality help with infection control compliance?", "acceptedAnswer": {"@type": "Answer", "text": "Medicuality supports Hospital Infection Control teams with training and implementation guidance for hand hygiene, biomedical waste management, sterilisation, environmental monitoring and the functioning of the Hospital Infection Control Committee."}}, {"@type": "Question", "name": "What are the key patient safety goals assessed during an NABH audit?", "acceptedAnswer": {"@type": "Answer", "text": "Key patient-safety areas include accurate patient identification, effective communication, medication safety, safe surgery practices and prevention of healthcare-associated infections. The applicable assessment criteria should be checked against the current NABH standards."}}, {"@type": "Question", "name": "What is the difference between NABH and JCI accreditation?", "acceptedAnswer": {"@type": "Answer", "text": "NABH is an accreditation framework widely used by healthcare organisations in India. JCI is an international accreditation programme used by organisations seeking alignment with globally recognised healthcare quality and patient-safety standards. The scope, requirements, recognition and implementation effort differ; the right choice depends on your organisation's objectives."}}, {"@type": "Question", "name": "How long does it take to prepare a pathology lab for NABL accreditation?", "acceptedAnswer": {"@type": "Answer", "text": "A structured preparation programme for NABL accreditation can take several months, depending on the laboratory's scope, existing quality management system and readiness. Preparation typically includes quality-system implementation, equipment calibration, competence and proficiency activities, and controlled documentation."}}, {"@type": "Question", "name": "Does Medicuality support National Quality Assurance Standards for district hospitals?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Medicuality provides consulting support for district and sub-district hospitals working towards National Quality Assurance Standards (NQAS) certification and stronger, measurable quality systems in public healthcare facilities."}}, {"@type": "Question", "name": "Do you provide training only, or do you handle the documentation as well?", "acceptedAnswer": {"@type": "Answer", "text": "Medicuality offers end-to-end handholding that can include gap analysis, policy and document alignment, department-specific training, implementation checks, internal audits and mock assessments. The scope is tailored to the organisation's needs."}}, {"@type": "Question", "name": "How does the online accreditation handholding program work?", "acceptedAnswer": {"@type": "Answer", "text": "Online handholding can include virtual document reviews, remote training sessions for the quality team and ongoing support through digital communication channels. It provides structured guidance for hospitals that are outside the local area or prefer remote mentoring."}}, {"@type": "Question", "name": "Can Medicuality conduct a mock audit before our actual NABH assessment?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. A mock audit simulates assessment activities, reviews evidence and implementation, and helps identify remaining non-conformities. Medicuality can provide findings and a corrective-action roadmap to support readiness before the formal assessment."}}, {"@type": "Question", "name": "How much does Medicuality charge for accreditation consulting?", "acceptedAnswer": {"@type": "Answer", "text": "Consulting fees depend on factors such as facility size, the accreditation programme, scope of work and whether support is online or on-site. Contact Medicuality to discuss your requirements and receive a tailored proposal."}}];

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.medicuality.com/#organization",
    "name": "Medicuality Healthcare Services",
    "url": "https://www.medicuality.com/",
    "logo": "https://www.medicuality.com/logo.png",
    "email": "savitha@medicuality.in",
    "telephone": "+91 98869 98046",
    "description": "Healthcare quality consulting, accreditation readiness, training and implementation handholding for hospitals, clinics and laboratories.",
    "founder": {"@type":"Person","name":"Dr. Savitha Narasimhaiah","honorificPrefix":"Dr.","jobTitle":"Founder & Director"},
    "areaServed": [{"@type":"Country","name":"India"}],
    "knowsAbout": [
      "NABH accreditation","NABH 6th Edition","NABL accreditation","ISO 15189",
      "ISO/IEC 17025","JCI accreditation","National Quality Assurance Standards",
      "Hospital quality management systems","Patient safety","Infection prevention and control",
      "Healthcare quality improvement","Clinical audit","Mock assessment",
      "Healthcare staff training","Accreditation documentation","Gap analysis"
    ]
  },
  {
    "@context":"https://schema.org",
    "@type":"ProfessionalService",
    "@id":"https://www.medicuality.com/#professional-service",
    "name":"Medicuality Healthcare Services",
    "url":"https://www.medicuality.com/",
    "telephone":"+91 98869 98046",
    "email":"savitha@medicuality.in",
    "areaServed":{"@type":"Country","name":"India"},
    "address":{"@type":"PostalAddress","addressLocality":"Bengaluru","addressRegion":"Karnataka","addressCountry":"IN"},
    "serviceType":[
      "NABH and NABL accreditation consulting",
      "Online accreditation handholding",
      "On-site accreditation implementation",
      "Hospital gap audit and detailed reporting",
      "One-to-one NABH training",
      "Mock audits and internal audits",
      "Hospital quality management and patient safety training"
    ]
  },
  {
    "@context":"https://schema.org",
    "@type":"WebSite",
    "@id":"https://www.medicuality.com/#website",
    "url":"https://www.medicuality.com/",
    "name":"Medicuality Healthcare Services",
    "publisher":{"@id":"https://www.medicuality.com/#organization"}
  },
  {
    "@context":"https://schema.org",
    "@type":"FAQPage",
    "mainEntity": faq
  }
];

export default function HomePage() {
  const html = fs.readFileSync(path.join(process.cwd(), "content", "home.html"), "utf8");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
