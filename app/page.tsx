import { Suspense } from "react";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Achievements } from "@/components/sections/Achievements";
import { CVSection } from "@/components/sections/CVSection";
import { Contact } from "@/components/sections/Contact";
import { GitHubPanel, GitHubPanelSkeleton } from "@/components/projects/GitHubPanel";
import { getGitHubData } from "@/lib/github";
import type { RepoMeta } from "@/components/projects/ProjectCard";

// Rebuild the page at most once an hour so GitHub data stays fresh without a request per visit.
export const revalidate = 3600;

async function HeroWithStats() {
  const gh = await getGitHubData();
  return <Hero publicRepos={gh.publicRepos} />;
}

async function ProjectsWithGitHub() {
  const gh = await getGitHubData();
  const meta: Record<string, RepoMeta> = {};
  for (const [name, repo] of Object.entries(gh.featured)) {
    if (repo) meta[name] = { language: repo.language, updatedAt: repo.pushedAt };
  }
  return (
    <Projects meta={meta}>
      <GitHubPanel data={gh} />
    </Projects>
  );
}

export default function Home() {
  return (
    <>
      <Suspense fallback={<Hero publicRepos={null} />}>
        <HeroWithStats />
      </Suspense>
      <About />
      <Services />
      <Skills />
      <Suspense
        fallback={
          <Projects>
            <GitHubPanelSkeleton />
          </Projects>
        }
      >
        <ProjectsWithGitHub />
      </Suspense>
      <Education />
      <Achievements />
      <CVSection />
      <Contact />
    </>
  );
}
