// src/services/githubService.js
// GitHub API integration service
// All API calls are centralized here for easy modification

const BASE_URL = "https://api.github.com";

// Optional: Add your GitHub token for higher rate limits
// const GITHUB_TOKEN = process.env.REACT_APP_GITHUB_TOKEN;
const GITHUB_TOKEN = null;

const headers = {
  Accept: "application/vnd.github.v3+json",
  ...(GITHUB_TOKEN ? { Authorization: `token ${GITHUB_TOKEN}` } : {}),
};

/**
 * Fetch user profile from GitHub REST API
 * Docs: https://docs.github.com/en/rest/reference/users#get-a-user
 * @param {string} username
 */
export const fetchUserProfile = async (username) => {
  const response = await fetch(`${BASE_URL}/users/${username}`, { headers });
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

/**
 * Fetch user's public repositories
 * @param {string} username
 */
export const fetchUserRepos = async (username) => {
  const response = await fetch(
    `${BASE_URL}/users/${username}/repos?sort=updated&per_page=30`,
    { headers }
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch repos: ${response.status}`);
  }
  return response.json();
};

/**
 * Fetch contribution graph data using GitHub GraphQL API
 * Note: GraphQL requires authentication. Without auth, this will use mock data.
 * To enable: set REACT_APP_GITHUB_TOKEN in your .env file
 * @param {string} username
 * @param {number} year  - The calendar year to fetch (e.g. 2024)
 */
export const fetchContributionGraph = async (username, year) => {
  if (!GITHUB_TOKEN) {
    console.warn(
      "No GitHub token provided. Contribution graph will use mock data. " +
        "Set REACT_APP_GITHUB_TOKEN in .env to fetch real data."
    );
    return null; // Will fall back to mock data
  }

  const from = `${year}-01-01T00:00:00Z`;
  const to   = `${year}-12-31T23:59:59Z`;

  const query = `
    query($username: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $username) {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      ...headers,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { username, from, to } }),
  });

  if (!response.ok) {
    throw new Error(`GraphQL request failed: ${response.status}`);
  }

  const data = await response.json();
  if (data.errors) {
    throw new Error(data.errors[0].message);
  }

  const calendar =
    data.data.user.contributionsCollection.contributionCalendar;

  // Transform to internal format
  const levelMap = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4,
  };

  return {
    totalContributions: calendar.totalContributions,
    weeks: calendar.weeks.map((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: levelMap[day.contributionLevel] ?? 0,
      }))
    ),
  };
};
