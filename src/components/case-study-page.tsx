"use client";

import type { CaseStudy } from "@/lib/case-studies";
import {
  ArrowLink,
  ContactLink,
  EditorialFooter,
  EditorialHeader,
  ProjectMedia,
} from "@/components/portfolio-patterns";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { usePortfolioLocale } from "@/hooks/use-portfolio-locale";

const sectionPad = "px-6 py-section-sm sm:px-10 lg:px-page lg:py-section";
const h2Class = "mt-content max-w-[17ch] text-heading font-semibold";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <Badge variant="eyebrow">{children}</Badge>;
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const { locale, toggleLocale } = usePortfolioLocale();
  const t = study.copy[locale];

  return (
    <main className="min-w-0 overflow-x-clip bg-paper">
      <div className="bg-ink text-portfolio-white">
        <EditorialHeader
          locale={locale}
          onToggleLocale={toggleLocale}
          workHref="/#work"
          aboutHref="/#about"
        />

        <section className="relative grid min-h-[42rem] items-end overflow-hidden px-6 py-16 sm:px-10 lg:grid-cols-[minmax(7rem,0.28fr)_minmax(0,1.72fr)] lg:px-page lg:py-24">
          <div
            className="pointer-events-none absolute right-5 top-14 text-project-number font-semibold text-accent opacity-25 lg:static lg:self-start"
            aria-hidden="true"
          >
            {study.number}
          </div>
          <div className="relative z-10 max-w-5xl lg:col-start-2">
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h1 className="mt-content max-w-[14ch] text-case-display font-semibold">
              {t.title}
            </h1>
            <p className="mt-component max-w-4xl text-body text-muted-dark sm:text-body-lg">
              {t.subtitle}
            </p>
            <ArrowLink className="mt-8 w-full sm:w-auto" href="/#work" variant="secondary">
              {locale === "th" ? "กลับไปดูผลงานทั้งหมด" : "Back to selected work"}
            </ArrowLink>
          </div>
        </section>
      </div>

      <section className="px-6 pt-10 sm:px-10 lg:px-page lg:pt-16">
        <ProjectMedia
          src={study.image}
          alt={study.imageAlt}
          priority
          label={`Project ${study.number}`}
          className="mx-auto aspect-[8/5] w-full max-w-portfolio border border-line"
        />
      </section>

      <dl
        className="mx-auto grid max-w-portfolio grid-cols-1 px-6 py-10 sm:grid-cols-3 sm:px-10 lg:px-page lg:py-12"
        aria-label="Project facts"
      >
        {study.meta.map(([label, value]) => (
          <div
            className="border-t border-line py-5 first:border-t-0 sm:border-l sm:border-t-0 sm:px-6 sm:first:border-l-0 sm:first:pl-0"
            key={label}
          >
            <dt className="text-caption font-bold tracking-eyebrow text-accent uppercase">{label}</dt>
            <dd className="mt-control text-body-lg font-normal">{value}</dd>
          </div>
        ))}
      </dl>

      <section className={`${sectionPad} grid gap-10 md:grid-cols-[0.85fr_1.15fr]`}>
        <div>
          <Eyebrow>Overview</Eyebrow>
          <h2 className={h2Class}>{t.overviewTitle}</h2>
        </div>
        <p className="max-w-3xl self-end text-body-lg text-muted-strong">{t.overview}</p>
      </section>

      <section
        className={`${sectionPad} grid gap-10 bg-ink text-portfolio-white md:grid-cols-[0.45fr_1.55fr]`}
      >
        <Eyebrow>Challenge</Eyebrow>
        <div>
          <h2 className={h2Class}>{t.challengeTitle}</h2>
          <p className="mt-component max-w-3xl text-body-lg text-muted-dark">{t.challenge}</p>
        </div>
      </section>

      <section className={`${sectionPad} bg-paper-strong`}>
        <div className="mb-12 grid gap-4 md:grid-cols-[0.45fr_1.55fr]">
          <Eyebrow>Process</Eyebrow>
          <h2 className={h2Class}>{t.processTitle}</h2>
        </div>
        <div className="mx-auto max-w-portfolio border-t border-line">
          {t.steps.map((step, index) => (
            <Card
              key={step.title}
              className="grid min-h-40 grid-cols-[3rem_1fr] gap-4 border-x-0 border-t-0 bg-transparent py-8 md:grid-cols-[5rem_0.65fr_1.35fr]"
            >
              <span className="font-semibold text-accent">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-title-sm font-medium">{step.title}</h3>
              <CardContent className="col-start-2 p-0 text-body text-muted md:col-start-3">
                {step.text}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section
        className={`${sectionPad} grid gap-12 bg-ink text-portfolio-white md:grid-cols-[0.8fr_1.2fr]`}
      >
        <div>
          <Eyebrow>Output</Eyebrow>
          <h2 className={h2Class}>{t.deliverablesTitle}</h2>
        </div>
        <ul className="border-t border-line-dark">
          {t.deliverables.map((item) => (
            <li
              className="flex min-h-18 items-center justify-between border-b border-line-dark text-body-lg text-muted-dark"
              key={item}
            >
              {item}
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </section>

      <section className={`${sectionPad} flex min-h-[32rem] flex-col justify-center`}>
        <Eyebrow>Reflection</Eyebrow>
        <h2 className={h2Class}>{t.reflectionTitle}</h2>
        <p className="mt-component max-w-3xl text-body-lg text-muted">{t.reflection}</p>
      </section>

      <Separator />

      <section className="flex min-h-[32rem] flex-col items-center justify-center bg-ink px-6 py-20 text-center text-portfolio-white sm:px-10 lg:px-page">
        <Eyebrow>Contact</Eyebrow>
        <h2 className="mt-content max-w-[25ch] text-heading font-semibold">
          {t.contactTitle}
        </h2>
        <div className="mt-10 flex w-full max-w-xl flex-col justify-center gap-4 sm:w-auto sm:max-w-none sm:flex-row">
          <ContactLink>{locale === "th" ? "ติดต่อพูดคุย" : "Start a conversation"}</ContactLink>
          <ArrowLink href="/" variant="secondary">
            {locale === "th" ? "กลับหน้าแรก" : "Back home"}
          </ArrowLink>
        </div>
      </section>

      <EditorialFooter locale={locale} />
    </main>
  );
}
