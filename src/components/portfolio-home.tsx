import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Asterisk, Grid2X2, Plus } from "lucide-react";
import { NavigationLink } from "@/components/ui/navigation";
import { OrvanteHeroFrame, OrvanteManifestoText, OrvanteScrollBar } from "@/components/orvante-hero-frame";
import { OrvanteMotion } from "@/components/orvante-motion";
import { PortfolioContact } from "@/components/portfolio-contact";
import { EditorialFooter } from "@/components/portfolio-patterns";
import { localizedPath, type Locale } from "@/lib/portfolio-locale";
import { featuredProjects } from "@/lib/portfolio-projects";

const copy = {
  th: {
    home: "หน้าแรก", about: "เกี่ยวกับ", works: "ผลงาน", contact: "ติดต่อ", localeLabel: "Switch to English",
    where: "กรุงเทพฯ / ประเทศไทย", title: ["เปลี่ยนโจทย์ที่ซับซ้อน", "ให้เป็นระบบที่ใช้งานได้จริง"], semanticTitle: "เปลี่ยนโจทย์ที่ซับซ้อน ให้เป็นระบบที่ใช้งานได้จริง",
    name: "วิศรุต ปะวันนา", intro: "วิเคราะห์โจทย์ธุรกิจ วางขั้นตอนการทำงาน และทดสอบระบบร่วมกับทีมพัฒนา",
    reach: "ติดต่องาน", view: "ดูผลงาน", shown: "ผลงานที่คัดเลือก", all: "ผลงานทั้งหมด", featured: "กรณีศึกษาเด่น", available: "พร้อมคุยเรื่องงาน", availableAside: ["เปิดรับโอกาสใหม่", "คุยกันได้ครับ"],
    statement: "ผมเชื่อว่าระบบที่ใช้งานได้จริง เริ่มจากการเข้าใจว่าคนทำงานอย่างไร ไม่ใช่เริ่มจากหน้าตาของระบบ ผมช่วยทีมแปลงโจทย์ที่ซับซ้อน ให้เป็นขั้นตอนที่ชัดและตรวจสอบได้",
    sub: "เข้าใจโจทย์ก่อน แล้วทำให้ทีมเห็นตรงกันว่าจะสร้างอะไรและตรวจอย่างไร", subMuted: " ",
    workTitle: ["ผลงานที่คัดเลือก"], workBody: "ดูโจทย์ สิ่งที่ผมรับผิดชอบ และสิ่งที่ส่งมอบจากงานจริง",
    disciplines: ["วิเคราะห์โจทย์", "วางกระบวนการ", "ทดสอบระบบ"], details: "สิ่งที่ผมทำ",
    invitation: "หากมีตำแหน่งหรือโปรเจกต์ที่อยากคุยกัน ติดต่อผมทางอีเมลหรือ LinkedIn ได้ครับ",
    scroll: "เลื่อนลง", story: "อ่านกรณีศึกษา", select: "เลือกดูผลงาน",
    selectedNote: "เปิดแต่ละงานเพื่อดูโจทย์ บทบาท และสิ่งที่ส่งมอบ",
    detailLabels: ["โจทย์", "สิ่งที่ผมทำ", "สิ่งที่ส่งมอบ"]
  },
  en: {
    home: "Home", about: "About", works: "Work", contact: "Contact", localeLabel: "เปลี่ยนเป็นภาษาไทย",
    where: "Bangkok / Thailand", title: ["From complex requirements", "to usable systems"], semanticTitle: "Turning complex requirements into systems people can use",
    name: "Witsarut Pawanna", intro: "I clarify business requirements, map workflows, and test solutions with development teams.",
    reach: "Contact me", view: "View work", shown: "Selected case studies", all: "All projects", featured: "Featured case study", available: "Open to work", availableAside: ["Open to new", "opportunities"],
    statement: "I believe useful systems start with understanding how people work, not how a screen looks. I help teams turn complex requirements into workflows they can explain, build, and test.",
    sub: "Agree on what to build and how to verify it before development starts.", subMuted: " ",
    workTitle: ["Selected work"], workBody: "The problem, what I was responsible for, and what I delivered in each project.",
    disciplines: ["Requirements", "Workflows", "Testing"], details: "What I do",
    invitation: "For roles and project inquiries, reach me by email or on LinkedIn.",
    scroll: "Scroll down", story: "Read the case study", select: "Explore the work",
    selectedNote: "Expand each project to see the brief, my role, and the deliverables.",
    detailLabels: ["The brief", "My contribution", "What I delivered"]
  }
} as const;

export function PortfolioHome({ locale }: { locale: Locale; showLayoutPreview?: boolean }) {
  const t = copy[locale];
  const thai = locale === "th";
  const projects = featuredProjects();
  const path = (route: string) => localizedPath(locale, route);
  const displayCount = String(projects.length).padStart(2, "0");
  return (
    <main className="orvante orvante-home" data-locale={locale} id="home">
      <OrvanteMotion />
      <OrvanteHeroFrame locale={locale} colorMedia
        media={{ src: "/image/witsarut-portrait-cutout.webp", alt: thai ? "ภาพวิศรุต ปะวันนา" : "Portrait of Witsarut Pawanna", label: t.where, caption: t.name }}
        title={t.semanticTitle} titleLines={t.title}
        location={t.where} kicker={t.name} personName={t.name} intro={t.intro} cta={{ href: path("/work"), label: t.view }} secondaryCta={{ href: "#contact", label: t.reach }} resumeDownload={{ href: `/resume/Witsarut-Pawanna-Resume-${thai ? "TH" : "EN"}.pdf`, label: thai ? "ดาวน์โหลดเรซูเม่ (PDF)" : "Download résumé (PDF)" }}
      >
          <div className="orvante-preview" data-enter>
            <div className="orvante-preview-index">
              <strong aria-hidden="true" data-count={projects.length}>{displayCount}</strong>
              <span className="sr-only">{projects.length} </span><span>{t.shown}</span>
              <Link href={path("/work")}>{t.all}<ArrowUpRight aria-hidden="true" /></Link>
            </div>
            {projects.slice(0, 2).map((project, index) => (
              <NavigationLink key={project.slug} asChild className="orvante-preview-feed">
                <Link href={path("/" + project.slug)} aria-label={t.story + ": " + project.title[locale]}>
                  <Image src={project.homeImage?.src ?? project.image} alt="" width={136} height={124} sizes="(max-width: 760px) 38vw, 68px" />
                  <span>{String(index + 1).padStart(2, "0")} · {project.category[locale]}</span>
                  <strong>{project.title[locale]}</strong>
                </Link>
              </NavigationLink>
            ))}
          </div>
      </OrvanteHeroFrame>
      <section className="orvante-manifesto" id="about" aria-label={t.about}>
        <OrvanteScrollBar locale={locale} />
        <div className="orvante-statement" id="statement">
          <OrvanteManifestoText locale={locale} statement={t.statement} />
          <p className="orvante-sub">{t.sub}</p>
        </div>
      </section>
      <section className="orvante-work" id="work" aria-labelledby="work-title">
        <div className="orvante-panel">
          <div className="orvante-panel-intro">
            <h2 id="work-title">{t.workTitle.map(line => <span key={line}>{line}</span>)}</h2>
            <p>{t.workBody}</p>
            <Link href={path("/work")}>{t.all}<ArrowUpRight aria-hidden="true" /></Link>
            <span className="orvante-frost orvante-frost-star"><Asterisk aria-hidden="true" /></span>
            <span className="orvante-frost orvante-frost-grid"><Grid2X2 aria-hidden="true" /></span>
          </div>
          <div className="orvante-card orvante-card-count">
            <div className="orvante-icons" aria-hidden="true">{["✱", "⌘", "↗", "◉", "∴", "✚︎", "◇", "▧"].map(icon => <span key={icon}>{icon}</span>)}</div>
            <strong aria-hidden="true" data-count={projects.length}>{displayCount}</strong>
            <span className="sr-only">{projects.length} </span><p>{t.shown}</p>
          </div>
          <div className="orvante-card orvante-card-detail">
            <p className="orvante-kicker">{t.details}</p>
            <ol>{t.disciplines.map(item => <li key={item}>{item}</li>)}</ol>
            <Asterisk aria-hidden="true" />
          </div>
          <div className="orvante-card orvante-card-portrait" aria-hidden="true"><Image src="/image/profile-portrait.png" alt="" fill sizes="220px" /></div>
        </div>
        <div className="orvante-more">
          <div className="orvante-more-heading">
            <div><h2>{t.select}</h2><p>{t.selectedNote}</p></div>
            <span aria-hidden="true">INDEX / {displayCount}</span>
          </div>
          {projects.map((project, index) => (
            <details className="orvante-case" key={project.slug} open={index === 0 && !!project.homeImage} suppressHydrationWarning={index === 0 && !!project.homeImage}>
              <summary className="orvante-case-trigger">
                <span className="orvante-case-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="orvante-case-title"><strong>{project.title[locale]}</strong><small>{project.category[locale]}</small></span>
                <span className="orvante-case-toggle"><Plus aria-hidden="true" /></span>
              </summary>
              <div className="orvante-case-body">
                <div className="orvante-case-image">
                  <Image src={project.homeImage?.src ?? project.image} alt={project.homeImage?.alt[locale] ?? project.imageAlt[locale]} fill sizes="(max-width: 760px) 88vw, 36vw" />
                </div>
                <div>
                  <dl>
                    {[project.summary[locale], project.role[locale], project.deliverable?.[locale]].map((value, field) => value && (
                      <div key={t.detailLabels[field]}>
                        <dt>{t.detailLabels[field]}</dt><dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <NavigationLink asChild className="orvante-case-link"><Link href={path("/" + project.slug)}>{t.story}<ArrowUpRight aria-hidden="true" /></Link></NavigationLink>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>
      <PortfolioContact locale={locale} invitation={t.invitation} />
      <EditorialFooter locale={locale} />
    </main>
  );
}
