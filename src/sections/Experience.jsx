import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { journey } from "../data/journey.js";

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="container-page">
        <SectionHeading
          eyebrow="05 · Journey"
          title="My Journey So Far"
          description="An internship, coursework, personal builds and training. Everything I have actually done so far, with no invented job titles."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {journey.map((entry, index) => {
            const Icon = entry.icon;
            return (
              <Reveal
                key={entry.id}
                delay={Math.min(index, 4) * 0.07}
                className={`group glass-panel relative overflow-hidden p-6 transition-colors duration-500 hover:border-accent-violet/35 ${
                  index === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent-violet/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="flex flex-wrap items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-linear-to-br from-white/[0.08] to-transparent text-accent-violet">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="pill">{entry.type}</span>
                  {entry.period ? (
                    <span className="ml-auto font-mono text-[11px] text-zinc-500">{entry.period}</span>
                  ) : null}
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-white">{entry.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{entry.description}</p>

                {entry.tags?.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <li key={tag} className="pill">
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
