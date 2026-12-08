import type { Metadata } from "next";
import { HomePageClient } from "../../components/home-page-client";

export const metadata: Metadata = {
  title: "Shisanya Global Solutions Limited · Integrated Enterprise Development & Advisory",
  description:
    "Shisanya Global Solutions Limited (SGS) connects advisory, operations, digital infrastructure, SGS Venture Studio and SGS Opportunity Exchange across Kenya, East Africa, Pan-Africa, diaspora and global markets.",
};

export default function HomePage() {
  return <HomePageClient />;
}
