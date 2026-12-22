import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How RingFlow collects, uses and protects personal information on its website and service.",
  path: "/privacy",
});

const sections: LegalSection[] = [
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>We collect information you give us and information created when you use RingFlow:</p>
        <ul>
          <li>
            <strong>Enquiry and demo details:</strong> your name, business name, email address, phone number, industry,
            number of locations, estimated call volume, preferred contact method and any requirements you share.
          </li>
          <li>
            <strong>Account details:</strong> your name, business name, email address and password (stored in hashed
            form) when you create an account.
          </li>
          <li>
            <strong>Service data:</strong> when a business uses RingFlow, information about calls to that business,
            such as caller phone numbers, call times, consent choices and messages sent.
          </li>
          <li>
            <strong>Technical data:</strong> basic information such as browser type, device and pages visited, used to
            operate and secure the website.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    body: (
      <ul>
        <li>To respond to enquiries and arrange demos.</li>
        <li>To create and manage accounts and provide the RingFlow service.</li>
        <li>To run call workflows on behalf of our business customers, including sending messages to callers who consent.</li>
        <li>To maintain the security and reliability of the website and service.</li>
        <li>To comply with legal obligations.</li>
      </ul>
    ),
  },
  {
    id: "consent",
    title: "Caller consent",
    body: (
      <p>
        RingFlow workflows ask callers whether they wish to continue the conversation on WhatsApp before a message is
        sent. The caller&apos;s choice is recorded with the enquiry. Businesses using RingFlow are responsible for using
        messaging in line with the consent given and the laws that apply to them.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Sharing information",
    body: (
      <>
        <p>We do not sell personal information. We share it only:</p>
        <ul>
          <li>With service providers who host, operate or support RingFlow on our behalf, under appropriate agreements.</li>
          <li>With telephony and messaging providers where needed to deliver calls and messages.</li>
          <li>When required by law, or to protect the rights, safety and security of RingFlow, our customers or others.</li>
        </ul>
      </>
    ),
  },
  {
    id: "retention",
    title: "Data retention",
    body: (
      <p>
        We keep personal information only for as long as needed for the purposes described in this policy, or as
        required by law. Business customers can ask us to delete their account and associated data.
      </p>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        We use reasonable technical and organisational measures to protect personal information, including access
        controls and encrypted connections. No method of transmission or storage is completely secure, so we cannot
        guarantee absolute security.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <p>
        Depending on where you live, you may have the right to access, correct, delete or restrict the use of your
        personal information, and to object to certain processing. To make a request, please{" "}
        <Link href="/contact">contact us</Link>.
      </p>
    ),
  },
  {
    id: "international",
    title: "International transfers",
    body: (
      <p>
        RingFlow serves businesses in more than one country, so information may be processed outside the country where
        it was collected. Where this happens we take steps to protect it in line with this policy and applicable law.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. The date at the top of this page shows when it was last changed.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        If you have questions about this policy or how we handle personal information, please use our{" "}
        <Link href="/contact">contact form</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          This Privacy Policy explains how RingFlow collects, uses and protects personal information when you visit our
          website, request a demo, create an account or use our call automation service.
        </p>
      }
      sections={sections}
    />
  );
}
