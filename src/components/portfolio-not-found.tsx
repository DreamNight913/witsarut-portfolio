"use client";

import { ArrowLink, EditorialHeader, EditorialFooter } from "@/components/portfolio-patterns";
import { localizedPath, type Locale } from "@/lib/portfolio-locale";

export function PortfolioNotFound({ locale }: { locale: Locale }) {
  const th = locale === "th";
  return (
    <main id="home" className="min-h-screen bg-background">
      <EditorialHeader locale={locale} />
      <section className="studio-work-heading flex items-center px-page py-section">
        <div className="mx-auto w-full studio-wrap">
          <p className="text-caption text-muted-foreground">404 / {th ? "ไม่พบหน้า" : "Page not found"}</p>
          <h1 className="text-display mt-component font-semibold" lang="en">404</h1>
          <h2 className="text-heading mt-component font-semibold">{th ? "ไม่พบหน้าที่คุณกำลังค้นหา" : "This page has moved or does not exist."}</h2>
          <p className="mt-content max-w-2xl text-body text-secondary-foreground">{th ? "กลับไปหน้าแรกเพื่อดูผลงานและข้อมูลติดต่อ" : "Return to the homepage to explore selected work and contact details."}</p>
          <ArrowLink className="mt-cluster w-fit" variant="secondary" href={localizedPath(locale, "/")}>{th ? "กลับหน้าแรก" : "Back home"}</ArrowLink>
        </div>
      </section>
      <EditorialFooter locale={locale} />
    </main>
  );
}
