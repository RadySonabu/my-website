import { describe, expect, it } from "vitest";
import seedData from "../data/ph-trends.json";
import { formatSpottedOn, formatUpdatedAtPht, parsePhTrends, phTrendsSchema, type PhTrend } from "./ph-trends";

describe("app/data/ph-trends.json", () => {
  it("passes the schema the scheduled task is checked against", () => {
    const result = phTrendsSchema.safeParse(seedData);
    expect(result.error?.issues ?? []).toEqual([]);
    expect(parsePhTrends(seedData)).not.toBeNull();
  });
});

function trend(overrides: Partial<PhTrend> = {}): PhTrend {
  return {
    id: "sample-trend",
    title: "Sample trend",
    category: "News",
    summary: "A short, original summary of what people are talking about.",
    sourceName: "Example News",
    sourceUrl: "https://example.com/story",
    spottedOn: "2026-12-07",
    ...overrides,
  };
}

function data(trends: PhTrend[]) {
  return { updatedAt: "2026-12-07T09:37:00+08:00", trends };
}

function rejects(overrides: Partial<PhTrend>) {
  expect(phTrendsSchema.safeParse(data([trend(overrides)])).success).toBe(false);
}

describe("parsePhTrends", () => {
  it("accepts a valid file", () => {
    const result = parsePhTrends(data([trend(), trend({ id: "second", isNew: true })]));
    expect(result?.trends).toHaveLength(2);
  });

  it("returns null for an empty list so the section hides", () => {
    expect(parsePhTrends(data([]))).toBeNull();
  });

  it("returns null for invalid data", () => {
    expect(parsePhTrends({ updatedAt: "x", trends: [] })).toBeNull();
    expect(parsePhTrends(null)).toBeNull();
  });

  it("rejects more than 12 trends", () => {
    const many = Array.from({ length: 13 }, (_, i) => trend({ id: `trend-${i}` }));
    expect(parsePhTrends(data(many))).toBeNull();
  });

  it("rejects duplicate ids", () => {
    expect(parsePhTrends(data([trend(), trend()]))).toBeNull();
  });

  it("rejects an updatedAt without the +08:00 offset", () => {
    expect(parsePhTrends({ ...data([trend()]), updatedAt: "2026-12-07T01:37:00Z" })).toBeNull();
  });
});

describe("phTrendsSchema field rules", () => {
  it("rejects an 81-character title", () => rejects({ title: "a".repeat(81) }));
  it("rejects a 281-character summary", () => rejects({ summary: "a".repeat(281) }));
  it("rejects an http link", () => rejects({ sourceUrl: "http://example.com" }));
  it("rejects a javascript link", () => rejects({ sourceUrl: "javascript:alert(1)" }));
  it("rejects HTML in text", () => rejects({ summary: "Hello <script>alert(1)</script>" }));
  it("rejects a markdown link in text", () => rejects({ title: "See [this](https://x.com)" }));
  it("rejects an unknown category", () =>
    rejects({ category: "Politics" as PhTrend["category"] }));
  it("rejects a malformed date", () => rejects({ spottedOn: "07/12/2026" }));
  it("rejects an impossible date", () => {
    rejects({ spottedOn: "2026-13-40" });
    rejects({ spottedOn: "2026-02-30" });
  });
  it("allows a plain less-than sign", () => {
    expect(phTrendsSchema.safeParse(data([trend({ summary: "Prices up < 5%" })])).success).toBe(
      true,
    );
  });
});

describe("formatUpdatedAtPht", () => {
  it("formats in Manila time regardless of input offset", () => {
    expect(formatUpdatedAtPht("2026-12-07T09:37:00+08:00")).toBe("Dec 7, 2026, 9:37 AM PHT");
    expect(formatUpdatedAtPht("2026-12-07T09:37:00Z")).toBe("Dec 7, 2026, 5:37 PM PHT");
  });
});

describe("formatSpottedOn", () => {
  it("formats a calendar date without shifting the day", () => {
    expect(formatSpottedOn("2026-12-02")).toBe("Dec 2, 2026");
  });
});
