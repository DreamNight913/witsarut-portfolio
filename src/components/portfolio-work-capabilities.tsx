import { ArrowLink } from "@/components/portfolio-patterns";
import { localizedPath, type Locale } from "@/lib/portfolio-locale";
import { getPublishedProject, projectPath } from "@/lib/portfolio-projects";

const capabilities = [
  {
    slug: "mevote", section: "#voting-design-decision",
    th: { title: "ออกแบบ UX/UI ระบบองค์กร", detail: "เมื่อระบบมีหลายกติกา ผมช่วยแปลงเงื่อนไขเป็นลำดับหน้าจอที่ผู้ใช้เข้าใจและทีมพัฒนานำไปใช้ต่อได้", cta: "ดูการออกแบบระบบโหวต MeVote" },
    en: { title: "UX/UI design for enterprise systems", detail: "I turn complex rules into screen flows that people can follow and development teams can build from.", cta: "See MeVote’s voting design" },
  },
  {
    slug: "ban-prong", section: "#activity-flow",
    th: { title: "ออกแบบเว็บกิจกรรมที่มีเช็กอินและรางวัล", detail: "ผมช่วยวางประสบการณ์ตั้งแต่เลือกกิจกรรมและดูเส้นทาง ไปจนถึงเช็กอิน สะสมเหรียญ และแลกรางวัล", cta: "ดูขั้นตอนกิจกรรมบ้านโปร่ง" },
    en: { title: "Activity websites with check-ins and rewards", detail: "I map how people choose activities, find routes, check in, earn coins, and redeem rewards.", cta: "See the Baan Prong activity flow" },
  },
  {
    slug: "mevote", section: "#mevote-moment",
    th: { title: "วางลำดับงานและจุดตรวจ", detail: "ผมช่วยแยกจุดที่ผู้ใช้ต้องตัดสินใจ ตรวจข้อมูล หรือยืนยัน เพื่อให้ทีมคุยกันได้ชัดว่าระบบควรทำอะไรในแต่ละขั้น", cta: "ดูหน้าจอเลือก ยืนยัน และดูผลใน MeVote" },
    en: { title: "Workflow mapping and review points", detail: "I make it clear where people decide, review information, or confirm a choice so teams can agree on what happens next.", cta: "See MeVote’s selection, confirmation and results screens" },
  },
] as const;

export function PortfolioWorkCapabilities({ locale }: { locale: Locale }) {
  const th = locale === "th";
  const available = capabilities.filter(({ slug }) => getPublishedProject(slug));

  if (!available.length) return null;

  return (
    <section id="how-i-can-help" className="border-t border-border px-page py-section-sm" aria-labelledby="help-title" data-work-capabilities>
      <div className="studio-wrap mx-auto">
        <h2 id="help-title" className="text-heading font-semibold">{th ? "งานที่ผมช่วยได้" : "How I can help"}</h2>
        <p className="mt-control max-w-3xl text-body text-secondary-foreground">{th ? "เริ่มจากโจทย์ที่คุณกำลังทำ แล้วดูตัวอย่างจากงานจริง" : "Start with what you’re trying to build, then see an example from my work."}</p>
        <ul className="mt-component grid gap-content md:grid-cols-3">
          {available.map(({ slug, section, [locale]: copy }) => (
            <li key={section} className="studio-answer-summary flex min-w-0 flex-col items-start border border-border bg-card p-content">
              <h3 className="text-title-sm font-semibold">{copy.title}</h3>
              <p className="mt-control mb-content flex-1 text-body-sm text-secondary-foreground">{copy.detail}</p>
              <ArrowLink href={localizedPath(locale, projectPath(slug) + section)} variant="text" className="studio-proof-link">{copy.cta}</ArrowLink>
            </li>
          ))}
        </ul>
        <ArrowLink href={localizedPath(locale, "/#contact")} variant="text" className="mt-content">{th ? "คุยเรื่องงานของคุณ" : "Tell me what you’re building"}</ArrowLink>
      </div>
    </section>
  );
}
