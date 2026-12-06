import { z } from "zod";

export const PH_TREND_CATEGORIES = [
  "Social media",
  "News",
  "Entertainment",
  "Sports",
  "Tech",
  "Music",
  "Lifestyle",
] as const;

export const MAX_PH_TRENDS = 12;

// The scheduled task writes this file unattended, so anything that could
// render as markup or a link is rejected rather than escaped later.
const HTML_TAG = /<[a-zA-Z/!]/;
const MARKDOWN_LINK = /\]\(/;

function plainText(max: number) {
  return z
    .string()
    .trim()
    .min(1)
    .max(max)
    .refine((value) => !HTML_TAG.test(value), "Must not contain HTML")
    .refine((value) => !MARKDOWN_LINK.test(value), "Must not contain markdown links");
}

function isHttpsUrl(value: string): boolean {
  if (!value.startsWith("https://")) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function isRealDate(value: string): boolean {
  return !Number.isNaN(new Date(value).getTime());
}

// Date parsing rolls 2026-02-30 over to March, so round-trip to catch it.
function isRealCalendarDate(value: string): boolean {
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

const phTrendSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Must be a kebab-case slug").max(80),
  title: plainText(80),
  category: z.enum(PH_TREND_CATEGORIES),
  summary: plainText(280),
  sourceName: plainText(60),
  sourceUrl: z.string().refine(isHttpsUrl, "Must be an https:// URL"),
  spottedOn: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Must be YYYY-MM-DD")
    .refine(isRealCalendarDate, "Must be a real date"),
  isNew: z.boolean().optional(),
});

export const phTrendsSchema = z.object({
  updatedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?\+08:00$/, "Must be ISO 8601 with +08:00")
    .refine(isRealDate, "Must be a real date and time"),
  trends: z
    .array(phTrendSchema)
    .max(MAX_PH_TRENDS)
    .refine(
      (trends) => new Set(trends.map((trend) => trend.id)).size === trends.length,
      "Trend ids must be unique",
    ),
});

export type PhTrendCategory = (typeof PH_TREND_CATEGORIES)[number];
export type PhTrend = z.infer<typeof phTrendSchema>;
export type PhTrendsData = z.infer<typeof phTrendsSchema>;

/** Returns null when the data is invalid or has no trends, which hides the section. */
export function parsePhTrends(raw: unknown): PhTrendsData | null {
  const result = phTrendsSchema.safeParse(raw);
  if (!result.success || result.data.trends.length === 0) return null;
  return result.data;
}

// Built from parts because Intl's AM/PM spacing differs across ICU versions.
export function formatUpdatedAtPht(iso: string): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(new Date(iso));
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${get("month")} ${get("day")}, ${get("year")}, ${get("hour")}:${get("minute")} ${get("dayPeriod").toUpperCase()} PHT`;
}

export function formatSpottedOn(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00Z`));
}
