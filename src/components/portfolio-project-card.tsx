import Image from "next/image";
import Link from "next/link";
import { localizedPath } from "@/lib/portfolio-locale";
import { projectPath } from "@/lib/portfolio-projects";
import { ArrowLink, type Locale } from "@/components/portfolio-patterns";
import { NavigationLink } from "@/components/ui/navigation";
import type { PortfolioProject } from "@/lib/portfolio-projects";

export function PortfolioProjectCard({ project, locale, number, lead = false }: {
  project: PortfolioProject; locale: Locale; number: number; lead?: boolean;
}) {
  const title = project.title[locale];
  const th = locale === "th";
  const label = th ? "อ่านกรณีศึกษา" : "Read case study";
  const facts = [
    [th ? "โจทย์" : "Problem", project.summary[locale]],
    [th ? "สิ่งที่ผมทำ" : "My contribution", project.role[locale]],
    ...(project.deliverable ? [[th ? "สิ่งที่ส่งมอบ" : "Deliverable", project.deliverable[locale]]] : []),
  ];
  const media = (
    <div className="portfolio-project-media relative overflow-hidden bg-media-neutral">
      <Image src={project.image} alt={project.imageAlt[locale]} fill sizes={lead ? "(max-width: 767px) 100vw, 60vw" : "(max-width: 767px) 100vw, 36vw"} className="object-contain p-component" />
    </div>
  );
  return <article className={`portfolio-project-card min-w-0 ${lead ? "portfolio-project-lead" : ""}`} data-project-card={project.slug}>
    <NavigationLink asChild className="portfolio-media-link block"><Link href={localizedPath(locale, projectPath(project.slug))} aria-label={`${label}: ${title}`}>{media}</Link></NavigationLink>
    <div className="border-b border-border py-component">
      <p className="portfolio-accent-text text-caption font-bold">{lead ? (locale === "th" ? "งานแนะนำ" : "Featured") : String(number).padStart(2, "0")} / {project.category[locale]}</p>
      <h3 className="portfolio-work-heading mt-control">{title}</h3>
      {project.contributionRole && <p className="portfolio-project-role mt-control text-body-sm text-secondary-foreground">{th ? "บทบาท: " : "Role: "}{project.contributionRole[locale]}</p>}
      <dl className="mt-content grid gap-control" data-project-facts>{facts.map(([label, value]) => <div className="studio-project-fact" key={label}><dt className="text-label font-semibold">{label}</dt><dd className="min-w-0 text-body-sm text-secondary-foreground">{value}</dd></div>)}</dl>
      <ArrowLink href={localizedPath(locale, projectPath(project.slug))} className="mt-content w-fit" variant="text">{label}</ArrowLink>
    </div>
  </article>;
}
