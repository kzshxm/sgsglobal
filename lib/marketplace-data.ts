import "server-only";
import { asc, eq } from "drizzle-orm";
import { db } from "./db";
import { ensureDatabaseTables } from "./db/ensure-tables";
import { marketplaceListings } from "./db/schema";
import {
  exchangeConcepts,
  type ExchangeCategory,
  type ExchangeConcept,
  type MaturityStage,
} from "./exchange";

export interface LiveExchangeConcept extends ExchangeConcept {
  isPrototype: boolean;
  published: boolean;
  sortOrder: number;
}

const defaultConceptsWithMeta: LiveExchangeConcept[] = exchangeConcepts.map((c, idx) => ({
  ...c,
  isPrototype: true,
  published: true,
  sortOrder: (idx + 1) * 10,
}));

export async function ensureSeedMarketplaceListings(): Promise<boolean> {
  const ready = await ensureDatabaseTables();
  if (!ready) return false;
  try {
    const existing = await db.select({ id: marketplaceListings.id }).from(marketplaceListings).limit(1);
    if (existing.length === 0) {
      await db
        .insert(marketplaceListings)
        .values(
          defaultConceptsWithMeta.map((c) => ({
            id: c.id,
            title: c.title,
            category: c.category,
            region: c.region,
            model: c.model,
            startupCapital: c.startupCapital,
            blueprintPrice: c.blueprintPrice,
            stage: c.stage,
            summary: c.summary,
            opportunity: c.opportunity,
            idealOperator: c.idealOperator,
            deliverables: [...c.deliverables],
            isPrototype: c.isPrototype,
            published: c.published,
            sortOrder: c.sortOrder,
          })),
        )
        .onConflictDoNothing();
    }
    return true;
  } catch (error) {
    console.warn("Marketplace seed skipped:", error instanceof Error ? error.message : error);
    return false;
  }
}

export async function getPublishedMarketplaceListings(): Promise<LiveExchangeConcept[]> {
  const ready = await ensureSeedMarketplaceListings();
  if (!ready) return defaultConceptsWithMeta;
  try {
    const rows = await db
      .select()
      .from(marketplaceListings)
      .where(eq(marketplaceListings.published, true))
      .orderBy(asc(marketplaceListings.sortOrder), asc(marketplaceListings.title));

    if (rows.length === 0) return defaultConceptsWithMeta;

    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      category: row.category as Exclude<ExchangeCategory, "All">,
      region: row.region,
      model: row.model,
      startupCapital: row.startupCapital,
      blueprintPrice: row.blueprintPrice,
      stage: row.stage as MaturityStage,
      summary: row.summary,
      opportunity: row.opportunity,
      idealOperator: row.idealOperator,
      deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
      isPrototype: row.isPrototype,
      published: row.published,
      sortOrder: row.sortOrder,
    }));
  } catch (error) {
    console.warn("Marketplace read fallback:", error instanceof Error ? error.message : error);
    return defaultConceptsWithMeta;
  }
}

export async function getAllMarketplaceListingsAdmin(): Promise<LiveExchangeConcept[]> {
  const ready = await ensureSeedMarketplaceListings();
  if (!ready) return defaultConceptsWithMeta;
  const rows = await db
    .select()
    .from(marketplaceListings)
    .orderBy(asc(marketplaceListings.sortOrder), asc(marketplaceListings.title));

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category as Exclude<ExchangeCategory, "All">,
    region: row.region,
    model: row.model,
    startupCapital: row.startupCapital,
    blueprintPrice: row.blueprintPrice,
    stage: row.stage as MaturityStage,
    summary: row.summary,
    opportunity: row.opportunity,
    idealOperator: row.idealOperator,
    deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
    isPrototype: row.isPrototype,
    published: row.published,
    sortOrder: row.sortOrder,
  }));
}
