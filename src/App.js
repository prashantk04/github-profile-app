// src/App.js
import React, { useState, useMemo } from "react";
import "./styles/global.css";
import "./App.css";

import Navbar from "./components/layout/Navbar";
import ProfileSidebar from "./components/profile/ProfileSidebar";
import ProfileTabs from "./components/tabs/ProfileTabs";
import PinnedRepositories from "./components/repositories/PinnedRepositories";
import ContributionSection from "./components/contributions/ContributionSection";

import useGithubProfile from "./hooks/useGithubProfile";
import useContributions from "./hooks/useContributions";
import Footer from "./components/layout/Footer";

const TARGET_USERNAME = "shreeramk";

const App = () => {
  const [activeTab, setActiveTab]       = useState("overview");
  const currentYear                     = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);

  const { profile, loading: profileLoading } = useGithubProfile(TARGET_USERNAME);

  const yearList = useMemo(() => {
    const joinYear = profile?.created_at
      ? new Date(profile.created_at).getFullYear()
      : currentYear - 4;
    const years = [];
    for (let y = currentYear; y >= joinYear; y--) years.push(y);
    return years;
  }, [profile?.created_at, currentYear]);

  const { contributions, totalContributions, activityData, loading: contribLoading } =
    useContributions(TARGET_USERNAME, selectedYear);

  const renderTabContent = () => {
    if (activeTab !== "overview") return null;
    return (
      <>
        <PinnedRepositories />
        <ContributionSection
          contributions={contributions}
          totalContributions={totalContributions}
          activityData={activityData}
          loading={contribLoading}
          username={profile?.login || TARGET_USERNAME}
          selectedYear={selectedYear}
          onYearChange={setSelectedYear}
          yearList={yearList}
        />
      </>
    );
  };

  return (
    <div className="app">
      {/* ── Navbar ─────────────────────────────────── */}
      <Navbar avatarUrl={profile?.avatar_url} username={profile?.login || TARGET_USERNAME} />

      {/* ── Tab bar ────────────────────────────────── */}
      <div className="app__tabbar">
        <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} profile={profile} />
      </div>

      {/* ── Page body: sidebar + content ────────────── */}
      <main className="app__main">
        <ProfileSidebar profile={profile} loading={profileLoading} isOwnProfile={false} />
        <div className="app__content">
          <div className="app__tab-content">{renderTabContent()}</div>
        </div>
      </main>
      {/* ── Footer ─────────────────────────────────── */}
      <Footer />
    </div>
  );
};

export default App;
