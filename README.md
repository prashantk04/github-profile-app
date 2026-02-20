# GitHub Profile Page — UptimeAI UI Assignment

A pixel-accurate GitHub profile page built with **React** (no Vite), using mock data with live GitHub API integration for the user profile and contribution heatmap.

---

## Folder Structure

```
github-profile-app/
├── public/
│   └── index.html                  # HTML entry point
├── src/
│   ├── index.js                    # React root render
│   ├── App.js                      # Root component, layout, tab routing
│   ├── App.css                     # Main layout styles (responsive grid)
│   │
│   ├── styles/
│   │   └── global.css              # CSS variables (GitHub dark theme), resets
│   │
│   ├── data/
│   │   └── mockData.js             # ⭐ All mock data lives here
│   │                               #    Replace exports with API calls to go live
│   │
│   ├── services/
│   │   └── githubService.js        # ⭐ All API calls (REST + GraphQL)
│   │                               #    fetchUserProfile, fetchUserRepos,
│   │                               #    fetchContributionGraph
│   │
│   ├── hooks/
│   │   ├── useGithubProfile.js     # Fetches user profile via REST API
│   │   └── useContributions.js     # Fetches contribution graph (GraphQL/mock)
│   │
│   └── components/
│       ├── layout/
│       │   ├── Navbar.js           # Top navigation bar (responsive)
│       │   └── Navbar.css
│       │
│       ├── profile/
│       │   ├── ProfileSidebar.js   # Left sidebar: avatar, bio, stats, achievements
│       │   └── ProfileSidebar.css
│       │
│       ├── tabs/
│       │   ├── ProfileTabs.js      # Tab navigation (Overview/Repos/Projects/Packages/Stars)
│       │   ├── ProfileTabs.css
│       │   └── EmptyTab.js         # Placeholder for Projects, Packages, Stars tabs
│       │
│       ├── repositories/
│       │   ├── PinnedRepositories.js   # Overview tab: pinned/popular repos grid
│       │   ├── PinnedRepositories.css
│       │   ├── RepositoriesTab.js      # Repositories tab: searchable, filterable list
│       │   └── RepositoriesTab.css
│       │
│       └── contributions/
│           ├── ContributionGraph.js    # ⭐ ECharts heatmap + activity section
│           └── ContributionGraph.css
│
├── .env.example                    # Copy to .env and add your GitHub token
├── package.json
└── README.md
```

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. (Optional) Set up GitHub token
The profile info is fetched live via the GitHub REST API (no auth needed).
The contribution heatmap requires a GitHub token for the GraphQL API — **without it, realistic mock data is used automatically**.

```bash
cp .env.example .env
# Edit .env and add your token from https://github.com/settings/tokens
```

### 3. Run the app
```bash
npm start
```

---

## API Integration

### Step 3 Requirements (as per assignment)

| Feature | API | Status |
|---|---|---|
| User profile (name, bio, followers, etc.) | `GET /users/{username}` — GitHub REST API | ✅ **Live** |
| Contribution heatmap | GitHub GraphQL API (`contributionCalendar`) | ✅ **Live** (requires token) / mock fallback |
| Repositories list | `GET /users/{username}/repos` — GitHub REST API | Mock (easy to swap) |
| Pinned repos | GitHub GraphQL API | Mock (no public REST endpoint) |
| Achievements | No public API | Always mock |

### Switching mock data to real data

Every piece of mock data is clearly labeled with a `// NOTE:` comment. Here's the pattern:

```js
// In a component:
// NOTE: Replace MOCK_REPOSITORIES with API data to switch to live data
const repos = MOCK_REPOSITORIES;

// Switch to:
const { data: repos } = useGithubRepos(username);
```

All API calls are centralized in `src/services/githubService.js`.

---

## Features

- ✅ Responsive layout matching GitHub's breakpoints (mobile, tablet, desktop)
- ✅ Dark theme using GitHub's exact CSS variables
- ✅ Live profile data from `https://api.github.com/users/{username}`
- ✅ ECharts contribution heatmap with tooltips and legend
- ✅ Working tabs (Overview, Repositories, Projects, Packages, Stars)
- ✅ Repositories tab with search and language filter
- ✅ Pinned repositories grid (2-column desktop, 1-column mobile)
- ✅ Profile sidebar: avatar, bio, followers, location, social links, achievements
- ✅ Skeleton loading states
- ✅ Mock data clearly separated and easy to replace with API calls

---

## Tech Stack

- **React 18** (Create React App — no Vite)
- **ECharts + echarts-for-react** — contribution heatmap
- **axios** — available for API calls
- **CSS Modules approach** — one `.css` file per component
- **GitHub REST API** — user profile
- **GitHub GraphQL API** — contribution data (with token)
