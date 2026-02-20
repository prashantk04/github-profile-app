// src/data/mockData.js
// NOTE: This file contains all mock data.
// To switch to real API data, replace the respective exports
// with API calls from src/services/githubService.js

export const MOCK_USERNAME = "shreeramk"; // Change to any GitHub username

export const MOCK_REPOSITORIES = [
  {
    id: 1,
    name: "airdrop",
    full_name: "shreeramk/airdrop",
    description: "Airdrop token distribution platform",
    private: false,
    html_url: "#",
    language: null,
    stargazers_count: 2,
    forks_count: 0,
    updated_at: "2024-11-20T10:00:00Z",
    topics: [],
  },
  {
    id: 2,
    name: "Instagram-Stories",
    full_name: "shreeramk/Instagram-Stories",
    description: "Instagram stories clone built with React",
    private: false,
    html_url: "#",
    language: "JavaScript",
    stargazers_count: 5,
    forks_count: 1,
    updated_at: "2024-10-15T10:00:00Z",
    topics: ["react", "javascript"],
  },
  {
    id: 3,
    name: "Employee-management-dashboard",
    full_name: "shreeramk/Employee-management-dashboard",
    description: "A comprehensive employee management system",
    private: false,
    html_url: "#",
    language: "JavaScript",
    stargazers_count: 8,
    forks_count: 2,
    updated_at: "2024-09-01T10:00:00Z",
    topics: ["javascript", "dashboard"],
  },
  {
    id: 4,
    name: "bookmark-manager",
    full_name: "shreeramk/bookmark-manager",
    description: "Browser bookmark management extension",
    private: false,
    html_url: "#",
    language: "TypeScript",
    stargazers_count: 3,
    forks_count: 0,
    updated_at: "2024-08-20T10:00:00Z",
    topics: ["typescript", "extension"],
  },
  {
    id: 5,
    name: "react-portfolio",
    full_name: "shreeramk/react-portfolio",
    description: "Personal portfolio built with React",
    private: false,
    html_url: "#",
    language: "JavaScript",
    stargazers_count: 12,
    forks_count: 3,
    updated_at: "2024-07-10T10:00:00Z",
    topics: ["react", "portfolio"],
  },
  {
    id: 6,
    name: "weather-app",
    full_name: "shreeramk/weather-app",
    description: "Real-time weather forecast application",
    private: false,
    html_url: "#",
    language: "JavaScript",
    stargazers_count: 6,
    forks_count: 1,
    updated_at: "2024-06-05T10:00:00Z",
    topics: ["javascript", "api"],
  },
  {
    id: 7,
    name: "task-tracker",
    full_name: "shreeramk/task-tracker",
    description: "Task management application with drag and drop",
    private: false,
    html_url: "#",
    language: "TypeScript",
    stargazers_count: 4,
    forks_count: 0,
    updated_at: "2024-05-01T10:00:00Z",
    topics: ["typescript", "react"],
  },
];

export const PINNED_REPOS = MOCK_REPOSITORIES.slice(0, 4);

export const MOCK_ACHIEVEMENTS = [
  { id: 1, name: "Arctic Code Vault", emoji: "🧊", color: "#58a6ff" },
  { id: 2, name: "Pull Shark", emoji: "🦈", color: "#3fb950" },
  { id: 3, name: "Starstruck", emoji: "⭐", color: "#e3b341" },
  { id: 4, name: "YOLO", emoji: "🎯", color: "#f78166" },
];

export const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Go: "#00ADD8",
  CSS: "#563d7c",
  HTML: "#e34c26",
  Rust: "#dea584",
  Java: "#b07219",
  null: "#8b949e",
};

/**
 * Generate deterministic-ish mock contribution data for a given calendar year.
 * Uses a seeded approach (based on year) so the same year always produces the
 * same pattern — meaning re-selecting a year shows consistent data.
 *
 * NOTE: Replace this with a real API call (fetchContributionGraph) to get live data.
 *
 * @param {number} year  - The calendar year to generate data for (e.g. 2024)
 * @returns {{ weeks: Array, totalContributions: number }}
 */
export function generateContributionsForYear(year) {
  const now = new Date();
  const yearStart = new Date(year, 0, 1);   // Jan 1 of the year
  const yearEnd   = new Date(year, 11, 31); // Dec 31 of the year
  // Don't render future dates
  const effectiveEnd = yearEnd < now ? yearEnd : now;

  // Seed a simple deterministic pseudo-random based on year so each year
  // looks different but is stable across re-renders.
  let seed = year * 9301 + 49297;
  const seededRand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  // Walk back to start of the week (Sunday) that contains Jan 1
  let current = new Date(yearStart);
  current.setDate(current.getDate() - current.getDay());

  const weeks = [];
  let totalContributions = 0;

  while (current <= yearEnd) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(current);
      date.setDate(date.getDate() + d);

      const isInYear    = date.getFullYear() === year;
      const isFuture    = date > effectiveEnd;
      const isWeekend   = d === 0 || d === 6;

      let count = 0;
      if (isInYear && !isFuture) {
        const r = seededRand();
        if (r > 0.55) count = Math.floor(seededRand() * 4) + 1;   // light
        if (r > 0.80) count = Math.floor(seededRand() * 8) + 4;   // medium
        if (r > 0.94) count = Math.floor(seededRand() * 6) + 8;   // heavy
        if (isWeekend && seededRand() > 0.35) count = 0;          // fewer on weekends
      }

      totalContributions += count;
      week.push({
        date: date.toISOString().split("T")[0],
        count,
        level: count === 0 ? 0 : count < 4 ? 1 : count < 8 ? 2 : count < 12 ? 3 : 4,
      });
    }
    weeks.push(week);
    current.setDate(current.getDate() + 7);
  }

  return { weeks, totalContributions };
}

/**
 * Generate deterministic mock activity stats for a given year.
 * Returns commit%, pr%, issue%, codeReview% and a list of activity items.
 * Seeded by year so same year = same data every time.
 *
 * NOTE: Replace with real API data when available.
 * @param {number} year
 * @param {number} totalContributions
 * @param {string} username
 */
const MONTHS_FULL_LOCAL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const MONTHS_SHORT      = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export function generateActivityForYear(year, totalContributions, username) {
  // Seeded RNG — same year always produces the same data
  let seed = year * 6271 + 31337;
  const rand = () => {
    seed = (seed * 6271 + 31337) % 233280;
    return seed / 233280;
  };

  if (totalContributions === 0) {
    return { commitPct: 0, prPct: 0, issuePct: 0, reviewPct: 0, total: 0, items: [] };
  }

  // ── Activity overview percentages (seeded, so stable per year) ─────────────
  const commitPct  = Math.round(55 + rand() * 35);           // 55–90%
  const prPct      = Math.round(rand() * (95 - commitPct));
  const issuePct   = Math.round(rand() * Math.max(0, 95 - commitPct - prPct));
  const reviewPct  = Math.max(0, 100 - commitPct - prPct - issuePct);

  // ── Org names pool — seeded selection so different years show different orgs ─
  const ORG_POOL = [
    "hngx-org", "open-source-org", "tech-community", "dev-collective",
    "hackathon-team", "campus-labs", "startup-inc", "code-guild",
  ];
  const numOrgs  = rand() > 0.5 ? 1 : 0;  // 50% chance of having an org contribution
  const orgName  = numOrgs > 0 ? ORG_POOL[Math.floor(rand() * ORG_POOL.length)] : null;

  // ── Repo pool (mix of own repos and org repos) ─────────────────────────────
  const OWN_REPOS  = ["portfolio", "blog", "api-server", "mobile-app", "cli-tool", "dashboard"];
  const ORG_REPOS  = ["Mentor--Me", "MovieBox", "shopify-dashboard-clone", "event-platform", "api-gateway"];

  // ── Contribution activity items ─────────────────────────────────────────────
  const numItems  = Math.min(3, Math.floor(rand() * 3) + 1);
  const items     = [];
  const monthNames = MONTHS_FULL_LOCAL;

  for (let i = 0; i < numItems; i++) {
    const isPrivate  = rand() > 0.55;
    const isOrgRepo  = !isPrivate && orgName && rand() > 0.4;
    const month      = Math.floor(rand() * 12);
    const day1       = Math.floor(rand() * 25) + 1;
    const day2       = Math.min(day1 + Math.floor(rand() * 14) + 1, 28);
    const count      = Math.floor(rand() * 80) + 1;

    const isCurrent  = year === new Date().getFullYear();
    const endDay     = isCurrent && month === new Date().getMonth() ? new Date().getDate() : day2;

    const repoName   = isPrivate
      ? null
      : isOrgRepo
        ? `${orgName}/${ORG_REPOS[Math.floor(rand() * ORG_REPOS.length)]}`
        : `${username}/${OWN_REPOS[Math.floor(rand() * OWN_REPOS.length)]}`;

    items.push({
      id: i,
      isPrivate,
      repoName,
      orgName: isOrgRepo ? orgName : null,
      count,
      month: monthNames[month],
      year,
      dateRange: `${MONTHS_SHORT[month]} ${day1} – ${MONTHS_SHORT[month]} ${endDay}`,
      label: isPrivate
        ? `${count} contribution${count !== 1 ? "s" : ""} in private repositories`
        : `${count} commit${count !== 1 ? "s" : ""} to ${repoName}`,
    });
  }

  return { commitPct, prPct, issuePct, reviewPct, total: totalContributions, items };
}
