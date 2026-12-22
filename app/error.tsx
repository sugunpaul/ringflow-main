"use client";

import { useEffect } from "react";
import { LogoMark } from "@/components/brand/logo";
import { Button, ButtonLink } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="flex flex-1 items-center justify-center bg-cream-50 px-5 py-24">
      <div role="alert" className="max-w-md text-center">
        <LogoMark className="mx-auto size-14" />
        <h1 className="mt-8 text-3xl font-bold">Something went wrong</h1>
        <p className="mt-4 text-navy/70">We hit an unexpected problem loading this page. Please try again.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={() => retry()}>Try again</Button>
          <ButtonLink href="/" variant="secondary">
            Back to home
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
