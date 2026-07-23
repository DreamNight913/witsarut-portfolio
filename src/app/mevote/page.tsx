import { CaseStudyPage } from "@/components/case-study-page";
import { caseStudies } from "@/lib/case-studies";

export default function MeVotePage() {
  return <CaseStudyPage study={caseStudies.mevote} />;
}
