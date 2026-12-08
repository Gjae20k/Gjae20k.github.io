import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Atom, ChevronDown, Coffee, Database, Download, Network } from "lucide-react";

import SocialLinks from "../components/SocialLinks.jsx";
import { profile } from "../data/profile.js";
import { publicUrl } from "../lib/publicUrl.js";

const floatChips = [
  { label: "Java", icon: Coffee, position: "-left-3 top-20 sm:-left-8" },
  { label: "MySQL", icon: Database, position: "-right-3 top-1/3 sm:-right-7" },
  { label: "Networking", icon: Network, position: "-left-4 bottom-28 sm:-left-9" },
  { label: "React", icon: Atom, position: "-right-2 bottom-12 sm:-right-6" },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = window.setInterval(() => {
      setWordIndex((index) => (index + 1) % profile.focusWords.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const word = profile.focusWords[wordIndex];
  const anim = (variants) => (reduceMotion ? {} : { variants });

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24"
    >
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Copy */}
          <motion.div
            variants={reduceMotion ? undefined : containerVariants}
            initial={reduceMotion ? undefined : "hidden"}
            animate={reduceMotion ? undefined : "show"}
          >
            <motion.p
              {...anim(itemVariants)}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 backdrop-blur sm:text-[11px]"
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </motion.p>

            <motion.div {...anim(itemVariants)} className="mt-8">
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent-cyan/80">Hello, I&rsquo;m</p>
              <h1 className="mt-4 font-display text-[2.6rem] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.1rem]">
                <span className="text-gradient">{profile.name}</span>
              </h1>
            </motion.div>

            <motion.div {...anim(itemVariants)} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="font-display text-lg text-zinc-200 sm:text-xl">{profile.title}</p>
              <span className="hidden h-1 w-1 rounded-full bg-zinc-600 sm:block" aria-hidden="true" />
              <p className="flex items-center gap-2 font-mono text-xs text-zinc-500 sm:text-sm">
                familiar with
                <span className="relative inline-flex h-5 min-w-[6.5rem] items-center overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={word}
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                      transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="accent-gradient font-semibold"
                    >
                      {word}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </p>
            </motion.div>

            <motion.p
              {...anim(itemVariants)}
              className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base"
            >
              {profile.intro}
            </motion.p>

            <motion.div {...anim(itemVariants)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#projects" className="btn-primary group w-full sm:w-auto">
                Explore My Work
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a href={publicUrl(profile.resumeFile)} download className="btn-ghost w-full sm:w-auto">
                <Download size={16} aria-hidden="true" />
                Download Resume
              </a>
            </motion.div>

            <motion.div {...anim(itemVariants)} className="mt-10 flex flex-wrap items-center gap-4">
              <SocialLinks />
              <span className="hidden h-px w-10 bg-white/10 sm:block" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">
                Find me online
              </span>
            </motion.div>
          </motion.div>

          {/* Portrait */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-md"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[3rem] bg-linear-to-br from-accent-blue/25 via-accent-violet/20 to-accent-cyan/20 blur-3xl"
            />

            <div className="relative rounded-[2.2rem] border border-white/10 bg-white/[0.03] p-2 backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-[1.8rem] bg-ink-900">
                <img
                  src={publicUrl("images/profile.webp")}
                  alt="Portrait of Darren L. Caguioa"
                  width="288"
                  height="288"
                  className="w-full"
                  fetchPriority="high"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink-950/95 via-ink-950/60 to-transparent p-4 pt-14">
                  <div className="rounded-2xl border border-white/10 bg-ink-950/60 px-4 py-3 backdrop-blur-md">
                    <p className="font-display text-sm font-medium text-white">{profile.title}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating technology chips */}
            {floatChips.map((chip, index) => {
              const Icon = chip.icon;
              return (
                <motion.div
                  key={chip.label}
                  animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
                  transition={
                    reduceMotion
                      ? undefined
                      : {
                          duration: 6 + index * 0.8,
                          repeat: Infinity,
                          repeatType: "loop",
                          ease: "easeInOut",
                          delay: index * 0.5,
                        }
                  }
                  className={`absolute ${chip.position} flex items-center gap-2 rounded-full border border-white/10 bg-ink-900/80 px-3 py-1.5 shadow-[0_12px_35px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md`}
                >
                  <Icon size={13} className="text-accent-cyan" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                    {chip.label}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <div className="mt-16 hidden justify-center lg:flex">
          <a
            href="#about"
            className="group inline-flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-600 transition hover:text-zinc-300"
          >
            Scroll
            <ChevronDown
              size={14}
              aria-hidden="true"
              className="animate-bounce transition group-hover:text-accent-cyan"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
