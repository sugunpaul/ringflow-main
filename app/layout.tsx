import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { env } from "@/lib/env";
import { site } from "@/lib/site";
import "./globals.css";

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const display = Plus_Jakarta_Sans({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.appUrl),
  title: {
    default: `${env.appName}: ${site.descriptor}`,
    template: `%s | ${env.appName}`,
  },
  description: site.description,
  applicationName: env.appName,
  keywords: [
    "call automation",
    "call to WhatsApp",
    "missed call follow-up",
    "automated call greeting",
    "customer consent",
    "enquiry management",
    "business dashboard",
  ],
  openGraph: {
    type: "website",
    siteName: env.appName,
    title: `${env.appName}: ${site.tagline}`,
    description: site.description,
    url: "/",
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: `${env.appName}: ${site.tagline}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#1B274A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${body.variable} ${display.variable} h-full`}
    >
      {/* Browser extensions often add attributes to <body> before React loads. */}
      <body suppressHydrationWarning className="flex min-h-full flex-col">
        {children}
      </body>
    </html>
  );
}
