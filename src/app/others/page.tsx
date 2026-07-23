import { CaseStudyPage } from "@/components/case-study-page";
import { caseStudies } from "@/lib/case-studies";

export default function OthersPage() {
  return <CaseStudyPage study={caseStudies.others} />;
}
