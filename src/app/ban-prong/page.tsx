import type { Metadata } from "next";
import { BanProngCaseStudyPage } from "@/components/ban-prong-case-study-page";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = { title: "Baan Prong Walk Run Bike | Case Study", description: "UX/UI case study: community tourism, check-ins and digital rewards." };

export default function BanProngPage() {
  return <BanProngCaseStudyPage study={caseStudies.banProng} />;
}
