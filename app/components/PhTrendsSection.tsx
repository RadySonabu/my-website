import { ExternalLink } from "lucide-react";
import { formatSpottedOn, formatUpdatedAtPht, type PhTrendsData } from "../lib/ph-trends";

interface PhTrendsSectionProps {
  data: PhTrendsData;
}

export default function PhTrendsSection({ data }: PhTrendsSectionProps) {
  return (
    <div>
      <p className="text-center text-sm text-muted">
        Last updated{" "}
        <time dateTime={data.updatedAt}>{formatUpdatedAtPht(data.updatedAt)}</time>
      </p>
      <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.trends.map((trend) => (
          <li
            key={trend.id}
            className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-left backdrop-blur"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-muted">
                {trend.category}
              </span>
              {trend.isNew ? (
                <span className="rounded-full bg-[var(--hero-cream)] px-3 py-1 text-xs font-semibold text-background">
                  New
                </span>
              ) : null}
            </div>
            <h3 className="mt-4 text-lg font-semibold tracking-tight">{trend.title}</h3>
            <p className="mt-2 flex-1 text-sm text-muted">{trend.summary}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
              <a
                href={trend.sourceUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-1 font-medium text-foreground/80 transition-colors hover:text-foreground"
              >
                {trend.sourceName}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <time dateTime={trend.spottedOn}>{formatSpottedOn(trend.spottedOn)}</time>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
