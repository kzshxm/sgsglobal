import type { Metadata } from "next";
import { DivisionPageView } from "../../../components/division-page-view";
import { getCmsContentMap } from "../../../lib/cms";
import { divisionDetails } from "../../../lib/divisions-detail";

const division = divisionDetails["global-network"];

export const revalidate = 60;

export const metadata: Metadata = {
  title: division.seoTitle,
  description: division.seoDescription,
  alternates: { canonical: `/${division.slug}` },
};

export default async function GlobalNetworkPage() {
  const cms = await getCmsContentMap();
  return <DivisionPageView division={division} introOverride={cms[division.cmsKey]} />;
}
