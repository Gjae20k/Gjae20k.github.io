import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { BookOpen, GraduationCap } from "lucide-react";

import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { education, learningGoals } from "../data/education.js";

export default function Education() {
  const timelineRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.85", "end 0.6"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });

  return (
    <section id="education" className="section-shell">
      <div className="container-page">
        <SectionHeading
          eyebrow="04 · Education"
          title="Education & Learning Journey"
          description="Coursework gave me the fundamentals; the internship, projects and late-night documentation reading gave me the rest."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          <div ref={timelineRef} className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[7px] top-2 w-px bg-white/10"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: reduceMotion ? 1 : progress }}
              className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-linear-to-b from-accent-blue via-accent-violet to-accent-cyan"
            />

            <ol className="space-y-8">
              {education.map((entry, index) => (
                <li key={entry.id} className="relative pl-9 sm:pl-11">
                  <span
                    className="absolute left-0 top-2 grid h-4 w-4 place-items-center rounded-full border border-white/15 bg-ink-950"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-linear-to-br from-accent-blue to-accent-cyan" />
                  </span>

                  <Reveal delay={index * 0.08} className="glass-panel p-6 transition-colors hover:border-white/20">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="pill border-accent-violet/30 bg-accent-violet/10 text-accent-violet/90">
                        {entry.badge}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">{entry.period}</span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold text-white">{entry.title}</h3>
                    <p className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
                      <GraduationCap size={14} aria-hidden="true" className="text-zinc-600" />
                      {entry.org}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{entry.summary}</p>

                    <ul className="mt-4 space-y-2">
                      {entry.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-500">
                          <BookOpen size={13} aria-hidden="true" className="mt-0.5 shrink-0 text-zinc-600" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <Reveal delay={0.1} className="glass-panel h-fit p-6 lg:sticky lg:top-28">
            <h3 className="font-display text-base font-semibold text-white">Next on the list</h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-500">
              Learning goals I&rsquo;m actively working through, updated as each one is finished.
            </p>
            <ul className="mt-5 space-y-3">
              {learningGoals.map((goal, index) => (
                <li key={goal} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span className="mt-0.5 font-mono text-[10px] text-accent-cyan/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {goal}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
