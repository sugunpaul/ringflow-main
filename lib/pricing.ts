/**
 * Pricing plans shown on the Pricing page and the homepage overview.
 *
 * Prices are deliberately not set. To publish a price, set `price` to an
 * object such as `{ amount: "49", currency: "USD", period: "per month" }`.
 * While `price` is null the card shows `priceLabel` instead.
 * Plan inclusions below are presentation copy: confirm them before launch.
 */
export interface PlanPrice {
  amount: string;
  currency: string;
  period: string;
}

export interface Plan {
  id: "starter" | "professional" | "enterprise";
  name: string;
  audience: string;
  price: PlanPrice | null;
  priceLabel: string;
  features: string[];
  cta: { label: string; href: string };
  highlighted?: boolean;
}

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    audience: "For a single location getting started with call automation.",
    price: null,
    priceLabel: "Pricing on request",
    features: [
      "One business location",
      "Automated call greeting",
      "Customer consent capture",
      "WhatsApp message templates",
      "Enquiry dashboard",
      "Email support",
    ],
    cta: { label: "Get Started", href: "/register" },
  },
  {
    id: "professional",
    name: "Professional",
    audience: "For growing teams handling enquiries across several locations.",
    price: null,
    priceLabel: "Pricing on request",
    features: [
      "Everything in Starter",
      "Multiple locations and numbers",
      "Greetings and messages per location",
      "Team access and enquiry assignment",
      "Lead status tracking",
      "Reporting",
      "Priority support",
    ],
    cta: { label: "Book a Free Demo", href: "/request-demo" },
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    audience: "For larger organisations with custom workflows and rollout needs.",
    price: null,
    priceLabel: "Custom pricing",
    features: [
      "Everything in Professional",
      "Custom workflows",
      "Guided onboarding and rollout",
      "Dedicated account contact",
      "Support for security and procurement reviews",
    ],
    cta: { label: "Talk to Us", href: "/request-demo" },
  },
];

export function formatPlanPrice(plan: Plan): { primary: string; secondary?: string } {
  if (!plan.price) return { primary: plan.priceLabel };
  return {
    primary: `${plan.price.currency} ${plan.price.amount}`,
    secondary: plan.price.period,
  };
}
