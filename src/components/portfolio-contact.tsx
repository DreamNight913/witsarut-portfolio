"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ContactLink, PORTFOLIO_EMAIL, type Locale } from "@/components/portfolio-patterns";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NavigationLink } from "@/components/ui/navigation";

export function PortfolioContact({ locale, invitation }: { locale: Locale; invitation: string }) {
  const th = locale === "th";
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }
  return <section id="contact" className="bg-secondary px-page py-section-sm" aria-labelledby="contact-title">
    <div className="studio-wrap mx-auto">
      <Badge variant="eyebrow">04 / {th ? "ติดต่อ" : "Contact"}</Badge>
      <h2 id="contact-title" className="mt-control text-heading font-semibold">{th ? "ติดต่องาน" : "Contact me"}</h2>
      <p className="mt-content max-w-3xl text-body-lg text-secondary-foreground">{invitation}</p>
      <div className="mt-component flex flex-wrap items-center gap-content">
        <ContactLink variant="primary">{th ? "ส่งอีเมล" : "Send an email"}</ContactLink>
        <NavigationLink href="https://www.linkedin.com/in/witsarut-pawanna-92153031a/" target="_blank" rel="noreferrer" className="studio-external-link">LinkedIn <ArrowUpRight className="size-icon" aria-hidden="true" /></NavigationLink>
      </div>
      <div className="mt-content flex flex-wrap items-center gap-content">
        <NavigationLink asChild className="studio-external-link orvante-resume-download"><a href={`/resume/Witsarut-Pawanna-Resume-${th ? "TH" : "EN"}.pdf`} download>{th ? "ดาวน์โหลดเรซูเม่ (PDF)" : "Download résumé (PDF)"} <ArrowUpRight className="size-icon" aria-hidden="true" /></a></NavigationLink>
        <NavigationLink href={`mailto:${PORTFOLIO_EMAIL}`} className="studio-email-address">{PORTFOLIO_EMAIL}</NavigationLink>
        <Button type="button" variant="outline" size="sm" onClick={copyEmail}>{th ? "คัดลอกอีเมล" : "Copy email"}</Button>
      </div>
      <p className="mt-control text-body-sm text-secondary-foreground" role="status">
        {status === "copied" ? (th ? "คัดลอกอีเมลแล้ว" : "Email address copied.") : status === "failed" ? (th ? "คัดลอกอัตโนมัติไม่ได้ เลือกข้อความอีเมลด้านบนเพื่อคัดลอกได้" : "Automatic copy is unavailable. You can select and copy the address above.") : null}
      </p>
    </div>
  </section>;
}
