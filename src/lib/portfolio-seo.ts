import type { Metadata } from "next";
import { localizedPath, type Locale } from "./portfolio-locale";
import { getPublishedProject, projectPath, publishedProjects } from "./portfolio-projects";

export const siteOrigin = "https://witsarut-portfolio.vercel.app";
export const previewNoIndex =
  process.env.VERCEL_ENV === "preview" || process.env.PORTFOLIO_LAYOUT_PREVIEW === "1";

const siteName = "Witsarut Pawanna";
type LocaleCopy = { title: string; description: string; imageAlt: string };
type SeoPage = Record<Locale, LocaleCopy> & { image: string };
const pageContent = {
  "/": {
    image: "/social/portfolio.jpg",
    th: { title: "วิศรุต ปะวันนา | ผลงานและประสบการณ์", description: "พอร์ตโฟลิโอของวิศรุต ปะวันนา (Witsarut Pawanna) รวมผลงานการทำความเข้าใจโจทย์ธุรกิจ วางกระบวนการ และตรวจสอบระบบร่วมกับทีม", imageAlt: "วิศรุต ปะวันนา ภาพปกพอร์ตโฟลิโอ" },
    en: { title: "Witsarut Pawanna | Portfolio", description: "Explore Witsarut Pawanna’s work on clarifying business requirements, mapping workflows, and testing solutions with business and development teams.", imageAlt: "Witsarut Pawanna portfolio cover" },
  },
  "/work": {
    image: "/social/portfolio.jpg",
    th: { title: "ผลงานทั้งหมด | วิศรุต ปะวันนา", description: "รวมผลงานออกแบบ UX/UI ระบบองค์กร เว็บกิจกรรม และการวางลำดับงานของวิศรุต ปะวันนา พร้อมตัวอย่างโจทย์ บทบาท และงานที่ส่งมอบ", imageAlt: "ภาพปกผลงานของวิศรุต ปะวันนา" },
    en: { title: "All Projects | Witsarut Pawanna", description: "Explore Witsarut Pawanna’s work in enterprise UX/UI, activity website design, and workflow mapping, with case studies and examples of his contributions.", imageAlt: "Witsarut Pawanna project portfolio cover" },
  },
} satisfies Record<string, SeoPage>;

export type SeoPath = `/${string}`;

export function indexablePaths(): { path: SeoPath; updatedAt?: string }[] {
  return [
    { path: "/" }, { path: "/work" },
    ...publishedProjects().map(({ slug, updatedAt }) => ({ path: projectPath(slug), updatedAt })),
  ];
}

function seoContent(path: SeoPath): SeoPage {
  if (path === "/" || path === "/work") return pageContent[path];
  const project = getPublishedProject(path.slice(1));
  if (!project) throw new Error(`Missing published project SEO data: ${path}`);
  const image = project.socialImage ?? "/social/portfolio.jpg";
  const subject = (locale: Locale) =>
    project.searchFocus ? `${project.title[locale]}: ${project.searchFocus[locale]}` : project.title[locale];
  return {
    image,
    th: { title: `${subject("th")} | วิศรุต ปะวันนา`, description: project.summary.th, imageAlt: project.socialImage ? project.imageAlt.th : pageContent["/"].th.imageAlt },
    en: { title: `${subject("en")} | Witsarut Pawanna`, description: project.summary.en, imageAlt: project.socialImage ? project.imageAlt.en : pageContent["/"].en.imageAlt },
  };
}

export function languageAlternates(path: SeoPath) {
  const th = new URL(localizedPath("th", path), siteOrigin).href;
  const en = new URL(localizedPath("en", path), siteOrigin).href;
  return { th, en, "x-default": th };
}

export function pageMetadata(path: SeoPath, locale: Locale): Metadata {
  const content = seoContent(path);
  const { title, description, imageAlt } = content[locale];
  const languages = languageAlternates(path);
  const image = { url: new URL(content.image, siteOrigin).href, width: 1200, height: 630, alt: imageAlt };
  return {
    title,
    description,
    robots: previewNoIndex ? { index: false, follow: false } : { index: true, follow: true },
    ...(path === "/" && locale === "th" ? { verification: { google: "RnKCsr2QEt2kEcJ40K0LeuB2i4Jkm1se6qgN8wxUYH4" } } : {}),
    alternates: { canonical: languages[locale], languages },
    openGraph: {
      title, description, siteName, url: languages[locale], type: "website",
      locale: locale === "th" ? "th_TH" : "en_US",
      alternateLocale: [locale === "th" ? "en_US" : "th_TH"],
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: imageAlt }] },
  };
}
