import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "The terms that apply to the RingFlow website and call automation service.",
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of these terms",
    body: (
      <p>
        By accessing the RingFlow website or using the RingFlow service, you agree to these Terms and Conditions. If you
        use RingFlow on behalf of a business, you confirm that you are authorised to accept these terms for it.
      </p>
    ),
  },
  {
    id: "service",
    title: "The service",
    body: (
      <p>
        RingFlow provides call automation workflows, including automated greetings, consent capture, WhatsApp follow-up
        messages and an enquiry dashboard. Features available to you depend on your plan and on the telephony and
        messaging providers available in your region.
      </p>
    ),
  },
  {
    id: "accounts",
    title: "Accounts",
    body: (
      <ul>
        <li>You must provide accurate information when creating an account and keep it up to date.</li>
        <li>You are responsible for keeping your login details secure and for activity under your account.</li>
        <li>Tell us promptly if you believe your account has been used without permission.</li>
      </ul>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>You agree not to use RingFlow to:</p>
        <ul>
          <li>Send messages to people who have not consented to receive them.</li>
          <li>Send unlawful, misleading, harassing or abusive content.</li>
          <li>Break the policies of telephony or messaging providers used to deliver the service.</li>
          <li>Interfere with or attempt to gain unauthorised access to the service or its systems.</li>
        </ul>
      </>
    ),
  },
  {
    id: "customer-responsibilities",
    title: "Your responsibilities",
    body: (
      <p>
        You are responsible for the content of your greetings and messages, and for complying with the laws that apply to
        your business, including privacy, consumer protection and electronic marketing laws.
      </p>
    ),
  },
  {
    id: "fees",
    title: "Plans and fees",
    body: (
      <p>
        Fees for your plan are agreed before you start using the paid service. Third-party telephony and messaging charges
        may apply depending on your setup; we explain these before you sign up.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: (
      <p>
        RingFlow and its software, design and content are protected by intellectual property laws. You keep ownership of
        the content and data you provide. You give us permission to use it only to provide and improve the service for you.
      </p>
    ),
  },
  {
    id: "third-parties",
    title: "Third-party services",
    body: (
      <p>
        RingFlow may rely on third-party services, such as telephony and messaging platforms, to deliver parts of the
        service. Their availability and terms are outside our control. WhatsApp is a trademark of its respective owner.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Disclaimers and limitation of liability",
    body: (
      <p>
        The service is provided on an &quot;as is&quot; and &quot;as available&quot; basis. To the extent permitted by law,
        RingFlow is not liable for indirect, incidental or consequential losses, or for loss of profits, revenue or data,
        arising from your use of the service.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Suspension and termination",
    body: (
      <p>
        You may stop using RingFlow at any time. We may suspend or close accounts that breach these terms or that put the
        service or others at risk.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The date at the top of this page shows when they were last changed.
        Continued use of RingFlow after a change means you accept the updated terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these terms? Please use our <Link href="/contact">contact form</Link>. See also our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      intro={<p>These Terms and Conditions govern your use of the RingFlow website and service. Please read them carefully.</p>}
      sections={sections}
    />
  );
}
