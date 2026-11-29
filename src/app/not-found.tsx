"use client";

import { ArrowLink, EditorialHeader, EditorialFooter } from "@/components/portfolio-patterns";
import { usePortfolioLocale } from "@/hooks/use-portfolio-locale";

export default function NotFound() {
  const { locale, toggleLocale } = usePortfolioLocale();
  const th = locale === "th";
  return (
    <main id="home" className="min-h-screen bg-primary text-primary-foreground">
      <EditorialHeader locale={locale} onToggleLocale={toggleLocale} />
      <section className="editorial-hero flex items-center px-page py-section">
        <div className="editorial-orb editorial-orb-sage" aria-hidden="true" />
        <div className="mx-auto w-full max-w-portfolio">
          <p className="text-caption text-sage">404 / {th ? "ไม่พบหน้า" : "Page not found"}</p>
          <h1 className="editorial-display mt-component" lang="en">404<span className="editorial-outline">.</span></h1>
          <h2 className="editorial-local-heading mt-component">{th ? "ไม่พบหน้าที่คุณกำลังค้นหา" : "This page has moved or does not exist."}</h2>
          <p className="mt-content max-w-2xl text-body text-primary-muted">{th ? "กลับไปหน้าแรกเพื่อดูผลงานและข้อมูลติดต่อ" : "Return to the homepage to explore selected work and contact details."}</p>
          <ArrowLink className="mt-cluster w-fit" variant="secondary" href="/">{th ? "กลับหน้าแรก" : "Back home"}</ArrowLink>
        </div>
      </section>
      <EditorialFooter locale={locale} />
    </main>
  );
}
