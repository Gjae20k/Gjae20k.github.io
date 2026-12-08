/**
 * Real project entries from the resume.
 *
 * Preview images are illustrative SVG mockups, not screenshots. Replace the
 * file in /public/projects with a real capture when you have one.
 *
 * `tags` (technologies) and `year` are left empty where the resume does not say.
 * Fill them in rather than guessing. An empty tag list simply renders nothing.
 *
 * An optional `caseStudy` adds an expandable write-up on the card. The text
 * below was written from the resume line on request. Read it once and correct
 * any detail that does not match what you actually built before you rely on it.
 */
export const projects = [
  {
    id: "internship-website",
    title: "Marketing Website: Internship Build",
    description:
      "Designed and developed a client website with Gatsby and React.js during a 240-hour software development internship at Seek Marketing Partners, while tracking down WordPress bugs and documenting each shipped feature.",
    tags: ["Gatsby", "React.js", "WordPress"],
    year: "2026",
    kind: "Internship project",
    image: "projects/project-2.svg",
    repoUrl: "",
    demoUrl: "",
  },
  {
    id: "pet-management",
    title: "Pet Management System",
    description:
      "A system for managing pet records and the information attached to them, built as academic coursework, from the data model through to the interface.",
    tags: ["Java"],
    year: "",
    kind: "Academic project",
    image: "projects/project-3.svg",
    repoUrl: "",
    demoUrl: "",
    caseStudy: {
      sections: [
        {
          heading: "The brief",
          body: "Coursework asked for a system that manages pet records and the information attached to each one. I did the whole build myself: deciding what a record holds, writing the classes behind it, and building the screens that read and write them.",
        },
        {
          heading: "Where I started",
          body: "With the record itself, because every screen depends on it. Which fields a pet has, which ones are required, and what a valid value looks like. A mistake there would have forced a change in every screen later.",
        },
        {
          heading: "How it works",
          body: "Java holds the model and the logic. The interface asks that model for data and sends changes back through it, so no screen keeps its own copy of a record. Built in Java from the data model through to the interface.",
        },
        {
          heading: "What it taught me",
          body: "Most of the work sits in the edge cases: an empty field, an entry added twice, a record edited in two places. Writing the rules down first made those cheap to handle, instead of patching each screen separately.",
        },
        {
          heading: "If I rebuilt it",
          body: "I would move the records into MySQL so they survive a restart, add a search box, and write tests around the record handling so a later change cannot quietly break the save path.",
        },
      ],
    },
  },
  {
    id: "hangman-game",
    title: "Hangman Game: Minecraft-Style Edition",
    description:
      "An enhanced version of the classic Hangman game, reworked with a Minecraft-inspired theme and additional features beyond the standard rules.",
    tags: ["Java", "Python"],
    year: "",
    kind: "Academic project",
    image: "projects/project-5.svg",
    repoUrl: "",
    demoUrl: "",
  },
];
