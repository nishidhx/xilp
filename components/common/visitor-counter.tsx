"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/[ui]/tooltip";
import { trackPortfolioVisit } from "@/lib/visits";
import cn from "@/utils/clsx";

interface VisitorCounterProps {
  className?: string;
}

export const VisitorCounter = ({ className }: VisitorCounterProps) => {
  const [visits, setVisits] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    trackPortfolioVisit().then((count) => {
      if (!active) return;
      if (count === null) {
        setFailed(true);
      } else {
        setVisits(count);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  if (failed) {
    return null;
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border border-slate-500/15 bg-slate-50/5 px-2.5 py-1 text-xs text-secondary light:border-slate-300/60 light:bg-slate-100/80 light:text-zinc-700",
            className,
          )}
          aria-label={visits !== null ? `${visits.toLocaleString("en-US")} portfolio visits` : "Loading portfolio visits"}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-green-400/80 animate-pulse" aria-hidden="true" />
          <Eye className="size-3.5 shrink-0" aria-hidden="true" />
          {visits === null ? (
            <span className="inline-block h-3 w-12 rounded bg-white/10 light:bg-black/10 animate-pulse" />
          ) : (
            <span className="tabular-nums font-medium">
              {visits.toLocaleString("en-US")} {visits === 1 ? "visit" : "visits"}
            </span>
          )}
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p>Total portfolio visits</p>
      </TooltipContent>
    </Tooltip>
  );
};
