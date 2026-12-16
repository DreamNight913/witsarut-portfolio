import Image from "next/image";
import Link from "next/link";
import { OrvanteHeroFrame } from "@/components/orvante-hero-frame";
import { OrvanteBreadcrumb, OrvanteCaseJumps, OrvanteNextCase } from "@/components/orvante-page-navigation";
import { ContactLink, EditorialFooter } from "@/components/portfolio-patterns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Locale } from "@/lib/portfolio-locale";
import type { PortfolioProject } from "@/lib/portfolio-projects";

import { visualCaseCopy } from "@/lib/visual-case-copy";

type Screen = { image: string; th: readonly [string, string]; en: readonly [string, string] };
type CaseSlug = keyof typeof visualCaseCopy;

function ScreenGrid({ screens, locale, slug }: { screens: readonly Screen[]; locale: Locale; slug: string }) {
  return (
    <div className="mt-cluster grid auto-rows-fr gap-content md:grid-cols-2">
      {screens.map(({ image, ...copy }, i) => {
        const [title, caption] = copy[locale];
        const src = `/image/projects/${slug}/${image}.webp`;
        return (
          <Card key={image} className="editorial-evidence min-w-0 overflow-hidden bg-card">
            <figure>
              <div className="relative aspect-video">
                <Image src={src} alt={title} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-contain" />
                <Button asChild variant="ghost" className="absolute inset-0 z-10 h-full w-full rounded-none p-0 hover:bg-transparent">
                  <Link href={src} target="_blank" rel="noreferrer" aria-label={`${locale === "th" ? "เปิดภาพขนาดเต็ม" : "Open full-size image"}: ${title}`} />
                </Button>
              </div>
              <figcaption className={`border-t border-border p-4 min-[380px]:min-h-[14.5rem] lg:min-h-[12.5rem] lg:p-component xl:min-h-[10.5rem] ${(slug === "queue-management" || slug === "emr") ? "min-h-[16.75rem]" : "min-h-[15.5rem]"}`}>
                <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-baseline gap-control">
                  <span aria-hidden="true" className="text-caption font-bold">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-title-sm font-semibold">{title}</h3>
                </div>
                <p className="mt-control text-body-sm text-muted-foreground">{caption}</p>
              </figcaption>
            </figure>
          </Card>
        );
      })}
    </div>
  );
}

export function VisualCaseStudy({ slug, locale, project }: { slug: CaseSlug; locale: Locale; project: PortfolioProject }) {
  const th = locale === "th";
  const design = visualCaseCopy[slug];
  const sectionId = (i: number) => `${slug}-${i === 0 ? "journey" : "support"}`;
  const scopeId = `${slug}-scope`;
  return (
    <main id="home" data-locale={locale} className="orvante orvante-inner editorial-case min-w-0 bg-background" data-project={project.slug}>
      <OrvanteHeroFrame locale={locale} route={`/${slug}`} current="work"
        media={{ src: project.image, alt: project.imageAlt[locale], label: project.title[locale] }}
        title={project.title[locale]} titleLines={[project.title[locale]]} intro=""
        kicker={th ? "กรณีศึกษา UX/UI" : "UX/UI case study"}
        projectBrief={{ purpose: design.purpose[locale], role: project.role[locale] }}
        cta={{ href: `#${sectionId(0)}`, label: th ? "ดูหน้าจอตัวอย่าง" : "See the screens" }}
      />
      <div className="orvante-content-block px-page pt-section-sm">
        <div className="mx-auto max-w-portfolio">
          <OrvanteBreadcrumb locale={locale} current={project.title[locale]} />
          <dl className="mt-content grid gap-content border-y border-border py-content sm:grid-cols-2">
            <div><dt className="text-caption font-semibold">{th ? "โจทย์ของงาน" : "Design problem"}</dt><dd className="mt-control text-body-sm text-muted-foreground">{project.summary[locale]}</dd></div>
            <div><dt className="text-caption font-semibold">{th ? "สิ่งที่ยืนยันได้" : "What this case shows"}</dt><dd className="mt-control text-body-sm text-muted-foreground">{project.outcome?.[locale]}</dd></div>
          </dl>
          <OrvanteCaseJumps locale={locale} links={[[sectionId(0), design.labels[0][0][locale]], [sectionId(1), design.labels[1][0][locale]], [scopeId, th ? "ขอบเขตงานออกแบบ" : "Design scope"]]} />
        </div>
      </div>
      {design.sections.map((screens, i) => {
        const [eyebrow, title] = design.labels[i];
        const anchor = sectionId(i);
        return (
          <section key={anchor} data-case-section={i + 1} className={i === 0 ? "px-page py-section-sm" : "border-t border-border px-page py-section-sm"} aria-labelledby={anchor}>
            <div className="mx-auto max-w-portfolio">
              <Badge variant="eyebrow">{i === 0 ? "01" : "02"} / {eyebrow[locale]}</Badge>
              <h2 id={anchor} className="mt-content scroll-mt-28 text-heading font-semibold">{title[locale]}</h2>
              <p className="mt-control text-body-sm text-muted-foreground">{th ? "กดภาพเพื่อเปิดดูขนาดเต็ม" : "Open an image to see it full-size."}</p>
              <ScreenGrid screens={screens} locale={locale} slug={slug} />
            </div>
          </section>
        );
      })}
      <section id={scopeId} className="orvante-content-block scroll-mt-28 border-t border-border px-page py-section-sm">
        <div className="mx-auto max-w-portfolio">
          <h2 className="text-title-sm font-semibold">{th ? "ขอบเขตงานออกแบบ" : "Design scope"}</h2>
          <p className="mt-control max-w-3xl text-body-sm text-muted-foreground">{project.deliverable?.[locale]}</p>
        </div>
      </section>
      <section className="editorial-dark editorial-case-contact flex flex-col items-center justify-center px-page py-section text-center">
        <h2 className="text-heading font-semibold">{th ? "คุยกันเรื่องงานออกแบบระบบ" : "Let’s talk about designing systems"}</h2>
        <div className="mt-component"><ContactLink variant="secondary">{th ? "ส่งอีเมล" : "Send an email"}</ContactLink></div>
      </section>
      <OrvanteNextCase locale={locale} slug={project.slug} />
      <EditorialFooter locale={locale} />
    </main>
  );
}
