import { featuredProjects, otherProjects } from "@/data/portfolio";
import { Reveal, StaggerGroup } from "@/components/Reveal";
import { FeaturedProjectCard, CompactProjectCard } from "@/components/ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <Reveal>
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
          Key Projects
        </h2>
      </Reveal>

      <StaggerGroup className="space-y-8" staggerDelay={0.12}>
        {featuredProjects.map((project) => (
          <FeaturedProjectCard key={project.slug} project={project} />
        ))}
      </StaggerGroup>

      <Reveal className="mt-20">
        <h3 className="text-2xl font-bold text-white text-center mb-10">
          Additional Academic &amp; Practice Projects
        </h3>
      </Reveal>

      <StaggerGroup className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {otherProjects.map((project) => (
          <CompactProjectCard key={project.slug} project={project} />
        ))}
      </StaggerGroup>
    </section>
  );
}
