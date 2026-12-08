/**
 * Single source of truth for personal information, taken from
 * Darren_Caguioa_Resume.docx.
 *
 * Anything still wrapped in [brackets] has to come from you. I did not invent
 * dates, stacks or links that the resume does not contain.
 */
export const profile = {
  name: "Darren L. Caguioa",
  initials: "DC",
  title: "Entry-Level IT & Software",
  tagline: "Fourth-year CS student open to IT support, QA and junior developer roles.",
  location: "Itogon, Benguet, Philippines",
  availability: "Open to entry-level IT & developer roles",
  email: "narredcaguioa@gmail.com",
  intro:
    "A fourth-year Computer Science student who likes making systems work: tracing a bug back to its cause, writing down the fix, and building a clear interface when the job calls for one.",
  resumeFile: "resume.pdf",

  /** Short rotating list shown under the hero headline. */
  focusWords: ["Python", "Java", "MySQL", "React.js"],

  /** About section paragraphs, edit freely. */
  bio: [
    "I'm a fourth-year Bachelor of Science in Computer Science student at Saint Louis University. The coursework runs from Java and C++ through MySQL and Cisco networking, and it taught me to like the part of a job where something is broken and the cause is not obvious yet.",
    "During a 240-hour software development internship at Seek Marketing Partners I designed and built a website with Gatsby and React.js, and I spent just as much time finding, reproducing and reporting bugs in WordPress and documenting what I delivered. Building and troubleshooting together is the work I want to keep doing.",
    "I'm looking for an entry-level role in IT support, QA or software development, somewhere the point is to keep things running and explain clearly what changed. What I know is a starting point, not a limit: I expect to learn the tools and stack a company actually runs on, and I pick new ones up quickly.",
  ],

  /** Quick facts shown beside the About portrait. */
  facts: [
    { label: "Based in", value: "Itogon, Benguet, PH" },
    { label: "Studying", value: "BS Computer Science, SLU" },
    { label: "Year", value: "Fourth year (2023 - present)" },
    { label: "Open to", value: "IT support, QA & dev roles" },
  ],

  /**
   * Derived from the resume, not invented:
   * 3 documented projects, 12 listed technologies, 2 certifications.
   * Update the numbers when they change.
   */
  stats: [
    { label: "Projects Completed", value: "3" },
    { label: "Technologies Learned", value: "12" },
    { label: "Certifications Earned", value: "2" },
  ],

  /** What I'm learning right now (shown as tags). */
  learning: ["IT support fundamentals", "Data analysis", "Game development", "Cybersecurity"],

  /**
   * Social + contact links.
   * An empty `href` renders a muted, non-clickable icon with a hint. Add the
   * URL and it becomes a real link automatically.
   */
  socials: [
    { id: "github", label: "GitHub", icon: "github", href: "https://github.com/Gjae20k" },
    {
      id: "linkedin",
      label: "LinkedIn",
      icon: "linkedin",
      href: "https://www.linkedin.com/in/darren-caguioa-729393379/",
    },
    { id: "facebook", label: "Facebook", icon: "facebook", href: "https://www.facebook.com/darrenn.caguioa" },
    // No mailto link anywhere on the site. This icon copies the address.
    { id: "email", label: "Email", icon: "mail", copy: true },
  ],

  /**
   * Contact form delivery.
   *
   * `provider` picks the form service that forwards submissions to `email`:
   *  - "formsubmit": formsubmit.co, no key and no account. The first message
   *    also sends a one time activation email to `email`; open that link once
   *    and later messages arrive. This is the default.
   *  - "web3forms": api.web3forms.com, free, needs `accessKey` from
   *    web3forms.com, kept in .env as VITE_WEB3FORMS_ACCESS_KEY.
   *  - "formspree": put your form URL (https://formspree.io/f/xxxxxxx) in `endpoint`.
   *
   * A form service that is down leaves the visitor with the error state plus
   * the fallback address in the form. See src/lib/contact.js.
   */
  contact: {
    provider: "formsubmit",
    endpoint: "",
    // Put the key in .env as VITE_WEB3FORMS_ACCESS_KEY so it never sits in
    // git. A key pasted here is committed to a public repo.
    accessKey: import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY || "",
  },
};

export const socialById = (id) => profile.socials.find((social) => social.id === id);

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/** Every section that can be highlighted in the navbar. */
export const sectionIds = ["home", "about", "skills", "projects", "education", "experience", "contact"];
