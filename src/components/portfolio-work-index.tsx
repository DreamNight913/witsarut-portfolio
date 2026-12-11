import { PortfolioWorkCapabilities } from "@/components/portfolio-work-capabilities";
import { ArrowLink, EditorialFooter, EditorialHeader } from "@/components/portfolio-patterns";
import { PortfolioProjectCard } from "@/components/portfolio-project-card";
import type { Locale } from "@/lib/portfolio-locale";
import { getPublishedProject, publishedProjects } from "@/lib/portfolio-projects";

export function PortfolioWorkIndex({ locale }: { locale: Locale }) {
  const th = locale === "th";
  return <main className="min-w-0 bg-background">
    <EditorialHeader locale={locale} />
    <section className="studio-work-heading px-page py-section-sm">
      <div className="studio-wrap mx-auto">
        <p className="text-caption font-bold text-muted-foreground">{th ? "วิศรุต ปะวันนา / พอร์ตโฟลิโอ" : "WITSARUT PAWANNA / PORTFOLIO"}</p>
        <h1 className="mt-content text-heading font-semibold">{th ? "ผลงานทั้งหมด" : "All projects"}</h1>
        <p className="mt-content text-body-lg text-secondary-foreground">{th ? "โจทย์ บทบาท และงานที่ผมลงมือทำ" : "The problem, my role, and the work I contributed."}</p>
        {(["mevote", "ban-prong"].some((slug) => getPublishedProject(slug))) ? <ArrowLink href="#how-i-can-help" variant="text" className="mt-content">{th ? "ดูงานที่ผมช่วยได้" : "See how I can help"}</ArrowLink> : null}
      </div>
    </section>
    <section aria-label={th ? "รายการผลงาน" : "Project list"} className="px-page py-section-sm">
      <div className="mx-auto grid max-w-portfolio items-start gap-cluster md:grid-cols-2">
        {publishedProjects().map((project, index) => <PortfolioProjectCard key={project.slug} project={project} locale={locale} number={index + 1} />)}
      </div>
    </section>
    <PortfolioWorkCapabilities locale={locale} />
    <EditorialFooter locale={locale} />
  </main>;
}
