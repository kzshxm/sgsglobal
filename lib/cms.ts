import "server-only";
import { db } from "./db";
import { ensureDatabaseTables } from "./db/ensure-tables";
import { cmsBlocks } from "./db/schema";
import { divisionDetails } from "./divisions-detail";
import { corporateIdentity } from "./ecosystem";

export interface CmsBlockDefinition {
  key: string;
  section: string;
  label: string;
  defaultValue: string;
}

export const defaultCmsDefinitions: readonly CmsBlockDefinition[] = [
  {
    key: "home.hero.copy",
    section: "Home",
    label: "Hero introductory paragraph",
    defaultValue: `From our headquarters in Nairobi, ${corporateIdentity.legalName} gives founders, investors and organisations one clear platform to plan, launch, run and grow viable businesses.`,
  },
  {
    key: "home.mission",
    section: "Home",
    label: "Corporate mission statement",
    defaultValue: corporateIdentity.mission,
  },
  {
    key: "home.vision",
    section: "Home",
    label: "Corporate vision statement",
    defaultValue: corporateIdentity.vision,
  },
  {
    key: "home.team.bio1",
    section: "Home",
    label: "Meet the Team — Paragraph 1",
    defaultValue:
      "Euralia founded Shisanya Global Solutions Limited to help turn promising ideas into working, well-run businesses. From Nairobi, she leads a practical team serving East African, Pan-African, African diaspora, Caribbean and global clients.",
  },
  {
    key: "home.team.bio2",
    section: "Home",
    label: "Meet the Team — Paragraph 2",
    defaultValue:
      "Every engagement starts with what is really happening on the ground. For a new founder, that means turning an idea into a structured launch plan. For an established team, it means fixing bottlenecks and putting reliable systems in place.",
  },
  {
    key: "division.advisory.intro",
    section: "Divisions",
    label: "01 SGS Advisory — Hero overview",
    defaultValue: divisionDetails.advisory.intro,
  },
  {
    key: "division.operations.intro",
    section: "Divisions",
    label: "02 SGS Operations — Hero overview",
    defaultValue: divisionDetails.operations.intro,
  },
  {
    key: "division.digital.intro",
    section: "Divisions",
    label: "03 SGS Digital — Hero overview",
    defaultValue: divisionDetails.digital.intro,
  },
  {
    key: "division.ventures.intro",
    section: "Divisions",
    label: "06 SGS Ventures — Hero overview",
    defaultValue: divisionDetails.ventures.intro,
  },
  {
    key: "division.global-network.intro",
    section: "Divisions",
    label: "07 SGS Global Network — Hero overview",
    defaultValue: divisionDetails["global-network"].intro,
  },
];

export async function getCmsContentMap(): Promise<Record<string, string>> {
  const map: Record<string, string> = {};
  for (const def of defaultCmsDefinitions) {
    map[def.key] = def.defaultValue;
  }
  const ready = await ensureDatabaseTables();
  if (!ready) return map;
  try {
    const rows = await db.select().from(cmsBlocks);
    for (const row of rows) {
      if (row.content.trim()) {
        map[row.key] = row.content;
      }
    }
  } catch (error) {
    console.warn("CMS read fallback to defaults:", error instanceof Error ? error.message : error);
  }
  return map;
}
