import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { OrvanteHeroFrame, OrvanteManifestoText, OrvanteScrollBar } from "@/components/orvante-hero-frame";
import { OrvanteMotion } from "@/components/orvante-motion";
import { NavigationLink } from "@/components/ui/navigation";
import { localizedPath, type Locale } from "@/lib/portfolio-locale";
import { projectPath, publishedProjects, type PortfolioProject } from "@/lib/portfolio-projects";

export function OrvanteInnerHero({ locale, project, error = false }: { locale: Locale; project?: PortfolioProject; error?: boolean }) {
  const th = locale === "th";
  if (project?.slug === "mevote") {
    return (
      <OrvanteHeroFrame
        locale={locale}
        route="/mevote"
        current="work"
        media={{ src: project.homeImage?.src ?? project.image, alt: project.homeImage?.alt[locale] ?? project.imageAlt[locale], label: "MeVote" }}
        title={project.title[locale]}
        titleLines={[project.title[locale]]}
        kicker={th ? "กรณีศึกษา UX/UI" : "UX/UI case study"}
        intro=""
        projectBrief={{
          purpose: th ? "ระบบโหวตออนไลน์สำหรับหน่วยงาน" : "An online voting platform for organizations",
          role: th ? "ผมออกแบบขั้นตอนตั้งแต่เลือกคำตอบ ตรวจคำตอบ ไปจนถึงยืนยันการลงคะแนน" : "I designed the flow for selecting, reviewing, and confirming a vote.",
        }}
        cta={{ href: "#mevote-moment", label: th ? "ดูหน้าจอตัวอย่าง" : "See the voting screens" }}
      />
    );
  }
  const projects = publishedProjects();
  const current = project ? projects.findIndex((item) => item.slug === project.slug) : -1;
  const next = projects.length ? projects[(current + 1) % projects.length] : undefined;
  const secondary = project ?? (error ? next : projects[1]);
  const total = String(projects.length).padStart(2, "0");
  const number = current < 0 ? total : String(current + 1).padStart(2, "0");
  const name = project?.title[locale] ?? (error ? "404" : th ? "ผลงานทั้งหมด" : "All projects");
  const kind = project ? (th ? "กรณีศึกษา" : "Case study") : error ? "404" : (th ? "แฟ้มผลงาน" : "Work index");
  const target = project ? "#case-summary-title" : error ? "#find-your-way" : "#project-list";
  const caseLink = (value: PortfolioProject) => localizedPath(locale, projectPath(value.slug));
  const intro = project?.searchFocus?.[locale] ?? (error ? (th ? "ไม่พบหน้าที่คุณกำลังค้นหา" : "This page has moved or does not exist.") : (th ? "โจทย์ บทบาท และงานที่ผมลงมือทำ" : "The problem, my role, and the work I contributed."));
  const statement = project?.summary[locale] ?? (error ? (th ? "ลองกลับไปที่หน้าแรก หรือเลือกดูกรณีศึกษาจากผลงานทั้งหมด" : "Return home or explore the available case studies.") : (th ? "ทุกกรณีศึกษาเล่าว่าโจทย์คืออะไร ผมรับผิดชอบส่วนไหน และส่งมอบอะไรให้ทีม" : "Each study explains the problem, what I was responsible for, and what I delivered to the team."));
  const titleLines = project?.slug === "ban-prong" ? (th ? ["บ้านโปร่ง", "Walk Run Bike"] : ["Baan Prong", "Walk Run Bike"]) : project || error ? [name] : (th ? ["ผลงาน", "ทั้งหมด"] : ["ALL", "PROJECTS"]);
  const browse = th ? "ผลงานทั้งหมด" : "All projects";
  const cta = project ? (th ? "ดูสรุปและสิ่งที่ส่งมอบ" : "See the case summary") : (error ? (th ? "กลับหน้าแรก" : "Back home") : (th ? "ดูรายการ" : "Explore projects"));
  return (
    <>
      <OrvanteMotion />
      <OrvanteHeroFrame locale={locale} route={project ? projectPath(project.slug) : error ? "/404-preview" : "/work"} current="work" colorMedia={!!project} compact={!project && !error}
        media={project ? { src: project.image, alt: project.imageAlt[locale], label: "CASE / " + number, caption: name } : { src: "/image/profile-portrait.png", alt: th ? "ภาพวิศรุต ปะวันนา" : "Portrait of Witsarut Pawanna", label: error ? "WP / 404" : "WP / INDEX", caption: th ? "วิศรุต ปะวันนา" : "Witsarut Pawanna" }}
        title={name} searchFocus={project?.searchFocus?.[locale]} titleLines={titleLines}
        kicker={kind} intro={intro} cta={{ href: error ? localizedPath(locale, "/") : target, label: cta }}
      >
        <p className="orvante-aside" data-enter>{project?.category[locale] ?? (th ? "วิศรุต ปะวันนา" : "Witsarut Pawanna")}<br />● PORTFOLIO / 2026</p>
        <div className="orvante-preview" data-enter>
          <div className="orvante-preview-index">
            <strong>{error ? "404" : number}</strong>
            <span>{project ? kind : th ? "กรณีศึกษาที่เผยแพร่" : "Published case studies"}</span>
            <Link href={project || error ? localizedPath(locale, "/work") : target}>{project || error ? browse : cta}<ArrowUpRight aria-hidden="true" /></Link>
          </div>
          {secondary && <NavigationLink asChild className="orvante-preview-feed"><Link href={project ? target : caseLink(secondary)} aria-label={project ? cta : secondary.title[locale]}>
            <Image src={secondary.image} alt={secondary.imageAlt[locale]} fill sizes="190px" />
            <span>{th ? "กรณีศึกษา" : "CASE STUDY"}</span><strong>{secondary.title[locale]}</strong>
          </Link></NavigationLink>}
        </div>
        {next && <aside className="orvante-spotlight" data-enter>
          <p className="orvante-spotlight-caption"><span aria-hidden="true">{String(projects.indexOf(next) + 1).padStart(2, "0")} / {total}</span><span>{project ? (th ? "กรณีศึกษาถัดไป" : "Next case study") : (th ? "กรณีศึกษาเด่น" : "Featured case study")}</span></p>
          <h2>{next.title[locale]}</h2>
          <NavigationLink asChild className="orvante-spotlight-image"><Link href={caseLink(next)} aria-label={(th ? "อ่านกรณีศึกษา: " : "Read the case study: ") + next.title[locale]}>
            <Image src={next.image} alt={next.imageAlt[locale]} fill sizes="(max-width: 760px) 90vw, 320px" />
            <span className="orvante-arrow"><ArrowUpRight aria-hidden="true" /></span>
            <span className="orvante-progress" aria-hidden="true"><i /></span>
          </Link></NavigationLink>
        </aside>}
      </OrvanteHeroFrame>
      {(project || error) && <section className="orvante-manifesto orvante-inner-manifesto" aria-label={kind}>
        <OrvanteScrollBar locale={locale} mark={name} target={target} />
        <div className="orvante-statement">
          <OrvanteManifestoText locale={locale} statement={statement} />
        </div>
      </section>}
    </>
  );
}
