import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shisanya Global Solutions Limited · Integrated Enterprise Development & Advisory",
  description:
    "Shisanya Global Solutions Limited (SGS) delivers integrated enterprise development, strategic advisory, venture studio blueprints and commercial infrastructure across Kenya, Africa and global markets.",
  icons: { icon: "/assets/SGS-symbol.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-KE">
      <body>{children}</body>
    </html>
  );
}
