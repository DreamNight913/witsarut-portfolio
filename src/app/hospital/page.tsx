import { CaseStudyPage } from "@/components/case-study-page";
import { caseStudies } from "@/lib/case-studies";

export default function HospitalPage() {
  return <CaseStudyPage study={caseStudies.hospital} />;
}
