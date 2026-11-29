import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/case-study-page";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = { title: "MeVote | Case Study", description: "UX/UI case study: voting models, user flows and enterprise administration." };

export default function MeVotePage() {
  return <CaseStudyPage study={caseStudies.mevote} />;
}
