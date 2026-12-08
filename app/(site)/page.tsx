import type { Metadata } from "next";
import { HomePageClient } from "../../components/home-page-client";
import { getCmsContentMap } from "../../lib/cms";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Shisanya Global Solutions Limited · Business Advisory & Venture Creation",
  description:
    "Shisanya Global Solutions Limited (SGS) helps founders, investors and companies plan, launch, run and grow viable businesses across Kenya, East Africa and global markets.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const cms = await getCmsContentMap();
  return <HomePageClient cms={cms} />;
}
