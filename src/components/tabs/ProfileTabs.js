// src/components/tabs/ProfileTabs.js
import React, { useState, useRef, useEffect } from "react";
import "./ProfileTabs.css";

// ── Icons ─────────────────────────────────────────────────────────────────────
const IC = (props) => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor" {...props} />
);
const IcoOverview  = () => <IC><path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0114.25 16H1.75A1.75 1.75 0 010 14.25V1.75zm1.75-.25a.25.25 0 00-.25.25v12.5c0 .138.112.25.25.25h12.5a.25.25 0 00.25-.25V1.75a.25.25 0 00-.25-.25H1.75z"/></IC>;
const IcoRepo      = () => <IC><path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8z"/></IC>;
const IcoProject   = () => <IC><path d="M1.75 0A1.75 1.75 0 000 1.75v12.5C0 15.216.784 16 1.75 16h12.5A1.75 1.75 0 0016 14.25V1.75A1.75 1.75 0 0014.25 0H1.75zM1.5 1.75a.25.25 0 01.25-.25h12.5a.25.25 0 01.25.25v12.5a.25.25 0 01-.25.25H1.75a.25.25 0 01-.25-.25V1.75z"/></IC>;
const IcoPackage   = () => <IC><path d="M8.878.392a1.75 1.75 0 00-1.756 0l-5.25 3.045A1.75 1.75 0 001 4.951v6.098c0 .624.332 1.2.872 1.514l5.25 3.045a1.75 1.75 0 001.756 0l5.25-3.045c.54-.313.872-.89.872-1.514V4.951a1.75 1.75 0 00-.872-1.514L8.878.392zM7.875 1.69a.25.25 0 01.25 0l4.63 2.685L8 7.133 3.245 4.375 7.875 1.69zM2.5 5.677v5.372c0 .09.047.171.125.216l4.625 2.68V8.432L2.5 5.677zm6.25 8.268l4.625-2.68a.25.25 0 00.125-.216V5.677L8.75 8.432v5.513z"/></IC>;
const IcoStar      = () => <IC><path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.751.751 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.873 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z"/></IC>;
const IcoChevron   = () => <IC width={10} height={10}><path d="M4.427 7.427l3.396 3.396a.25.25 0 00.354 0l3.396-3.396A.25.25 0 0011.396 7H4.604a.25.25 0 00-.177.427z"/></IC>;

// Tabs definition
// hideBelow: 'sm' = hidden < 544px (goes into More), 'md' = hidden < 768px (goes into More)
const TABS = [
  { id: "overview",     label: "Overview",     icon: <IcoOverview />,  hideBelow: null },
  { id: "repositories", label: "Repositories", icon: <IcoRepo />,      hideBelow: null, countKey: "public_repos" },
  { id: "projects",     label: "Projects",     icon: <IcoProject />,   hideBelow: "sm" },
  { id: "packages",     label: "Packages",     icon: <IcoPackage />,   hideBelow: "md" },
  { id: "stars",        label: "Stars",        icon: <IcoStar />,      hideBelow: "md", countKey: "stars" },
];

const ProfileTabs = ({ activeTab, onTabChange, profile }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const count = (tab) => {
    if (tab.countKey === "public_repos") return profile?.public_repos ?? null;
    if (tab.countKey === "stars")        return 5; // mock — replace with real starred count
    return null;
  };

  const Badge = ({ n }) => n != null ? <span className="pt-badge">{n}</span> : null;

  return (
    <nav className="ptabs" aria-label="Profile navigation">

      {/* ── Overview — always visible ── */}
      <button
        className={`pt-btn${activeTab === "overview" ? " pt-btn--active" : ""}`}
        onClick={() => onTabChange("overview")}
      >
        <IcoOverview /> Overview
      </button>

      {/* ── Repositories — always visible ── */}
      <button
        className={`pt-btn${activeTab === "repositories" ? " pt-btn--active" : ""}`}
        onClick={() => onTabChange("repositories")}
      >
        <IcoRepo /> Repositories <Badge n={count(TABS[1])} />
      </button>

      {/* ── Projects — hidden < 544px ── */}
      <button
        className={`pt-btn pt-hide-xs${activeTab === "projects" ? " pt-btn--active" : ""}`}
        onClick={() => onTabChange("projects")}
      >
        <IcoProject /> Projects
      </button>

      {/* ── Packages — hidden < 768px ── */}
      <button
        className={`pt-btn pt-hide-sm${activeTab === "packages" ? " pt-btn--active" : ""}`}
        onClick={() => onTabChange("packages")}
      >
        <IcoPackage /> Packages
      </button>

      {/* ── Stars — hidden < 768px ── */}
      <button
        className={`pt-btn pt-hide-sm${activeTab === "stars" ? " pt-btn--active" : ""}`}
        onClick={() => onTabChange("stars")}
      >
        <IcoStar /> Stars <Badge n={count(TABS[4])} />
      </button>

      {/* ── More ▾ dropdown — shown < 768px ── */}
      <div className="pt-more pt-show-sm" ref={ref}>
        <button
          className={`pt-btn pt-more__trigger${open ? " pt-more__trigger--open" : ""}`}
          onClick={() => setOpen(o => !o)}
          aria-haspopup="true"
          aria-expanded={open}
        >
          More <IcoChevron />
        </button>

        {open && (
          <div className="pt-more__menu" role="menu">
            {/* Packages always in More (< 768px) */}
            <button className="pt-more__item" role="menuitem" onClick={() => { onTabChange("packages"); setOpen(false); }}>
              <IcoPackage /> Packages
            </button>
            <button className="pt-more__item" role="menuitem" onClick={() => { onTabChange("stars"); setOpen(false); }}>
              <IcoStar /> Stars <Badge n={5} />
            </button>
            {/* Projects — only in More when < 544px */}
            <button className="pt-more__item pt-more__item--xs" role="menuitem" onClick={() => { onTabChange("projects"); setOpen(false); }}>
              <IcoProject /> Projects
            </button>
          </div>
        )}
      </div>

    </nav>
  );
};

export default ProfileTabs;
