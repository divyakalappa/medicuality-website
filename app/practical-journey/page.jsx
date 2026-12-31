import fs from "node:fs";
import path from "node:path";

export const metadata = {
  title: "Practical Journey | Medicuality",
  description: "Explore the Medicuality process for hospital accreditation readiness: gap assessment, NABH and NABL documentation, staff training, implementation, mock audits and certification preparation.",
  keywords: [
    "hospital accreditation process",
    "NABH accreditation preparation",
    "NABL accreditation readiness",
    "healthcare quality improvement roadmap",
    "hospital gap assessment",
    "accreditation documentation",
    "hospital staff training",
    "mock audit and compliance review",
    "accreditation implementation handholding"
  ],
  alternates: { canonical: "https://www.medicuality.com/practical-journey" },
};

export default function PracticalJourneyPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "content", "practical-journey.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
