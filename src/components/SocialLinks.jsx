import { useState } from "react";
import { Check, Mail } from "lucide-react";

import { profile } from "../data/profile.js";
import { FacebookIcon, GitHubIcon, LinkedInIcon } from "./BrandIcons.jsx";

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  facebook: FacebookIcon,
  mail: Mail,
};

export default function SocialLinks({ links = profile.socials, size = "md", className = "" }) {
  const dimensions = size === "sm" ? "h-9 w-9" : "h-10 w-10";
  const iconSize = size === "sm" ? 15 : 17;
  const [copied, setCopied] = useState(false);

  // Email has no mailto link: one click copies the address instead.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {links.map((link) => {
        const Icon = iconMap[link.icon] ?? Mail;

        if (link.copy) {
          return (
            <li key={link.id}>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? "Email address copied" : "Copy email address"}
                title={copied ? "Copied" : "Copy email address"}
                className={`group grid ${dimensions} place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition duration-300 hover:-translate-y-0.5 hover:border-accent-cyan/50 hover:bg-white/[0.07] hover:text-white`}
              >
                {copied ? <Check size={iconSize} /> : <Icon size={iconSize} />}
              </button>
            </li>
          );
        }

        // No URL yet: show a muted, non-interactive mark instead of a dead link.
        if (!link.href) {
          return (
            <li key={link.id}>
              <span
                aria-disabled="true"
                title={`Add your ${link.label} URL in src/data/profile.js`}
                className={`grid ${dimensions} cursor-not-allowed place-items-center rounded-full border border-dashed border-white/10 text-zinc-600`}
              >
                <Icon size={iconSize} />
              </span>
            </li>
          );
        }

        const isExternal = link.href.startsWith("http");

        return (
          <li key={link.id}>
            <a
              href={link.href}
              aria-label={link.label}
              title={link.label}
              {...(isExternal ? { target: "_blank", rel: "noreferrer noopener" } : {})}
              className={`group grid ${dimensions} place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition duration-300 hover:-translate-y-0.5 hover:border-accent-blue/50 hover:bg-white/[0.07] hover:text-white hover:shadow-[0_12px_30px_-14px_rgba(79,124,255,0.9)]`}
            >
              <Icon size={iconSize} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
