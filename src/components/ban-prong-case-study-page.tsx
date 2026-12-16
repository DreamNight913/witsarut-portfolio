import { OrvanteInnerHero } from "@/components/orvante-inner-hero";
import { OrvanteBreadcrumb, OrvanteCaseJumps, OrvanteNextCase } from "@/components/orvante-page-navigation";
import { PortfolioAnswerSummary } from "@/components/portfolio-answer-summary";
import type { PortfolioProject } from "@/lib/portfolio-projects";
import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";
import { ArrowLink, ContactLink, EditorialFooter } from "@/components/portfolio-patterns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { localizedPath, type Locale } from "@/lib/portfolio-locale";

const journey = [
  ["entry", "เข้าสู่กิจกรรมผ่าน LINE", "หน้าเริ่มบอกว่ากิจกรรมคืออะไร แล้วให้เข้าสู่ระบบผ่าน LINE", "Enter through LINE", "The entry screen explains the activity and gives visitors a LINE sign-in."],
  ["hub", "เลือกสิ่งที่จะทำจากหน้าหลัก", "เมนูด้านล่างแยกแผนที่ สแกน แต่งตัว และโปรไฟล์ออกจากกัน", "Find the main actions", "The bottom navigation separates the map, scanner, wardrobe, and profile."],
  ["activity-map", "เห็นเส้นทางและจุดเช็กอิน", "วางตัวเลือกกิจกรรมไว้เหนือแผนที่ เพื่อให้ผู้เข้าร่วมเห็นจุดเช็กอินของเส้นทางที่เลือก", "See routes and check-in stops", "The activity selector sits above the map so participants can see the stops on the selected route."],
  ["walk-route", "กลับมาดูเส้นทางเดินที่เริ่มแล้ว", "แผนที่แสดงสถานะว่ากำลังทำภารกิจ และคงทางเข้ากล้องสแกนไว้", "Return to an active walking route", "The map shows the active mission and keeps QR scanning available."],
  ["alternate-route", "ตรวจเงื่อนไขเส้นทางวิ่ง", "หน้ารายละเอียดบอกจุดที่ต้องไปและให้ยืนยันก่อนเริ่มภารกิจ", "Review the running challenge", "Show the required stops and ask for confirmation before the mission starts."],
  ["check-in-cards", "ดูรายละเอียดสถานที่", "การ์ดแยกภาพ จุดแวะ เวลา และคำอธิบาย ช่วยให้เลือกจุดที่จะไปต่อได้", "Explore stop details", "Separate the landmark image, hours, and description so participants can choose where to go next."],
  ["bike-route", "เลือกเส้นทางปั่นจักรยาน", "แยกแผนที่และเงื่อนไขของการปั่นออกจากกิจกรรมเดินหรือวิ่ง", "Choose a cycling route", "Show a separate cycling map and mission rules rather than reusing the walking or running flow."],
  ["check-in-followup", "สแกนและรู้เมื่อได้รับรางวัล", "แยกหน้าสแกน QR Code ออกจากข้อความยืนยันและจำนวนเหรียญที่ได้รับ", "Scan and confirm the reward", "Show QR capture separately from the success state and the points earned."],
] as const;

const secondary = [
  ["character-setup", "เริ่มจากตัวละครและไอเทม", "ให้ผู้เล่นเห็นตัวละครกับไอเทมเริ่มต้นก่อนยืนยัน", "Start with a character and items", "Show the starting character and items before confirmation."],
  ["wardrobe", "แต่งตัวและดูตัวอย่าง", "ให้ผู้เล่นเห็นตัวละครก่อนและหลังเลือกเครื่องแต่งกาย", "Customize and preview", "Let players compare the character before and after choosing accessories."],
  ["profile", "กลับมาดูโปรไฟล์", "โปรไฟล์แยกความคืบหน้าออกจากหน้าทำกิจกรรม และปิดข้อมูลระบุบัญชีในภาพนี้", "Return to the profile", "The profile keeps progress separate from activities, and this image hides account details."],
  ["merchant-concept", "แนวคิดให้คะแนนร้านค้าในระยะที่สอง", "ตัวอย่างหน้าจอให้ดาวหลังทำกิจกรรม เป็นแนวคิดระยะที่สอง ไม่ใช่หลักฐานว่าเปิดให้ใช้แล้ว", "Phase-two merchant rating concept", "This post-activity rating screen is a phase-two concept, not evidence of a live feature."],
] as const;

type Screen = (typeof journey)[number] | (typeof secondary)[number];

function ScreenGrid({ screens, locale }: { screens: readonly Screen[]; locale: Locale }) {
  return (
    <div className="mt-cluster grid auto-rows-fr gap-content md:grid-cols-2">
      {screens.map(([image, titleTh, bodyTh, titleEn, bodyEn], i) => {
        const th = locale === "th";
        const title = th ? titleTh : titleEn;
        const src = `/image/projects/ban-prong/${image}.webp`;
        return (
          <Card key={image} className="editorial-evidence min-w-0 overflow-hidden bg-card">
            <figure className="flex h-full flex-col">
              <div className="relative aspect-video bg-background">
                <Image src={src} alt={title} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-contain" />
                <Button asChild variant="ghost" className="absolute inset-0 z-10 h-full w-full rounded-none p-0 hover:bg-transparent">
                  <Link href={src} target="_blank" rel="noreferrer" aria-label={`${th ? "เปิดภาพขนาดเต็ม" : "Open full-size image"}: ${title}`} />
                </Button>
              </div>
              <figcaption className="min-h-[15.5rem] flex-1 border-t border-border p-4 min-[380px]:min-h-[14.5rem] lg:min-h-[12.5rem] lg:p-component xl:min-h-[10.5rem]">
                <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-baseline gap-control">
                  <span aria-hidden="true" className="text-caption font-bold">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-title-sm font-semibold">{title}</h3>
                </div>
                <p className="mt-control text-body-sm text-muted-foreground">{th ? bodyTh : bodyEn}</p>
              </figcaption>
            </figure>
          </Card>
        );
      })}
    </div>
  );
}

const pageLabels = {
  th: {
    role: "บทบาท",
    roleValue: "นักออกแบบ UX/UI",
    surface: "ช่องทาง",
    surfaceValue: "เว็บไซต์สำหรับมือถือ",
    focus: "จุดเน้น",
    focusValue: "สำรวจพื้นที่ · เช็กอิน · เหรียญ · รางวัล",
    overview: "ภาพรวม",
    challenge: "โจทย์สำคัญ",
    process: "กระบวนการ",
    outcome: "สิ่งที่ส่งมอบและบทเรียน",
    backHome: "กลับหน้าแรก",
    talk: "ส่งอีเมล",
    contact: "ติดต่อ",
    imageCaption: "หน้าจอแผนที่เส้นทางและระบบแต่งตัวละครของบ้านโป่ง Walk Run Bike",
    flowEyebrow: "01 / เส้นทางผู้เข้าร่วม",
    flowTitle: "เลือกกิจกรรม ดูแผนที่ และเช็กอิน",
    flowIntro: "หน้าจอจาก Figma ต้นฉบับ ไม่ใช่ภาพจากระบบจริง กดรูปเพื่อขยาย",
    secondaryEyebrow: "02 / ตัวละครและโปรไฟล์",
    secondaryTitle: "สิ่งที่ผู้เล่นกลับมาทำได้นอกกิจกรรม",
    secondaryIntro: "ดูส่วนตัวละครและโปรไฟล์ที่ผมออกแบบ พร้อมแนวคิดร้านค้าระยะที่สองที่แยกจากงานหลัก",
  },
  en: {
    role: "Role",
    roleValue: "UX/UI Designer",
    surface: "Platform",
    surfaceValue: "Mobile Website",
    focus: "Focus",
    focusValue: "Local discovery · Check-in · Coins · Rewards",
    overview: "Overview",
    challenge: "Core challenge",
    process: "Process",
    outcome: "Deliverables and reflection",
    backHome: "Back home",
    talk: "Send an email",
    contact: "Contact",
    imageCaption: "Route map and avatar customization screens for Ban Pong Walk Run Bike.",
    flowEyebrow: "01 / Participant journey",
    flowTitle: "Choose an activity, find the route, and check in",
    flowIntro: "Screens from the original Figma design, not live product screenshots. Select an image to enlarge it.",
    secondaryEyebrow: "02 / Characters and profile",
    secondaryTitle: "What participants can return to between activities",
    secondaryIntro: "See the avatar and profile design, plus a separately labeled phase-two merchant concept.",
  },
} as const;

export function BanProngCaseStudyPage({ study, locale, project }: { study: CaseStudy; locale: Locale; project: PortfolioProject }) {
  const t = study.copy[locale];
  const th = locale === "th";
  const labels = pageLabels[locale];
  const facts = [
    [labels.role, labels.roleValue],
    [labels.surface, labels.surfaceValue],
    [labels.focus, labels.focusValue],
  ];

  return (
    <main id="home" data-locale={locale} className="orvante orvante-inner editorial-case min-w-0 bg-background" data-project={study.slug}>
      <OrvanteInnerHero locale={locale} project={project} />

      <section className="orvante-content-block px-page py-section-sm">
        <div className="mx-auto max-w-portfolio">
        <OrvanteBreadcrumb locale={locale} current={project.title[locale]} />
          <div className="border-b border-border pb-content">
            <Badge variant="eyebrow">{t.eyebrow}</Badge>
          </div>
          <div className="grid gap-block pt-cluster xl:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.8fr)]">
            <div className="editorial-reveal">
              <h2 className="text-heading font-semibold">{th ? "มองภาพรวม" : "Project overview"}</h2>{project.searchFocus ? <p className="studio-project-focus mt-control">{project.searchFocus[locale]}</p> : null}
              <p className="mt-component max-w-4xl text-body-lg text-secondary-foreground">{t.subtitle}</p>
            </div>
            <dl className="border-t border-border">
              {facts.map(([label, value]) => (
                <div className="grid gap-control border-b border-border py-element sm:grid-cols-[9rem_1fr]" key={label}>
                  <dt className="text-caption font-bold">{label}</dt>
                  <dd className="text-body-sm text-secondary-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <PortfolioAnswerSummary project={project} locale={locale} />
        <OrvanteCaseJumps locale={locale} links={[["case-summary-title", th ? "สรุป" : "Summary"], ["activity-flow", th ? "ลำดับการใช้งาน" : "Activity flow"], ["ban-prong-secondary", th ? "ตัวละครและโปรไฟล์" : "Characters and profile"], ["case-outcome", th ? "สิ่งที่ส่งมอบ" : "Deliverables"]]} />
        </div>
      </section>

      <section className="border-t border-border px-page py-section-sm">
        <div className="mx-auto max-w-portfolio">
          <Card className="editorial-evidence overflow-hidden bg-card">
            <figure>
              <div className="relative aspect-square min-h-[20rem] bg-background sm:aspect-[8/5]">
                <Image
                  alt={labels.imageCaption}
                  className="object-contain p-content sm:p-cluster"
                  fill
                  priority
                  sizes="(max-width: 1535px) 100vw, 1536px"
                  src={project.image}
                />
              </div>
              <figcaption className="border-t border-border p-component text-body-sm text-muted-foreground">
                {labels.imageCaption}
              </figcaption>
            </figure>
          </Card>
        </div>
      </section>

      <section className="border-t border-border px-page py-section-sm">
        <div className="mx-auto grid max-w-portfolio gap-block lg:grid-cols-2">
          <div>
            <Badge variant="eyebrow">{labels.overview}</Badge>
            <h2 className="mt-content max-w-[18ch] text-heading font-semibold xl:max-w-none">{t.overviewTitle}</h2>
            <p className="mt-component max-w-2xl text-body-lg text-secondary-foreground">{t.overview}</p>
          </div>
          <div>
            <Badge variant="eyebrow">{labels.challenge}</Badge>
            <h2 className="mt-content max-w-[18ch] text-heading font-semibold xl:max-w-none">{t.challengeTitle}</h2>
            <p className="mt-component max-w-2xl text-body-lg text-secondary-foreground">{t.challenge}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-border px-page py-section-sm">
        <div className="mx-auto max-w-portfolio">
          <div className="grid gap-component md:grid-cols-[0.65fr_1.35fr] xl:grid-cols-[10rem_1fr]">
            <Badge variant="eyebrow">{labels.process}</Badge>
            <h2 className="max-w-[20ch] text-heading font-semibold xl:max-w-none">{t.processTitle}</h2>
          </div>
          <div className="mt-block border-t border-border">
            {t.steps.map((step, index) => (
              <div className="grid gap-content border-b border-border py-row md:grid-cols-[4rem_0.55fr_1.45fr]" key={step.title}>
                <span className="text-caption font-bold">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-title-sm font-semibold">{step.title}</h3>
                <p className="text-body text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border px-page py-section-sm" aria-labelledby="activity-flow">
        <div className="mx-auto max-w-portfolio">
          <Badge variant="eyebrow">{labels.flowEyebrow}</Badge>
          <h2 id="activity-flow" className="mt-content scroll-mt-28 text-heading font-semibold">{labels.flowTitle}</h2>
          <p className="mt-control max-w-3xl text-body-sm text-muted-foreground">{labels.flowIntro}</p>
          <ScreenGrid screens={journey} locale={locale} />
        </div>
      </section>

      <section className="border-t border-border px-page py-section-sm" aria-labelledby="ban-prong-secondary">
        <div className="mx-auto max-w-portfolio">
          <Badge variant="eyebrow">{labels.secondaryEyebrow}</Badge>
          <h2 id="ban-prong-secondary" className="mt-content scroll-mt-28 text-heading font-semibold">{labels.secondaryTitle}</h2>
          <p className="mt-control max-w-3xl text-body-sm text-muted-foreground">{labels.secondaryIntro}</p>
          <ScreenGrid screens={secondary} locale={locale} />
        </div>
      </section>

      <section className="border-t border-border px-page py-section-sm">
        <div className="mx-auto grid max-w-portfolio gap-block xl:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Badge variant="eyebrow">{labels.outcome}</Badge>
            <h2 id="case-outcome" className="mt-content max-w-[18ch] text-heading font-semibold xl:max-w-none">{t.reflectionTitle}</h2>
            <p className="mt-component max-w-3xl text-body-lg text-secondary-foreground">{t.reflection}</p>
          </div>
          <div>
            <h3 className="text-caption font-bold">{t.deliverablesTitle}</h3>
            <ul className="mt-content border-t border-border">
              {t.deliverables.map((deliverable) => (
                <li className="border-b border-border py-element text-body-lg" key={deliverable}>{deliverable}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="editorial-dark editorial-case-contact flex min-h-[30rem] flex-col items-center justify-center px-page py-section text-center">
        <Badge variant="eyebrow">{labels.contact}</Badge>
        <h2 className="mt-content max-w-[24ch] text-heading font-semibold xl:max-w-none">{t.contactTitle}</h2>
        <div className="mt-cluster flex w-full max-w-xl flex-col justify-center gap-content sm:w-auto sm:max-w-none sm:flex-row">
          <ContactLink variant="secondary">{labels.talk}</ContactLink>
          <ArrowLink href={localizedPath(locale, "/")} variant="secondary">{labels.backHome}</ArrowLink>
          <Button asChild variant="outline">
            <Link href="https://www.linkedin.com/in/witsarut-pawanna-92153031a/" target="_blank" rel="noreferrer">LinkedIn</Link>
          </Button>
        </div>
      </section>
      <OrvanteNextCase locale={locale} slug={project.slug} />
      <EditorialFooter locale={locale} />
    </main>
  );
}
