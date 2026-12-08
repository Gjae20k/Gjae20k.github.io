import {
  Atom,
  Braces,
  Bug,
  Coffee,
  Cpu,
  Database,
  FileCode,
  FileText,
  GitBranch,
  GitFork,
  Globe,
  LayoutTemplate,
  Network,
  Palette,
  Terminal,
  Users,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";

import { GitHubIcon } from "../components/BrandIcons.jsx";

/**
 * Skills as listed on the resume, grouped by how they are used.
 * No proficiency percentages, add or remove entries here and the UI follows.
 */
export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    icon: LayoutTemplate,
    blurb: "Markup, styling and the JavaScript that brings a page to life.",
    items: [
      { name: "HTML", icon: FileCode },
      { name: "CSS", icon: Palette },
      { name: "JavaScript", icon: Braces },
      { name: "React.js", icon: Atom },
      { name: "Gatsby", icon: Zap },
      { name: "WordPress", icon: Globe },
      { name: "Tailwind CSS", icon: Wind },
    ],
  },
  {
    id: "programming",
    title: "Programming & data",
    icon: Database,
    blurb: "The degree side: languages, databases and how systems talk to each other.",
    items: [
      { name: "Java", icon: Coffee },
      { name: "Python", icon: Terminal },
      { name: "C++", icon: Cpu },
      { name: "MySQL", icon: Database },
      { name: "Cisco networking", icon: Network },
    ],
  },
  {
    id: "tools",
    title: "Tools & practice",
    icon: Wrench,
    blurb: "How the work actually gets shipped, reviewed and documented.",
    items: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GitHubIcon },
      { name: "GitLab", icon: GitFork },
      { name: "Bug reporting", icon: Bug },
      { name: "Technical documentation", icon: FileText },
      { name: "Leadership", icon: Users },
    ],
  },
];
