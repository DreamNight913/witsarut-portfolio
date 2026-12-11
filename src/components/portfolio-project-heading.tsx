import type { Locale } from "@/lib/portfolio-locale";
import type { PortfolioProject } from "@/lib/portfolio-projects";

export function PortfolioProjectHeading({ project, locale, className }: {
  project: PortfolioProject; locale: Locale; className: string;
}) {
  return (
    <h1 className={className}>
      {project.title[locale]}
      {project.searchFocus ? <span className="studio-project-focus mt-control block text-secondary-foreground">{project.searchFocus[locale]}</span> : null}
    </h1>
  );
}
