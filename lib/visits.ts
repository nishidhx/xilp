const COUNTER_API_BASE = "https://abacus.jasoncameron.dev";
const COUNTER_NAMESPACE = "xnishidh.in";
const COUNTER_KEY = "visits";
const SESSION_FLAG_KEY = "xilp_visit_counted";

let inFlightRequest: Promise<number | null> | null = null;

function hasCountedInSession(): boolean {
  try {
    return typeof window !== "undefined" && window.sessionStorage.getItem(SESSION_FLAG_KEY) === "1";
  } catch {
    return false;
  }
}

function markCountedInSession(): void {
  try {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(SESSION_FLAG_KEY, "1");
    }
  } catch {
    // Ignore storage errors in restricted browser contexts.
  }
}

async function requestCounter(action: "hit" | "get"): Promise<number | null> {
  try {
    const response = await fetch(
      `${COUNTER_API_BASE}/${action}/${encodeURIComponent(COUNTER_NAMESPACE)}/${encodeURIComponent(COUNTER_KEY)}`,
      {
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as { value?: unknown };
    if (typeof data?.value !== "number" || !Number.isFinite(data.value)) {
      return null;
    }

    return data.value;
  } catch {
    return null;
  }
}

/**
 * Increment the portfolio visit counter once per browser session and return the latest total.
 * Deduplicates concurrent mounts (e.g. React StrictMode) within the same runtime.
 */
export async function trackPortfolioVisit(): Promise<number | null> {
  if (inFlightRequest) {
    return inFlightRequest;
  }

  inFlightRequest = (async () => {
    const alreadyCounted = hasCountedInSession();
    const count = await requestCounter(alreadyCounted ? "get" : "hit");
    if (count !== null && !alreadyCounted) {
      markCountedInSession();
    }
    return count;
  })().finally(() => {
    inFlightRequest = null;
  });

  return inFlightRequest;
}
