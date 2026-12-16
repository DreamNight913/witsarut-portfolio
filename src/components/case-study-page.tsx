import { OrvanteInnerHero } from "@/components/orvante-inner-hero";
import { OrvanteBreadcrumb, OrvanteCaseJumps, OrvanteNextCase } from "@/components/orvante-page-navigation";
import type { PortfolioProject } from "@/lib/portfolio-projects";
import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";
import { ArrowLink, ContactLink, EditorialFooter } from "@/components/portfolio-patterns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { localizedPath, type Locale } from "@/lib/portfolio-locale";

const stages = [
  {
    id: "mevote-discover", image: "discover",
    th: ["ดูรายการและอ่านกติกา", "ผมจัดให้เห็นกติกาในหน้ารายละเอียดก่อนเริ่มลงคะแนน", "ลองให้คนที่ไม่เคยใช้หาเงื่อนไขโดยไม่ต้องมีคนบอก"],
    en: ["Find a vote and read its rules", "I put voting rules on the ballot details screen, before voters make a choice.", "Can a first-time voter find the rules without help?"],
  },
  {
    id: "voting-design-decision", image: "vote",
    th: ["เลือกคำตอบ แล้วยืนยัน", "ผมแยกการเลือกออกจากการส่งคะแนน เพื่อให้ผู้ใช้ตรวจคำตอบอีกครั้งก่อนยืนยัน", "ดูว่าคนแยกได้ไหมว่าตอนนี้แค่เลือกไว้หรือส่งคะแนนแล้ว"],
    en: ["Select, then confirm", "I separated selection from submission so voters can review their choice before confirming.", "Do voters know whether they have selected a choice or submitted it?"],
  },
  {
    id: "mevote-status", image: "states",
    th: ["รู้ว่าโหวตสำเร็จเมื่อไร", "ใช้หน้าจอคนละแบบระหว่างกำลังส่งกับส่งสำเร็จ เพื่อให้ผู้ใช้รู้ว่าควรรอหรือไปต่อ", "ลองกับเครือข่ายช้า แล้วดูว่าคนรู้ไหมว่าควรรอหรือทำอะไรต่อ"],
    en: ["Know when the vote went through", "Distinct processing and success screens show voters when to wait and when to move on.", "On a slow connection, do people know what to do next?"],
  },
  {
    id: "mevote-results", image: "results",
    th: ["อ่านผลคะแนน", "วางอันดับกับสัดส่วนคะแนนไว้ด้วยกันให้อ่านเทียบได้", "ให้คนลองชี้ว่าอะไรคืออันดับ อะไรคือสัดส่วนของคะแนน"],
    en: ["Read the results", "Place rank and vote share together for easy comparison.", "Can viewers tell rank and vote share apart?"],
  },
] as const;

const variations = [
  {
    id: "mevote-ranked", image: "ranked",
    th: ["โหวตแบบจัดอันดับ", "ผมแยกขั้นกำหนดอันดับกับขั้นตรวจลำดับ ให้ผู้ใช้ทวนได้ว่าคำตอบไหนอยู่ลำดับใดก่อนส่ง"],
    en: ["Ranked voting", "I separated assigning ranks from reviewing them so voters can check the order before submitting."],
  },
  {
    id: "mevote-multiple", image: "multiple",
    th: ["โหวตแบบเลือกหลายข้อ", "เมื่อเลือกได้หลายข้อ หน้ายืนยันแสดงทุกคำตอบที่เลือกให้ตรวจพร้อมกัน"],
    en: ["Multiple-choice voting", "When voters can choose several options, the confirmation screen shows all selected answers together."],
  },
  {
    id: "mevote-desktop-mobile", image: "desktop-mobile",
    th: ["หน้ารายละเอียดโหวตบนเดสก์ท็อปและมือถือ", "หน้าจอเดียวกันจัดภาพและรายละเอียดต่างกันตามพื้นที่ แต่ยังเห็นปุ่มลงคะแนนชัดเจนทั้งสองขนาดจอ"],
    en: ["Ballot details on desktop and mobile", "The same ballot adapts its image and details to the available space while keeping the voting action easy to locate."],
  },
] as const;

const admin = [
  {
    id: "mevote-admin-list", image: "admin-list",
    th: ["รายการจัดการโหวต", "ผมวางสถานะไว้ในรายการ เพื่อให้ผู้ดูแลเช็กได้โดยไม่ต้องเปิดทีละโหวต"],
    en: ["Campaign list", "I put statuses in the campaign list so administrators can check them without opening each vote."],
  },
  {
    id: "mevote-admin-overview", image: "admin-overview",
    th: ["แดชบอร์ดภาพรวม", "วางตัวเลขภาพรวมไว้ด้านบน และแยกกราฟแนวโน้มไว้ให้ไล่อ่านต่อ"],
    en: ["Overview dashboard", "Summary figures appear at the top, with trend charts below."],
  },
] as const;

function ScreenSection({ id, number, image, title, caption, locale }: {
  id: string; number: string; image: string; title: string; caption: string; locale: Locale;
}) {
  const src = `/image/projects/mevote-figma-${image}.webp`;
  const th = locale === "th";
  return (
    <Card id={id} className="editorial-evidence scroll-mt-28 overflow-hidden bg-card">
      <figure>
        <div className="relative aspect-video">
          <Image src={src} alt={title} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-contain" />
          <Button asChild variant="ghost" className="absolute inset-0 z-10 h-full w-full rounded-none p-0 hover:bg-transparent">
            <Link href={src} target="_blank" rel="noreferrer" aria-label={`${th ? "เปิดภาพขนาดเต็ม" : "Open full-size image"}: ${title}`} />
          </Button>
        </div>
        <figcaption className="grid gap-content border-t border-border p-component sm:grid-cols-[3rem_1fr]">
          <span aria-hidden="true" className="text-caption font-bold">{number}</span>
          <div>
            <h3 className="text-title-sm font-semibold">{title}</h3>
            <p className="mt-control text-body-sm text-muted-foreground">{caption}</p>
          </div>
        </figcaption>
      </figure>
    </Card>
  );
}

export function CaseStudyPage({ study, locale, project }: { study: CaseStudy; locale: Locale; project: PortfolioProject }) {
  const th = locale === "th";
  const t = th
    ? { contactTitle: "มีระบบที่มีหลายเงื่อนไข และอยากทำให้คนใช้เข้าใจง่ายขึ้นไหม?", talk: "ส่งอีเมล", backHome: "กลับหน้าแรก" }
    : { contactTitle: "Working on a system with complex rules that should feel simple to use?", talk: "Send an email", backHome: "Back home" };
  return <main id="home" data-locale={locale} className="orvante orvante-inner editorial-case min-w-0 bg-background" data-project={study.slug}>
    <OrvanteInnerHero locale={locale} project={project} />

    <div className="orvante-content-block px-page pt-section-sm">
      <div className="mx-auto max-w-portfolio">
        <OrvanteBreadcrumb locale={locale} current={project.title[locale]} />
        <h2 id="case-summary-title" className="sr-only">{th ? "บทบาทและสถานะโครงการ" : "My role and project status"}</h2>
        <dl className="mt-content grid gap-content border-y border-border py-content sm:grid-cols-2">
          <div>
            <dt className="text-caption font-semibold">{th ? "ส่วนที่ผมทำ" : "My contribution"}</dt>
            <dd className="mt-control text-body-sm text-muted-foreground">{th ? "ผมออกแบบหน้าจอสองฝั่ง: ให้ผู้ลงคะแนนตรวจคำตอบก่อนส่ง และให้ผู้ดูแลติดตามสถานะโหวตจากรายการ" : "I designed two interfaces: one for voters to review choices before submitting, and one for admins to track voting status from the campaign list."}</dd>
          </div>
          <div>
            <dt className="text-caption font-semibold">{th ? "สถานะล่าสุดที่ยืนยันได้" : "Last verified status"}</dt>
            <dd className="mt-control text-body-sm text-muted-foreground">{th ? "ทีมพัฒนาเสร็จแล้ว อยู่ช่วงทดสอบก่อนเปิดใช้ ยังไม่มีผลหลังเปิดใช้" : "The team completed development and is testing before launch. No post-launch results are available."}</dd>
          </div>
        </dl>
        <OrvanteCaseJumps locale={locale} links={[
          ["mevote-moment", th ? "หน้าจอผู้ลงคะแนน" : "Voter screens"],
          ["mevote-variations", th ? "มุมมองเพิ่มเติม" : "More design examples"],
          ["mevote-backoffice", th ? "หน้าจอผู้ดูแล" : "Admin screens"],
          ["case-outcome", th ? "สิ่งที่ส่งมอบ" : "Deliverables"],
        ]} />
      </div>
    </div>

    <section className="px-page py-section-sm" aria-labelledby="mevote-moment">
      <div className="mx-auto max-w-portfolio">
        <Badge variant="eyebrow">{th ? "01 / ฝั่งผู้ลงคะแนน" : "01 / Voter experience"}</Badge>
        <h2 id="mevote-moment" className="mt-content text-heading font-semibold">{th ? "จากรายการโหวตถึงผลคะแนน" : "From ballot list to results"}</h2>
        <p className="mt-control text-body-sm text-muted-foreground">{th ? "ภาพจาก Figma: ตัวอย่างโหวตแบบเลือกหนึ่งข้อ ตัวเลขไม่ใช่ผลจริง กดภาพเพื่อขยาย" : "Figma example of a single-choice vote. Figures are illustrative. Select an image to enlarge it."}</p>
        <div className="mt-cluster grid gap-content md:grid-cols-2">
          {stages.map((stage, i) => (
            <ScreenSection key={stage.id} id={stage.id} number={String(i + 1).padStart(2, "0")} image={stage.image} title={stage[locale][0]} caption={stage[locale][1]} locale={locale} />
          ))}
        </div>
        <details id="mevote-ux-review" className="mt-component scroll-mt-28 border-y border-border py-content">
          <summary className="cursor-pointer text-body-sm font-semibold">{th ? "ดูประเด็นที่ควรทดสอบกับผู้ใช้" : "See suggested usability checks"}</summary>
          <ul className="mt-content list-disc space-y-control pl-component text-body-sm text-muted-foreground">
            {stages.map((stage) => <li key={stage.id}>{stage[locale][2]}</li>)}
          </ul>
        </details>
      </div>
    </section>

    <section className="border-t border-border px-page py-section-sm" aria-labelledby="mevote-variations">
      <div className="mx-auto max-w-portfolio">
        <h2 id="mevote-variations" className="scroll-mt-28 text-heading font-semibold">{th ? "ออกแบบให้เข้ากับกติกาและขนาดจอ" : "Designing for different rules and screens"}</h2>
        <div className="mt-cluster grid gap-content md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          {variations.map((stage, i) => (
            <div className={i === 2 ? "min-w-0 md:col-span-2 md:mx-auto md:w-full md:max-w-5xl" : "min-w-0"} key={stage.id}>
              <ScreenSection id={stage.id} number={String(i + 1).padStart(2, "0")} image={stage.image} title={stage[locale][0]} caption={stage[locale][1]} locale={locale} />
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-border px-page py-section-sm" aria-labelledby="mevote-backoffice">
      <div className="mx-auto max-w-portfolio">
        <Badge variant="eyebrow">{th ? "02 / ฝั่งผู้ดูแล" : "02 / Administrator experience"}</Badge>
        <h2 id="mevote-backoffice" className="mt-content scroll-mt-28 text-heading font-semibold">{th ? "หน้าจอสำหรับผู้ดูแลการโหวต" : "Voting administration screens"}</h2>
        <p className="mt-control text-body-sm text-muted-foreground">{th ? "คัดเฉพาะสองหน้าหลัก ปิดชื่อรายการและส่วนบัญชี ตัวเลขเป็นข้อมูลตัวอย่าง" : "Two core screens only. Campaign names and account areas are withheld; figures are illustrative."}</p>
        <div className="mt-cluster grid gap-content md:grid-cols-2">
          {admin.map((stage, i) => (
            <ScreenSection key={stage.id} id={stage.id} number={String(i + 1).padStart(2, "0")} image={stage.image} title={stage[locale][0]} caption={stage[locale][1]} locale={locale} />
          ))}
        </div>
      </div>
    </section>

    <div id="case-outcome" className="orvante-content-block scroll-mt-28 border-t border-border px-page py-section-sm">
      <div className="mx-auto max-w-portfolio">
        <h2 className="text-title-sm font-semibold">{th ? "สิ่งที่ส่งมอบ" : "Deliverables"}</h2>
        <p className="mt-control max-w-3xl text-body-sm text-muted-foreground">{th ? "ผมส่งมอบลำดับหน้าจอ โครงร่าง และแบบ UI ให้ทีมพัฒนาใช้อ้างอิง ครอบคลุมการโหวตแบบเลือกหนึ่งข้อ หลายข้อ และจัดอันดับ" : "I handed off screen flows, wireframes, and UI designs for single-choice, multiple-choice, and ranked voting to the development team."}</p>
      </div>
    </div>

    <section className="editorial-dark editorial-case-contact flex min-h-[30rem] flex-col items-center justify-center px-page py-section text-center"><Badge variant="eyebrow">{locale === "th" ? "ติดต่อ" : "Contact"}</Badge><h2 className="mt-content max-w-[24ch] text-heading font-semibold xl:max-w-none">{t.contactTitle}</h2><div className="mt-cluster flex w-full max-w-xl flex-col justify-center gap-content sm:w-auto sm:max-w-none sm:flex-row"><ContactLink variant="secondary">{t.talk}</ContactLink><ArrowLink href={localizedPath(locale, "/")} variant="secondary">{t.backHome}</ArrowLink><Button asChild variant="outline"><Link href="https://www.linkedin.com/in/witsarut-pawanna-92153031a/" target="_blank" rel="noreferrer">LinkedIn</Link></Button></div></section>
    <OrvanteNextCase locale={locale} slug={project.slug} />
      <EditorialFooter locale={locale} />
  </main>;
}
