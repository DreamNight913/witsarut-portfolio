"use client";

import Image from "next/image";
import Link from "next/link";
import { Code2, FileSearch, PanelsTopLeft, Route } from "lucide-react";
import { caseStudies } from "@/lib/case-studies";
import {
  ArrowLink,
  ContactLink,
  EditorialFooter,
  EditorialHeader,
  ProjectMedia,
} from "@/components/portfolio-patterns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { usePortfolioLocale } from "@/hooks/use-portfolio-locale";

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
  const { locale, toggleLocale } = usePortfolioLocale();
  const t = homeCopy[locale];

  return (
    <main className="min-w-0 overflow-x-clip">
      <section className="bg-ink text-portfolio-white" id="home">
        <EditorialHeader locale={locale} onToggleLocale={toggleLocale} />

        <div className="grid min-h-[30rem] grid-cols-1 xl:grid-cols-[minmax(0,1.18fr)_minmax(30rem,0.82fr)]">
          <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-page lg:py-20 xl:py-8 xl:pr-12">
            <Badge variant="eyebrow">
              {t.role}
            </Badge>
            <h1 className="mt-component max-w-[18ch] text-display font-semibold [&>span]:block">
              {t.headline}
            </h1>
            <p className="mt-8 max-w-2xl text-body text-muted-dark sm:text-body-lg">{t.lead}</p>
            <div className="mt-cluster flex flex-col gap-content sm:flex-row sm:flex-wrap">
              <ArrowLink href="/mevote">{t.viewCase}</ArrowLink>
              <ContactLink variant="secondary">{t.talk}</ContactLink>
            </div>
          </div>
          <div className="group relative mx-6 mb-6 min-h-[28rem] overflow-hidden bg-media-warm sm:mx-10 sm:min-h-[36rem] lg:mx-page xl:m-0 xl:min-h-[30rem]">
            <Image
              className="object-cover object-[center_28%] transition-transform duration-500 group-hover:scale-[1.015]"
              src="/image/profile-portrait.png"
              alt="Witsarut Pawanna in warm studio light"
              fill
              priority
              sizes="(max-width: 1279px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="grid min-h-[48rem] grid-cols-1 bg-paper xl:grid-cols-[minmax(24rem,0.9fr)_minmax(0,1.1fr)]" id="work">
        <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:px-page lg:py-section xl:pr-16">
          <Badge variant="eyebrow">
            {t.selectedWork}
          </Badge>
          <h2 className="mt-content max-w-[14ch] text-heading font-semibold">
            MeVote Government Voting System
          </h2>
          <p className="mt-component max-w-xl text-body-lg text-muted">{t.featuredIntro}</p>
          <div className="my-10 grid grid-cols-1 border-y border-line sm:grid-cols-3">
            {t.labels.map((label, index) => (
              <Card className="border-x-0 border-y-0 bg-transparent px-0 py-5 sm:border-l sm:px-5 sm:first:border-l-0 sm:first:pl-0" key={label}>
                <Badge variant="eyebrow">
                  {label}
                </Badge>
                <CardContent className="mt-control p-0 text-body-sm text-muted">
                  {t.facts[index]}
                </CardContent>
              </Card>
            ))}
          </div>
          <ArrowLink className="w-fit" href="/mevote" variant="text">
            {t.viewCase}
          </ArrowLink>
        </div>
        <ProjectMedia
          src={caseStudies.mevote.image}
          alt={caseStudies.mevote.imageAlt}
          priority
          label="Project 01"
          className="min-h-[32rem] xl:min-h-[48rem]"
        />
      </section>

      <section className="bg-paper-strong px-6 py-section sm:px-10 lg:px-page" aria-labelledby="project-index-title">
        <div className="mx-auto mb-16 grid max-w-portfolio gap-4 md:grid-cols-[0.7fr_1.3fr] md:items-end">
          <Badge variant="eyebrow">
            {t.selectedMore}
          </Badge>
          <h2 id="project-index-title" className="max-w-[18ch] text-heading font-semibold">
            {locale === "th" ? "งานที่เชื่อม UX เข้ากับบริบทจริง" : "UX shaped by real contexts"}
          </h2>
        </div>
        {projectOrder.map((project) => {
          const copy = project.copy[locale];
          return (
            <Card
              className="mx-auto grid max-w-portfolio grid-cols-[2.5rem_1fr] gap-5 border-x-0 border-b-0 bg-transparent py-12 lg:grid-cols-[4rem_minmax(17rem,0.72fr)_minmax(0,1.28fr)] lg:items-center lg:gap-10"
              key={project.slug}
            >
              <span className="self-start font-semibold text-accent">{project.number}</span>
              <div>
                <Badge variant="eyebrow">
                  {copy.eyebrow}
                </Badge>
                <h3 className="mt-content text-title font-semibold">{copy.title}</h3>
                <p className="mt-content max-w-xl text-body text-muted">{copy.subtitle}</p>
                <ArrowLink className="mt-6 w-fit" href={`/${project.slug}`} variant="text">
                  {t.viewCase}
                </ArrowLink>
              </div>
              <ProjectMedia
                className="col-span-2 mt-4 min-h-[22rem] lg:col-span-1 lg:mt-0 lg:min-h-[28rem]"
                src={project.image}
                alt={project.imageAlt}
              />
            </Card>
          );
        })}
      </section>

      <section className="grid gap-14 bg-ink px-6 py-section text-portfolio-white sm:px-10 lg:px-page xl:grid-cols-[0.72fr_1.28fr]">
        <div>
          <Badge variant="eyebrow">
            {t.processEyebrow}
          </Badge>
          <h2 className="mt-content max-w-[13ch] text-heading font-semibold">
            {t.processTitle}
          </h2>
          <p className="mt-component max-w-xl text-body-lg text-muted-dark">{t.processIntro}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          {t.process.map(([title, description], index) => {
            const Icon = processIcons[index];
            return (
              <Card className="min-h-64 border-x-0 border-b-0 border-line-dark bg-transparent p-6 text-portfolio-white sm:border-l sm:odd:border-l-0" key={title}>
                <Icon className="text-accent" aria-hidden="true" size={28} strokeWidth={1.5} />
                <span className="mt-8 text-caption text-muted-dark">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-control text-title-sm font-medium">{title}</h3>
                <CardContent className="mt-content p-0 text-body text-muted-dark">{description}</CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="bg-paper px-6 py-section sm:px-10 lg:px-page" id="about">
        <div className="mx-auto mb-12 grid max-w-portfolio gap-4 md:grid-cols-[0.55fr_1.45fr]">
          <Badge variant="eyebrow">
            {t.aboutEyebrow}
          </Badge>
          <h2 className="max-w-[18ch] text-heading font-semibold">
            {t.aboutTitle}
          </h2>
        </div>
        <div className="mx-auto grid max-w-portfolio grid-cols-1 border-t border-line sm:grid-cols-2 xl:grid-cols-4">
          {t.capabilities.map(([title, description], index) => (
            <Card className="min-h-56 border-x-0 border-b-0 bg-transparent p-6 sm:border-l sm:odd:border-l-0 xl:odd:border-l xl:first:border-l-0" key={title}>
              <span className="text-caption font-semibold text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 text-title-sm font-semibold">{title}</h3>
              <CardContent className="mt-content p-0 text-body text-muted">{description}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      <section className="flex min-h-[32rem] flex-col items-center justify-center bg-ink px-6 py-20 text-center text-portfolio-white sm:px-10 lg:px-page" id="contact">
        <Badge variant="eyebrow">
          Contact
        </Badge>
        <h2 className="mt-content max-w-[25ch] text-heading font-semibold">
          {t.contactTitle}
        </h2>
        <div className="mt-10 flex w-full max-w-xl flex-col justify-center gap-4 sm:w-auto sm:max-w-none sm:flex-row">
          <ContactLink>{t.talk}</ContactLink>
          <Button asChild variant="outline">
            <Link
              href="https://www.linkedin.com/in/witsarut-pawanna-92153031a/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </Link>
          </Button>
        </div>
      </section>

      <EditorialFooter locale={locale} />
    </main>
  );
}
