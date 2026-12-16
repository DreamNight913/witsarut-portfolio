import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Navigation, NavigationLink } from "@/components/ui/navigation";
import { alternateLocalePath, localizedPath, type Locale } from "@/lib/portfolio-locale";

type Media = { src: string; alt: string; label: string; caption?: string };
type CTA = { href: string; label: string };

export function OrvanteHeroFrame({
  locale, route = "/", current = "home", media, title, searchFocus, titleLines, edition,
  location, kicker, intro, cta, children, colorMedia = false, personName, secondaryCta, resumeDownload, compact = false, projectBrief,
}: {
  locale: Locale;
  route?: string;
  current?: "home" | "work";
  media: Media;
  title: string;
  searchFocus?: string;
  titleLines: readonly string[];
  edition?: string;
  location?: string;
  kicker: string;
  intro: string;
  cta: CTA;
  children?: ReactNode;
  colorMedia?: boolean;
  personName?: string;
  secondaryCta?: CTA;
  resumeDownload?: CTA;
  compact?: boolean;
  projectBrief?: { purpose: string; role: string };
}) {
  const th = locale === "th";
  const path = (value: string) => localizedPath(locale, value);
  const here = path(route);
  const work = th ? "ผลงาน" : "Work";
  const contact = th ? "ติดต่องาน" : "Contact";
  return (
    <section className={compact || projectBrief ? "orvante-hero orvante-hero-compact" : "orvante-hero"} aria-labelledby="hero-title">
      <div className="orvante-board">
        <header className="orvante-top" data-enter>
          <Navigation className="orvante-nav" aria-label={th ? "เมนูหลัก" : "Primary navigation"}>
            <Link href={path("/")} aria-current={current === "home" ? "page" : undefined}>{th ? "หน้าแรก" : "Home"}</Link>
            <Link href={current === "home" ? "#about" : path("/#about")}>{th ? "เกี่ยวกับ" : "About"}</Link>
            <Link href={path("/work")} aria-current={current === "work" ? (route === "/work" ? "page" : "location") : undefined}>{work}</Link>
          </Navigation>
          <p className="orvante-location">{location ?? (th ? "กรุงเทพฯ / ประเทศไทย" : "Bangkok / Thailand")}<br />PORTFOLIO / 2026</p>
          <div className="orvante-header-actions">
            <NavigationLink asChild className="orvante-language"><Link href={alternateLocalePath(locale, here)} hrefLang={th ? "en" : "th"} lang={th ? "en" : "th"} aria-label={th ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}>{th ? "EN" : "TH"}</Link></NavigationLink>
          <NavigationLink asChild className="orvante-button orvante-top-contact"><Link href={current === "home" ? "#contact" : path("/#contact")} aria-label={contact}><span>{contact}</span><ArrowUpRight aria-hidden="true" /></Link></NavigationLink>
          </div>
        </header>
        {projectBrief ? (
          <div className="orvante-compact-content grid min-w-0 items-center gap-cluster pb-component lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" data-project-brief>
            <div className="min-w-0">
              <p className="orvante-kicker">{kicker}</p>
              <h1 id="hero-title">{title}</h1>
              <p><strong className="font-semibold text-[var(--photo-espresso)]">{projectBrief.purpose}</strong></p>
              <p>{projectBrief.role}</p>
              <div className="orvante-hero-actions">
                <NavigationLink asChild className="orvante-button">
                  <Link href={cta.href}>{cta.label}<ArrowUpRight aria-hidden="true" /></Link>
                </NavigationLink>
              </div>
            </div>
            <figure className="relative aspect-[8/5] min-w-0 overflow-hidden rounded-2xl border border-border">
              <Image src={media.src} alt={media.alt} fill priority sizes="(max-width: 1023px) 100vw, 55vw" className="object-cover" />
            </figure>
          </div>
        ) : compact ? <div className="orvante-compact-content"><h1 id="hero-title">{title}</h1><p>{intro}</p></div> : <>
        <figure className={colorMedia ? "orvante-photo orvante-photo-color" : "orvante-photo"} data-enter>
          <Image src={media.src} alt={media.alt} fill priority sizes="(max-width: 760px) 100vw, 55vw" />
        </figure>
        <div className="orvante-portrait-caption" data-enter><span>{media.label}</span>{media.caption ? <span>{media.caption}</span> : null}</div>
        <div className="orvante-hero-title">
          <div>{personName ? <p className="orvante-person-name">{personName}</p> : null}
          <h1 id="hero-title"><span className="sr-only">{title}{searchFocus ? <> <span className="studio-project-focus">{searchFocus}</span></> : null}</span>{titleLines.map((line) => <span key={line} aria-hidden="true" className="orvante-title-line"><span>{line}</span></span>)}</h1></div>
          {edition ? <span className="orvante-edition" aria-hidden="true">{edition}</span> : null}
        </div>
        <div className="orvante-bio" data-enter>
          {!personName ? <p className="orvante-kicker">● &nbsp; ({kicker})</p> : null}
          <p>{intro}</p>
          <div className="orvante-hero-actions"><NavigationLink asChild className="orvante-button"><Link href={cta.href}>{cta.label}<ArrowUpRight aria-hidden="true" /></Link></NavigationLink>
          {secondaryCta ? <NavigationLink asChild className="orvante-secondary-cta"><Link href={secondaryCta.href}>{secondaryCta.label}</Link></NavigationLink> : null}
          {resumeDownload ? <NavigationLink asChild className="orvante-secondary-cta orvante-resume-download"><a href={resumeDownload.href} download>{resumeDownload.label}</a></NavigationLink> : null}</div>
        </div>
        {children}
        </>}
      </div>
    </section>
  );
}

export function OrvanteScrollBar({ locale, mark, target = "#statement" }: { locale: Locale; mark?: string; target?: string }) {
  const th = locale === "th";
  return <div className="orvante-scroll-bar"><span>{mark ?? (th ? "วิศรุต ปะวันนา" : "Witsarut Pawanna")} <i>2026</i></span><Link href={target}>{th ? "เลื่อนลง" : "Scroll down"}<span><ArrowDown aria-hidden="true" /></span></Link><i>{th ? "แฟ้มผลงาน" : "PORTFOLIO"}</i></div>;
}

export function OrvanteManifestoText({ locale, statement }: { locale: Locale; statement: string }) {
  const words = Array.from(new Intl.Segmenter(locale, { granularity: "word" }).segment(statement));
  return <p className="orvante-statement-text"><span className="sr-only">{statement}</span><span aria-hidden="true">{words.map(({segment, isWordLike}, index) => isWordLike ? <span key={index} className="orvante-word">{segment}</span> : segment)}</span></p>;
}
