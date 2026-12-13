import type { SiteConfig } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Saksham Yadav — Maker and Engineer",
  author: "Saksham Yadav",
  description:
    "Saksham Yadav’s workshop record: robots, electronics, IoT builds, and the research that sits beside that work.",
  lang: "en",
  navLinks: [
    { text: "Builds", href: "/#builds" },
    { text: "Research", href: "/#research" },
    { text: "Achievements", href: "/#achievements" },
    { text: "Leadership", href: "/#leadership" },
    { text: "Evidence", href: "/evidence" },
    { text: "Contact", href: "/#contact" },
  ],
  socialLinks: [
    { text: "GitHub", href: "https://github.com/CodeSakshamY" },
    {
      text: "LinkedIn",
      href: "https://www.linkedin.com/in/saksham-yadav-090627302",
    },
  ],
  socialImage: "/favicon.svg",
};

export const EVIDENCE_CATEGORIES = [
  "National and international competitions",
  "Mathematics and science competitions",
  "Robotics and engineering competitions",
  "Awards and distinctions",
  "Research recognition",
  "Leadership and community",
  "Project documentation",
  "Other academic achievements",
] as const;
