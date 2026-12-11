import { OrvanteInnerHero } from "@/components/orvante-inner-hero";
import { OrvanteBreadcrumb, OrvanteNextCase } from "@/components/orvante-page-navigation";
import { PortfolioAnswerSummary } from "@/components/portfolio-answer-summary";
import { ArrowLink, EditorialFooter, ProjectMedia } from "@/components/portfolio-patterns";
import { localizedPath, type Locale } from "@/lib/portfolio-locale";
import type { PortfolioProject } from "@/lib/portfolio-projects";

export function PortfolioProjectPage({ project, locale }: { project: PortfolioProject; locale: Locale }) {
  const th = locale === "th";
  return (
    <main data-locale={locale} className="orvante orvante-inner orvante-generic min-w-0 bg-background" id="home">
      <OrvanteInnerHero locale={locale} project={project} />
      <section className="orvante-content-block px-page py-section-sm">
        <div className="studio-wrap mx-auto">
          <OrvanteBreadcrumb locale={locale} current={project.title[locale]} />
          <p className="text-label font-semibold text-muted-foreground">{project.category[locale]}</p>
          {project.searchFocus ? <p className="studio-project-focus mt-control">{project.searchFocus[locale]}</p> : null}
          <PortfolioAnswerSummary project={project} locale={locale} />
        </div>
      </section>
      <section className="px-page py-section-sm">
        <div className="studio-wrap mx-auto">
          <ProjectMedia className="orvante-generic-media" src={project.image} alt={project.imageAlt[locale]} priority />
          {project.deliverable ? <dl className="mt-component"><dt className="text-label font-bold">{th ? "สิ่งที่ส่งมอบ" : "Deliverables"}</dt><dd className="mt-control text-body">{project.deliverable[locale]}</dd></dl> : null}
          <ArrowLink className="mt-component" variant="text" href={localizedPath(locale, "/work")}>{th ? "ผลงานทั้งหมด" : "All projects"}</ArrowLink>
        </div>
      </section>
      <OrvanteNextCase locale={locale} slug={project.slug} />
      <EditorialFooter locale={locale} />
    </main>
  );
}
