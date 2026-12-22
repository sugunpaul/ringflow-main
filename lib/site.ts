import { env } from "@/lib/env";

export const site = {
  name: "RingFlow",
  descriptor: "Call Automation Workflows",
  tagline: "Every Call. A Smarter Connection.",
  description:
    "RingFlow turns incoming customer calls into WhatsApp conversations. Automate your call greeting, capture customer consent, and manage every enquiry from one business dashboard.",
  url: env.appUrl,
  /** Date shown on the Privacy Policy and Terms pages. Update when they change. */
  legalLastUpdated: "22 December 2026",
} as const;

export interface NavItem {
  href: string;
  label: string;
}

export const mainNav: NavItem[] = [
  { href: "/features", label: "Features" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/industries", label: "Industries" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Product",
    items: [
      { href: "/features", label: "Features" },
      { href: "/how-it-works", label: "How It Works" },
      { href: "/industries", label: "Industries" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Company",
    items: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/request-demo", label: "Request a Demo" },
    ],
  },
  {
    title: "Account",
    items: [
      { href: "/login", label: "Log in" },
      { href: "/register", label: "Create account" },
      { href: "/forgot-password", label: "Forgot password" },
    ],
  },
  {
    title: "Legal",
    items: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms and Conditions" },
    ],
  },
];
