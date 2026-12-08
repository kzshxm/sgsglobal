import { boolean, integer, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const enquiryStatuses = [
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "archived",
] as const;

export type EnquiryStatus = (typeof enquiryStatuses)[number];

export const appointmentStatuses = ["pending", "confirmed", "completed", "cancelled"] as const;
export type AppointmentStatus = (typeof appointmentStatuses)[number];

export const marketplaceRequestStatuses = [
  "pending_review",
  "nda_sent",
  "verified",
  "purchased",
  "declined",
] as const;
export type MarketplaceRequestStatus = (typeof marketplaceRequestStatuses)[number];

export const enquiries = pgTable("enquiries", {
  id: uuid("id").primaryKey(),
  receivedAt: timestamp("received_at", { withTimezone: true }).notNull().defaultNow(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  organisation: text("organisation").notNull().default(""),
  focus: text("focus").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default("new"),
  notes: text("notes").notNull().default(""),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const appointments = pgTable("appointments", {
  id: uuid("id").primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  organisation: text("organisation").notNull().default(""),
  division: text("division").notNull(),
  consultationType: text("consultation_type").notNull(),
  preferredDate: text("preferred_date").notNull(),
  preferredSlot: text("preferred_slot").notNull(),
  timezone: text("timezone").notNull().default("Africa/Nairobi (EAT, UTC+3)"),
  format: text("format").notNull(),
  notes: text("notes").notNull().default(""),
  status: text("status").notNull().default("pending"),
});

export const cmsBlocks = pgTable("cms_blocks", {
  key: text("key").primaryKey(),
  section: text("section").notNull(),
  label: text("label").notNull(),
  content: text("content").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  updatedBy: text("updated_by").notNull().default(""),
});

export const marketplaceListings = pgTable("marketplace_listings", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  region: text("region").notNull(),
  model: text("model").notNull(),
  startupCapital: text("startup_capital").notNull(),
  blueprintPrice: text("blueprint_price").notNull(),
  stage: text("stage").notNull(),
  summary: text("summary").notNull(),
  opportunity: text("opportunity").notNull(),
  idealOperator: text("ideal_operator").notNull(),
  deliverables: jsonb("deliverables").$type<string[]>().notNull().default([]),
  isPrototype: boolean("is_prototype").notNull().default(true),
  published: boolean("published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(100),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const marketplaceRequests = pgTable("marketplace_requests", {
  id: uuid("id").primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  listingId: text("listing_id").notNull(),
  listingTitle: text("listing_title").notNull(),
  requestType: text("request_type").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  organisation: text("organisation").notNull().default(""),
  ndaAccepted: boolean("nda_accepted").notNull().default(false),
  notes: text("notes").notNull().default(""),
  status: text("status").notNull().default("pending_review"),
});
