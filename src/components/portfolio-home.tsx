import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArrowLink, ContactLink, EditorialFooter, EditorialHeader } from "@/components/portfolio-patterns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PortfolioContact } from "@/components/portfolio-contact";
import { PortfolioProjectCard } from "@/components/portfolio-project-card";
import { localizedPath, type Locale } from "@/lib/portfolio-locale";
import { featuredProjects, MAX_FEATURED_PROJECTS } from "@/lib/portfolio-projects";

const homeCopy = {
  th: {
    headline: ["เปลี่ยนโจทย์ที่ซับซ้อน", "ให้เป็นระบบที่ใช้งานได้จริง"],
    lead: "ผมทำงานร่วมกับทีมธุรกิจและทีมพัฒนา ตั้งแต่ทำความเข้าใจโจทย์ วางขั้นตอนการทำงาน ไปจนถึงทดสอบว่าสิ่งที่ทำตอบโจทย์จริง",
    profile: [["ที่อยู่", "กรุงเทพฯ ประเทศไทย"], ["เปิดรับ", "งานประจำ / ฟรีแลนซ์"], ["ความถนัด", "วิเคราะห์โจทย์ · วางกระบวนการ · ทดสอบระบบ"]],
    process: [
      ["เข้าใจโจทย์", "ใน MeVote ผมทำงานร่วมกับ BA และ PM เพื่อแยกกติกาของการโหวตแต่ละแบบและเงื่อนไขการเผยแพร่"],
      ["วางขั้นตอน", "ผมแปลงกติกาเป็นลำดับหน้าจอและ Wireframe แยกจังหวะเลือกออกจากจังหวะยืนยัน"],
      ["ตรวจร่วมกับทีม", "ผมทบทวนแบบกับผู้เชี่ยวชาญ UX ที่ผู้ว่าจ้างแต่งตั้ง แล้วปรับหน้าจอตามข้อเสนอแนะและเงื่อนไขใหม่"],
    ],
    principle: "ทำให้รูปแบบการโหวตเข้าใจได้ ก่อนขอให้ผู้ใช้ตัดสินใจ",
    evidence: [
      ["ปัญหา", "MeVote ต้องรองรับการเลือกหนึ่งตัวเลือก หลายตัวเลือก และจัดอันดับในระบบเดียว"],
      ["การตัดสินใจ", "ผมแยกขั้นตอนการเลือกและยืนยัน เพื่อให้ผู้ใช้เห็นกติกาและตรวจคำตอบก่อนลงคะแนน"],
      ["สถานะที่ยืนยันได้", "ทีมพัฒนาเสร็จแล้วและอยู่ระหว่างทดสอบก่อนเปิดใช้งาน"],
    ],
    contactTitle: "มีโจทย์ที่อยากทำให้ชัด หรือระบบที่อยากให้ใช้งานง่ายขึ้น มาคุยกันครับ",
  },
  en: {
    headline: "Turning complex requirements into systems people can use",
    lead: "I work with business and development teams to clarify the problem, map how the work should flow, and test whether the solution meets the need.",
    profile: [["Based in", "Bangkok, Thailand"], ["Available for", "Full-time / Freelance"], ["Focus", "Requirements · Workflows · Testing"]],
    process: [
      ["Understand the problem", "On MeVote, I worked with the BA and PM to clarify the rules for each voting model and how ballots could be published."],
      ["Map the workflow", "I turned the rules into screen flows and wireframes, separating selection from confirmation."],
      ["Review with the team", "I reviewed designs with the client-appointed UX specialist and revised screens as feedback and requirements evolved."],
    ],
    principle: "Make the voting model clear before asking people to decide.",
    evidence: [
      ["Problem", "MeVote had to support single-choice, multiple-choice, and ranked voting in one system."],
      ["Decision", "I separated selection from confirmation so voters could understand the rules and review their choices."],
      ["Verified status", "Development is complete and the product is being tested before launch."],
    ],
    contactTitle: "Have a problem to clarify or a system that could work better? Let’s talk.",
  },
};

export function PortfolioHome({ locale, showLayoutPreview = false }: { locale: Locale; showLayoutPreview?: boolean }) {
  const t = homeCopy[locale];
  const th = locale === "th";
  const projects = featuredProjects();
  const emptySlots = showLayoutPreview ? MAX_FEATURED_PROJECTS - projects.length : 0;
  return (
    <main className="min-w-0 bg-background" id="home">
      <EditorialHeader locale={locale} />
      <section className="studio-hero px-page" aria-labelledby="hero-title">
        <div className="studio-wrap studio-intro-grid mx-auto">
          <div className="min-w-0">
            <p className="studio-byline text-label font-semibold"><span className="studio-monogram" aria-hidden="true">WP</span>{th ? "วิศรุต ปะวันนา" : "Witsarut Pawanna"}</p>
            <h1 id="hero-title" className="studio-intro-title mt-component">{typeof t.headline === "string" ? t.headline : t.headline.map((phrase) => <span key={phrase} className="studio-title-phrase">{phrase}{phrase === t.headline[0] ? " " : null}</span>)}</h1>
            <p className="mt-content max-w-xl text-body-lg text-secondary-foreground">{t.lead}</p>
            <div className="mt-component flex flex-wrap items-center gap-content">
              <Button asChild className="studio-cta"><Link href={localizedPath(locale, "/#work")}>{th ? "ดูผลงานที่คัดเลือก" : "View selected work"}<ArrowUpRight className="size-icon" aria-hidden="true" /></Link></Button>
              <ContactLink variant="secondary">{th ? "ส่งอีเมล" : "Send an email"}</ContactLink>
            </div>
          </div>
          <figure className="studio-portrait">
            <div className="studio-portrait-media relative overflow-hidden bg-media-neutral">
              <Image src="/image/profile-portrait.png" alt={th ? "ภาพวิศรุต ปะวันนา" : "Portrait of Witsarut Pawanna"} fill sizes="(max-width: 767px) 70vw, 300px" className="object-cover object-[center_28%]" priority />
            </div>
            <figcaption className="mt-content flex flex-wrap justify-between gap-control text-caption text-muted-foreground"><span>{th ? "กรุงเทพฯ ประเทศไทย" : "Bangkok, Thailand"}</span><span>PORTFOLIO / 2026</span></figcaption>
          </figure>
        </div>
      </section>
      <section className="studio-work px-page py-section-sm" id="work" aria-labelledby="work-title">
        <div className="studio-wrap mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-content">
            <div><Badge variant="eyebrow">01 / {th ? "แฟ้มผลงาน" : "Portfolio"}</Badge><h2 id="work-title" className="mt-control text-heading font-semibold">{th ? "ผลงานที่คัดเลือก" : "Selected work"}</h2></div>
            <ArrowLink href={localizedPath(locale, "/work")} variant="text">{th ? "ผลงานทั้งหมด" : "All projects"}</ArrowLink>
          </div>
          <div className="portfolio-featured-grid mt-component">
            {projects.map((project, index) => <PortfolioProjectCard key={project.slug} project={project} locale={locale} lead={index === 0} number={index + 1} />)}
            {Array.from({ length: emptySlots }, (_, index) => (
              <div key={index} className="portfolio-empty-slot text-secondary-foreground" data-preview-slot>
                <span className="text-caption font-bold">{String(projects.length + index + 1).padStart(2, "0")} / {th ? "พรีวิวเลย์เอาต์" : "Layout preview"}</span>
                <p className="mt-control text-body">{th ? "พื้นที่สำหรับผลงานถัดไป" : "Space for your next project"}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="about" className="px-page py-section-sm" aria-labelledby="capabilities-title">
        <div className="studio-wrap mx-auto">
          <Badge variant="eyebrow">02 / {th ? "เกี่ยวกับ" : "About"}</Badge>
          <h2 id="capabilities-title" className="mt-control text-heading font-semibold">{th ? "ผมทำงานอย่างไร" : "How I work"}</h2>
          <ol className="mt-component grid gap-content md:grid-cols-3" data-process-steps>
            {t.process.map(([title,description],index) => <li key={title} className="studio-process-step">
              <span className="text-caption font-bold text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-control text-title-sm font-semibold">{title}</h3>
              <p className="mt-control text-body text-secondary-foreground">{description}</p>
            </li>)}
          </ol>
          <dl className="mt-cluster grid gap-content border-t border-border pt-component sm:grid-cols-3">
            {t.profile.map(([label,value]) => <div key={label}><dt className="text-caption font-bold text-muted-foreground">{label}</dt><dd className="mt-control text-body">{value}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="studio-principle px-page py-section-sm" aria-labelledby="principle-title">
        <div className="studio-wrap mx-auto">
          <Badge variant="eyebrow">03 / {th ? "การตัดสินใจจากงานจริง" : "Design decision"}</Badge>
          <h2 id="principle-title" className="mt-control max-w-3xl text-heading font-semibold">“{t.principle}”</h2>
          <dl className="mt-component border-t border-border" data-evidence-summary>
            {t.evidence.map(([label,value]) => <div key={label} className="grid gap-control border-b border-border py-element md:grid-cols-[0.7fr_2fr]"><dt className="text-label font-semibold">{label}</dt><dd className="text-body text-secondary-foreground">{value}</dd></div>)}
          </dl>
          <ArrowLink href={localizedPath(locale, "/mevote#mevote-moment")} variant="text" className="mt-content">{th ? "ดูหน้าจอจริงใน MeVote" : "See the MeVote screens"}</ArrowLink>
        </div>
      </section>
      <PortfolioContact locale={locale} invitation={t.contactTitle} />
      <EditorialFooter locale={locale} />
    </main>
  );
}
