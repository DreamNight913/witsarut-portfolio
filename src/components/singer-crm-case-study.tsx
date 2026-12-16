import Image from "next/image";
import Link from "next/link";
import { OrvanteHeroFrame } from "@/components/orvante-hero-frame";
import { OrvanteBreadcrumb, OrvanteCaseJumps, OrvanteNextCase } from "@/components/orvante-page-navigation";
import { ContactLink, EditorialFooter } from "@/components/portfolio-patterns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Locale } from "@/lib/portfolio-locale";
import type { PortfolioProject } from "@/lib/portfolio-projects";

const memberScreens = [
  {
    image: "member-home",
    th: ["หน้าหลักสมาชิก", "ผมรวมทางเข้าคูปองและสิทธิประโยชน์ไว้ในหน้าหลัก เพื่อให้สมาชิกเริ่มจากสิ่งที่ใช้บ่อย"],
    en: ["Member home", "I brought coupons and benefits together on the home screen so members can reach common actions first."],
  },
  {
    image: "discover",
    th: ["ค้นหาและเลือกคูปอง", "วางยอดคะแนนเหนือรายการ ให้สมาชิกเห็นคะแนนที่มีอยู่ก่อนเลือกคูปอง"],
    en: ["Browse coupons", "The points balance sits above the list so members can see what they have before choosing a coupon."],
  },
  {
    image: "redeem",
    th: ["ตรวจคะแนนก่อนยืนยันแลก", "ผมแยกรายละเอียดจากการยืนยัน เพื่อให้สมาชิกเห็นจำนวนคะแนนที่จะใช้ก่อนกดแลก"],
    en: ["Review before redeeming", "I separated coupon details from confirmation so members can check the points cost before redeeming."],
  },
  {
    image: "wallet",
    th: ["กลับมาเปิดคูปองของฉัน", "แยกคูปองพร้อมใช้กับคูปองหมดอายุ ให้สมาชิกกลับมาหาสิทธิที่ยังใช้ได้"],
    en: ["Open My Coupons", "Available and expired coupons are separated so members can find an offer they can still use."],
  },
  {
    image: "promotion",
    th: ["ข่าวสารและโปรโมชัน", "ให้สมาชิกเปิดอ่านรายละเอียดของข่าวหรือโปรโมชันแยกจากหน้ารวม"],
    en: ["News and promotions", "Members can open the full announcement or promotion from a separate detail view."],
  },
  {
    image: "catalog",
    th: ["เลือกดูสินค้า", "แสดงแค็ตตาล็อกเป็นทางเข้าแยกจากคูปอง ให้สมาชิกเลือกดูสินค้าที่สนใจ"],
    en: ["Product catalog", "A separate catalog gives members a place to explore products outside the coupon flow."],
  },
  {
    image: "service",
    th: ["ส่งคำขอรับบริการ", "รวมช่องกรอกสำหรับคำขอรับบริการไว้ในฟอร์มเดียว"],
    en: ["Request support", "A single form collects the details for a service request."],
  },
  {
    image: "expired",
    th: ["ดูคูปองหมดอายุ", "แท็บหมดอายุแยกคูปองเก่าออกจากสิทธิที่ยังใช้ได้"],
    en: ["Review expired coupons", "An expired tab keeps past coupons separate from available offers."],
  },
] as const;

const adminScreens = [
  {
    image: "admin-list",
    th: ["รายการจัดการคูปอง", "รวมการค้นหาและสถานะไว้ในรายการ เพื่อให้ผู้ดูแลหาแคมเปญที่ต้องจัดการได้"],
    en: ["Coupon management", "Search and statuses appear in the list so staff can find the campaign they need to manage."],
  },
  {
    image: "admin-dashboard",
    th: ["แดชบอร์ดสมาชิก", "วางข้อมูลสรุปเหนือกราฟแนวโน้ม เพื่อให้ผู้ดูแลเห็นภาพรวมก่อนดูรายละเอียด"],
    en: ["Member dashboard", "Summary metrics sit above trends so staff can get an overview before reading the details."],
  },
  {
    image: "redemption-dashboard",
    th: ["แดชบอร์ดการแลกคูปอง", "จัดยอดรวมและกราฟภาพรวมสำหรับติดตามการแลกคูปอง"],
    en: ["Redemption dashboard", "Summary metrics and charts provide an overview of coupon redemption."],
  },
  {
    image: "coupon-detail",
    th: ["ยืนยันการแก้ไขคูปอง", "แยกจังหวะแก้ไขออกจากการบันทึก ให้ผู้ดูแลยืนยันก่อนใช้การเปลี่ยนแปลง"],
    en: ["Confirm coupon changes", "A separate confirmation asks staff to confirm before saving edits."],
  },
] as const;

type Screen = (typeof memberScreens)[number] | (typeof adminScreens)[number];

function ScreenGrid({ screens, locale }: { screens: readonly Screen[]; locale: Locale }) {
  return (
    <div className="mt-cluster grid auto-rows-fr gap-content md:grid-cols-2">
      {screens.map(({ image, ...copy }, i) => {
        const [title, caption] = copy[locale];
        const src = `/image/projects/singer-crm/${image}.webp`;
        return (
          <Card key={image} className="editorial-evidence min-w-0 overflow-hidden bg-card">
            <figure>
              <div className="relative aspect-video">
                <Image src={src} alt={title} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-contain" />
                <Button asChild variant="ghost" className="absolute inset-0 z-10 h-full w-full rounded-none p-0 hover:bg-transparent">
                  <Link href={src} target="_blank" rel="noreferrer" aria-label={`${locale === "th" ? "เปิดภาพขนาดเต็ม" : "Open full-size image"}: ${title}`} />
                </Button>
              </div>
              <figcaption className="min-h-[15.5rem] border-t border-border p-4 min-[380px]:min-h-[14.5rem] lg:min-h-[12.5rem] lg:p-component xl:min-h-[10.5rem]">
                <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-baseline gap-control">
                  <span aria-hidden="true" className="text-caption font-bold">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-title-sm font-semibold">{title}</h3>
                </div>
                <p className="mt-control text-body-sm text-muted-foreground">{caption}</p>
              </figcaption>
            </figure>
          </Card>
        );
      })}
    </div>
  );
}

export function SingerCrmCaseStudy({ locale, project }: { locale: Locale; project: PortfolioProject }) {
  const th = locale === "th";
  return (
    <main id="home" data-locale={locale} className="orvante orvante-inner editorial-case min-w-0 bg-background" data-project={project.slug}>
      <OrvanteHeroFrame locale={locale} route="/singer-crm" current="work"
        media={{ src: project.image, alt: project.imageAlt[locale], label: "SINGER Membership CRM" }}
        title={project.title[locale]} titleLines={[project.title[locale]]} intro=""
        kicker={th ? "กรณีศึกษา UX/UI" : "UX/UI case study"}
        projectBrief={{
          purpose: th ? "ระบบสมาชิกและแลกคูปองด้วยคะแนน" : "A membership and points redemption experience",
          role: th ? "ผมออกแบบหน้าจอสมาชิก ตั้งแต่ดูสิทธิประโยชน์ถึงยืนยันแลกคูปอง รวมถึงหน้าจอที่เกี่ยวข้องกับผู้ดูแล" : "I designed the member journey from browsing benefits to confirming redemption, plus related admin screens.",
        }}
        cta={{ href: "#singer-member", label: th ? "ดูหน้าจอตัวอย่าง" : "See the screens" }}
      />
      <div className="orvante-content-block px-page pt-section-sm">
        <div className="mx-auto max-w-portfolio">
          <OrvanteBreadcrumb locale={locale} current={project.title[locale]} />
          <h2 id="case-summary-title" className="sr-only">{th ? "บทบาทและสถานะโครงการ" : "My role and project status"}</h2>
          <dl className="mt-content grid gap-content border-y border-border py-content sm:grid-cols-2">
            <div><dt className="text-caption font-semibold">{th ? "ส่วนที่ผมทำ" : "My contribution"}</dt><dd className="mt-control text-body-sm text-muted-foreground">{project.role[locale]}</dd></div>
            <div><dt className="text-caption font-semibold">{th ? "สิ่งที่หลักฐานชุดนี้ยืนยัน" : "What this case verifies"}</dt><dd className="mt-control text-body-sm text-muted-foreground">{project.outcome?.[locale]}</dd></div>
          </dl>
          <OrvanteCaseJumps locale={locale} links={[
            ["singer-member", th ? "หน้าจอสมาชิก" : "Member screens"],
            ["singer-admin", th ? "หน้าจอผู้ดูแล" : "Admin screens"],
            ["singer-scope", th ? "ขอบเขตงานออกแบบ" : "Design scope"],
          ]} />
        </div>
      </div>
      <section className="px-page py-section-sm" aria-labelledby="singer-member">
        <div className="mx-auto max-w-portfolio">
          <Badge variant="eyebrow">{th ? "01 / ฝั่งสมาชิก" : "01 / Member experience"}</Badge>
          <h2 id="singer-member" className="mt-content scroll-mt-28 text-heading font-semibold">{th ? "จากคะแนนที่มีถึงคูปองพร้อมใช้" : "From points balance to a usable coupon"}</h2>
          <p className="mt-control text-body-sm text-muted-foreground">{th ? "ภาพจาก Figma ใช้ข้อมูลจำลอง กดภาพเพื่อขยาย" : "Figma screens with mock data. Select an image to enlarge it."}</p>
          <ScreenGrid screens={memberScreens} locale={locale} />
        </div>
      </section>
      <section className="border-t border-border px-page py-section-sm" aria-labelledby="singer-admin">
        <div className="mx-auto max-w-portfolio">
          <Badge variant="eyebrow">{th ? "02 / ฝั่งผู้ดูแล" : "02 / Admin experience"}</Badge>
          <h2 id="singer-admin" className="mt-content scroll-mt-28 text-heading font-semibold">{th ? "จัดการคูปองและดูภาพรวมสมาชิก" : "Manage coupons and see membership trends"}</h2>
          <p className="mt-control text-body-sm text-muted-foreground">{th ? "ตัวเลขและรายการในภาพเป็นข้อมูลจำลองจากแบบ ไม่ใช่ผลจากระบบจริง" : "Figures and records are mock data from the design, not live results."}</p>
          <ScreenGrid screens={adminScreens} locale={locale} />
        </div>
      </section>
      <section id="singer-scope" className="orvante-content-block scroll-mt-28 border-t border-border px-page py-section-sm">
        <div className="mx-auto max-w-portfolio">
          <h2 className="text-title-sm font-semibold">{th ? "ขอบเขตงานออกแบบ" : "Design scope"}</h2>
          <p className="mt-control max-w-3xl text-body-sm text-muted-foreground">{project.deliverable?.[locale]}</p>
        </div>
      </section>
      <section className="editorial-dark editorial-case-contact flex flex-col items-center justify-center px-page py-section text-center">
        <h2 className="text-heading font-semibold">{th ? "คุยกันเรื่องงานออกแบบระบบ" : "Let’s talk about designing systems"}</h2>
        <div className="mt-component"><ContactLink variant="secondary">{th ? "ส่งอีเมล" : "Send an email"}</ContactLink></div>
      </section>
      <OrvanteNextCase locale={locale} slug={project.slug} />
      <EditorialFooter locale={locale} />
    </main>
  );
}
