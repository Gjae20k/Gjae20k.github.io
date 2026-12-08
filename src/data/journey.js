import { FolderGit2, Gamepad2, Presentation, Rocket, Users } from "lucide-react";

/**
 * "Journey so far": internship, academic work, personal builds and training,
 * all drawn from the resume. No invented job titles.
 */
export const journey = [
  {
    id: "internship",
    type: "Internship",
    icon: Presentation,
    period: "2026 · 240 hours",
    title: "Software Developer Intern, Seek Marketing Partners",
    description:
      "Designed and developed a website using Gatsby and React.js, identified and reported bugs in WordPress to support software quality, and documented the features and results I delivered.",
    tags: ["Gatsby", "React.js", "WordPress", "Bug reporting"],
  },
  {
    id: "pet-management",
    type: "Academic project",
    icon: FolderGit2,
    period: "",
    title: "Pet Management System",
    description:
      "Developed a system for managing pet records and related information as part of my coursework, written in Java from the data model through to the interface.",
    tags: ["Java"],
  },
  {
    id: "hangman",
    type: "Personal project",
    icon: Gamepad2,
    period: "",
    title: "Hangman Game: Minecraft-Style Edition",
    description:
      "Designed and developed an enhanced version of the classic Hangman game with a Minecraft-inspired theme and added features, built with Java and Python.",
    tags: ["Java", "Python"],
  },
  {
    id: "leadership",
    type: "Training",
    icon: Users,
    period: "2020 · Grade 10",
    title: "Leadership Training Program",
    description:
      "Completed leadership training in Grade 10 at Saint Louis Antamok. It was my first structured practice at coordinating a group and communicating decisions clearly.",
    tags: ["Leadership", "Communication"],
  },
  {
    id: "learning",
    type: "Ongoing",
    icon: Rocket,
    period: "Ongoing",
    title: "Studying and building in parallel",
    description:
      "Balancing fourth-year Computer Science coursework with self-directed builds, so that what I learn in class gets applied in a browser window rather than left in a notebook.",
    tags: ["Self-taught", "Iteration"],
  },
];
