import { PortfolioProjectPage } from "@/components/portfolio-project-page";
import { projectForRoute, projectStaticParams, requireProjectSeo } from "@/lib/portfolio-route";

export function generateStaticParams() {
  return projectStaticParams();
}

export async function generateMetadata({ params }: { params: Promise<{ projectPath: string[] }> }) {
  const project = projectForRoute((await params).projectPath);
  return requireProjectSeo(project.slug, "th");
}

export default async function Page({ params }: { params: Promise<{ projectPath: string[] }> }) {
  const project = projectForRoute((await params).projectPath);
  return <PortfolioProjectPage project={project} locale="th" />;
}
