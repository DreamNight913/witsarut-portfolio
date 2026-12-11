import { OrvanteInnerHero } from "@/components/orvante-inner-hero";

import { ArrowLink, EditorialFooter } from "@/components/portfolio-patterns";
import { localizedPath, type Locale } from "@/lib/portfolio-locale";

export function PortfolioNotFound({ locale }: { locale: Locale }) {
  const th = locale === "th";
  return (
    <main id="home" data-locale={locale} className="orvante orvante-inner orvante-error min-h-screen bg-background">
      <OrvanteInnerHero locale={locale} error />
      <section id="find-your-way" className="orvante-content-block flex items-center px-page py-section-sm">
        <div className="mx-auto w-full studio-wrap">
          <p className="text-caption text-muted-foreground">404 / {th ? "ไม่พบหน้า" : "Page not found"}</p>
          <h2 className="text-heading mt-component font-semibold">{th ? "ไม่พบหน้าที่คุณกำลังค้นหา" : "This page has moved or does not exist."}</h2>
          <p className="mt-content max-w-2xl text-body text-secondary-foreground">{th ? "กลับไปหน้าแรกเพื่อดูผลงานและข้อมูลติดต่อ" : "Return to the homepage to explore selected work and contact details."}</p>
          <div className="flex flex-wrap gap-content mt-cluster">
            <ArrowLink variant="secondary" href={localizedPath(locale, "/")}>{th ? "กลับหน้าแรก" : "Back home"}</ArrowLink>
            <ArrowLink variant="text" href={localizedPath(locale, "/work")}>{th ? "ดูผลงานทั้งหมด" : "Browse all projects"}</ArrowLink>
          </div>
        </div>
      </section>
      <EditorialFooter locale={locale} />
    </main>
  );
}
