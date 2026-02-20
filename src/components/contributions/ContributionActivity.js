import React, { useMemo, useState, useEffect } from "react";
import { MONTHS_FULL, deriveMonthlyActivity, formatDateRange } from "./contributionHelpers";

const LockIcon = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="var(--color-fg-muted)">
    <path d="M4 4a4 4 0 018 0v2h.25c.966 0 1.75.784 1.75 1.75v5.5A1.75 1.75 0 0112.25 15h-8.5A1.75 1.75 0 012 13.25v-5.5C2 6.784 2.784 6 3.75 6H4V4zm8.25 3.5h-8.5a.25.25 0 00-.25.25v5.5c0 .138.112.25.25.25h8.5a.25.25 0 00.25-.25v-5.5a.25.25 0 00-.25-.25zM10.5 6V4a2.5 2.5 0 00-5 0v2h5z"/>
  </svg>
);

const ContributionActivity = ({ contributions, year, username }) => {
  const monthlyData = useMemo(
    () => deriveMonthlyActivity(contributions || [], year),
    [contributions, year]
  );

  const [visibleCount, setVisibleCount] = useState(1);
  useEffect(() => { setVisibleCount(1); }, [year, contributions]);

  const now           = new Date();
  const isCurrentYear = year === now.getFullYear();
  const visibleMonths = monthlyData.slice(0, visibleCount);
  const hasMore       = visibleCount < monthlyData.length;

  return (
    <div className="contrib-activity">
      <h2 className="contrib-activity__title">Contribution activity</h2>

      {monthlyData.length === 0 ? (
        <div>
          <div className="contrib-activity__month-header">
            <span className="contrib-activity__month-name">
              <strong>{isCurrentYear ? MONTHS_FULL[now.getMonth()] : MONTHS_FULL[11]}</strong>{" "}
              <span className="contrib-activity__month-year">{year}</span>
            </span>
            <div className="contrib-activity__month-line" />
          </div>
          <p className="contrib-activity__empty">{username} has no activity yet for this period.</p>
        </div>
      ) : (
        visibleMonths.map((entry, idx) => (
          <div key={entry.month} className="contrib-activity__month-block">
            <div className="contrib-activity__month-header">
              <span className="contrib-activity__month-name">
                <strong>{MONTHS_FULL[entry.month]}</strong>{" "}
                <span className="contrib-activity__month-year">{year}</span>
              </span>
              <div className="contrib-activity__month-line" />
            </div>
            <div className="contrib-activity__timeline">
              <div className="contrib-activity__timeline-track">
                <div className="contrib-activity__timeline-dot"><LockIcon /></div>
                {(idx < visibleMonths.length - 1 || hasMore) && (
                  <div className="contrib-activity__timeline-line" />
                )}
              </div>
              <div className="contrib-activity__entry">
                <span className="contrib-activity__entry-text">
                  {entry.count} contributions in private repositories
                </span>
                <span className="contrib-activity__entry-dates">
                  {formatDateRange(entry.firstDate, entry.lastDate)}
                </span>
              </div>
            </div>
          </div>
        ))
      )}

      <button
        className="contrib-activity__more-btn"
        onClick={() => setVisibleCount((c) => c + 1)}
        disabled={!hasMore && monthlyData.length > 0}
        style={!hasMore && monthlyData.length > 0 ? { opacity: 0.5, cursor: "default" } : {}}
      >
        {hasMore || monthlyData.length === 0 ? "Show more activity" : "No more activity"}
      </button>
    </div>
  );
};

export default ContributionActivity;