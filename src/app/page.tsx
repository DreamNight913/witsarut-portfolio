"use client";

import Image from "next/image";
import Link from "next/link";
import { NavigationLink } from "@/components/ui/navigation";
import { ArrowLink, ContactLink, EditorialFooter, EditorialHeader } from "@/components/portfolio-patterns";
import { Badge } from "@/components/ui/badge";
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

export default function Home() {
  const { locale, toggleLocale } = usePortfolioLocale();
  const t = homeCopy[locale];
  const th = locale === "th";
  const projects = [
    { title: "MeVote", type: t.featuredType, intro: t.featuredIntro, image: "/image/projects/mevote-mobile-webapp.png", href: "/mevote", alt: t.mediaTitle, number: "01" },
    { title: t.secondaryTitle, type: t.secondaryType, intro: t.secondaryIntro, image: "/image/projects/ban-prong-mobile-webapp.png", href: "/ban-prong", alt: t.secondaryMediaNote, number: "02" },
  ];
  return (
    <main className="min-w-0 bg-background" id="home">
      <EditorialHeader locale={locale} onToggleLocale={toggleLocale} />
      <section className="editorial-hero flex flex-col justify-between px-page py-section-sm" aria-labelledby="hero-title">
        <div className="editorial-orb editorial-orb-sage" aria-hidden="true" />
        <div className="editorial-orb editorial-orb-blue" aria-hidden="true" />
        <div className="mx-auto flex w-full max-w-portfolio flex-col gap-block">
          <div className="flex flex-wrap items-center justify-between gap-content border-b border-border-inverse pb-content text-caption text-sage">
            <span>{t.role} / {th ? "กรุงเทพฯ ประเทศไทย" : "Bangkok, Thailand"}</span>
            <span>PORTFOLIO / 2026</span>
          </div>
          <h1 id="hero-title" className="editorial-display editorial-reveal" lang="en">
            <span className="block">DESIGN</span>
            <span className="editorial-outline block">BEYOND.</span>
          </h1>
          <div className="grid items-end gap-cluster md:grid-cols-[1fr_auto]">
            <div>
              <p className="max-w-2xl text-title font-semibold text-sage">{t.headline}</p>
              <p className="mt-content max-w-2xl text-body text-primary-muted">{t.lead}</p>
            </div>
            <NavigationLink asChild variant="footer" className="w-fit border border-sage px-component py-content">
              <Link href="/#work">{th ? "ดูผลงาน ↓" : "Selected work ↓"}</Link>
            </NavigationLink>
          </div>
        </div>
      </section>
      <section className="px-page py-section" id="work" aria-labelledby="work-title">
        <div className="mx-auto max-w-portfolio">
          <div className="flex items-center justify-between gap-content border-b border-border pb-content">
            <Badge variant="eyebrow">01 / {th ? "ผลงานที่คัดเลือก" : "Selected projects"}</Badge>
            <span className="text-caption">02 / PROJECTS</span>
          </div>
          <h2 id="work-title" className="editorial-section-heading mt-component" lang="en">SELECTED WORKS.</h2>
          <div className="mt-block grid items-start gap-cluster md:grid-cols-2">
            {projects.map((project) => (
              <article className="editorial-project" key={project.href}>
                <NavigationLink asChild className="block">
                  <Link href={project.href} aria-label={`${t.viewCase}: ${project.title}`}>
                    <div className="editorial-project-visual relative aspect-[4/5] bg-media-neutral">
                      <Image src={project.image} alt={project.alt} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-contain p-component" />
                      <div className="editorial-view" aria-hidden="true"><span>{th ? "ดูผลงาน" : "VIEW"}</span></div>
                    </div>
                  </Link>
                </NavigationLink>
                <div className="border-b border-border py-component">
                  <p className="text-caption text-muted-foreground">{project.number} / {project.type}</p>
                  <h3 className="mt-content editorial-project-title">{project.title}</h3>
                  <p className="mt-content max-w-2xl text-body text-secondary-foreground">{project.intro}</p>
                  <ArrowLink className="mt-component w-fit" href={project.href} variant="text">{t.viewCase}</ArrowLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="editorial-dark px-page py-section" aria-labelledby="feature-title">
        <div className="mx-auto grid max-w-portfolio items-center gap-block lg:grid-cols-[0.8fr_1.2fr]">
          <div className="editorial-portrait-offset">
            <div className="relative aspect-[4/5] overflow-hidden bg-media-warm">
              <Image src="/image/profile-portrait.png" alt={th ? "ภาพโปรไฟล์" : "Portfolio portrait"} fill sizes="(max-width: 1023px) 100vw, 40vw" className="object-cover object-[center_28%] grayscale" />
            </div>
          </div>
          <div>
            <p className="text-caption text-sage">02 / {t.aboutEyebrow}</p>
            <h2 id="feature-title" lang="en" className="editorial-section-heading mt-component text-sage">MAKING COMPLEXITY SIMPLE.</h2>
            <p className="mt-component text-body-lg text-primary-muted">{t.aboutTitle}</p>
            <dl className="mt-cluster border-t border-border-inverse">
              {t.profile.map(([label,value]) => <div key={label} className="grid gap-control border-b border-border-inverse py-element sm:grid-cols-[9rem_1fr]"><dt className="text-caption">{label}</dt><dd className="text-body text-primary-muted">{value}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>
      <section id="about" className="bg-secondary px-page py-section" aria-labelledby="capabilities-title">
        <div className="mx-auto grid max-w-portfolio gap-block lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-caption font-semibold text-taupe-readable">03 / {t.aboutEyebrow}</p>
            <div className="mt-component border-t border-border">
              {t.capabilities.map(([title, description]) => <div key={title} className="border-b border-border py-component"><h3 className="editorial-capability flex items-center gap-content text-title-sm font-semibold">{title}</h3><p className="mt-content text-body-sm text-muted-foreground">{description}</p></div>)}
            </div>
          </div>
          <div>
            <h2 id="capabilities-title" className="editorial-local-heading">{t.aboutTitle}</h2>
            <p className="mt-cluster text-body-lg text-secondary-foreground">{t.processIntro}</p>
            <div className="mt-cluster border-t border-border">
              {t.process.map(([title,description],index) => <div key={title} className="grid gap-content border-b border-border py-component sm:grid-cols-[3rem_1fr]"><span className="text-caption text-taupe-readable">0{index+1}</span><div><h3 className="text-title-sm font-semibold">{title}</h3><p className="mt-control text-body text-muted-foreground">{description}</p></div></div>)}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-charcoal px-page py-section text-primary-foreground" aria-labelledby="principle-title">
        <div className="mx-auto max-w-portfolio">
          <p className="text-caption text-sage">04 / {th ? "หลักคิดจากงานจริง" : "Design principle"}</p>
          <h2 id="principle-title" className="editorial-quote editorial-local-heading mt-cluster max-w-5xl">“{t.principle}”</h2>
          <p className="mt-component text-body text-sage">MeVote / {th ? "การตัดสินใจด้านการออกแบบ" : "Design decision"}</p>
          <dl className="mt-block border-t border-border-inverse">
            {t.evidence.map(([label,value]) => <div key={label} className="grid gap-content border-b border-border-inverse py-element md:grid-cols-[1fr_2fr]"><dt className="text-caption text-sage">{label}</dt><dd className="text-body text-primary-foreground">{value}</dd></div>)}
          </dl>
        </div>
      </section>
      <section id="contact" className="editorial-dark px-page py-section" aria-labelledby="contact-title">
        <div className="mx-auto max-w-portfolio">
          <p className="text-caption text-sage">05 / {t.contactEyebrow}</p>
          <h2 id="contact-title" className="editorial-section-heading mt-component" lang="en">LET&apos;S BUILD<br />WHAT&apos;S NEXT.</h2>
          <p className="mt-cluster max-w-3xl text-body-lg text-primary-muted">{t.contactTitle}</p>
          <div className="mt-component flex flex-wrap gap-content"><ContactLink variant="secondary">{t.talk}</ContactLink><NavigationLink variant="footer" href="https://www.linkedin.com/in/witsarut-pawanna-92153031a/" target="_blank" rel="noreferrer">LinkedIn ↗</NavigationLink></div>
        </div>
      </section>
      <EditorialFooter locale={locale} />
    </main>
  );
}
