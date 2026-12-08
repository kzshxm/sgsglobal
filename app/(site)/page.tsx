import type { Metadata } from "next";
import { HomePageClient } from "../../components/home-page-client";
import { getCmsContentMap } from "../../lib/cms";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Shisanya Global Solutions Limited · Integrated Enterprise Development & Advisory",
  description:
    "Shisanya Global Solutions Limited (SGS) connects advisory, operations, digital systems, SGS Venture Studio and SGS Opportunity Exchange across Kenya, East Africa, Pan-Africa, diaspora and global markets.",
};

export default async function HomePage() {
  const cms = await getCmsContentMap();
  return <HomePageClient cms={cms} />;
}
