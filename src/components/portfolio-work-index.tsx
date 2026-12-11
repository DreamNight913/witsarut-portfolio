import { OrvanteInnerHero } from "@/components/orvante-inner-hero";
import { PortfolioWorkCapabilities } from "@/components/portfolio-work-capabilities";
import { EditorialFooter } from "@/components/portfolio-patterns";
import { PortfolioProjectCard } from "@/components/portfolio-project-card";
import type { Locale } from "@/lib/portfolio-locale";
import { publishedProjects } from "@/lib/portfolio-projects";

export function PortfolioWorkIndex({ locale }: { locale: Locale }) {
  const th = locale === "th";
  const projects = publishedProjects();
  return <main id="home" data-locale={locale} className="orvante orvante-inner orvante-index min-w-0 bg-background">
    <OrvanteInnerHero locale={locale} />
    <section id="project-list" aria-label={th ? "รายการผลงาน" : "Project list"} className="orvante-index-list px-page py-section-sm">
      <div className="mx-auto grid studio-wrap items-start gap-cluster md:grid-cols-2">
        {projects.map((project, index) => <PortfolioProjectCard key={project.slug} project={project} locale={locale} number={index + 1} />)}
      </div>
    </section>
    <PortfolioWorkCapabilities locale={locale} />
    <EditorialFooter locale={locale} />
  </main>;
}
