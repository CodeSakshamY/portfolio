export interface SiteConfig {
  title: string;
  description: string;
  lang: string;
  author: string;
  navLinks: { text: string; href: string }[];
  socialLinks: { text: string; href: string }[];
  socialImage: string;
  canonicalURL?: string;
}

export type BuildCategory = "Robotics" | "Electronics & IoT" | "Engineering";

export interface BuildEntry {
  slug: string;
  name: string;
  category: BuildCategory;
  summary: string;
  status: string;
  known: string[];
  contribution: string;
  parts?: string[];
  partsLabel?: string;
  repository?: string;
  image?: string;
}

export interface ResearchEntry {
  slug: string;
  name: string;
  summary: string;
  points: string[];
  links: { text: string; href: string }[];
}

export interface ToolkitEntry {
  name: string;
  usedFor: string;
  project: string;
}

export type EvidenceCategory =
  | "National and international competitions"
  | "Mathematics and science competitions"
  | "Robotics and engineering competitions"
  | "Awards and distinctions"
  | "Research recognition"
  | "Leadership and community"
  | "Project documentation"
  | "Other academic achievements";

export interface EvidenceFile {
  name: string;
  src: string;
}

export interface EvidenceItem {
  id: string;
  title: string;
  description: string;
  organisation: string;
  date: string;
  category: EvidenceCategory;
  tags: string[];
  files: EvidenceFile[];
  published: boolean;
}
