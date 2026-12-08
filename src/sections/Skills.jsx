import { motion, useReducedMotion } from "motion/react";

import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { skillGroups } from "../data/skills.js";

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="section-shell">
      <div className="container-page">
        <SectionHeading
          eyebrow="02 · Skills"
          title="My Technical Toolkit"
          description="Grouped by how I use them, not by invented percentages. Everything here has been used in a real build, even if that build was my own experiment."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => {
            const GroupIcon = group.icon;
            return (
              <Reveal
                key={group.id}
                delay={groupIndex * 0.1}
                className="group glass-panel relative flex flex-col overflow-hidden p-6 transition-colors duration-500 hover:border-accent-blue/35"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent-blue/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-accent-cyan">
                    <GroupIcon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-zinc-500">{group.blurb}</p>

                <ul className="mt-6 space-y-2">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.li
                        key={item.name}
                        whileHover={reduceMotion ? undefined : { x: 3 }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        className="group/item flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5 transition-colors duration-300 hover:border-accent-blue/30 hover:bg-white/[0.05]"
                      >
                        <Icon
                          size={15}
                          aria-hidden="true"
                          className="shrink-0 text-zinc-500 transition-colors duration-300 group-hover/item:text-accent-cyan"
                        />
                        <span className="text-sm text-zinc-300">{item.name}</span>
                      </motion.li>
                    );
                  })}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15} className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4">
          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-zinc-500">
            A note on honesty: no progress bars, no &ldquo;expert&rdquo; badges. Every skill above is listed
            because I have shipped something with it. The list grows as I do.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
