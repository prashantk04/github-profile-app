import React, { useState } from "react";
import "./RepositoriesTab.css";
import { MOCK_REPOSITORIES, LANGUAGE_COLORS } from "../../data/mockData";

const StarIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16">
    <path fill="currentColor" d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.751.751 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.873 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
  </svg>
);

const ForkIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16">
    <path fill="currentColor" d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75v-.878a2.25 2.25 0 111.5 0v.878a2.25 2.25 0 01-2.25 2.25h-1.5v2.128a2.251 2.251 0 11-1.5 0V8.5h-1.5A2.25 2.25 0 013 6.25v-.878a2.25 2.25 0 111.5 0z" />
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16">
    <path fill="currentColor" d="M10.68 11.74a6 6 0 01-7.922-8.982 6 6 0 018.982 7.922l3.04 3.04a.749.749 0 01-.326 1.275.749.749 0 01-.734-.215ZM11.5 7a4.499 4.499 0 11-8.997 0A4.499 4.499 0 0111.5 7Z" />
  </svg>
);

const timeAgo = (dateStr) => {
  const date = new Date(dateStr);
  const diff = Date.now() - date;
  const days = Math.floor(diff / 86400000);
  const months = Math.floor(days / 30);
  if (months > 0) return `Updated ${months} month${months > 1 ? "s" : ""} ago`;
  if (days > 0) return `Updated ${days} day${days > 1 ? "s" : ""} ago`;
  return "Updated today";
};

const RepositoriesTab = () => {
  // NOTE: MOCK_REPOSITORIES to bve replaced with API data (fetchUserRepos) to use real data
  const [search, setSearch] = useState("");
  const [langFilter, setLangFilter] = useState("all");

  const languages = ["all", ...new Set(MOCK_REPOSITORIES.map((r) => r.language).filter(Boolean))];

  const filtered = MOCK_REPOSITORIES.filter((repo) => {
    const matchSearch = repo.name.toLowerCase().includes(search.toLowerCase());
    const matchLang = langFilter === "all" || repo.language === langFilter;
    return matchSearch && matchLang;
  });

  return (
    <div className="repos-tab">
      <div className="repos-tab__filters">
        <div className="repos-tab__search">
          <SearchIcon />
          <input
            type="text"
            placeholder="Find a repository..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="repos-tab__filter-group">
          <select
            className="repos-tab__select"
            value={langFilter}
            onChange={(e) => setLangFilter(e.target.value)}
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang === "all" ? "Language" : lang}
              </option>
            ))}
          </select>

          <select className="repos-tab__select">
            <option>Sort: Last updated</option>
            <option>Sort: Name</option>
            <option>Sort: Stars</option>
          </select>
        </div>
      </div>

      <div className="repos-tab__count">
        {filtered.length} {filtered.length === 1 ? "result" : "results"}
      </div>

      <ul className="repos-tab__list">
        {filtered.map((repo) => (
          <li key={repo.id} className="repos-tab__item">
            <div className="repos-tab__item-header">
              <a href={repo.html_url} className="repos-tab__item-name">
                {repo.name}
              </a>
              <span className="repos-tab__item-visibility">Public</span>
            </div>
            {repo.description && (
              <p className="repos-tab__item-desc">{repo.description}</p>
            )}
            <div className="repos-tab__item-meta">
              {repo.language && (
                <span className="repos-tab__item-lang">
                  <span
                    className="repos-tab__lang-dot"
                    style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || "#8b949e" }}
                  />
                  {repo.language}
                </span>
              )}
              {repo.stargazers_count > 0 && (
                <span className="repos-tab__item-stat">
                  <StarIcon />
                  {repo.stargazers_count}
                </span>
              )}
              {repo.forks_count > 0 && (
                <span className="repos-tab__item-stat">
                  <ForkIcon />
                  {repo.forks_count}
                </span>
              )}
              <span className="repos-tab__item-updated">{timeAgo(repo.updated_at)}</span>
            </div>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <div className="repos-tab__empty">
          <p>No repositories match your search.</p>
        </div>
      )}
    </div>
  );
};

export default RepositoriesTab;
