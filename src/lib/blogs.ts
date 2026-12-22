export type BlogSection = "BITCOIN" | "MONEY" | "MARGINALIA";

export interface BlogPost {
  id: string;
  issueNumber: string;
  section: BlogSection;
  title: string;
  url: string;
  isMajor?: boolean;
  tag?: string;
}

export interface BlogSectionMeta {
  id: BlogSection;
  label: string;
  edition: string;
  description: string;
}

export const blogSections: BlogSectionMeta[] = [
  {
    id: "BITCOIN",
    label: "BITCOIN",
    edition: "COLUMN 01",
    description: "Protocol foundations, decentralization, and the origins of digital scarcity.",
  },
  {
    id: "MONEY",
    label: "MONEY",
    edition: "COLUMN 02",
    description: "Monetary history, the architecture of modern finance, and systemic crises.",
  },
  {
    id: "MARGINALIA",
    label: "MARGINALIA",
    edition: "COLUMN 03 · PERSONAL WRITINGS",
    description: "Essays, observations, and quieter reflections beyond systems and code.",
  },
];

export const blogPosts: BlogPost[] = [
  // BITCOIN
  {
    id: "the-bitcoin",
    issueNumber: "NO. 01",
    section: "BITCOIN",
    title: "The Bitcoin",
    url: "https://medium.com/@imfarhan0105/the-bitcoin-6e1ab4f50670",
    isMajor: true,
    tag: "MAJOR FEATURE",
  },
  {
    id: "blockchain-bitcoin-everything",
    issueNumber: "NO. 02",
    section: "BITCOIN",
    title: "Blockchain, Bitcoin and Everything You Need to Know About Them",
    url: "https://medium.com/@imfarhan0105/blockchain-bitcoin-and-everything-you-need-to-know-about-them-8db94920baf6",
  },
  {
    id: "who-created-bitcoin",
    issueNumber: "NO. 03",
    section: "BITCOIN",
    title: "Who Created Bitcoin and Why",
    url: "https://medium.com/@imfarhan0105/who-created-bitcoin-and-why-1aecd7c2adc4",
  },
  {
    id: "complete-series-bitcoin",
    issueNumber: "NO. 04",
    section: "BITCOIN",
    title: "A Complete Series on Bitcoin",
    url: "https://medium.com/@imfarhan0105/a-complete-series-on-bitcoin-8cc9e006d1a2",
  },

  // MONEY
  {
    id: "why-money-exists",
    issueNumber: "NO. 05",
    section: "MONEY",
    title: "Why Money Exists",
    url: "https://medium.com/@imfarhan0105/why-money-exists-83a952dfa7e8",
  },
  {
    id: "why-modern-financial-system-exists",
    issueNumber: "NO. 06",
    section: "MONEY",
    title: "Why the Modern Financial System Exists",
    url: "https://medium.com/@imfarhan0105/why-the-modern-financial-system-exists-2f25e5edf651",
  },
  {
    id: "2008-financial-crisis",
    issueNumber: "NO. 07",
    section: "MONEY",
    title: "What Happened in the 2008 Financial Crisis",
    url: "https://medium.com/@imfarhan0105/what-happened-in-the-2008-financial-crisis-bfedba63b941",
  },

  // MARGINALIA (Personal Writings)
  {
    id: "half-plate-moon",
    issueNumber: "NO. 08",
    section: "MARGINALIA",
    title: "Half-Plate Moon",
    url: "https://medium.com/@imfarhan0105/half-plate-moon-b8326205167f",
    tag: "PERSONAL WRITING",
  },
];
