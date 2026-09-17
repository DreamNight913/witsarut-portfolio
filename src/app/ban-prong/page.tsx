import { BanProngCaseStudyPage } from "@/components/ban-prong-case-study-page";
import { caseStudies } from "@/lib/case-studies";

export default function BanProngPage() {
  return <BanProngCaseStudyPage study={caseStudies.banProng} />;
}
