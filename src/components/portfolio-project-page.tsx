import { PortfolioProjectHeading } from "@/components/portfolio-project-heading";
import { PortfolioAnswerSummary } from "@/components/portfolio-answer-summary";
import { ArrowLink, EditorialFooter, EditorialHeader, ProjectMedia } from "@/components/portfolio-patterns";
import { localizedPath, type Locale } from "@/lib/portfolio-locale";
import type { PortfolioProject } from "@/lib/portfolio-projects";

export function PortfolioProjectPage({ project, locale }: { project: PortfolioProject; locale: Locale }) {
  const th = locale === "th";
  return (
    <main className="min-w-0 bg-background" id="home">
      <EditorialHeader locale={locale} />
      <section className="studio-work-heading px-page py-section-sm">
        <div className="studio-wrap mx-auto">
          <p className="text-label font-semibold text-muted-foreground">{project.category[locale]}</p>
          <PortfolioProjectHeading project={project} locale={locale} className="mt-content text-heading font-semibold" />
          <PortfolioAnswerSummary project={project} locale={locale} />
        </div>
      </section>
      <section className="px-page py-section-sm">
        <div className="studio-wrap mx-auto">
          <ProjectMedia src={project.image} alt={project.imageAlt[locale]} priority />
          {project.deliverable ? <dl className="mt-component"><dt className="text-label font-bold">{th ? "สิ่งที่ส่งมอบ" : "Deliverables"}</dt><dd className="mt-control text-body">{project.deliverable[locale]}</dd></dl> : null}
          <ArrowLink className="mt-component" variant="text" href={localizedPath(locale, "/work")}>{th ? "ผลงานทั้งหมด" : "All projects"}</ArrowLink>
        </div>
      </section>
      <EditorialFooter locale={locale} />
    </main>
  );
}
