import { notFound } from "next/navigation";
import type { Locale } from "./portfolio-locale";
import { bespokeProjectSlugs, getPublishedProject, projectPath, publishedProjects } from "./portfolio-projects";
import { pageMetadata } from "./portfolio-seo";

export function projectForRoute(parts: string[]) {
  const project = parts.length === 1 && getPublishedProject(parts[0]);
  if (!project) notFound();
  return project;
}

export function projectStaticParams() {
  return publishedProjects()
    .filter(({ slug }) => !bespokeProjectSlugs.some((bespoke) => bespoke === slug))
    .map(({ slug }) => ({ projectPath: [slug] }));
}

export function requireProjectSeo(slug: string, locale: Locale) {
  const project = projectForRoute([slug]);
  return pageMetadata(projectPath(project.slug), locale);
}
