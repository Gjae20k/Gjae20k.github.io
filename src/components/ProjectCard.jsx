import { motion, useReducedMotion } from "motion/react";
import { ExternalLink, FileText } from "lucide-react";

import { publicUrl } from "../lib/publicUrl.js";
import { GitHubIcon } from "./BrandIcons.jsx";

function ProjectLink({ href, label, icon: Icon }) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-300 transition hover:-translate-y-0.5 hover:border-accent-blue/50 hover:text-white"
      >
        <Icon size={14} aria-hidden="true" />
        {label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  // No link yet: an honest, non-interactive state instead of a dead anchor.
  return (
    <span
      title="Add this link in src/data/projects.js"
      className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-white/10 px-4 py-2 text-xs text-zinc-600"
    >
      <Icon size={14} aria-hidden="true" />
      {label}
      <span className="text-[10px] uppercase tracking-wider">add link</span>
    </span>
  );
}

export default function ProjectCard({ project, featured = false }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/60 transition-colors duration-500 hover:border-white/20 ${
        featured ? "lg:flex-row" : ""
      }`}
    >
      {/* Preview */}
      <div className={`relative overflow-hidden ${featured ? "lg:w-[56%]" : ""}`}>
        <img
          src={publicUrl(project.image)}
          alt={`${project.title}, illustrative preview mockup`}
          loading="lazy"
          decoding="async"
          width="800"
          height="500"
          className="aspect-16/10 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-ink-950 via-ink-950/20 to-transparent opacity-80"
          aria-hidden="true"
        />
        <span className="pill absolute left-4 top-4 bg-ink-950/70 backdrop-blur">
          {project.kind}
        </span>
        {project.year ? (
          <span className="absolute right-4 top-4 font-mono text-[11px] text-zinc-500">{project.year}</span>
        ) : null}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div
          className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent-violet/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />

        <h3 className="text-xl font-semibold text-white sm:text-2xl">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>

        {project.caseStudy?.sections?.length > 0 ? (
          <details className="group/case mt-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors open:border-accent-cyan/30">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-xs font-medium text-zinc-300 transition hover:text-white [&::-webkit-details-marker]:hidden">
              <FileText size={14} aria-hidden="true" className="text-accent-cyan" />
              Read the short case study
              <span aria-hidden="true" className="ml-auto text-zinc-500 group-open/case:rotate-90">
                &rsaquo;
              </span>
            </summary>
            <div className="mt-4 space-y-4 border-t border-white/10 pt-4">
              {project.caseStudy.sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    {section.heading}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{section.body}</p>
                </div>
              ))}
            </div>
          </details>
        ) : null}

        {project.tags?.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
            {project.tags.map((tag) => (
              <li key={tag} className="pill">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
          <ProjectLink href={project.repoUrl} label="Repository" icon={GitHubIcon} />
          <ProjectLink href={project.demoUrl} label="Live demo" icon={ExternalLink} />
        </div>
      </div>
    </motion.article>
  );
}
