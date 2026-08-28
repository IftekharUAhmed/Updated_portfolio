"use client";

import { motion } from "framer-motion";
import { ExternalLink, FolderOpen } from "lucide-react";
import { Github } from "@/components/icons/BrandIcons";
import type { Project } from "@/data/portfolio";
import { StaggerItem } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { Magnetic } from "@/components/Magnetic";

export function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <StaggerItem>
      <TiltCard maxTilt={2.5}>
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-xl hover:border-sky-400/40 hover:shadow-[0_0_40px_rgba(56,189,248,0.12)] transition-colors duration-300 group"
        >
          <div className="p-10">
          <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
            <div>
              <span className="inline-block text-xs font-bold tracking-wider text-sky-400 bg-sky-400/10 px-3 py-1 rounded-full mb-3">
                {project.category}
              </span>
              <h3 className="text-3xl font-bold text-white group-hover:text-sky-400 transition-colors">
                {project.name}
              </h3>
              <p className="text-sky-400/80 font-mono text-sm mt-2">{project.tagline}</p>
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.name} live site`}
                className="text-slate-400 hover:text-white transition-colors shrink-0"
              >
                <ExternalLink size={22} aria-hidden="true" />
              </a>
            )}
          </div>

          <p className="text-slate-400 mb-6 leading-relaxed">{project.description}</p>

          {project.highlights.length > 0 && (
            <ul className="space-y-2 mb-8">
              {project.highlights.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-300">
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-500/70 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-3">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 bg-[#1A2642] text-slate-300 rounded-full text-xs font-bold tracking-wider"
              >
                {tech}
              </span>
            ))}
          </div>
          </div>
        </motion.div>
      </TiltCard>
    </StaggerItem>
  );
}

export function CompactProjectCard({ project }: { project: Project }) {
  return (
    <StaggerItem>
      <TiltCard maxTilt={8} className="h-full">
        <motion.div
          whileHover={{ y: -8 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="bg-white/[0.03] backdrop-blur-xl p-8 rounded-2xl border border-white/10 hover:border-sky-400/40 hover:shadow-[0_0_30px_rgba(56,189,248,0.1)] transition-colors duration-300 group flex flex-col h-full"
        >
          <div className="flex justify-between items-center mb-6">
            <FolderOpen size={32} className="text-sky-400" aria-hidden="true" />
            {project.link && (
              <Magnetic strength={0.3}>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.name}`}
                  className="text-slate-400 hover:text-white"
                >
                  <ExternalLink size={18} aria-hidden="true" />
                </a>
              </Magnetic>
            )}
            {!project.link && project.repo && (
              <Magnetic strength={0.3}>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.name} on GitHub`}
                  className="text-slate-400 hover:text-white"
                >
                  <Github size={18} aria-hidden="true" />
                </a>
              </Magnetic>
            )}
          </div>
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">
            {project.name}
          </h3>
          <p className="text-slate-400 text-sm mb-8 flex-grow leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-bold tracking-wider text-slate-500 bg-[#1A2642] px-3 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </TiltCard>
    </StaggerItem>
  );
}
