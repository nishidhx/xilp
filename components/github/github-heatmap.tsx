"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/common/container";
import {
  buildHeatmapCalendar,
  ContributionDay,
  ContributionLevel,
  fetchGitHubContributions,
  formatActivityDate,
  GitHubContributionsData,
} from "@/lib/github";
import cn from "@/utils/clsx";

const BLOCK_SIZE = 10;
const BLOCK_GAP = 2.5;
const BLOCK_STEP = BLOCK_SIZE + BLOCK_GAP;
const TOP_OFFSET = 20;
const SVG_HEIGHT = TOP_OFFSET + 6 * BLOCK_STEP + BLOCK_SIZE; // 105
const SKELETON_WEEKS = 53;

const LEVEL_CLASSES: Record<ContributionLevel, string> = {
  0: "fill-[#18181b] light:fill-[#f4f4f5]",
  1: "fill-[#3f3f46] light:fill-[#d4d4d8]",
  2: "fill-[#71717a] light:fill-[#a1a1aa]",
  3: "fill-[#a1a1aa] light:fill-[#52525b]",
  4: "fill-[#e4e4e7] light:fill-[#18181b]",
};

const LEVELS: ContributionLevel[] = [0, 1, 2, 3, 4];

interface TooltipState {
  day: ContributionDay;
  x: number;
  y: number;
}

interface GithubHeatmapProps {
  username?: string;
  year?: string | number;
  initialData?: GitHubContributionsData | null;
  className?: string;
}

export const GithubHeatmap = ({
  username = "nishidhx",
  year = "last",
  initialData = null,
  className,
}: GithubHeatmapProps) => {
  const [data, setData] = useState<GitHubContributionsData | null>(initialData);
  const [loading, setLoading] = useState<boolean>(!initialData);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const articleRef = useRef<HTMLElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadContributions() {
      const fresh = await fetchGitHubContributions(username, year, controller.signal);
      if (controller.signal.aborted) return;

      if (fresh) {
        setData(fresh);
      }
      setLoading(false);
    }

    loadContributions();

    return () => {
      controller.abort();
    };
  }, [username, year]);

  const { weeks, monthLabels } = useMemo(() => {
    if (!data?.contributions?.length) {
      return { weeks: [], monthLabels: [] };
    }
    return buildHeatmapCalendar(data.contributions);
  }, [data]);

  // Scroll the calendar to the latest week on narrow viewports so recent activity is visible.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || weeks.length === 0) return;
    if (el.scrollWidth > el.clientWidth) {
      el.scrollLeft = el.scrollWidth;
    }
  }, [weeks.length]);

  const totalActivities = useMemo(() => {
    if (!data) return 0;
    const key = String(year);
    if (typeof data.total?.[key] === "number") {
      return data.total[key];
    }
    return data.contributions.reduce((sum, day) => sum + day.count, 0);
  }, [data, year]);

  const svgWidth = Math.max(
    (weeks.length || SKELETON_WEEKS) * BLOCK_STEP - BLOCK_GAP,
    BLOCK_SIZE,
  );

  const showTooltipForTarget = (target: SVGRectElement, day: ContributionDay) => {
    const articleEl = articleRef.current;
    if (!articleEl) return;

    const targetRect = target.getBoundingClientRect();
    const articleRect = articleEl.getBoundingClientRect();

    const rawX = targetRect.left - articleRect.left + targetRect.width / 2;
    const clampedX = Math.min(Math.max(rawX, 88), Math.max(88, articleRect.width - 88));
    const y = targetRect.top - articleRect.top;

    setTooltip({ day, x: clampedX, y });
  };

  return (
    <Container className={cn("flex flex-col sm:items-start mt-10 max-w-2xl space-y-2", className)}>
      <div className="w-full flex items-baseline justify-between gap-2 animate-in-up">
        <h1 className="text-lg light:text-black sm:text-xl font-bold">
          GitHub Contributions
        </h1>
        <Link
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-secondary hover:text-foreground light:hover:text-black transition-colors"
        >
          @{username}
        </Link>
      </div>

      {loading && !data ? (
        <article
          className="react-activity-calendar w-full max-w-full flex flex-col gap-2 text-xs text-secondary animate-in-up"
          aria-busy="true"
          aria-label="Loading GitHub activity calendar"
        >
          <div className="react-activity-calendar__scroll-container max-w-full overflow-x-auto overflow-y-hidden pt-[2px] no-scrollbar">
            <svg
              width={svgWidth}
              height={SVG_HEIGHT}
              viewBox={`0 0 ${svgWidth} ${SVG_HEIGHT}`}
              className="react-activity-calendar__calendar block overflow-visible sm:w-full sm:h-auto"
            >
              {Array.from({ length: SKELETON_WEEKS }).map((_, weekIdx) => (
                <g key={weekIdx} transform={`translate(${weekIdx * BLOCK_STEP}, 0)`}>
                  {Array.from({ length: 7 }).map((__, dayIdx) => (
                    <rect
                      key={dayIdx}
                      x={0}
                      y={TOP_OFFSET + dayIdx * BLOCK_STEP}
                      width={BLOCK_SIZE}
                      height={BLOCK_SIZE}
                      rx={2}
                      ry={2}
                      className="fill-[#18181b] light:fill-[#f4f4f5] stroke-[rgba(255,255,255,0.04)] light:stroke-[rgba(0,0,0,0.06)] animate-pulse"
                    />
                  ))}
                </g>
              ))}
            </svg>
          </div>
          <footer className="react-activity-calendar__footer flex flex-wrap items-center gap-x-4 gap-y-1 whitespace-nowrap">
            <div className="react-activity-calendar__count h-4 w-40 rounded bg-white/5 light:bg-black/5 animate-pulse" />
            <div className="react-activity-calendar__legend-colors ml-auto flex items-center gap-[3px]">
              <span className="mr-[0.4em]">Less</span>
              {LEVELS.map((level) => (
                <svg key={level} width={BLOCK_SIZE} height={BLOCK_SIZE} aria-hidden="true">
                  <rect
                    width={BLOCK_SIZE}
                    height={BLOCK_SIZE}
                    rx={2}
                    ry={2}
                    className={cn(
                      LEVEL_CLASSES[level],
                      "stroke-[rgba(255,255,255,0.04)] light:stroke-[rgba(0,0,0,0.06)]",
                    )}
                  />
                </svg>
              ))}
              <span className="ml-[0.4em]">More</span>
            </div>
          </footer>
        </article>
      ) : weeks.length === 0 ? (
        <div className="w-full rounded-lg border border-slate-500/10 bg-slate-50/5 px-4 py-5 text-sm text-secondary animate-in-up">
          Unable to load GitHub activity right now.{" "}
          <Link
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground light:hover:text-black"
          >
            View @{username} on GitHub
          </Link>
          .
        </div>
      ) : (
        <article
          ref={articleRef}
          className="react-activity-calendar relative w-full max-w-full flex flex-col gap-2 text-xs text-secondary light:text-zinc-600 animate-in-up"
          style={{ animationDelay: "0.05s" }}
          onMouseLeave={() => setTooltip(null)}
        >
          {tooltip && (
            <div
              role="tooltip"
              style={{
                left: tooltip.x,
                top: tooltip.y - 8,
              }}
              className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md bg-foreground px-2.5 py-1 text-[11px] font-medium text-background shadow-md light:bg-zinc-900 light:text-white"
            >
              {tooltip.day.count === 0 ? "No" : tooltip.day.count}{" "}
              {tooltip.day.count === 1 ? "activity" : "activities"} on{" "}
              {formatActivityDate(tooltip.day.date)}
            </div>
          )}

          <div
            ref={scrollRef}
            className="react-activity-calendar__scroll-container max-w-full overflow-x-auto overflow-y-hidden pt-[2px] no-scrollbar"
          >
            <svg
              width={svgWidth}
              height={SVG_HEIGHT}
              viewBox={`0 0 ${svgWidth} ${SVG_HEIGHT}`}
              className="react-activity-calendar__calendar block overflow-visible select-none sm:w-full sm:h-auto"
              role="img"
              aria-label={`GitHub contribution heatmap for ${username}`}
            >
              <g className="react-activity-calendar__legend-month">
                {monthLabels.map((month) => (
                  <text
                    key={`${month.label}-${month.weekIndex}`}
                    x={month.weekIndex * BLOCK_STEP}
                    y={0}
                    dominantBaseline="hanging"
                    fill="currentColor"
                  >
                    {month.label}
                  </text>
                ))}
              </g>

              {weeks.map((week, weekIndex) => (
                <g key={weekIndex} transform={`translate(${weekIndex * BLOCK_STEP}, 0)`}>
                  {week.map((day) => (
                    <rect
                      key={day.date}
                      x={0}
                      y={TOP_OFFSET + day.dayOfWeek * BLOCK_STEP}
                      width={BLOCK_SIZE}
                      height={BLOCK_SIZE}
                      rx={2}
                      ry={2}
                      data-date={day.date}
                      data-level={day.level}
                      tabIndex={0}
                      aria-label={`${day.count} ${day.count === 1 ? "activity" : "activities"} on ${formatActivityDate(day.date)}`}
                      className={cn(
                        LEVEL_CLASSES[day.level],
                        "stroke-[rgba(255,255,255,0.04)] light:stroke-[rgba(0,0,0,0.06)] cursor-pointer hover:opacity-80 transition-opacity duration-300 outline-none focus:outline-none",
                      )}
                      onMouseEnter={(e) => showTooltipForTarget(e.currentTarget, day)}
                      onFocus={(e) => showTooltipForTarget(e.currentTarget, day)}
                      onBlur={() => setTooltip(null)}
                    />
                  ))}
                </g>
              ))}
            </svg>
          </div>

          <footer className="react-activity-calendar__footer flex flex-wrap items-center gap-x-4 gap-y-1 whitespace-nowrap">
            <div className="react-activity-calendar__count">
              {totalActivities} activities in {year === "last" ? "the last year" : year}
            </div>
            <div className="react-activity-calendar__legend-colors ml-auto flex items-center gap-[3px]">
              <span className="mr-[0.4em]">Less</span>
              {LEVELS.map((level) => (
                <svg key={level} width={BLOCK_SIZE} height={BLOCK_SIZE} aria-hidden="true">
                  <rect
                    width={BLOCK_SIZE}
                    height={BLOCK_SIZE}
                    rx={2}
                    ry={2}
                    className={cn(
                      LEVEL_CLASSES[level],
                      "stroke-[rgba(255,255,255,0.04)] light:stroke-[rgba(0,0,0,0.06)]",
                    )}
                  />
                </svg>
              ))}
              <span className="ml-[0.4em]">More</span>
            </div>
          </footer>
        </article>
      )}
    </Container>
  );
};
