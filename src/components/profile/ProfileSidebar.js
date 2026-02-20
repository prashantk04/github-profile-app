import React from "react";
import "./ProfileSidebar.css";
import { MOCK_ACHIEVEMENTS } from "../../data/mockData";

const LocationIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M11.536 3.464a5 5 0 010 7.072L8 14.07l-3.536-3.534a5 5 0 117.072-7.072v.001zm1.06 8.132a6.5 6.5 0 10-9.192 0l3.535 3.536a1.5 1.5 0 002.122 0l3.535-3.536zM8 9a2 2 0 100-4 2 2 0 000 4z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0114.25 14H1.75A1.75 1.75 0 010 12.25v-8.5C0 2.784.784 2 1.75 2zM1.5 12.251c0 .138.112.25.25.25h12.5a.25.25 0 00.25-.25V5.809L8.38 9.397a.75.75 0 01-.76 0L1.5 5.809v6.442zm13-8.181v-.32a.25.25 0 00-.25-.25H1.75a.25.25 0 00-.25.25v.32L8 7.88l6.5-3.81z" />
  </svg>
);

const LinkIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M7.775 3.275a.75.75 0 001.06 1.06l1.25-1.25a2 2 0 112.83 2.83l-2.5 2.5a2 2 0 01-2.83 0 .75.75 0 00-1.06 1.06 3.5 3.5 0 004.95 0l2.5-2.5a3.5 3.5 0 00-4.95-4.95l-1.25 1.25zm-4.69 9.64a2 2 0 010-2.83l2.5-2.5a2 2 0 012.83 0 .75.75 0 001.06-1.06 3.5 3.5 0 00-4.95 0l-2.5 2.5a3.5 3.5 0 004.95 4.95l1.25-1.25a.75.75 0 00-1.06-1.06l-1.25 1.25a2 2 0 01-2.83 0z" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0016 3.542a6.658 6.658 0 01-1.889.518 3.301 3.301 0 001.447-1.817 6.533 6.533 0 01-2.087.793A3.286 3.286 0 007.875 6.03a9.325 9.325 0 01-6.767-3.429 3.289 3.289 0 001.018 4.382A3.323 3.323 0 01.64 6.575v.045a3.288 3.288 0 002.632 3.218 3.203 3.203 0 01-.865.115 3.23 3.23 0 01-.614-.057 3.283 3.283 0 003.067 2.277A6.588 6.588 0 010 13.58a9.32 9.32 0 005.032 1.475" />
  </svg>
);

const PeopleIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2 5.5a3.5 3.5 0 115.898 2.549 5.508 5.508 0 013.034 4.084.75.75 0 11-1.482.235 4.001 4.001 0 00-7.9 0 .75.75 0 01-1.482-.236A5.507 5.507 0 013.102 8.05 3.493 3.493 0 012 5.5zM11 4a3.001 3.001 0 012.22 5.018 5.01 5.01 0 012.56 3.012.749.749 0 01-.885.954.752.752 0 01-.549-.514 3.507 3.507 0 00-2.522-2.372.75.75 0 01-.574-.73v-.352a.75.75 0 01.416-.672A1.5 1.5 0 0011 5.5.75.75 0 0111 4zm-5.5-.5a2 2 0 100 4 2 2 0 000-4z" />
  </svg>
);

const SmileyIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" width="14" height="14">
    <path d="M8 0a8 8 0 110 16A8 8 0 018 0zM1.5 8a6.5 6.5 0 1013 0 6.5 6.5 0 00-13 0zm4.879-2.773l1.875 1.478 1.875-1.478a.75.75 0 01.93 1.183l-2.25 1.77a.75.75 0 01-.93 0l-2.25-1.77a.75.75 0 11.93-1.183h-.18zm-.63 5.5C6.116 11.995 7.97 13 8 13s1.884-1.005 2.25-2.273a.75.75 0 111.45.368C11.19 12.938 9.76 14.5 8 14.5c-1.761 0-3.19-1.562-3.7-3.405a.75.75 0 011.45-.368z" />
  </svg>
);

const ProfileSidebar = ({ profile, loading, isOwnProfile = false }) => {
  if (loading) {
    return (
      <aside className="profile-sidebar">
        <div className="profile-sidebar__skeleton-circle" />
        <div className="profile-sidebar__skeleton-text" style={{ width: "60%" }} />
        <div className="profile-sidebar__skeleton-text" style={{ width: "40%" }} />
        <div className="profile-sidebar__skeleton-text" style={{ width: "80%", marginTop: 16 }} />
        <div className="profile-sidebar__skeleton-text" style={{ width: "70%" }} />
      </aside>
    );
  }

  if (!profile) return null;

  const achievements = MOCK_ACHIEVEMENTS; // mock achievements (GitHub API doesn't expose these publicly)

  return (
    <aside className="profile-sidebar">
      {/* ── Avatar row: on mobile the name-block sits beside the avatar ── */}
      <div className="profile-sidebar__avatar-wrapper">
        {/* Avatar circle */}
        <div className="profile-sidebar__avatar">
          {profile.avatar_url ? (
            <img src={profile.avatar_url} alt={profile.login} />
          ) : (
            <div className="profile-sidebar__avatar-placeholder">
              {profile.login?.[0]?.toUpperCase() || "U"}
            </div>
          )}
          {isOwnProfile && (
            <button className="profile-sidebar__emoji-btn" aria-label="Set emoji status">
              <SmileyIcon />
            </button>
          )}
        </div>

        {/* Name block — always rendered; on mobile it sits beside the avatar */}
        <div className="profile-sidebar__name-block">
          {profile.name && (
            <h1 className="profile-sidebar__name">{profile.name}</h1>
          )}
          <div className="profile-sidebar__username-row">
            <span className="profile-sidebar__username">{profile.login}</span>
            {/* Pronouns — mocked since GitHub API doesn't expose them publicly */}
            <span className="profile-sidebar__pronouns">he/him</span>
          </div>
        </div>
      </div>

      {/* Status badge (mocked) */}
      <div className="profile-sidebar__status">
        <span className="profile-sidebar__status-icon">🤖</span>
        <span>For the love of Development ⚡</span>
      </div>

      {/* Bio */}
      {profile.bio && (
        <p className="profile-sidebar__bio">{profile.bio}</p>
      )}

      {/* Meta info (shown before Follow button on mobile, matching screenshots) */}
      <div className="profile-sidebar__meta">
        {profile.location && (
          <div className="profile-sidebar__meta-item">
            <LocationIcon />
            <span>{profile.location}</span>
          </div>
        )}
        {profile.twitter_username && (
          <div className="profile-sidebar__meta-item">
            <TwitterIcon />
            <a
              href={`https://twitter.com/${profile.twitter_username}`}
              target="_blank"
              rel="noreferrer"
            >
              @{profile.twitter_username}
            </a>
          </div>
        )}
        {profile.blog && (
          <div className="profile-sidebar__meta-item">
            <LinkIcon />
            <a
              href={profile.blog.startsWith("http") ? profile.blog : `https://${profile.blog}`}
              target="_blank"
              rel="noreferrer"
            >
              {profile.blog}
            </a>
          </div>
        )}
        {profile.email && (
          <div className="profile-sidebar__meta-item">
            <MailIcon />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="profile-sidebar__stats">
        <PeopleIcon />
        <a href="#followers">{profile.followers?.toLocaleString() || 0} followers</a>
        <span className="profile-sidebar__stats-dot">·</span>
        <a href="#following">{profile.following?.toLocaleString() || 0} following</a>
      </div>

      {/* Follow / Edit buttons */}
      {isOwnProfile ? (
        <button className="profile-sidebar__edit-btn">Edit profile</button>
      ) : (
        <button className="profile-sidebar__follow-btn">Follow</button>
      )}

      {/* Achievements (always mocked — no public GitHub API for this) */}
      {achievements.length > 0 && (
        <div>
          <p className="profile-sidebar__section-title">Achievements</p>
          <div className="profile-sidebar__achievements">
            {achievements.map((ach, i) => (
              <div
                key={ach.id}
                className="profile-sidebar__achievement"
                title={ach.name}
              >
                <span>{ach.emoji}</span>
                {i === 1 && (
                  <span className="profile-sidebar__achievement-badge">x2</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Block or Report */}
      <a href="#block" className="profile-sidebar__block-link">
        Block or Report
      </a>

      {/* Organizations (mocked) */}
      <div>
        <p className="profile-sidebar__section-title">Organizations</p>
        <div className="profile-sidebar__organizations">
          <div className="profile-sidebar__org" title="UptimeAI">
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "14px",
                fontWeight: 700,
              }}
            >
              U
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ProfileSidebar;
