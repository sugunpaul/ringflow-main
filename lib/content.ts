import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  BarChart3,
  Bed,
  Briefcase,
  Building2,
  Clock,
  GraduationCap,
  HeartPulse,
  Home,
  Inbox,
  LayoutDashboard,
  ListChecks,
  MessageCircle,
  Mic,
  Palmtree,
  PhoneIncoming,
  Plane,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
  Workflow,
} from "lucide-react";

export interface WorkflowStep {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

/** INCOMING CALL → AUTOMATED GREETING → CUSTOMER CONSENT → WHATSAPP MESSAGE → CUSTOMER CONVERSATION */
export const workflowSteps: WorkflowStep[] = [
  {
    id: "call",
    label: "Incoming Call",
    title: "A customer calls your business",
    description:
      "Calls to your business number are picked up by your RingFlow workflow, whether your team is free, busy or away.",
    icon: PhoneIncoming,
  },
  {
    id: "greeting",
    label: "Automated Greeting",
    title: "They hear your branded greeting",
    description:
      "A greeting you write and control welcomes the caller, introduces your business and explains how you can help.",
    icon: Mic,
  },
  {
    id: "consent",
    label: "Customer Consent",
    title: "The caller agrees to a WhatsApp follow-up",
    description:
      "The caller is asked whether they would like to continue on WhatsApp. Their choice is recorded against the enquiry.",
    icon: ShieldCheck,
  },
  {
    id: "message",
    label: "WhatsApp Message",
    title: "A message reaches them in seconds",
    description:
      "Once consent is given, your chosen message is sent automatically, with useful details, links or next steps.",
    icon: MessageCircle,
  },
  {
    id: "conversation",
    label: "Customer Conversation",
    title: "Your team continues the conversation",
    description:
      "The enquiry lands in your dashboard so your team can reply, follow up and track it to an outcome.",
    icon: Users,
  },
];

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const features: Feature[] = [
  {
    title: "Automated call greeting",
    description:
      "Record or write a greeting that sounds like your business. Change it for seasons, offers or opening hours without calling anyone.",
    icon: Mic,
  },
  {
    title: "Consent capture",
    description:
      "Ask callers before you message them. Every opt-in is recorded with the enquiry, so your follow-ups start on the right footing.",
    icon: ShieldCheck,
  },
  {
    title: "Call-to-WhatsApp workflows",
    description:
      "Move callers from a phone line to a WhatsApp chat where they can read details, share photos and reply in their own time.",
    icon: Workflow,
  },
  {
    title: "Message templates",
    description:
      "Prepare the first message for each kind of enquiry, such as bookings, viewings, appointments or admissions, and keep your tone consistent.",
    icon: Sparkles,
  },
  {
    title: "Unified enquiry dashboard",
    description:
      "See every call-led enquiry in one place: who called, when, what they agreed to and where the conversation stands.",
    icon: LayoutDashboard,
  },
  {
    title: "Lead status tracking",
    description:
      "Move enquiries from new to contacted to converted, so nothing sits forgotten after the call ends.",
    icon: ListChecks,
  },
  {
    title: "Team collaboration",
    description:
      "Share the enquiry inbox with your team and make it clear who is handling each customer.",
    icon: Inbox,
  },
  {
    title: "Reporting",
    description:
      "Understand when customers call, which workflows they follow and how enquiries progress over time.",
    icon: BarChart3,
  },
];

export interface Benefit {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const benefits: Benefit[] = [
  {
    title: "Fewer missed enquiries",
    description:
      "Calls that arrive during busy periods or after hours still get a response and a clear next step.",
    icon: PhoneIncoming,
  },
  {
    title: "Faster first response",
    description:
      "Customers receive useful information straight after the call instead of waiting for a callback.",
    icon: Clock,
  },
  {
    title: "Conversations customers prefer",
    description:
      "Many customers find it easier to continue in a chat they can read and reply to whenever suits them.",
    icon: MessageCircle,
  },
  {
    title: "Consent you can rely on",
    description:
      "Messages go only to callers who agreed to them, with the choice recorded alongside the enquiry.",
    icon: BadgeCheck,
  },
  {
    title: "One view of every enquiry",
    description:
      "Managers see what came in, who is following up and what still needs attention.",
    icon: LayoutDashboard,
  },
  {
    title: "Consistent customer experience",
    description:
      "Every caller hears the same professional greeting and receives the same quality of follow-up.",
    icon: Sparkles,
  },
];

export interface Industry {
  slug: string;
  name: string;
  summary: string;
  examples: string[];
  icon: LucideIcon;
}

export const industries: Industry[] = [
  {
    slug: "hotels",
    name: "Hotels",
    summary:
      "Turn reservation and availability calls into WhatsApp conversations where guests can see rooms, rates and directions.",
    examples: ["Room availability enquiries", "Event and banquet requests", "After-hours front desk calls"],
    icon: Building2,
  },
  {
    slug: "resorts",
    name: "Resorts",
    summary:
      "Share packages, activities and photos with callers who are still planning their stay.",
    examples: ["Package and seasonal offers", "Spa and activity bookings", "Group and wedding enquiries"],
    icon: Palmtree,
  },
  {
    slug: "vacation-rentals",
    name: "Airbnb and Vacation Rentals",
    summary:
      "Answer booking and check-in calls with a message that carries listing links, house rules and directions.",
    examples: ["Direct booking enquiries", "Check-in and access questions", "Multi-property hosts"],
    icon: Bed,
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    summary:
      "Respond to property calls with brochures, floor plans and viewing slots, then track each buyer or tenant.",
    examples: ["Listing and price enquiries", "Site visit scheduling", "Calls from property portals and signage"],
    icon: Home,
  },
  {
    slug: "healthcare",
    name: "Hospitals and Clinics",
    summary:
      "Guide callers to appointment booking, timings and location details while reception stays focused on patients.",
    examples: ["Appointment requests", "Department and doctor timings", "Clinic location and directions"],
    icon: HeartPulse,
  },
  {
    slug: "travel",
    name: "Travel Agencies",
    summary:
      "Follow up on itinerary and package calls with options customers can review and discuss with family.",
    examples: ["Tour package enquiries", "Visa and documentation questions", "Group travel planning"],
    icon: Plane,
  },
  {
    slug: "education",
    name: "Educational Institutions",
    summary:
      "Send admission details, fee information and campus visit options to parents and students who call.",
    examples: ["Admission enquiries", "Course and fee information", "Campus visit requests"],
    icon: GraduationCap,
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    summary:
      "Capture consultation requests for legal, accounting, consulting and agency teams, and respond with next steps.",
    examples: ["Consultation requests", "Document checklists", "Meeting scheduling"],
    icon: Briefcase,
  },
  {
    slug: "other",
    name: "Other Enquiry-Driven Businesses",
    summary:
      "Any business where a phone call is the start of a sale or a booking can use a RingFlow workflow.",
    examples: ["Showrooms and retail", "Service and repair businesses", "Event venues"],
    icon: Store,
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "What does RingFlow do?",
    answer:
      "RingFlow is a call automation workflow for businesses that receive enquiries by phone. When a customer calls, they hear your automated greeting, are asked whether they would like to continue on WhatsApp, and, if they agree, receive your message. Each enquiry is then tracked in your dashboard.",
  },
  {
    question: "Do callers have to agree before they receive a WhatsApp message?",
    answer:
      "Yes. Consent is a core step of every RingFlow workflow. Messages are sent only to callers who agree, and that choice is stored with the enquiry.",
  },
  {
    question: "Can I keep my existing business phone number?",
    answer:
      "Setup depends on your phone provider and region. We review your current setup during the demo and explain the options available to you.",
  },
  {
    question: "Which phone and messaging providers do you work with?",
    answer:
      "Availability depends on your country and provider. Tell us about your setup in the demo request form and we will confirm what is possible before you commit to anything.",
  },
  {
    question: "Can I customise the greeting and the WhatsApp message?",
    answer:
      "Yes. You control the wording of your greeting and your messages, and you can prepare different messages for different kinds of enquiries.",
  },
  {
    question: "Is RingFlow suitable for businesses with several locations?",
    answer:
      "Yes. The Professional and Enterprise plans are designed for teams that manage enquiries across more than one location or number.",
  },
  {
    question: "How much does RingFlow cost?",
    answer:
      "Pricing depends on your plan and call volume. Visit the pricing page for an overview of each plan, or request a demo and we will recommend the right option for your business.",
  },
  {
    question: "How do I get started?",
    answer:
      "Request a demo. We will learn about your business, show you how a workflow would run for your callers and agree on the next steps together.",
  },
];
