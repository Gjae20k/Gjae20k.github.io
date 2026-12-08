import { ArrowUp } from "lucide-react";

import { navigation, profile } from "../data/profile.js";
import SocialLinks from "./SocialLinks.jsx";

const footerLinks = [...navigation, { id: "experience", label: "Journey" }];

export default function Footer() {
  const year = new Date().getFullYear();

  const backToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <footer className="relative mt-10 border-t border-white/10 bg-ink-950/60">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent-violet/40 to-transparent"
      />

      <div className="container-page py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.05fr_1.3fr_0.85fr] lg:gap-12">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-accent-blue via-accent-violet to-accent-cyan font-display text-[13px] font-bold text-white">
                {profile.initials}
              </span>
              <span className="font-display text-sm font-semibold text-white">{profile.name}</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">{profile.tagline}</p>
            <SocialLinks size="sm" className="mt-6" />
          </div>

          <nav aria-label="Footer">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">Sections</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2.5 sm:grid-cols-3">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-zinc-400 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">Get in touch</h2>
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 block break-all text-sm text-zinc-400 transition hover:text-white"
            >
              {profile.email}
            </a>
            <p className="mt-2 text-xs text-zinc-600">{profile.location}</p>
            <button
              type="button"
              onClick={backToTop}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-zinc-300 transition hover:-translate-y-0.5 hover:border-accent-cyan/50 hover:text-white"
            >
              <ArrowUp size={14} aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/5 pt-6 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
            Built with React · Vite · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
