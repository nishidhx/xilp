export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface GitHubContributionsData {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

export interface HeatmapCell extends ContributionDay {
  dayOfWeek: number;
}

export interface MonthLabel {
  label: string;
  weekIndex: number;
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const CONTRIBUTIONS_API_BASE = "https://github-contributions-api.jogruber.de/v4";

function clampLevel(level: unknown): ContributionLevel {
  if (typeof level !== "number" || Number.isNaN(level)) return 0;
  if (level <= 0) return 0;
  if (level >= 4) return 4;
  return Math.round(level) as ContributionLevel;
}

/**
 * Fetch public GitHub contribution calendar data for a username.
 */
export async function fetchGitHubContributions(
  username: string,
  year: string | number = "last",
  signal?: AbortSignal,
): Promise<GitHubContributionsData | null> {
  const url = `${CONTRIBUTIONS_API_BASE}/${encodeURIComponent(username)}?y=${encodeURIComponent(String(year))}`;

  try {
    const response = await fetch(url, {
      signal,
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as Partial<GitHubContributionsData>;
    if (!Array.isArray(payload.contributions) || payload.contributions.length === 0) {
      return null;
    }

    const contributions: ContributionDay[] = payload.contributions
      .filter(
        (item): item is ContributionDay =>
          Boolean(item) && typeof item.date === "string" && typeof item.count === "number",
      )
      .map((item) => ({
        date: item.date,
        count: Math.max(0, item.count),
        level: clampLevel(item.level),
      }));

    if (contributions.length === 0) {
      return null;
    }

    return {
      total: payload.total && typeof payload.total === "object" ? payload.total : {},
      contributions,
    };
  } catch {
    return null;
  }
}

/**
 * Group flat daily contributions into Sunday-aligned week columns and compute month labels.
 */
export function buildHeatmapCalendar(contributions: ContributionDay[]): {
  weeks: HeatmapCell[][];
  monthLabels: MonthLabel[];
} {
  if (contributions.length === 0) {
    return { weeks: [], monthLabels: [] };
  }

  const weeks: HeatmapCell[][] = [];
  let currentWeek: HeatmapCell[] = [];

  for (const day of contributions) {
    const dayOfWeek = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (dayOfWeek === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push({ ...day, dayOfWeek });
  }

  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  const rawChanges: { month: number; weekIndex: number }[] = [];
  let prevMonth: number | null = null;

  weeks.forEach((week, weekIndex) => {
    const firstDay = week[0];
    if (!firstDay) return;
    const month = new Date(`${firstDay.date}T00:00:00Z`).getUTCMonth();
    if (month !== prevMonth) {
      rawChanges.push({ month, weekIndex });
      prevMonth = month;
    }
  });

  const minWeeksBetweenLabels = 3;
  const monthLabels: MonthLabel[] = rawChanges
    .filter((change, index) => {
      if (weeks.length - change.weekIndex < minWeeksBetweenLabels) {
        return false;
      }
      const nextChange = rawChanges[index + 1];
      if (index === 0 && nextChange && nextChange.weekIndex - change.weekIndex < minWeeksBetweenLabels) {
        return false;
      }
      return true;
    })
    .map((change) => ({
      label: MONTH_NAMES[change.month],
      weekIndex: change.weekIndex,
    }));

  return { weeks, monthLabels };
}

export function formatActivityDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
