import React, { useMemo } from "react";
import CrossAxisChart from "./CrossAxisChart";

const ActivityOverview = ({ username, activityData }) => {
  const stats = activityData || { commitPct: 0, prPct: 0, issuePct: 0, reviewPct: 0, items: [] };
  const hasActivity = (activityData?.commitPct ?? 0) > 0 || (activityData?.total ?? 0) > 0;

  const orgs = useMemo(() => {
    if (!activityData?.items) return [];
    const orgSet = new Set();
    activityData.items.forEach((item) => {
      if (item.repoName) {
        const parts = item.repoName.split("/");
        if (parts.length === 2 && parts[0] !== username) orgSet.add(parts[0]);
      }
    });
    return [...orgSet];
  }, [activityData, username]);

  return (
    <div className="activity-overview">
      <div className="activity-overview__left">

        {orgs.length > 0 && (
          <div className="activity-overview__org-badges">
            {orgs.map((org) => (
              <div key={org} className="activity-overview__org-badge">
                <div className="activity-overview__org-avatar">
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="white">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
                  </svg>
                </div>
                <span className="activity-overview__org-name">@{org}</span>
              </div>
            ))}
          </div>
        )}

        <h3 className="activity-overview__heading">Activity overview</h3>

        {hasActivity && activityData.items?.length > 0 ? (
          <div className="activity-overview__repos">
            <div className="activity-overview__repo-row">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="var(--color-fg-muted)" style={{ flexShrink: 0, marginTop: 3 }}>
                <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8z"/>
              </svg>
              <span className="activity-overview__repo-text">
                {activityData.items.some(i => !i.isPrivate) ? (
                  <>
                    Contributed to{" "}
                    {activityData.items
                      .filter(i => !i.isPrivate && i.repoName)
                      .map((item, idx, arr) => (
                        <span key={item.id}>
                          <a href="#" className="activity-overview__repo-link">{item.repoName}</a>
                          {idx < arr.length - 1 ? ", " : ""}
                        </span>
                      ))
                    }
                    {activityData.items.some(i => i.isPrivate) && (
                      <span style={{ color: "var(--color-fg-muted)" }}>
                        {activityData.items.filter(i => !i.isPrivate).length > 0 ? ", and " : ""}
                        private repositories
                      </span>
                    )}
                  </>
                ) : (
                  <span style={{ color: "var(--color-fg-muted)" }}>Contributed to private repositories</span>
                )}
              </span>
            </div>
          </div>
        ) : !hasActivity ? (
          <p className="activity-overview__empty-text">No contributions this year.</p>
        ) : null}
      </div>

      <div className="activity-overview__divider" />

      <div className="activity-overview__right">
        <CrossAxisChart
          commitPct={stats.commitPct}
          prPct={stats.prPct}
          reviewPct={stats.reviewPct}
          issuesPct={stats.issuePct}
        />
      </div>
    </div>
  );
};

export default ActivityOverview;