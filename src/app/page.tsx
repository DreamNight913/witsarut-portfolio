"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLink, ContactLink, EditorialFooter, EditorialHeader, ProjectMedia } from "@/components/portfolio-patterns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usePortfolioLocale } from "@/hooks/use-portfolio-locale";

const homeCopy = {
  th: {
    role: "นักออกแบบ UX/UI",
    headline: "เปลี่ยนความต้องการทางธุรกิจ ให้เป็นผลิตภัณฑ์ที่ใช้งานได้จริง",
    lead: "ผมออกแบบประสบการณ์และหน้าจอจากความต้องการกับลำดับการใช้งาน ทำงานร่วมกับนักวิเคราะห์ธุรกิจและผู้จัดการโครงการ เพื่อทำให้เงื่อนไขของระบบชัดสำหรับผู้ใช้ และพร้อมให้ทีมพัฒนานำไปสร้างต่อ",
    viewCase: "อ่านกรณีศึกษา",
    talk: "ส่งอีเมล",
    profile: [["ที่อยู่", "กรุงเทพฯ ประเทศไทย"], ["เปิดรับ", "งานประจำ / ฟรีแลนซ์"], ["ความถนัด", "UX/UI · ระบบดิจิทัล · งานองค์กร"]],
    featuredEyebrow: "กรณีศึกษาที่เลือก",
    featuredType: "แพลตฟอร์มโหวตสำหรับหน่วยงาน",
    featuredIntro: "ออกแบบประสบการณ์การโหวตหลายรูปแบบ ให้ผู้ใช้เข้าใจกติกาและสิ่งที่ต้องเลือก ขณะที่ระบบรองรับทั้งการโหวตส่วนตัวและสาธารณะ",
    evidence: [
      ["ความต้องการทางธุรกิจ", "ทำให้หน่วยงานสร้างและจัดการการโหวตหลายรูปแบบได้ในระบบเดียว"],
      ["ความซับซ้อน", "โหวตแบบจัดอันดับ เลือกหนึ่งตัวเลือก หรือเลือกหลายตัวเลือก รวมถึงการเผยแพร่แบบส่วนตัวและสาธารณะ"],
      ["บทบาทของผม", "นักออกแบบ UX/UI · ลำดับหน้าจอ · โครงร่างหน้าจอ · งานออกแบบภาพ"],
      ["การตัดสินใจสำคัญ", "แยกคำอธิบายและรูปแบบการเลือกให้ชัด เพื่อให้ผู้ใช้รู้ว่าต้องตัดสินใจอย่างไรก่อนลงคะแนน"],
      ["สถานะ", "ทีมพัฒนาดำเนินการเสร็จแล้ว และกำลังทดสอบก่อนเปิดใช้งานจริง"],
    ],
    principle: "ทำให้รูปแบบการโหวตเข้าใจได้ ก่อนขอให้ผู้ใช้ตัดสินใจ",
    mediaKicker: "พื้นที่ภาพหลัก 01",
    mediaTitle: "MeVote บนเว็บแอปพลิเคชัน",
    mediaNote: "หน้ารายการโหวตและผลคะแนนที่คัดเลือกมาเพื่อแสดงภาพรวมของผลิตภัณฑ์",
    secondaryEyebrow: "กรณีศึกษา 02",
    secondaryType: "แพลตฟอร์มกิจกรรมและการท่องเที่ยวชุมชน",
    secondaryTitle: "บ้านโปร่ง Walk Run Bike",
    secondaryIntro: "ออกแบบเว็บไซต์มือถือที่ชวนคนในพื้นที่และนักท่องเที่ยวสำรวจบ้านโปร่งผ่านการเดิน วิ่ง และปั่นจักรยาน พร้อมเช็กอินสะสมเหรียญและเชื่อมรางวัลจากธุรกิจท้องถิ่น",
    secondaryFacts: [["บทบาท", "นักออกแบบ UX/UI · ค้นคว้าสถานที่ · สร้างภาพประกอบ"], ["ระยะเวลา", "ออกแบบ 3 เดือน · ปรับต่อเนื่องประมาณ 4 เดือน"], ["สถานะ", "พัฒนาเสร็จแล้ว · ยังไม่มีข้อมูลหลังเปิดใช้งาน"]],
    secondaryMediaKicker: "ภาพหลัก 02",
    secondaryMediaNote: "หน้าจอเปิดประสบการณ์และระบบแต่งตัวละครที่เชื่อมกิจกรรมในพื้นที่เข้ากับรางวัลดิจิทัล",
    processEyebrow: "วิธีทำงาน",
    processTitle: "ออกแบบไปพร้อมกับการทำให้โจทย์ชัดขึ้น",
    processIntro: "งาน MeVote เริ่มจากช่วงออกแบบประมาณ 2 เดือน และปรับต่อเนื่องอีกราว 2 เดือนตามความต้องการและข้อเสนอแนะที่เพิ่มเข้ามา",
    process: [
      ["รับโจทย์", "ทำความเข้าใจความต้องการและลำดับการใช้งานร่วมกับนักวิเคราะห์ธุรกิจและผู้จัดการโครงการ"],
      ["จัดโครงสร้าง", "แปลงเงื่อนไขเป็นลำดับหน้าจอและโครงร่างหน้าจอที่ตรวจสอบร่วมกันได้"],
      ["ออกแบบหน้าจอ", "สร้างงานออกแบบภาพให้ลำดับข้อมูลและการตัดสินใจอ่านได้ชัด"],
      ["รีวิวและปรับ", "รีวิวร่วมกับผู้เชี่ยวชาญด้าน UX ที่ผู้ว่าจ้างแต่งตั้ง ใช้ปัญญาประดิษฐ์สนับสนุนการค้นคว้า และปรับแบบตามข้อเสนอแนะ"],
    ],
    aboutEyebrow: "สิ่งที่ผมช่วยทีมได้",
    aboutTitle: "เชื่อมความต้องการทางธุรกิจเข้ากับประสบการณ์ที่พัฒนาได้จริง",
    capabilities: [
      ["ทำความเข้าใจโจทย์", "ทำงานกับนักวิเคราะห์ธุรกิจและผู้จัดการโครงการ เพื่อจับเงื่อนไขที่มีผลต่อผู้ใช้"],
      ["วางลำดับการใช้งาน", "ออกแบบลำดับหน้าจอและโครงร่างหน้าจอให้ทีมเห็นภาพร่วมกัน"],
      ["ออกแบบ UX/UI", "เปลี่ยนตรรกะของระบบให้เป็นหน้าจอและสถานะที่เข้าใจง่าย"],
      ["ปรับงานร่วมกับทีม", "รับข้อเสนอแนะ ตรวจความสอดคล้อง และพัฒนาแบบอย่างต่อเนื่อง"],
    ],
    contactEyebrow: "ติดต่อ",
    contactTitle: "กำลังมองหานักออกแบบ UX/UI ที่เข้าใจทั้งโจทย์ธุรกิจและการพัฒนาหรือไม่?",
  },
  en: {
    role: "UX/UI DESIGNER",
    headline: "Turning business needs into products people can actually use",
    lead: "I design UX/UI from requirements and screen flows, working with BAs and PMs to make system conditions clear for users and practical for development teams to build.",
    viewCase: "Read case study",
    talk: "Send an email",
    profile: [["Based in", "Bangkok, Thailand"], ["Available for", "Full-time / Freelance"], ["Focus", "UX/UI · Digital systems · Enterprise"]],
    featuredEyebrow: "Featured case study",
    featuredType: "Voting platform for organizations",
    featuredIntro: "Designing several voting models so people understand the rules and what they need to choose, while supporting both private and public participation.",
    evidence: [
      ["Business need", "Enable organizations to create and manage several voting formats in one system."],
      ["Complexity", "Ranked, single-choice, and multiple-choice voting, with private and public publishing modes."],
      ["My role", "UX/UI Designer · Screen Flow · Wireframe · Visual UI"],
      ["Key decision", "Clarify the voting model and selection behavior before asking people to cast a vote."],
      ["Current status", "Development is complete and the product is being tested ahead of launch."],
    ],
    principle: "Make the voting model clear before asking people to decide.",
    mediaKicker: "Primary image space 01",
    mediaTitle: "MeVote web application",
    mediaNote: "Selected voting-list and result screens that establish the product experience.",
    secondaryEyebrow: "Case study 02",
    secondaryType: "Community activity and tourism platform",
    secondaryTitle: "Baan Prong Walk Run Bike",
    secondaryIntro: "A mobile website that encourages locals and visitors to explore Baan Prong through walking, running, and cycling, with check-ins, collectible coins, and rewards from local businesses.",
    secondaryFacts: [["Role", "UX/UI Designer · Place research · Illustration"], ["Timeline", "3 months of design · Around 4 months of iteration"], ["Status", "Development complete · Post-launch data unavailable"]],
    secondaryMediaKicker: "Primary image 02",
    secondaryMediaNote: "Experience entry and character-customization screens connecting local activities with digital rewards.",
    processEyebrow: "How I work",
    processTitle: "Designing while the brief becomes clearer",
    processIntro: "MeVote began with roughly two months of design, followed by around two more months of iterative revisions as requirements and feedback evolved.",
    process: [
      ["Receive the brief", "Understand requirements and flows with the BA and PM."],
      ["Structure", "Translate conditions into screen flows and wireframes the team can review."],
      ["Design", "Create visual UI with a clear information and decision hierarchy."],
      ["Review and refine", "Review with the client-appointed UX specialist, use AI-assisted desk research, and iterate from feedback."],
    ],
    aboutEyebrow: "How I help",
    aboutTitle: "Connecting business requirements with experiences teams can actually build",
    capabilities: [
      ["Understand the brief", "Work with BAs and PMs to identify conditions that affect users."],
      ["Structure the experience", "Use screen flows and wireframes to create shared understanding."],
      ["Design UX/UI", "Translate system logic into clear screens and states."],
      ["Iterate with the team", "Review decisions, respond to feedback, and refine the design continuously."],
    ],
    contactEyebrow: "Contact",
    contactTitle: "Looking for a UX/UI designer who understands both business needs and delivery?",
  },
};

function MediaSlot({ kicker, title, note }: { kicker: string; title: string; note: string }) {
  return (
    <div>
      <ProjectMedia
        alt={title}
        className="aspect-[4/5] bg-background sm:min-h-[30rem]"
        imageClassName="object-contain object-[center_58%] p-content"
        label={kicker}
        src="/image/projects/mevote-mobile-webapp.png"
      />
      <div className="border-x border-b border-border bg-card p-component">
        <p className="text-title-sm font-semibold">{title}</p>
        <p className="mt-content text-body-sm text-muted-foreground">{note}</p>
      </div>
    </div>
  );
}

function BanProngMediaSlot({ kicker, note }: { kicker: string; note: string }) {
  return (
    <div>
      <ProjectMedia
        alt={note}
        className="aspect-[8/5] bg-background sm:min-h-[24rem]"
        imageClassName="object-contain p-content sm:p-cluster"
        label={kicker}
        src="/image/projects/ban-prong-mobile-webapp.png"
      />
      <p className="border-x border-b border-border bg-card p-component text-body-sm text-muted-foreground">{note}</p>
    </div>
  );
}

export default function Home() {
  const { locale, toggleLocale } = usePortfolioLocale();
  const t = homeCopy[locale];

  return (
    <main className="min-w-0 overflow-x-clip bg-background">
      <section id="home">
        <EditorialHeader locale={locale} onToggleLocale={toggleLocale} />
        <div className="mx-auto grid max-w-portfolio gap-cluster px-page py-section-sm xl:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.62fr)_minmax(10rem,0.28fr)] xl:items-start">
          <div className="editorial-reveal flex min-h-[34rem] flex-col justify-between xl:pr-group">
            <div>
              <Badge variant="eyebrow">{t.role}</Badge>
              <h1 className="mt-component max-w-[13ch] text-display font-semibold xl:max-w-none">{t.headline}</h1>
              <p className="mt-group max-w-2xl text-body-lg text-secondary-foreground">{t.lead}</p>
            </div>
            <div className="mt-cluster flex flex-col gap-content sm:flex-row sm:flex-wrap">
              <ArrowLink href="/mevote">{t.viewCase}</ArrowLink>
              <ContactLink variant="secondary">{t.talk}</ContactLink>
            </div>
          </div>
          <div className="editorial-reveal-delay group relative aspect-[4/5] overflow-hidden bg-media-warm sm:min-h-[28rem]">
            <Image className="object-cover object-[center_28%] transition-transform duration-500 group-hover:scale-[1.018]" src="/image/profile-portrait.png" alt={locale === "th" ? "ภาพวิศรุต ปะวันนา" : "Portrait of Witsarut Pawanna"} fill priority sizes="(max-width: 1279px) 100vw, 32vw" />
          </div>
          <dl className="border-l border-border pl-component">
            {t.profile.map(([label, value]) => (
              <div className="border-t border-border py-element first:border-t-0 first:pt-0" key={label}>
                <dt className="text-caption font-bold">{label}</dt>
                <dd className="mt-control text-body-sm text-secondary-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-border px-page py-section" id="work" aria-labelledby="mevote-title">
        <div className="mx-auto max-w-portfolio">
          <div className="mb-block flex items-end justify-between gap-content border-b border-border pb-content">
            <Badge variant="eyebrow">{t.featuredEyebrow}</Badge>
            <span className="text-caption font-bold tracking-eyebrow">01 / MEVOTE</span>
          </div>
          <div className="grid gap-cluster xl:grid-cols-[minmax(16rem,0.58fr)_minmax(24rem,0.92fr)_minmax(20rem,0.75fr)]">
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-caption font-bold">{t.featuredType}</p>
                <h2 id="mevote-title" className="mt-content text-heading font-semibold">MeVote</h2>
                <p className="mt-component text-body-lg text-secondary-foreground">{t.featuredIntro}</p>
              </div>
              <div className="mt-cluster border-t border-border pt-component">
                <p className="max-w-[24ch] text-title-sm font-medium">“{t.principle}”</p>
                <ArrowLink className="mt-group w-fit" href="/mevote" variant="text">{t.viewCase}</ArrowLink>
              </div>
            </div>
            <dl className="border-t border-border">
              {t.evidence.map(([label, value]) => (
                <div className="grid gap-control border-b border-border py-element sm:grid-cols-[9rem_1fr]" key={label}>
                  <dt className="text-caption font-bold">{label}</dt>
                  <dd className="text-body-sm text-secondary-foreground">{value}</dd>
                </div>
              ))}
            </dl>
            <MediaSlot kicker={t.mediaKicker} title={t.mediaTitle} note={t.mediaNote} />
          </div>
        </div>
      </section>

      <section className="border-t border-border px-page py-section" aria-labelledby="ban-prong-title">
        <div className="mx-auto max-w-portfolio">
          <div className="mb-block flex items-end justify-between gap-content border-b border-border pb-content">
            <Badge variant="eyebrow">{t.secondaryEyebrow}</Badge>
            <span className="text-caption font-bold tracking-eyebrow">02 / BAAN PRONG</span>
          </div>
          <div className="grid gap-cluster xl:grid-cols-[minmax(24rem,1.15fr)_minmax(20rem,0.85fr)] xl:items-start">
            <BanProngMediaSlot kicker={t.secondaryMediaKicker} note={t.secondaryMediaNote} />
            <div className="flex flex-col justify-between xl:min-h-[30rem]">
              <div>
                <p className="text-caption font-bold">{t.secondaryType}</p>
                <h2 id="ban-prong-title" className="mt-content text-heading font-semibold">{t.secondaryTitle}</h2>
                <p className="mt-component max-w-2xl text-body-lg text-secondary-foreground">{t.secondaryIntro}</p>
                <dl className="mt-cluster border-t border-border">
                  {t.secondaryFacts.map(([label, value]) => (
                    <div className="grid gap-control border-b border-border py-element sm:grid-cols-[8rem_1fr]" key={label}>
                      <dt className="text-caption font-bold">{label}</dt>
                      <dd className="text-body-sm text-secondary-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <ArrowLink className="mt-cluster w-fit" href="/ban-prong" variant="text">{t.viewCase}</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border px-page py-section-sm" aria-labelledby="process-title">
        <div className="mx-auto max-w-portfolio">
          <div className="grid gap-component md:grid-cols-[0.7fr_1.3fr] xl:grid-cols-[10rem_1fr]">
            <Badge variant="eyebrow">{t.processEyebrow}</Badge>
            <div>
              <h2 id="process-title" className="max-w-[18ch] text-heading font-semibold xl:max-w-none">{t.processTitle}</h2>
              <p className="mt-component max-w-3xl text-body-lg text-secondary-foreground">{t.processIntro}</p>
            </div>
          </div>
          <div className="mt-block grid border-t border-border md:grid-cols-2 xl:grid-cols-4">
            {t.process.map(([title, description], index) => (
              <div className="min-h-64 border-b border-border p-component md:border-l md:odd:border-l-0 xl:odd:border-l xl:first:border-l-0" key={title}>
                <span className="text-caption font-bold">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-cluster text-title-sm font-semibold">{title}</h3>
                <p className="mt-content text-body-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border px-page py-section-sm" id="about" aria-labelledby="about-title">
        <div className="mx-auto max-w-portfolio">
          <div className="grid gap-component md:grid-cols-[0.7fr_1.3fr] xl:grid-cols-[10rem_1fr]">
            <Badge variant="eyebrow">{t.aboutEyebrow}</Badge>
            <h2 id="about-title" className="max-w-[19ch] text-heading font-semibold xl:max-w-none">{t.aboutTitle}</h2>
          </div>
          <div className="mt-block grid border-t border-border sm:grid-cols-2">
            {t.capabilities.map(([title, description], index) => (
              <div className="grid min-h-40 grid-cols-[3rem_1fr] gap-content border-b border-border py-component sm:odd:border-r sm:odd:pr-component sm:even:pl-component" key={title}>
                <span className="text-caption font-bold">{String(index + 1).padStart(2, "0")}</span>
                <div><h3 className="text-title-sm font-semibold">{title}</h3><p className="mt-content text-body text-muted-foreground">{description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex min-h-[30rem] flex-col items-center justify-center bg-primary px-page py-section text-center text-primary-foreground" id="contact">
        <Badge variant="eyebrow">{t.contactEyebrow}</Badge>
        <h2 className="mt-content max-w-[22ch] text-heading font-semibold xl:max-w-none">{t.contactTitle}</h2>
        <div className="mt-cluster flex w-full max-w-xl flex-col justify-center gap-content sm:w-auto sm:max-w-none sm:flex-row">
          <ContactLink variant="secondary">{t.talk}</ContactLink>
          <Button asChild variant="outline"><Link href="https://www.linkedin.com/in/witsarut-pawanna-92153031a/" target="_blank" rel="noreferrer">LinkedIn</Link></Button>
        </div>
      </section>
      <EditorialFooter locale={locale} />
    </main>
  );
}
