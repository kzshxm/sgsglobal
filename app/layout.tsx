import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Euralia Shisanya · Shisanya Global Solutions Limited",
  description: "Meet Euralia Shisanya and her Nairobi-based advisory practice. Explore practical support for business strategy, operations, growth and transformation.",
  icons: { icon: "/assets/SGS-symbol.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-KE"><body>{children}</body></html>;
}
