import type { Metadata } from "next";
import { DigitalWebsitePricing } from "../../../components/digital-website-pricing";
import { DivisionPageView } from "../../../components/division-page-view";
import { getCmsContentMap } from "../../../lib/cms";
import { divisionDetails } from "../../../lib/divisions-detail";

const division = divisionDetails.digital;

export const revalidate = 60;

export const metadata: Metadata = {
  title: division.seoTitle,
  description: division.seoDescription,
  alternates: { canonical: `/${division.slug}` },
};

export default async function DigitalPage() {
  const cms = await getCmsContentMap();
  return (
    <DivisionPageView
      division={division}
      introOverride={cms[division.cmsKey]}
      heroSecondaryAction={{ label: "View Website Pricing", href: "#website-pricing" }}
      afterCapabilities={<DigitalWebsitePricing />}
    />
  );
}
