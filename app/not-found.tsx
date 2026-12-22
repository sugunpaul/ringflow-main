import { LogoMark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="flex flex-1 items-center justify-center bg-cream-50 px-5 py-24">
      <div className="max-w-md text-center">
        <LogoMark className="mx-auto size-14" />
        <p className="mt-8 font-display text-sm font-bold tracking-[0.2em] text-navy/50 uppercase">Error 404</p>
        <h1 className="mt-3 text-4xl font-bold">This line isn&apos;t connected</h1>
        <p className="mt-4 text-navy/70">The page you were looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
