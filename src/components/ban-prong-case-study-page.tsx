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
    imageCaption: "หน้าจอเปิดประสบการณ์และระบบแต่งตัวละครของบ้านโปร่ง Walk Run Bike",
    flowEyebrow: "หลักฐานกระบวนการ",
    flowTitle: "ลำดับหน้าจอที่เชื่อมกิจกรรม ตัวละคร และรางวัล",
    flowIntro: "User Flow ครอบคลุมตั้งแต่การเข้าสู่ระบบ การเลือกกิจกรรมและเส้นทาง การเช็กอิน ไปจนถึงการแต่งตัวละคร โปรไฟล์ และแนวคิดร้านค้าในระยะที่สอง",
    flowCaptions: [
      "ภาพรวมการเข้าสู่ระบบ ตัวละคร การแต่งตัว และแผนที่กิจกรรม",
      "รายละเอียดการ์ดเช็กอิน การปั่นจักรยาน โปรไฟล์ และแนวคิดระยะที่สอง",
    ],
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
    imageCaption: "Experience entry and character-customization screens for Baan Prong Walk Run Bike.",
    flowEyebrow: "Process evidence",
    flowTitle: "A screen system connecting activities, characters, and rewards",
    flowIntro: "The user flow covers sign-in, activity and route selection, check-ins, character customization, profile states, and the phase-two merchant concept.",
    flowCaptions: [
      "System overview covering entry, character setup, customization, and activity maps.",
      "Check-in cards, cycling states, profile screens, and the phase-two concept in detail.",
    ],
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
            <Badge variant="eyebrow">02 / {t.eyebrow}</Badge>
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
        <OrvanteCaseJumps locale={locale} links={[["case-summary-title", th ? "สรุป" : "Summary"], ["activity-flow", th ? "ลำดับการใช้งาน" : "Activity flow"], ["case-outcome", th ? "สิ่งที่ส่งมอบ" : "Deliverables"]]} />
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
                  src={study.image}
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

      <section className="border-t border-border px-page py-section-sm">
        <div className="mx-auto max-w-portfolio">
          <div className="grid gap-component md:grid-cols-[0.65fr_1.35fr] xl:grid-cols-[10rem_1fr]">
            <Badge variant="eyebrow">{labels.flowEyebrow}</Badge>
            <div>
              <h2 id="activity-flow" className="max-w-[22ch] text-heading font-semibold xl:max-w-none">{labels.flowTitle}</h2>
              <p className="mt-component max-w-3xl text-body-lg text-secondary-foreground">{labels.flowIntro}</p>
            </div>
          </div>
          <div className="mt-block grid gap-component lg:grid-cols-2">
            {[
              "/image/projects/ban-prong-user-flow-overview.png",
              "/image/projects/ban-prong-user-flow-detail.png",
            ].map((src, index) => (
              <Card className="overflow-hidden bg-card" key={src}>
                <figure>
                  <div className="relative aspect-[4/3] bg-secondary">
                    <Image
                      alt={labels.flowCaptions[index]}
                      className="object-contain"
                      fill
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      src={src}
                    />
                  </div>
                  <figcaption className="border-t border-border p-component text-body-sm text-muted-foreground">
                    {labels.flowCaptions[index]}
                  </figcaption>
                </figure>
              </Card>
            ))}
          </div>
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
