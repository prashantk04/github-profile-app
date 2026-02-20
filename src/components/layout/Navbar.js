import React, { useState } from "react";
import "./Navbar.css";

// ── SVG Icons ──────────────────────────────────────────────────────────────────
const IC = ({ children, size = 16 }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true" fill="currentColor">{children}</svg>
);

const IcoHamburger = () => <IC><path d="M1 2.75A.75.75 0 011.75 2h12.5a.75.75 0 010 1.5H1.75A.75.75 0 011 2.75zm0 5A.75.75 0 011.75 7h12.5a.75.75 0 010 1.5H1.75A.75.75 0 011 7.75zM1.75 12a.75.75 0 000 1.5h12.5a.75.75 0 000-1.5H1.75z"/></IC>;
const IcoGitHub = () => <IC size={28}><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></IC>;
const IcoSearch = () => <IC><path d="M10.68 11.74a6 6 0 01-7.922-8.982 6 6 0 018.982 7.922l3.04 3.04a.749.749 0 01-.326 1.275.749.749 0 01-.734-.215ZM11.5 7a4.499 4.499 0 11-8.997 0A4.499 4.499 0 0111.5 7Z"/></IC>;
const IcoCopilot = () => <IC><path d="M7.998 1a7 7 0 100 14 7 7 0 000-14zM0 8a8 8 0 1116 0A8 8 0 010 8z"/><path d="M5.5 9.25a.75.75 0 000 1.5h5a.75.75 0 000-1.5h-5z"/><circle cx="5.5" cy="6.5" r="1"/><circle cx="10.5" cy="6.5" r="1"/></IC>;
const IcoPlus = () => <IC><path d="M7.75 2a.75.75 0 01.75.75V7h4.25a.75.75 0 110 1.5H8.5v4.25a.75.75 0 11-1.5 0V8.5H2.75a.75.75 0 010-1.5H7V2.75A.75.75 0 017.75 2z"/></IC>;
const IcoIssue = () => <IC><path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/><path d="M8 0a8 8 0 100 16A8 8 0 008 0zM1.5 8a6.5 6.5 0 1113 0 6.5 6.5 0 01-13 0z"/></IC>;
const IcoPR = () => <IC><path d="M1.5 3.25a2.25 2.25 0 113 2.122v5.256a2.251 2.251 0 11-1.5 0V5.372A2.25 2.25 0 011.5 3.25zm5.677-.177L9.573.677A.25.25 0 0110 .854V2.5h1A2.5 2.5 0 0113.5 5v5.628a2.251 2.251 0 11-1.5 0V5a1 1 0 00-1-1h-1v1.646a.25.25 0 01-.427.177L7.177 3.427a.25.25 0 010-.354zM3.75 2.5a.75.75 0 100 1.5.75.75 0 000-1.5zm0 9.5a.75.75 0 100 1.5.75.75 0 000-1.5zm8.25.75a.75.75 0 101.5 0 .75.75 0 00-1.5 0z"/></IC>;
const IcoRepo = () => <IC><path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8z"/></IC>;
const IcoBell = () => <IC><path d="M8 16a2 2 0 001.985-1.75c.017-.137-.097-.25-.235-.25h-3.5c-.138 0-.252.113-.235.25A2 2 0 008 16zm.25-14.25v-.5a.75.75 0 00-1.5 0v.5a5.002 5.002 0 00-4.5 4.983V7l-1 3v1h12v-1l-1-3v-.017A5.002 5.002 0 008.25 1.75z"/></IC>;
const IcoChevron = () => <IC size={12}><path d="M4.427 7.427l3.396 3.396a.25.25 0 00.354 0l3.396-3.396A.25.25 0 0011.396 7H4.604a.25.25 0 00-.177.427z"/></IC>;

// ── Tooltip ───────────────────────────────────────────────────────────────────
const Tip = ({ tip, kbd, children }) => (
  <span className="nb-tip">
    {children}
    <span className="nb-tip__box">
      {tip}
      {kbd && kbd.map(k => <kbd key={k} className="nb-tip__kbd">{k}</kbd>)}
    </span>
  </span>
);

// ── Icon button ───────────────────────────────────────────────────────────────
const IconBtn = ({ tip, kbd, label, children, className = "" }) => (
  <Tip tip={tip} kbd={kbd}>
    <button className={`nb-btn ${className}`} aria-label={label || tip}>
      {children}
    </button>
  </Tip>
);

// ── Navbar ────────────────────────────────────────────────────────────────────
const Navbar = ({ avatarUrl, username }) => {
  const [search, setSearch] = useState("");

  return (
    <header className="navbar">

      {/* Hamburger */}
      <IconBtn tip="Open menu" className="nb-always">
        <IcoHamburger />
      </IconBtn>

      {/* Logo */}
      <Tip tip="Homepage" kbd={["G", "D"]}>
        <a href="#" className="nb-logo nb-always" aria-label="Homepage">
          <IcoGitHub />
          <span className="nb-logo__name">{username}</span>
        </a>
      </Tip>

      {/* Spacer pushes search + actions to right on desktop */}
      <div className="nb-spacer" />

      {/* Search — full bar on large, icon-only on small */}
      <div className="nb-search-wrap">
        {/* Full bar: visible ≥ 768px */}
        <Tip tip="Search or jump to…" kbd={["/"]}>
          <label className="nb-search nb-search--bar">
            <IcoSearch />
            <input
              type="text"
              placeholder="Type / to search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Search GitHub"
            />
            <span className="nb-search__kbd">/</span>
          </label>
        </Tip>
        {/* Icon-only: visible < 768px */}
        <IconBtn tip="Search or jump to…" className="nb-search--icon-btn">
          <IcoSearch />
        </IconBtn>
      </div>

      {/* Actions */}
      <nav className="nb-actions" aria-label="Global">

        {/* Copilot — hidden on small */}
        <IconBtn tip="Chat with Copilot" className="nb-lg">
          <IcoCopilot />
          <IcoChevron />
        </IconBtn>

        {/* Create new — hidden on small */}
        <IconBtn tip="Create new…" className="nb-lg">
          <IcoPlus />
          <IcoChevron />
        </IconBtn>

        {/* Issues — hidden on medium + small */}
        <IconBtn tip="Issues" kbd={["G", "I"]} className="nb-xl">
          <IcoIssue />
        </IconBtn>

        {/* Pull requests — hidden on medium + small */}
        <IconBtn tip="Pull requests" kbd={["G", "P"]} className="nb-xl">
          <IcoPR />
        </IconBtn>

        {/* Repositories — hidden on medium + small */}
        <IconBtn tip="Repositories" className="nb-xl">
          <IcoRepo />
        </IconBtn>

        {/* Bell — always visible */}
        <IconBtn tip="You have no unread notifications" kbd={["G", "N"]} className="nb-always">
          <IcoBell />
        </IconBtn>

        {/* Avatar — always visible */}
        <Tip tip="Open user navigation menu">
          <button className="nb-avatar nb-always" aria-label="Open user navigation menu">
            {avatarUrl
              ? <img src={avatarUrl} alt={username} />
              : <span className="nb-avatar__fallback">{username?.[0]?.toUpperCase() || "U"}</span>
            }
          </button>
        </Tip>

      </nav>
    </header>
  );
};

export default Navbar;
