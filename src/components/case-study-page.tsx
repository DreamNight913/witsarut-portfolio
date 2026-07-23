"use client";

import { useEffect, useState } from "react";
import type { CaseStudy } from "@/lib/case-studies";
import {
  ArrowLink,
  ContactLink,
  EditorialFooter,
  EditorialHeader,
  ProjectMedia,
  type Locale,
} from "@/components/portfolio-patterns";

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const [locale, setLocale] = useState<Locale>("th");
  const t = study.copy[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <main className="case-layout">
      <div className="case-layout__dark">
        <EditorialHeader
          locale={locale}
          onToggleLocale={() => setLocale(locale === "th" ? "en" : "th")}
          workHref="/#work"
          aboutHref="/#about"
        />

        <section className="case-intro">
          <div className="case-intro__number" aria-hidden="true">
            {study.number}
          </div>
          <div className="case-intro__copy">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p className="case-intro__lead">{t.subtitle}</p>
            <ArrowLink href="/#work" variant="secondary">
              {locale === "th" ? "กลับไปดูผลงานทั้งหมด" : "Back to selected work"}
            </ArrowLink>
          </div>
        </section>
      </div>

      <section className="case-visual">
        <ProjectMedia src={study.image} alt={study.imageAlt} priority label={`Project ${study.number}`} />
      </section>

      <dl className="case-facts" aria-label="Project facts">
        {study.meta.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <section className="case-editorial case-editorial--split">
        <div>
          <p className="eyebrow">Overview</p>
          <h2>{t.overviewTitle}</h2>
        </div>
        <p>{t.overview}</p>
      </section>

      <section className="case-editorial case-editorial--challenge">
        <p className="eyebrow">Challenge</p>
        <div>
          <h2>{t.challengeTitle}</h2>
          <p>{t.challenge}</p>
        </div>
      </section>

      <section className="case-editorial case-editorial--process">
        <div className="case-editorial__heading">
          <p className="eyebrow">Process</p>
          <h2>{t.processTitle}</h2>
        </div>
        <div className="editorial-timeline">
          {t.steps.map((step, index) => (
            <article key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="case-editorial case-editorial--deliverables">
        <div>
          <p className="eyebrow">Output</p>
          <h2>{t.deliverablesTitle}</h2>
        </div>
        <ul>
          {t.deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="case-editorial case-editorial--reflection">
        <p className="eyebrow">Reflection</p>
        <h2>{t.reflectionTitle}</h2>
        <p>{t.reflection}</p>
      </section>

      <section className="editorial-contact">
        <p className="eyebrow">Contact</p>
        <h2>{t.contactTitle}</h2>
        <div className="editorial-contact__actions">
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
