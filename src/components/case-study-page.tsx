"use client";

import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";
import { ArrowLink, ContactLink, EditorialFooter, EditorialHeader } from "@/components/portfolio-patterns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usePortfolioLocale } from "@/hooks/use-portfolio-locale";

const mevoteCopy = {
  th: {
    eyebrow: "แพลตฟอร์มโหวตสำหรับหน่วยงาน",
    title: "MeVote",
    subtitle: "ออกแบบประสบการณ์การโหวตหลายรูปแบบ ให้กติกาที่ซับซ้อนกลายเป็นสิ่งที่ผู้ใช้เข้าใจ และทีมพัฒนานำไปสร้างต่อได้",
    facts: [["บทบาท", "นักออกแบบ UX/UI"], ["ทำงานร่วมกับ", "นักวิเคราะห์ธุรกิจ · ผู้จัดการโครงการ · ผู้ตรวจงานด้าน UX"], ["ระยะเวลา", "ออกแบบ 2 เดือน · ปรับต่อเนื่องอีก 2 เดือน"], ["สถานะ", "พัฒนาเสร็จแล้ว · กำลังทดสอบก่อนเปิดใช้งาน"]],
    overviewEyebrow: "ภาพรวม",
    overviewTitle: "ความต้องการทางธุรกิจที่ต้องใช้งานได้จริง",
    overview: "MeVote ถูกออกแบบให้หน่วยงานสร้างและจัดการการโหวตได้หลายรูปแบบในระบบเดียว รองรับทั้งการใช้งานภายในและการเปิดให้สาธารณะเข้าร่วม โดยผู้ลงคะแนนต้องเข้าใจกติกา สิ่งที่เลือกได้ และผลของการตัดสินใจอย่างชัดเจน",
    brief: [["โจทย์", "เปลี่ยนความต้องการและลำดับการใช้งานที่ได้รับให้เป็นหน้าจอใช้งานจริง"], ["ขอบเขตของผม", "ลำดับหน้าจอ · โครงร่างหน้าจอ · งานออกแบบภาพ"], ["ผู้ร่วมตัดสินใจ", "ทำงานกับนักวิเคราะห์ธุรกิจและผู้จัดการโครงการเป็นหลัก พร้อมรีวิวกับผู้เชี่ยวชาญด้าน UX ที่ผู้ว่าจ้างแต่งตั้ง"], ["ข้อจำกัด", "ความต้องการเพิ่มและเปลี่ยนระหว่างทาง จึงต้องออกแบบและปรับอย่างต่อเนื่อง"]],
    challengeEyebrow: "แกนของโจทย์",
    challengeTitle: "หนึ่งระบบ แต่มีวิธีลงคะแนนและระดับการเข้าถึงต่างกัน",
    voteTypes: [["เลือกหนึ่งตัวเลือก", "ทำให้ผู้ใช้รู้ชัดว่าสามารถเลือกได้เพียงหนึ่งคำตอบ"], ["เลือกหลายตัวเลือก", "สื่อจำนวนที่เลือกได้และสถานะของแต่ละตัวเลือกอย่างตรงไปตรงมา"], ["จัดอันดับ", "ทำให้ลำดับมีความหมาย มองเห็นการเปลี่ยนตำแหน่ง และตรวจสอบก่อนยืนยันได้"], ["ส่วนตัว / สาธารณะ", "แยกบริบทการเข้าถึงและการเผยแพร่ โดยรักษาภาษาการใช้งานให้สอดคล้องกัน"]],
    decisionEyebrow: "การตัดสินใจสำคัญ",
    decisionTitle: "อธิบายรูปแบบการโหวตก่อนเข้าสู่การเลือก",
    decisionText: "แทนที่จะใช้หน้าตาเดียวกันแล้วปล่อยให้ผู้ใช้ตีความ ระบบต้องบอกประเภทการโหวต จำนวนที่เลือกได้ และวิธียืนยันให้ชัดตั้งแต่ต้น จากนั้นจึงใช้สถานะของตัวเลือกช่วยย้ำกติกาในแต่ละขั้นตอน",
    evidenceEyebrow: "แผนภาพประกอบ",
    evidenceTitle: "ภาพที่ต้องเตรียมเพื่อเล่ากรณีศึกษาให้ครบ",
    evidenceIntro: "ช่องต่อไปนี้ตั้งใจเว้นไว้ก่อน ใช้เฉพาะภาพหน้าหลักที่ได้รับอนุญาตให้เผยแพร่ และหลีกเลี่ยงข้อมูลภายในหรือข้อมูลจริงของผู้ใช้",
    evidence: [["ภาพรวมระบบ", "หน้าหลักที่ทำให้เห็นบริบท MeVote และสิ่งที่ผู้ใช้ทำได้"], ["รูปแบบการโหวต", "เปรียบเทียบหน้าหลักของแบบเลือกหนึ่ง เลือกหลาย และจัดอันดับ"], ["ส่วนตัวและสาธารณะ", "แสดงความต่างของบริบทหรือสถานะ โดยไม่เปิดเผยข้อมูลภายใน"], ["ลำดับสำคัญ", "เลือก → ตรวจสอบ → ยืนยัน → สำเร็จ พร้อมสถานะที่ช่วยลดความผิดพลาด"], ["ระบบจัดการ", "หน้าหลักสำหรับสร้างหรือจัดการรายการโหวต โดยใช้ข้อมูลตัวอย่างที่ปลอดภัย"]],
    processEyebrow: "กระบวนการ",
    processTitle: "ออกแบบควบคู่กับความต้องการที่พัฒนาขึ้นระหว่างทาง",
    process: [["รับความต้องการและลำดับการใช้งาน", "ทำความเข้าใจเงื่อนไขจากนักวิเคราะห์ธุรกิจและผู้จัดการโครงการ แยกสิ่งที่กระทบหน้าจอและการตัดสินใจของผู้ใช้"], ["สร้างลำดับหน้าจอ", "จัดลำดับหน้าจอ เส้นทางหลัก และจุดที่ต้องอธิบายกติกาเพิ่มเติม"], ["ทำโครงร่างหน้าจอ", "ทดลองลำดับข้อมูลและรูปแบบการโต้ตอบก่อนลงรายละเอียดภาพ"], ["ออกแบบภาพหน้าจอ", "สร้างหน้าจอจริงให้แต่ละประเภทการโหวตอ่านง่ายและใช้ภาษาภาพร่วมกัน"], ["รีวิวและปรับต่อเนื่อง", "รีวิวกับผู้เชี่ยวชาญด้าน UX ที่ผู้ว่าจ้างแต่งตั้ง ใช้ปัญญาประดิษฐ์ช่วยค้นคว้าเบื้องต้น และปรับตามความต้องการกับข้อเสนอแนะที่เพิ่มเข้ามา"]],
    outcomeEyebrow: "ผลลัพธ์ปัจจุบัน",
    outcomeTitle: "จากแบบที่ปรับต่อเนื่อง สู่ระบบที่กำลังเตรียมเปิดใช้งาน",
    outcome: "ทีมพัฒนาดำเนินการเสร็จแล้วและระบบอยู่ระหว่างการทดสอบก่อนเปิดใช้งานจริง ขณะนี้ยังไม่มีตัวชี้วัดหลังเปิดใช้งาน จึงสื่อสารผลลัพธ์ตามสถานะที่ยืนยันได้โดยไม่สร้างตัวเลขขึ้นมา",
    outputTitle: "สิ่งที่ส่งมอบ",
    outputs: ["ลำดับหน้าจอ", "โครงร่างหน้าจอ", "งานออกแบบภาพ", "หน้าจอการโหวตหลายรูปแบบ", "หน้าจอสำหรับการใช้งานส่วนตัวและสาธารณะ", "แบบปรับแก้สำหรับทีมพัฒนา"],
    contactTitle: "มีระบบที่มีหลายเงื่อนไข และต้องการทำให้ผู้ใช้เข้าใจง่ายขึ้นหรือไม่?",
    backHome: "กลับหน้าแรก",
    talk: "ส่งอีเมล",
  },
  en: {
    eyebrow: "Voting platform for organizations",
    title: "MeVote",
    subtitle: "Designing several voting models so complex rules become clear to users and practical for the development team to build.",
    facts: [["Role", "UX/UI Designer"], ["Collaborated with", "BA · PM · UX Reviewer"], ["Timeline", "2 months of design · 2 more months of iteration"], ["Status", "Development complete · Pre-launch testing"]],
    overviewEyebrow: "Overview",
    overviewTitle: "A tangible business need, translated into a usable system",
    overview: "MeVote enables organizations to create and manage several voting formats in one system, supporting internal participation as well as public voting. Voters need to understand the rules, what they can select, and the consequence of confirming a choice.",
    brief: [["Brief", "Translate supplied requirements and flows into production-ready screens."], ["My scope", "Screen Flow · Wireframe · Visual UI"], ["Decision partners", "Worked mainly with the BA and PM, with reviews from a client-appointed UX specialist."], ["Constraint", "Requirements continued to evolve, so design and revision happened in parallel."]],
    challengeEyebrow: "Core challenge",
    challengeTitle: "One system, multiple voting models and access levels",
    voteTypes: [["Single choice", "Make it unambiguous that only one answer can be selected."], ["Multiple choice", "Communicate selection limits and the state of every option."], ["Ranked vote", "Make ordering meaningful, movable, and reviewable before confirmation."], ["Private / Public", "Separate access and publishing contexts while keeping the interaction language consistent."]],
    decisionEyebrow: "Key decision",
    decisionTitle: "Explain the voting model before selection begins",
    decisionText: "Instead of making every model look the same and leaving people to infer the rules, the product states the voting type, selection limit, and confirmation behavior up front. Selection states then reinforce those rules through each step.",
    evidenceEyebrow: "Evidence plan",
    evidenceTitle: "Images needed to tell the case study clearly",
    evidenceIntro: "These spaces are intentionally reserved. Use only approved key screens and avoid internal or real user data.",
    evidence: [["System overview", "A primary screen that establishes MeVote and the actions available."], ["Voting models", "Compare the key screens for single, multiple, and ranked voting."], ["Private and public", "Show how context or state differs without exposing internal information."], ["Key flow", "Select → Review → Confirm → Success, including states that reduce mistakes."], ["Backoffice", "A primary creation or management screen using safe sample data."]],
    processEyebrow: "Process",
    processTitle: "Designing alongside requirements that evolved over time",
    process: [["Receive requirements and flows", "Work with the BA and PM to identify conditions that affect screens and user decisions."], ["Create screen flows", "Structure primary paths and moments where the rules need more explanation."], ["Build wireframes", "Test information order and interactions before visual detail."], ["Design visual UI", "Create clear screens for each voting model with one shared visual language."], ["Review and iterate", "Review with the client-appointed UX specialist, use AI-assisted desk research, and refine the work as requirements and feedback evolve."]],
    outcomeEyebrow: "Current outcome",
    outcomeTitle: "From iterative design to a product preparing for launch",
    outcome: "Development is complete and the system is being tested ahead of launch. Post-launch metrics are not available yet, so this case study reports only the outcome that can currently be verified.",
    outputTitle: "Deliverables",
    outputs: ["Screen Flow", "Wireframe", "Visual UI", "Multiple voting-model screens", "Private and public participation screens", "Design revisions for development"],
    contactTitle: "Working on a conditional system that needs to feel clear to users?",
    backHome: "Back home",
    talk: "Send an email",
  },
};

function EvidenceSlot({ index, title, description, locale }: { index: number; title: string; description: string; locale: "th" | "en" }) {
  return <div className="flex min-h-[22rem] flex-col justify-between border border-border bg-muted p-component" role="img" aria-label={`${title}. ${description}`}><span className="text-caption font-bold">{locale === "th" ? "พื้นที่ภาพ" : "IMAGE"} {String(index + 1).padStart(2, "0")}</span><div><h3 className="text-title-sm font-semibold">{title}</h3><p className="mt-content max-w-xl text-body-sm text-muted-foreground">{description}</p></div></div>;
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const { locale, toggleLocale } = usePortfolioLocale();
  const t = mevoteCopy[locale];

  return <main className="min-w-0 overflow-x-clip bg-background" data-project={study.slug}>
    <EditorialHeader locale={locale} onToggleLocale={toggleLocale} workHref="/#work" aboutHref="/#about" />

    <section className="px-page py-section-sm">
      <div className="mx-auto max-w-portfolio">
        <div className="border-b border-border pb-content"><Badge variant="eyebrow">01 / {t.eyebrow}</Badge></div>
        <div className="grid gap-block pt-cluster xl:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.8fr)]">
          <div className="editorial-reveal"><h1 className="text-case-display font-semibold">{t.title}</h1><p className="mt-component max-w-4xl text-body-lg text-secondary-foreground">{t.subtitle}</p></div>
          <dl className="border-t border-border">
            {t.facts.map(([label, value]) => <div className="grid gap-control border-b border-border py-element sm:grid-cols-[9rem_1fr]" key={label}><dt className="text-caption font-bold">{label}</dt><dd className="text-body-sm text-secondary-foreground">{value}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>

    <section className="border-t border-border px-page py-section-sm">
      <div className="mx-auto grid max-w-portfolio gap-block xl:grid-cols-[0.72fr_1.28fr]">
        <div><Badge variant="eyebrow">{t.overviewEyebrow}</Badge><h2 className="mt-content max-w-[17ch] text-heading font-semibold">{t.overviewTitle}</h2><p className="mt-component max-w-2xl text-body-lg text-secondary-foreground">{t.overview}</p></div>
        <dl className="border-t border-border">
          {t.brief.map(([label, value]) => <div className="grid gap-control border-b border-border py-component sm:grid-cols-[9rem_1fr]" key={label}><dt className="text-caption font-bold">{label}</dt><dd className="text-body text-secondary-foreground">{value}</dd></div>)}
        </dl>
      </div>
    </section>

    <section className="border-t border-border px-page py-section-sm">
      <div className="mx-auto max-w-portfolio">
        <div className="grid gap-component md:grid-cols-[0.65fr_1.35fr]"><Badge variant="eyebrow">{t.challengeEyebrow}</Badge><h2 className="max-w-[18ch] text-heading font-semibold">{t.challengeTitle}</h2></div>
        <div className="mt-block grid border-t border-border sm:grid-cols-2">
          {t.voteTypes.map(([title, description], index) => <div className="grid min-h-44 grid-cols-[3rem_1fr] gap-content border-b border-border py-component sm:odd:border-r sm:odd:pr-component sm:even:pl-component" key={title}><span className="text-caption font-bold">{String(index + 1).padStart(2, "0")}</span><div><h3 className="text-title-sm font-semibold">{title}</h3><p className="mt-content text-body text-muted-foreground">{description}</p></div></div>)}
        </div>
      </div>
    </section>

    <section className="bg-primary px-page py-section-sm text-primary-foreground">
      <div className="mx-auto grid max-w-portfolio gap-cluster md:grid-cols-[0.65fr_1.35fr]"><Badge variant="eyebrow">{t.decisionEyebrow}</Badge><div><h2 className="max-w-[18ch] text-heading font-semibold">{t.decisionTitle}</h2><p className="mt-component max-w-3xl text-body-lg text-primary-muted">{t.decisionText}</p></div></div>
    </section>

    <section className="px-page py-section-sm">
      <div className="mx-auto max-w-portfolio">
        <div className="grid gap-component md:grid-cols-[0.65fr_1.35fr]"><Badge variant="eyebrow">{t.evidenceEyebrow}</Badge><div><h2 className="max-w-[20ch] text-heading font-semibold">{t.evidenceTitle}</h2><p className="mt-component max-w-3xl text-body-lg text-secondary-foreground">{t.evidenceIntro}</p></div></div>
        <div className="mt-block grid gap-content md:grid-cols-2">{t.evidence.map(([title, description], index) => <EvidenceSlot key={title} index={index} title={title} description={description} locale={locale} />)}</div>
      </div>
    </section>

    <section className="border-t border-border px-page py-section-sm">
      <div className="mx-auto max-w-portfolio">
        <div className="grid gap-component md:grid-cols-[0.65fr_1.35fr]"><Badge variant="eyebrow">{t.processEyebrow}</Badge><h2 className="max-w-[20ch] text-heading font-semibold">{t.processTitle}</h2></div>
        <div className="mt-block border-t border-border">{t.process.map(([title, description], index) => <div className="grid gap-content border-b border-border py-row md:grid-cols-[4rem_0.55fr_1.45fr]" key={title}><span className="text-caption font-bold">{String(index + 1).padStart(2, "0")}</span><h3 className="text-title-sm font-semibold">{title}</h3><p className="text-body text-muted-foreground">{description}</p></div>)}</div>
      </div>
    </section>

    <section className="border-t border-border px-page py-section-sm">
      <div className="mx-auto grid max-w-portfolio gap-block xl:grid-cols-[0.9fr_1.1fr]">
        <div><Badge variant="eyebrow">{t.outcomeEyebrow}</Badge><h2 className="mt-content max-w-[18ch] text-heading font-semibold">{t.outcomeTitle}</h2><p className="mt-component max-w-3xl text-body-lg text-secondary-foreground">{t.outcome}</p></div>
        <div><h3 className="text-caption font-bold">{t.outputTitle}</h3><ul className="mt-content border-t border-border">{t.outputs.map((output) => <li className="border-b border-border py-element text-body-lg" key={output}>{output}</li>)}</ul></div>
      </div>
    </section>

    <section className="flex min-h-[30rem] flex-col items-center justify-center bg-primary px-page py-section text-center text-primary-foreground"><Badge variant="eyebrow">{locale === "th" ? "ติดต่อ" : "Contact"}</Badge><h2 className="mt-content max-w-[24ch] text-heading font-semibold">{t.contactTitle}</h2><div className="mt-cluster flex w-full max-w-xl flex-col justify-center gap-content sm:w-auto sm:max-w-none sm:flex-row"><ContactLink variant="secondary">{t.talk}</ContactLink><ArrowLink href="/" variant="secondary">{t.backHome}</ArrowLink><Button asChild variant="outline"><Link href="https://www.linkedin.com/in/witsarut-pawanna-92153031a/" target="_blank" rel="noreferrer">LinkedIn</Link></Button></div></section>
    <EditorialFooter locale={locale} />
  </main>;
}
