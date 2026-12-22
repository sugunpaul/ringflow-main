import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      {/* Pulled up by the header's height so each page's hero runs behind the transparent header. */}
      <main id="main" className="-mt-18 flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
