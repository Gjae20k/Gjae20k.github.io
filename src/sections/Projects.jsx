import ProjectCard from "../components/ProjectCard.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <section id="projects" className="section-shell">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="03 · Projects"
            title="Things I've Built"
            description="Work from my internship, my coursework and my own experiments. Repository and demo links go live as each one is published."
          />
          <Reveal delay={0.1} className="sm:pb-2">
            <p className="pill">Edit src/data/projects.js</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={Math.min(index, 3) * 0.08}
              className={index === 0 ? "md:col-span-2" : ""}
            >
              <ProjectCard project={project} featured={index === 0} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8 rounded-2xl border border-dashed border-white/10 px-5 py-4">
          <p className="text-xs leading-relaxed text-zinc-500">
            <span className="text-zinc-300">A note on the previews.</span> The images are illustrative
            mockups, not screenshots, and the repository / demo buttons stay inactive until a real URL is
            added in <span className="font-mono text-[11px] text-zinc-400">src/data/projects.js</span>. That
            keeps the portfolio honest in front of recruiters.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
