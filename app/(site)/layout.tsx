import { GlassInteractive } from "../../components/glass-interactive";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <SiteHeader />
      <GlassInteractive />
      {children}
      <SiteFooter />
    </>
  );
}
