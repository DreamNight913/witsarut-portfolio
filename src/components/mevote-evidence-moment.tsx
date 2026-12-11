"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/components/portfolio-patterns";

const stages = [
  {
    image: "/image/projects/mevote-mobile-screens.png",
    label: { th: "ภาพรวม", en: "Overview" },
    caption: { th: "เชื่อมหน้าแรก รายการโหวต และรายละเอียด เพื่อให้ผู้ใช้รู้ว่ากำลังเข้าร่วมการโหวตอะไร", en: "Connect the home, ballot list and details so participants know which vote they are joining." },
  },
  {
    image: "/image/projects/mevote-voting-flow.png",
    label: { th: "เลือกและยืนยัน", en: "Select and confirm" },
    caption: { th: "แยกการเลือกออกจากการยืนยัน เพื่อให้ผู้ใช้เห็นวิธีเลือกและตรวจคำตอบของตัวเองก่อนส่ง", en: "Separate selection from confirmation so participants can understand the rules and review their choices before submitting." },
  },
  {
    image: "/image/projects/mevote-backoffice-results.png",
    label: { th: "ดูผล", en: "Review results" },
    caption: { th: "จัดคะแนน การมีส่วนร่วม และอันดับไว้ในมุมมองของผู้ดูแล เพื่อให้เปรียบเทียบผลได้", en: "Group scores, participation, and rankings in the administrator view for easier comparison." },
  },
] as const;

export function MeVoteEvidenceMoment({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  return <section className="border-t border-border bg-background px-page py-section-sm" aria-labelledby="mevote-moment">
    <div className="mx-auto max-w-portfolio">
      <p className="portfolio-accent-text text-caption font-bold">MEVOTE / DESIGN IN PRACTICE</p>
      <h2 id="mevote-moment" className="mt-content text-heading font-semibold">{locale === "th" ? "จากรายการโหวตถึงผลคะแนน" : "From ballot list to results"}</h2>
      <div className="mt-component flex flex-wrap gap-control" role="group" aria-label={locale === "th" ? "เลือกขั้นตอนของ MeVote" : "Choose a MeVote design stage"}>
        {stages.map((item, index) => <Button key={item.image} type="button" variant="outline" className="portfolio-evidence-choice" aria-pressed={active === index} data-evidence-src={item.image} data-evidence-caption={item.caption[locale]} aria-controls="mevote-evidence-panel" onClick={() => setActive(index)}>{item.label[locale]}</Button>)}
      </div>
      <figure id="mevote-evidence-panel" className="mt-component border border-border bg-card">
        <div key={stage.image} className="portfolio-evidence-panel relative aspect-video overflow-hidden bg-primary">
          <Image src={stage.image} alt={stage.label[locale]} fill sizes="(max-width: 767px) 100vw, 85vw" className="object-contain p-content" />
        </div>
        <figcaption aria-live="polite" className="border-t border-border p-component text-body">{stage.caption[locale]}</figcaption>
      </figure>
    </div>
  </section>;
}
