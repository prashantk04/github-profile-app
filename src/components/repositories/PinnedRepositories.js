// src/components/repositories/PinnedRepositories.js
import React from "react";
import "./PinnedRepositories.css";
import { PINNED_REPOS, LANGUAGE_COLORS } from "../../data/mockData";

const RepoIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16">
    <path fill="currentColor" d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8z" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16">
    <path fill="currentColor" d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.751.751 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.873 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
  </svg>
);

const ForkIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16">
    <path fill="currentColor" d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75v-.878a2.25 2.25 0 111.5 0v.878a2.25 2.25 0 01-2.25 2.25h-1.5v2.128a2.251 2.251 0 11-1.5 0V8.5h-1.5A2.25 2.25 0 013 6.25v-.878a2.25 2.25 0 111.5 0zM5 3.25a.75.75 0 10-1.5 0 .75.75 0 001.5 0zm6.75.75a.75.75 0 100-1.5.75.75 0 000 1.5zm-3 8.75a.75.75 0 10-1.5 0 .75.75 0 001.5 0z" />
  </svg>
);

const PinnedRepositories = () => {
  // NOTE: Replace PINNED_REPOS with API data to switch to live data
  const repos = PINNED_REPOS;

  return (
    <section className="pinned-repos">
      <div className="pinned-repos__header">
        <h2 className="pinned-repos__title">Popular repositories</h2>
        <a href="#customize" className="pinned-repos__customize">
          Customize your pins
        </a>
      </div>

      <div className="pinned-repos__grid">
        {repos.map((repo) => (
          <div key={repo.id} className="pinned-repos__card">
            <div className="pinned-repos__card-header">
              <RepoIcon />
              <a href={repo.html_url} className="pinned-repos__card-name">
                {repo.name}
              </a>
              <span className="pinned-repos__card-visibility">Public</span>
            </div>

            {repo.description && (
              <p className="pinned-repos__card-desc">{repo.description}</p>
            )}

            <div className="pinned-repos__card-meta">
              {repo.language && (
                <span className="pinned-repos__card-lang">
                  <span
                    className="pinned-repos__lang-dot"
                    style={{
                      backgroundColor:
                        LANGUAGE_COLORS[repo.language] || LANGUAGE_COLORS[null],
                    }}
                  />
                  {repo.language}
                </span>
              )}

              {repo.stargazers_count > 0 && (
                <span className="pinned-repos__card-stat">
                  <StarIcon />
                  {repo.stargazers_count}
                </span>
              )}

              {repo.forks_count > 0 && (
                <span className="pinned-repos__card-stat">
                  <ForkIcon />
                  {repo.forks_count}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PinnedRepositories;
