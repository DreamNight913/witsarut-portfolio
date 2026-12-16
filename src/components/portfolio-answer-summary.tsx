import type { Locale } from "@/lib/portfolio-locale";
import type { PortfolioProject } from "@/lib/portfolio-projects";

export function PortfolioAnswerSummary({ project, locale }: { project: PortfolioProject; locale: Locale }) {
  const th = locale === "th";
  const facts = [
    [th ? "โจทย์" : "The problem", project.summary[locale]],
    [th ? "สิ่งที่ผมทำ" : "What I did", project.role[locale]],
    ...(project.deliverable ? [[th ? "สิ่งที่ส่งมอบ" : "Deliverables", project.deliverable[locale]]] : []),
    [th ? "สถานะล่าสุด" : "Latest project status", project.outcome?.[locale] ??
      (th ? "ยังไม่มีข้อมูลสถานะที่ยืนยันได้สำหรับเผยแพร่" : "No verified status is available to publish yet.")],
  ];

  return (
    <section className="studio-answer-summary mt-component border border-border bg-card p-component text-foreground" aria-labelledby="case-summary-title" data-case-summary>
      <h2 id="case-summary-title" className="text-title-sm font-semibold">{th ? "สรุปกรณีศึกษา" : "Case study at a glance"}</h2>
      <dl className="mt-content grid grid-cols-1 gap-component sm:grid-cols-2 xl:grid-cols-4">
        {facts.map(([label, value]) => (
          <div key={label} className="min-w-0 border-t border-border pt-content">
            <dt className="text-label font-bold">{label}</dt>
            <dd className="mt-control text-body text-secondary-foreground">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
