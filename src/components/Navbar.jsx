import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Menu, X } from "lucide-react";

import { navigation, profile, sectionIds } from "../data/profile.js";
import { publicUrl } from "../lib/publicUrl.js";
import { useActiveSection } from "../hooks/useActiveSection.js";
import { useScrolled } from "../hooks/useScrolled.js";

export default function Navbar() {
  const scrolled = useScrolled(20);
  const activeId = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  // Close the mobile panel when the viewport grows into the desktop nav.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const resumeHref = publicUrl(profile.resumeFile);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open
          ? "border-b border-white/10 bg-ink-950/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        {/* Logo / identity */}
        <a href="#home" className="group flex items-center gap-2.5 rounded-full" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-accent-blue via-accent-violet to-accent-cyan font-display text-[13px] font-bold text-white shadow-[0_10px_30px_-12px_rgba(168,85,247,0.9)]">
            {profile.initials}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-zinc-200 transition group-hover:text-white sm:block">
            {profile.name}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                      isActive ? "text-white" : "text-zinc-400 hover:text-zinc-100"
                    }`}
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-indicator"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-linear-to-r from-accent-blue via-accent-violet to-accent-cyan"
                        aria-hidden="true"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={resumeHref}
            download
            className="btn-ghost hidden px-4 py-2 text-xs sm:inline-flex"
          >
            <Download size={14} aria-hidden="true" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08] lg:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden"
          >
            <nav aria-label="Mobile" className="container-page pb-5">
              <ul className="glass-panel overflow-hidden p-2">
                {navigation.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={activeId === item.id ? "true" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm transition ${
                        activeId === item.id
                          ? "bg-white/[0.06] text-white"
                          : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition ${
                          activeId === item.id ? "bg-accent-cyan" : "bg-transparent"
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
                <li className="p-2 pt-3">
                  <a href={resumeHref} download className="btn-primary w-full text-sm">
                    <Download size={15} aria-hidden="true" />
                    Download Resume
                  </a>
                </li>
              </ul>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
