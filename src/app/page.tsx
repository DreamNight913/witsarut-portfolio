"use client";

import Image from "next/image";
import { Code2, FileSearch, PanelsTopLeft, Route } from "lucide-react";
import { useEffect, useState } from "react";
import { caseStudies } from "@/lib/case-studies";
import {
  ArrowLink,
  ContactLink,
  EditorialFooter,
  EditorialHeader,
  ProjectMedia,
  type Locale,
} from "@/components/portfolio-patterns";

const homeCopy = {
  th: {
    role: "UX/UI & DIGITAL PRODUCT DESIGNER",
    headline: (
      <>
        <span>เปลี่ยน Requirement</span>
        <span>ซับซ้อน ให้เป็น Flow</span>
        <span>ที่ผู้ใช้เข้าใจและทีมพัฒนาได้จริง</span>
      </>
    ),
    lead:
      "ออกแบบประสบการณ์ดิจิทัลจากโจทย์จริง เชื่อมเป้าหมายธุรกิจ workflow และรายละเอียดที่ทีมพัฒนานำไปใช้ต่อได้",
    viewCase: "ดู Case Study",
    talk: "ติดต่อพูดคุย",
    selectedWork: "Selected Work",
    featuredIntro:
      "ระบบโหวตภาครัฐที่ต้องเปลี่ยน requirement หลายเงื่อนไข ให้เป็น flow ที่ใช้งานได้จริง ปลอดภัย และตรวจสอบได้",
    labels: ["Problem", "My role", "Outcome"],
    facts: [
      "ผู้ใช้หลายกลุ่มและเงื่อนไขการโหวตซับซ้อน พร้อม backoffice สำหรับจัดการข้อมูล",
      "UX research, workflow, UX/UI, information architecture และ developer handoff",
      "ลดความคลุมเครือระหว่าง requirement, UX decision และ implementation",
    ],
    selectedMore: "โปรเจกต์ที่คัดมา",
    processEyebrow: "How I work",
    processTitle: "ทำให้โจทย์ชัด ก่อนเปลี่ยนเป็นหน้าจอ",
    processIntro:
      "ใช้ flow และภาพต้นแบบเป็นภาษากลางให้ business, design และ development ตัดสินใจไปในทิศทางเดียวกัน",
    process: [
      ["Understand", "แยกเป้าหมาย ผู้ใช้ เงื่อนไขระบบ และข้อจำกัดที่กระทบประสบการณ์"],
      ["Structure", "จัด requirement ให้เป็น workflow, screen map และ state ที่ทีมตรวจสอบได้"],
      ["Design", "ออกแบบหน้าจอและ prototype โดยให้ hierarchy อธิบาย logic ของ product"],
      ["Handoff", "สรุป behavior, component state และ note ที่ทีมพัฒนานำไปใช้ต่อได้"],
    ],
    aboutEyebrow: "Capabilities",
    aboutTitle: "ความสามารถที่ช่วยให้ทีมตัดสินใจและพัฒนาได้เร็วขึ้น",
    capabilities: [
      ["UX/UI & Product Flow", "User journey · Screen flow · Prototype"],
      ["Workflow & Requirement", "Brief clarification · Use case · Scope alignment"],
      ["System & Backoffice UI", "Data-heavy screens · Status · State design"],
      ["Graphic & Handoff", "Visual assets · UI notes · Design QA"],
    ],
    contactTitle: "คุยเรื่องโอกาสงานหรือโปรเจกต์ด้าน UX/UI และ Digital Product",
  },
  en: {
    role: "UX/UI & DIGITAL PRODUCT DESIGNER",
    headline: (
      <>
        <span>Turning complex</span>
        <span>requirements into flows</span>
        <span>users understand and teams can build</span>
      </>
    ),
    lead:
      "Designing digital experiences from real requirements—connecting business goals, workflows, and implementation-ready details.",
    viewCase: "View Case Study",
    talk: "Start a conversation",
    selectedWork: "Selected Work",
    featuredIntro:
      "A government voting system that turned complex conditions into a usable, secure, and verifiable experience.",
    labels: ["Problem", "My role", "Outcome"],
    facts: [
      "Multiple user groups, conditional voting, and a backoffice for managing critical data.",
      "UX research, workflow, UX/UI, information architecture, and developer handoff.",
      "Reduced ambiguity between requirements, UX decisions, and implementation.",
    ],
    selectedMore: "More selected projects",
    processEyebrow: "How I work",
    processTitle: "Clarify the brief before it becomes a screen",
    processIntro:
      "Flows and prototypes become a shared language for business, design, and development decisions.",
    process: [
      ["Understand", "Separate goals, users, system conditions, and experience constraints."],
      ["Structure", "Turn requirements into workflows, screen maps, and reviewable states."],
      ["Design", "Create interfaces and prototypes whose hierarchy explains the product logic."],
      ["Handoff", "Document behavior, component states, and implementation-ready notes."],
    ],
    aboutEyebrow: "Capabilities",
    aboutTitle: "Capabilities that help teams decide and build faster",
    capabilities: [
      ["UX/UI & Product Flow", "User journey · Screen flow · Prototype"],
      ["Workflow & Requirement", "Brief clarification · Use case · Scope alignment"],
      ["System & Backoffice UI", "Data-heavy screens · Status · State design"],
      ["Graphic & Handoff", "Visual assets · UI notes · Design QA"],
    ],
    contactTitle: "Open to roles and projects around UX/UI and digital product",
  },
};

const projectOrder = [
  caseStudies.hospital,
  caseStudies.singer,
  caseStudies.others,
];

const processIcons = [FileSearch, Route, PanelsTopLeft, Code2];

export default function Home() {
  const [locale, setLocale] = useState<Locale>("th");
  const t = homeCopy[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <main>
      <section className="home-stage" id="home">
        <EditorialHeader
          locale={locale}
          onToggleLocale={() => setLocale(locale === "th" ? "en" : "th")}
        />

        <div className="home-hero">
          <div className="home-hero__copy">
            <p className="eyebrow">{t.role}</p>
            <h1>{t.headline}</h1>
            <p className="home-hero__lead">{t.lead}</p>
            <div className="home-hero__actions">
              <ArrowLink href="/mevote">{t.viewCase}</ArrowLink>
              <ContactLink variant="secondary">{t.talk}</ContactLink>
            </div>
          </div>
          <div className="home-hero__portrait">
            <Image
              src="/image/profile-portrait.png"
              alt="Witsarut Pawanna in warm studio light"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="featured-case" id="work">
        <div className="featured-case__copy">
          <p className="eyebrow">{t.selectedWork}</p>
          <h2>MeVote Government Voting System</h2>
          <p className="featured-case__intro">{t.featuredIntro}</p>
          <div className="featured-facts">
            {t.labels.map((label, index) => (
              <article key={label}>
                <span>{label}</span>
                <p>{t.facts[index]}</p>
              </article>
            ))}
          </div>
          <ArrowLink href="/mevote" variant="text">
            {t.viewCase}
          </ArrowLink>
        </div>
        <ProjectMedia
          src={caseStudies.mevote.image}
          alt={caseStudies.mevote.imageAlt}
          priority
          label="Project 01"
        />
      </section>

      <section className="project-index" aria-labelledby="project-index-title">
        <div className="project-index__heading">
          <p className="eyebrow">{t.selectedMore}</p>
          <h2 id="project-index-title">
            {locale === "th" ? "งานที่เชื่อม UX เข้ากับบริบทจริง" : "UX shaped by real contexts"}
          </h2>
        </div>
        {projectOrder.map((project) => {
          const copy = project.copy[locale];
          return (
            <article className="project-row" key={project.slug}>
              <div className="project-row__number">{project.number}</div>
              <div className="project-row__copy">
                <p className="eyebrow">{copy.eyebrow}</p>
                <h3>{copy.title}</h3>
                <p>{copy.subtitle}</p>
                <ArrowLink href={`/${project.slug}`} variant="text">
                  {t.viewCase}
                </ArrowLink>
              </div>
              <ProjectMedia src={project.image} alt={project.imageAlt} />
            </article>
          );
        })}
      </section>

      <section className="process-section">
        <div className="process-section__intro">
          <p className="eyebrow">{t.processEyebrow}</p>
          <h2>{t.processTitle}</h2>
          <p>{t.processIntro}</p>
        </div>
        <div className="process-grid">
          {t.process.map(([title, description], index) => {
            const Icon = processIcons[index];
            return (
              <article key={title}>
                <Icon aria-hidden="true" size={28} strokeWidth={1.5} />
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="capability-section" id="about">
        <div className="capability-section__heading">
          <p className="eyebrow">{t.aboutEyebrow}</p>
          <h2>{t.aboutTitle}</h2>
        </div>
        <div className="capability-list">
          {t.capabilities.map(([title, description], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="editorial-contact" id="contact">
        <p className="eyebrow">Contact</p>
        <h2>{t.contactTitle}</h2>
        <div className="editorial-contact__actions">
          <ContactLink>{t.talk}</ContactLink>
          <a
            className="editorial-button editorial-button--secondary"
            href="https://www.linkedin.com/in/witsarut-pawanna-92153031a/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <EditorialFooter locale={locale} />
    </main>
  );
}
