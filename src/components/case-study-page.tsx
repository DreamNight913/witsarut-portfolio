import { OrvanteInnerHero } from "@/components/orvante-inner-hero";
import { OrvanteBreadcrumb, OrvanteCaseJumps, OrvanteNextCase } from "@/components/orvante-page-navigation";
import { PortfolioAnswerSummary } from "@/components/portfolio-answer-summary";
import type { PortfolioProject } from "@/lib/portfolio-projects";
import { MeVoteEvidenceMoment } from "@/components/mevote-evidence-moment";
import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";
import { ArrowLink, ContactLink, EditorialFooter } from "@/components/portfolio-patterns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { localizedPath, type Locale } from "@/lib/portfolio-locale";

const mevoteCopy = {
  th: {
    eyebrow: "แพลตฟอร์มโหวตสำหรับหน่วยงาน",
    title: "MeVote",
    subtitle: "ออกแบบประสบการณ์การโหวตหลายรูปแบบ ให้กติกาที่ซับซ้อนกลายเป็นสิ่งที่ผู้ใช้เข้าใจ และทีมพัฒนานำไปสร้างต่อได้",
    facts: [["บทบาท", "นักออกแบบ UX/UI"], ["ทำงานร่วมกับ", "นักวิเคราะห์ธุรกิจ · ผู้จัดการโครงการ · ผู้ตรวจงานด้าน UX"], ["ระยะเวลา", "ออกแบบ 2 เดือน · ปรับต่อเนื่องอีก 2 เดือน"], ["สถานะ", "พัฒนาเสร็จแล้ว · กำลังทดสอบก่อนเปิดใช้งาน"]],
    overviewEyebrow: "ภาพรวม",
    overviewTitle: "หนึ่งระบบ รองรับการโหวตสามแบบ",
    overview: "MeVote ถูกออกแบบให้หน่วยงานสร้างและจัดการการโหวตได้หลายรูปแบบในระบบเดียว รองรับทั้งการใช้งานภายในและการเปิดให้สาธารณะเข้าร่วม โดยผู้ลงคะแนนต้องเข้าใจกติกา สิ่งที่เลือกได้ และผลของการตัดสินใจอย่างชัดเจน",
    brief: [["โจทย์", "เปลี่ยนความต้องการและลำดับการใช้งานที่ได้รับให้เป็นหน้าจอใช้งานจริง"], ["ขอบเขตของผม", "ลำดับหน้าจอ · โครงร่างหน้าจอ · งานออกแบบภาพ"], ["ผู้ร่วมตัดสินใจ", "ทำงานกับนักวิเคราะห์ธุรกิจและผู้จัดการโครงการเป็นหลัก พร้อมรีวิวกับผู้เชี่ยวชาญด้าน UX ที่ผู้ว่าจ้างแต่งตั้ง"], ["ข้อจำกัด", "ความต้องการเพิ่มและเปลี่ยนระหว่างทาง จึงต้องออกแบบและปรับอย่างต่อเนื่อง"]],
    challengeEyebrow: "แกนของโจทย์",
    challengeTitle: "หนึ่งระบบ แต่มีวิธีลงคะแนนและระดับการเข้าถึงต่างกัน",
    voteTypes: [["เลือกหนึ่งตัวเลือก", "ทำให้ผู้ใช้รู้ชัดว่าสามารถเลือกได้เพียงหนึ่งคำตอบ"], ["เลือกหลายตัวเลือก", "สื่อจำนวนที่เลือกได้และสถานะของแต่ละตัวเลือกอย่างตรงไปตรงมา"], ["จัดอันดับ", "ทำให้ลำดับมีความหมาย มองเห็นการเปลี่ยนตำแหน่ง และตรวจสอบก่อนยืนยันได้"], ["ส่วนตัว / สาธารณะ", "แยกบริบทการเข้าถึงและการเผยแพร่ โดยรักษาภาษาการใช้งานให้สอดคล้องกัน"]],
    decisionEyebrow: "การตัดสินใจสำคัญ",
    decisionTitle: "อธิบายรูปแบบการโหวตก่อนเข้าสู่การเลือก",
    decisionText: "แทนที่จะใช้หน้าตาเดียวกันแล้วปล่อยให้ผู้ใช้ตีความ ระบบต้องบอกประเภทการโหวต จำนวนที่เลือกได้ และวิธียืนยันให้ชัดตั้งแต่ต้น จากนั้นจึงใช้สถานะของตัวเลือกช่วยย้ำกติกาในแต่ละขั้นตอน",
    evidenceEyebrow: "ผลงานและหลักฐาน",
    evidenceTitle: "ตัวอย่างหน้าจอฝั่งผู้ลงคะแนนและผู้ดูแล",
    evidenceIntro: "ดูหน้าจอจากไฟล์ Figma ตามลำดับงาน ภาพถูกคัดเฉพาะส่วนที่จำเป็นต่อการอธิบาย และไม่ใช่ภาพหรือผลโหวตจากระบบจริง",
    evidence: [["ประสบการณ์บนมือถือ", "จากรายการโหวตไปยังรายละเอียด เพื่ออ่านเงื่อนไขก่อนตัดสินใจ"], ["ลำดับยืนยันการลงคะแนน", "เลือกคำตอบ แล้วดูหน้าจอตรวจคำตอบและยืนยันการลงคะแนน"], ["หน้าเว็บและมือถือ", "ตัวอย่างหน้าแนะนำบนเดสก์ท็อปและรายการโหวตบนมือถือ"], ["ตัวอย่างหน้าผลคะแนน", "แสดงสัดส่วนและอันดับให้เปรียบเทียบง่าย ตัวเลขเป็นตัวอย่างในไฟล์ออกแบบ ไม่ใช่ผลจริง"], ["รายละเอียดโครงการ", "แสดงรายละเอียดโหวตและสถานะของปุ่มก่อนและหลังลงคะแนน"]],
    adminTitle: "Backoffice: หาโหวตเจอและเห็นภาพรวม",
    adminIntro: "แสดงเฉพาะสองหน้าหลักจาก Figma โดยปิดชื่อรายการและตัดส่วนบัญชีออก ตัวเลขเป็นข้อมูลตัวอย่าง",
    admin: [["รายการจัดการโหวต", "ตัวกรองและสถานะช่วยผู้ดูแลหาโหวตที่ต้องติดตาม โดยไม่ต้องเปิดทีละรายการ"], ["แดชบอร์ดภาพรวม", "ตัวเลขสรุปและกราฟช่วยเห็นภาพรวมและแนวโน้มก่อนลงรายละเอียด ไม่แสดงข้อมูลระดับรายคน"]],
    reviewTitle: "ประเมินการออกแบบจากหน้าจอ",
    reviewIntro: "นี่คือการประเมินจากแบบ Figma ไม่ใช่ผลทดสอบกับผู้ใช้จริง แต่ละจุดด้านล่างบอกว่าออกแบบเพื่อแก้ปัญหาอะไร และยังควรทดสอบอะไรต่อ",
    reviewLabels: ["สิ่งที่ออกแบบ", "ข้อแลกเปลี่ยนและสิ่งที่ควรทดสอบ"],
    review: [
      ["รู้ว่าเลือกได้เท่าไร ก่อนเลือก", "ใช้ข้อความกำกับร่วมกับสถานะของตัวเลือก ไม่ให้ผู้ใช้ต้องเดากติกาจากหน้าตาปุ่มอย่างเดียว ภาพชุดนี้แสดงตัวอย่างแบบเลือกหนึ่งข้อ", "ข้อความช่วยลดการเดา แต่เพิ่มสิ่งที่ต้องอ่าน ควรให้คนที่ไม่เคยใช้ลองบอกจำนวนที่เลือกได้ก่อนแตะ และทดสอบแยกกับแบบเลือกหลายข้อและจัดอันดับ"],
      ["ตรวจคำตอบได้ก่อนส่ง รู้เมื่อส่งสำเร็จ", "แยกสถานะเลือกแล้ว ยืนยัน กำลังประมวลผล และสำเร็จ เพื่อให้ผู้ใช้เห็นว่าการเลือกยังไม่เท่ากับการส่งคะแนน", "การยืนยันเพิ่มอีกหนึ่งขั้น ควรทดสอบทั้งการกลับไปเปลี่ยนคำตอบและกรณีเครือข่ายช้า ว่าผู้ใช้รู้หรือไม่ว่าระบบรับคะแนนแล้ว ก่อนจะกดซ้ำ"],
      ["ผู้ดูแลเห็นภาพรวมก่อนเปิดรายละเอียด", "รายการโหวตใช้ตัวกรองและสถานะช่วยหางาน ส่วนแดชบอร์ดตอบคำถามอีกแบบ: ตอนนี้ภาพรวมการโหวตเป็นอย่างไร", "หน้าผลมีหลายตัวเลข ควรทดสอบว่าผู้ดูแลแยกยอดผู้เข้าร่วม สัดส่วนคะแนน และอันดับได้โดยไม่ต้องให้คนอธิบาย"],
    ],
    processEyebrow: "กระบวนการ",
    processTitle: "ออกแบบควบคู่กับความต้องการที่พัฒนาขึ้นระหว่างทาง",
    process: [["รับความต้องการและลำดับการใช้งาน", "ทำความเข้าใจเงื่อนไขจากนักวิเคราะห์ธุรกิจและผู้จัดการโครงการ แยกสิ่งที่กระทบหน้าจอและการตัดสินใจของผู้ใช้"], ["สร้างลำดับหน้าจอ", "จัดลำดับหน้าจอ เส้นทางหลัก และจุดที่ต้องอธิบายกติกาเพิ่มเติม"], ["ทำโครงร่างหน้าจอ", "ทดลองลำดับข้อมูลและรูปแบบการโต้ตอบก่อนลงรายละเอียดภาพ"], ["ออกแบบภาพหน้าจอ", "สร้างหน้าจอจริงให้แต่ละประเภทการโหวตอ่านง่ายและใช้ภาษาภาพร่วมกัน"], ["รีวิวและปรับต่อเนื่อง", "รีวิวกับผู้เชี่ยวชาญด้าน UX ที่ผู้ว่าจ้างแต่งตั้ง ใช้ปัญญาประดิษฐ์ช่วยค้นคว้าเบื้องต้น และปรับตามความต้องการกับข้อเสนอแนะที่เพิ่มเข้ามา"]],
    outcomeEyebrow: "ผลลัพธ์ปัจจุบัน",
    outcomeTitle: "จากแบบที่ปรับต่อเนื่อง สู่ระบบที่กำลังเตรียมเปิดใช้งาน",
    outcome: "ทีมพัฒนาดำเนินการเสร็จแล้วและระบบอยู่ระหว่างการทดสอบก่อนเปิดใช้งานจริง ยังไม่มีข้อมูลหลังเปิดใช้งานที่ยืนยันได้",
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
    overviewTitle: "One system, three ways to vote",
    overview: "MeVote enables organizations to create and manage several voting formats in one system, supporting internal participation as well as public voting. Voters need to understand the rules, what they can select, and the consequence of confirming a choice.",
    brief: [["Brief", "Translate supplied requirements and flows into production-ready screens."], ["My scope", "Screen Flow · Wireframe · Visual UI"], ["Worked with", "Worked mainly with the business analyst and project manager, with reviews from a client-appointed UX specialist."], ["Constraint", "Requirements continued to evolve, so design and revision happened in parallel."]],
    challengeEyebrow: "Core challenge",
    challengeTitle: "One system, multiple voting models and access levels",
    voteTypes: [["Single choice", "Make it unambiguous that only one answer can be selected."], ["Multiple choice", "Communicate selection limits and the state of every option."], ["Ranked vote", "Make ordering meaningful, movable, and reviewable before confirmation."], ["Private / Public", "Separate access and publishing contexts while keeping the interaction language consistent."]],
    decisionEyebrow: "Key decision",
    decisionTitle: "Explain the voting model before selection begins",
    decisionText: "Instead of making every model look the same and leaving people to infer the rules, the product states the voting type, selection limit, and confirmation behavior up front. Selection states then reinforce those rules through each step.",
    evidenceEyebrow: "Selected evidence",
    evidenceTitle: "Selected voter and admin screens",
    evidenceIntro: "Selected Figma screens in workflow order. Crops focus on what matters to the design; they are not production screenshots or live voting results.",
    evidence: [["Mobile experience", "Go from the ballot list to the details and read the rules before voting."], ["Vote confirmation flow", "The screens show selection, ballot review, and confirmation."], ["Desktop and mobile", "The desktop landing page alongside the mobile ballot list."], ["Example results", "Compare the share and rank of each option. Figures are design examples, not live results."], ["Project detail", "Show the ballot details and action states before and after voting."]],
    adminTitle: "Backoffice: find a vote and see the big picture",
    adminIntro: "Only two core Figma screens are shown. Campaign titles and account areas are withheld. Figures are illustrative.",
    admin: [["Campaign list", "Filters and statuses help administrators find a campaign that needs attention without opening each one."], ["Overview dashboard", "Summary cards and charts surface broad patterns before drill-down. Individual-level data is not shown."]],
    reviewTitle: "UX review of the design",
    reviewIntro: "This is a review of the Figma designs, not a usability study. Each decision shows the problem it addresses and what I would test next.",
    reviewLabels: ["Design choice", "Trade-off and what to test"],
    review: [
      ["Show the selection limit before the first tap", "Pair written rules with selection states so voters need not infer the limit from controls alone. The screens here show the single-choice example.", "More guidance adds reading. Ask first-time voters to explain the selection limit before tapping, then test multiple-choice and ranked ballots separately."],
      ["Let voters review the choice and recognize success", "Selection, confirmation, processing, and success are visibly distinct so choosing an option does not look like submitting a vote.", "Confirmation adds a step. Test whether people can change their choice and tell whether a vote was accepted on a slow connection without trying to submit again."],
      ["Give administrators an overview before details", "The campaign list uses filters and statuses to help admins find work; the dashboard answers a different question: how is voting going overall?", "Results contain several figures. Check that admins can distinguish participation, vote share, and ranking without an explanation."],
    ],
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

const mevoteEvidenceImages = [
  "/image/projects/mevote-figma-discover.webp",
  "/image/projects/mevote-figma-vote.webp",
  "/image/projects/mevote-figma-responsive.webp",
  "/image/projects/mevote-figma-results.webp",
  "/image/projects/mevote-figma-detail.webp",
] as const;

const mevoteAdminImages = [
  "/image/projects/mevote-figma-admin-list.webp",
  "/image/projects/mevote-figma-admin-overview.webp",
] as const;

const mevoteProcessImages = [
  "/image/projects/mevote-figma-journey.webp",
  "/image/projects/mevote-figma-states.webp",
] as const;

function EvidenceSlot({ index, title, description, src, locale }: { index: number; title: string; description: string; src: string; locale: "th" | "en" }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <Card className="editorial-evidence overflow-hidden bg-card">
      <figure>
        <div className="relative aspect-video overflow-hidden bg-primary">
          <Image
            alt={`${title}: ${description}`}
            className="object-contain transition-transform duration-500 hover:scale-[1.012]"
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            src={src}
          />
        </div>
        <figcaption className="grid gap-content border-t border-border p-component sm:grid-cols-[3rem_1fr]">
          <span className="text-caption font-bold">{number}</span>
          <div>
            <h3 className="text-title-sm font-semibold">{title}</h3>
            <p className="mt-content max-w-xl text-body-sm text-muted-foreground">{description}</p>
            <Button asChild variant="link" className="mt-control h-auto px-0">
              <Link href={src} target="_blank" rel="noreferrer">{locale === "th" ? "เปิดภาพขนาดเต็ม" : "Open full-size image"}<span className="sr-only">: {title}</span></Link>
            </Button>
          </div>
        </figcaption>
      </figure>
    </Card>
  );
}

export function CaseStudyPage({ study, locale, project }: { study: CaseStudy; locale: Locale; project: PortfolioProject }) {
  const t = mevoteCopy[locale];
  const th = locale === "th";

  return <main id="home" data-locale={locale} className="orvante orvante-inner editorial-case min-w-0 bg-background" data-project={study.slug}>
    <OrvanteInnerHero locale={locale} project={project} />

    <section className="orvante-content-block px-page py-section-sm">
      <div className="mx-auto max-w-portfolio">
        <OrvanteBreadcrumb locale={locale} current={project.title[locale]} />
        <div className="border-b border-border pb-content"><Badge variant="eyebrow">01 / {t.eyebrow}</Badge></div>
        <div className="grid gap-block pt-cluster xl:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.8fr)]">
          <div className="editorial-reveal"><h2 className="text-heading font-semibold">{th ? "มองภาพรวม" : "Project overview"}</h2>{project.searchFocus ? <p className="studio-project-focus mt-control">{project.searchFocus[locale]}</p> : null}<p className="mt-component max-w-4xl text-body-lg text-secondary-foreground">{t.subtitle}</p></div>
          <dl className="border-t border-border">
            {t.facts.map(([label, value]) => <div className="grid gap-control border-b border-border py-element sm:grid-cols-[9rem_1fr]" key={label}><dt className="text-caption font-bold">{label}</dt><dd className="text-body-sm text-secondary-foreground">{value}</dd></div>)}
          </dl>
        </div>
        <PortfolioAnswerSummary project={project} locale={locale} />
        <OrvanteCaseJumps locale={locale} links={[["case-summary-title", th ? "สรุป" : "Summary"], ["voting-design-decision", th ? "เหตุผลที่ออกแบบแบบนี้" : "Design decision"], ["mevote-moment", th ? "ตัวอย่างหน้าจอ" : "Screens in practice"], ["mevote-ux-review", th ? "ประเมิน UX" : "UX review"], ["mevote-backoffice", "Backoffice"], ["case-outcome", th ? "สิ่งที่ส่งมอบ" : "Deliverables"]]} />
      </div>
    </section>

    <section className="border-t border-border px-page py-section-sm">
      <div className="mx-auto max-w-portfolio">
        <Card className="overflow-hidden bg-primary text-primary-foreground">
          <figure>
            <div className="relative aspect-video overflow-hidden">
              <Image
                alt={locale === "th" ? "แบนเนอร์ MeVote และตัวอย่างหน้าจอมือถือจาก Figma" : "MeVote banner and mobile interface examples from Figma"}
                className="object-contain object-center"
                fill
                priority
                sizes="(max-width: 1535px) 100vw, 1536px"
                src="/image/projects/mevote-figma-cover.webp"
              />
            </div>
            <figcaption className="grid gap-content border-t border-border-inverse p-component md:grid-cols-[0.65fr_1.35fr]">
              <Badge variant="eyebrow">{locale === "th" ? "ภาพรวมผลิตภัณฑ์" : "Product overview"}</Badge>
              <p className="max-w-3xl text-body text-primary-muted">
                {locale === "th" ? "เว็บแอปพลิเคชันสำหรับค้นหารายการ ลงคะแนน และดูผลลัพธ์ โดยใช้รูปแบบการนำทางร่วมกันตลอดประสบการณ์" : "A responsive voting experience for discovering ballots, casting votes, and reviewing results through one consistent navigation model."}
              </p>
            </figcaption>
          </figure>
        </Card>
      </div>
    </section>

    <section className="border-t border-border px-page py-section-sm">
      <div className="mx-auto grid max-w-portfolio gap-block xl:grid-cols-[0.72fr_1.28fr]">
        <div><Badge variant="eyebrow">{t.overviewEyebrow}</Badge><h2 className="mt-content max-w-[17ch] text-heading font-semibold xl:max-w-none">{t.overviewTitle}</h2><p className="mt-component max-w-2xl text-body-lg text-secondary-foreground">{t.overview}</p></div>
        <dl className="border-t border-border">
          {t.brief.map(([label, value]) => <div className="grid gap-control border-b border-border py-component sm:grid-cols-[9rem_1fr]" key={label}><dt className="text-caption font-bold">{label}</dt><dd className="text-body text-secondary-foreground">{value}</dd></div>)}
        </dl>
      </div>
    </section>

    <section className="border-t border-border px-page py-section-sm">
      <div className="mx-auto max-w-portfolio">
        <div className="grid gap-component md:grid-cols-[0.65fr_1.35fr] xl:grid-cols-[10rem_1fr]"><Badge variant="eyebrow">{t.challengeEyebrow}</Badge><h2 className="max-w-[18ch] text-heading font-semibold xl:max-w-none">{t.challengeTitle}</h2></div>
        <div className="mt-block grid border-t border-border sm:grid-cols-2">
          {t.voteTypes.map(([title, description], index) => <div className="grid min-h-44 grid-cols-[3rem_1fr] gap-content border-b border-border py-component sm:odd:border-r sm:odd:pr-component sm:even:pl-component" key={title}><span className="text-caption font-bold">{String(index + 1).padStart(2, "0")}</span><div><h3 className="text-title-sm font-semibold">{title}</h3><p className="mt-content text-body text-muted-foreground">{description}</p></div></div>)}
        </div>
      </div>
    </section>

    <section className="editorial-dark editorial-case-decision px-page py-section">
      <div className="mx-auto grid max-w-portfolio gap-cluster md:grid-cols-[0.65fr_1.35fr] xl:grid-cols-[10rem_1fr]"><Badge variant="eyebrow">{t.decisionEyebrow}</Badge><div><h2 id="voting-design-decision" className="max-w-[18ch] text-heading font-semibold xl:max-w-none">{t.decisionTitle}</h2><p className="mt-component max-w-3xl text-body-lg text-primary-muted">{t.decisionText}</p></div></div>
    </section>

    <MeVoteEvidenceMoment locale={locale} />

    <section className="border-t border-border px-page py-section-sm" aria-labelledby="mevote-ux-review">
      <div className="mx-auto max-w-portfolio">
        <Badge variant="eyebrow">{th ? "เหตุผลเบื้องหลังหน้าจอ" : "Design rationale"}</Badge>
        <h2 id="mevote-ux-review" className="mt-content text-heading font-semibold">{t.reviewTitle}</h2>
        <p className="mt-content max-w-3xl text-body text-muted-foreground">{t.reviewIntro}</p>
        <div className="mt-cluster grid gap-content lg:grid-cols-3">
          {t.review.map(([title, choice, tradeoff], index) => (
            <Card className="h-full p-component" key={title}>
              <p className="text-caption font-bold">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-control text-title-sm font-semibold">{title}</h3>
              <dl className="mt-content grid gap-content">
                <div><dt className="text-caption font-semibold">{t.reviewLabels[0]}</dt><dd className="mt-control text-body-sm text-muted-foreground">{choice}</dd></div>
                <div><dt className="text-caption font-semibold">{t.reviewLabels[1]}</dt><dd className="mt-control text-body-sm text-muted-foreground">{tradeoff}</dd></div>
              </dl>
            </Card>
          ))}
        </div>
      </div>
    </section>

    <section className="px-page py-section-sm">
      <div className="mx-auto max-w-portfolio">
        <div className="grid gap-component md:grid-cols-[0.65fr_1.35fr] xl:grid-cols-[10rem_1fr]"><Badge variant="eyebrow">{t.evidenceEyebrow}</Badge><div><h2 className="max-w-[20ch] text-heading font-semibold xl:max-w-none">{t.evidenceTitle}</h2><p className="mt-component max-w-3xl text-body-lg text-secondary-foreground">{t.evidenceIntro}</p></div></div>
        <div className="mt-block grid gap-content md:grid-cols-2 md:[&>div:last-child]:col-span-2">{t.evidence.map(([title, description], index) => <EvidenceSlot key={title} index={index} title={title} description={description} src={mevoteEvidenceImages[index]} locale={locale} />)}</div>
      </div>
    </section>

    <section className="border-t border-border px-page py-section-sm" aria-labelledby="mevote-backoffice">
      <div className="mx-auto max-w-portfolio">
        <h2 id="mevote-backoffice" className="text-heading font-semibold">{t.adminTitle}</h2>
        <p className="mt-content max-w-3xl text-body text-muted-foreground">{t.adminIntro}</p>
        <div className="mt-cluster grid gap-content md:grid-cols-2">
          {t.admin.map(([title, description], index) => (
            <EvidenceSlot key={title} index={index} title={title} description={description} src={mevoteAdminImages[index]} locale={locale} />
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-border px-page py-section-sm">
      <div className="mx-auto max-w-portfolio">
        <div className="grid gap-component md:grid-cols-[0.65fr_1.35fr] xl:grid-cols-[10rem_1fr]"><Badge variant="eyebrow">{t.processEyebrow}</Badge><h2 className="max-w-[20ch] text-heading font-semibold xl:max-w-none">{t.processTitle}</h2></div>
        <div className="mt-block border-t border-border">{t.process.map(([title, description], index) => <div className="grid gap-content border-b border-border py-row md:grid-cols-[4rem_0.55fr_1.45fr]" key={title}><span className="text-caption font-bold">{String(index + 1).padStart(2, "0")}</span><h3 className="text-title-sm font-semibold">{title}</h3><p className="text-body text-muted-foreground">{description}</p></div>)}</div>
        <div className="mt-block grid gap-content lg:grid-cols-2">
          {mevoteProcessImages.map((src, index) => (
            <Card className="overflow-hidden bg-primary" key={src}>
              <figure>
                <div className="relative aspect-video">
                  <Image
                    alt={locale === "th" ? `ตัวอย่างลำดับหน้าจอ MeVote ${index + 1}` : `MeVote screen sequence ${index + 1}`}
                    className="object-contain"
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    src={src}
                  />
                </div>
                <figcaption className="border-t border-border-inverse p-component text-body-sm text-primary-muted">
                  {index === 0
                    ? locale === "th" ? "ตัวอย่างเส้นทางหลัก: เปิดรายการ เลือกคำตอบ และเห็นสถานะสำเร็จ" : "The main journey: open the ballot list, choose an option, and see a success state"
                    : locale === "th" ? "ตัวอย่างสถานะ: ยืนยันการเลือก กำลังประมวลผล และส่งคะแนนสำเร็จ" : "Confirmation, processing, and successful submission states"}
                </figcaption>
              </figure>
            </Card>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-border px-page py-section-sm">
      <div className="mx-auto grid max-w-portfolio gap-block xl:grid-cols-[0.9fr_1.1fr]">
        <div><Badge variant="eyebrow">{t.outcomeEyebrow}</Badge><h2 id="case-outcome" className="mt-content max-w-[18ch] text-heading font-semibold xl:max-w-none">{t.outcomeTitle}</h2><p className="mt-component max-w-3xl text-body-lg text-secondary-foreground">{t.outcome}</p></div>
        <div><h3 className="text-caption font-bold">{t.outputTitle}</h3><ul className="mt-content border-t border-border">{t.outputs.map((output) => <li className="border-b border-border py-element text-body-lg" key={output}>{output}</li>)}</ul></div>
      </div>
    </section>

    <section className="editorial-dark editorial-case-contact flex min-h-[30rem] flex-col items-center justify-center px-page py-section text-center"><Badge variant="eyebrow">{locale === "th" ? "ติดต่อ" : "Contact"}</Badge><h2 className="mt-content max-w-[24ch] text-heading font-semibold xl:max-w-none">{t.contactTitle}</h2><div className="mt-cluster flex w-full max-w-xl flex-col justify-center gap-content sm:w-auto sm:max-w-none sm:flex-row"><ContactLink variant="secondary">{t.talk}</ContactLink><ArrowLink href={localizedPath(locale, "/")} variant="secondary">{t.backHome}</ArrowLink><Button asChild variant="outline"><Link href="https://www.linkedin.com/in/witsarut-pawanna-92153031a/" target="_blank" rel="noreferrer">LinkedIn</Link></Button></div></section>
    <OrvanteNextCase locale={locale} slug={project.slug} />
      <EditorialFooter locale={locale} />
  </main>;
}
