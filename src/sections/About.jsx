import { ArrowUpRight } from "lucide-react";

import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { profile } from "../data/profile.js";

export default function About() {
  return (
    <section id="about" className="section-shell">
      <div className="container-page">
        <SectionHeading
          eyebrow="01 · About"
          title="A Little About Me"
          description="Detail-minded about the unglamorous parts too: reading the error properly, writing down the fix, and making a system behave for the person using it."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Facts */}
          <div className="space-y-5">
            <Reveal className="glass-panel p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">At a glance</h3>
              <dl className="mt-4 space-y-3.5">
                {profile.facts.map((fact) => (
                  <div key={fact.label} className="flex items-baseline justify-between gap-4">
                    <dt className="text-xs text-zinc-500">{fact.label}</dt>
                    <dd className="text-right text-xs font-medium text-zinc-200">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.12} className="glass-panel p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                Currently learning
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.learning.map((item) => (
                  <li key={item} className="pill">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Story */}
          <div>
            <Reveal className="space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {profile.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {profile.stats.map((stat, index) => (
                <Reveal
                  key={stat.label}
                  delay={index * 0.08}
                  className="glass-panel group relative overflow-hidden p-5 transition-colors hover:border-white/20"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent-cyan/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <p className="font-display text-3xl font-semibold accent-gradient">{stat.value}</p>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-zinc-500">{stat.label}</p>
                </Reveal>
              ))}
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
              Counts from my resume. Update src/data/profile.js as they grow
            </p>

            <Reveal delay={0.1} className="mt-10 rounded-3xl border border-white/10 bg-linear-to-br from-white/[0.05] to-transparent p-6">
              <div className="flex items-start gap-4">
                <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-linear-to-br from-accent-blue to-accent-violet text-white">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">Where I&rsquo;m heading</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    My goal is an entry-level role in IT support, QA or development, where I can keep
                    learning from the people around me and grow into someone the team trusts with the
                    harder problems.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
