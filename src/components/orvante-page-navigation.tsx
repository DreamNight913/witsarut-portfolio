import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navigation, NavigationLink } from "@/components/ui/navigation";
import { localizedPath, type Locale } from "@/lib/portfolio-locale";
import { projectPath, publishedProjects } from "@/lib/portfolio-projects";

export function OrvanteBreadcrumb({ locale, current }: { locale: Locale; current: string }) {
  const th = locale === "th";
  return (
    <div className="orvante-page-trail">
      <NavigationLink asChild><Link href={localizedPath(locale, "/work")}><ArrowLeft aria-hidden="true" /> {th ? "ผลงานทั้งหมด" : "All projects"}</Link></NavigationLink>
      <span aria-hidden="true">/</span>
      <span>{current}</span>
    </div>
  );
}

export function OrvanteCaseJumps({ locale, links }: { locale: Locale; links: readonly [string, string][] }) {
  const th = locale === "th";
  return (
    <Navigation className="orvante-case-jumps" aria-label={th ? "หัวข้อในกรณีศึกษา" : "Case study sections"}>
      {links.map(([id, label]) => (
        <NavigationLink key={id} asChild><Link href={"#" + id}>{label}<ArrowDown aria-hidden="true" /></Link></NavigationLink>
      ))}
    </Navigation>
  );
}

export function OrvanteNextCase({ locale, slug }: { locale: Locale; slug: string }) {
  const th = locale === "th";
  const projects = publishedProjects();
  const next = projects[(projects.findIndex((item) => item.slug === slug) + 1) % projects.length];
  if (!next || next.slug === slug) return null;
  return (
    <section className="orvante-next-case px-page" aria-label={th ? "กรณีศึกษาถัดไป" : "Next case study"}>
      <NavigationLink className="orvante-next-case-link" asChild>
        <Link href={localizedPath(locale, projectPath(next.slug))}>
          <span><small>{th ? "กรณีศึกษาถัดไป" : "Next case study"}</small><strong>{next.title[locale]}</strong></span>
          <span className="orvante-next-icon"><ArrowUpRight aria-hidden="true" /></span>
        </Link>
      </NavigationLink>
    </section>
  );
}
