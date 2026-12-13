import { ArrowDown, TrendingUp } from "lucide-react";
import type { PhTrendsData } from "../lib/ph-trends";

const HERO_TREND_COUNT = 3;

interface HeroTrendsProps {
  data: PhTrendsData;
}

export default function HeroTrends({ data }: HeroTrendsProps) {
  const trends = data.trends.slice(0, HERO_TREND_COUNT);

  return (
    <div className="mt-8 w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left backdrop-blur">
      <div className="flex items-center justify-between gap-2">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--hero-cream)]">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
          Trending in PH
        </p>
        <a
          href="#trends"
          className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-foreground"
        >
          See all
          <ArrowDown className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
      <ul className="mt-3 space-y-2">
        {trends.map((trend) => (
          <li key={trend.id} className="flex items-start gap-2 text-sm">
            <span className="mt-0.5 shrink-0 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-muted">
              {trend.category}
            </span>
            <span className="text-foreground/90">{trend.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
