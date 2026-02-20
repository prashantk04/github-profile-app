import React, { useMemo } from "react";
import ReactECharts from "echarts-for-react";
import "./ContributionGraph.css";
import { LEVEL_COLORS, buildHeatmapOption } from "./contributionHelpers";
import ActivityOverview from "./ActivityOverview";
import ContributionActivity from "./ContributionActivity";

const ContributionSection = ({
  contributions,
  totalContributions,
  loading,
  username,
  selectedYear,
  onYearChange,
  yearList,
  activityData,
}) => {
  const heatmapOption = useMemo(() => buildHeatmapOption(contributions), [contributions]);

  return (
    <div className="contrib-section">
      <div className="contrib-section__graph-row">

        {/* ── Left: heatmap card + activity overview + activity timeline ── */}
        <div className="contrib-section__main-col">

          <h2 className="contrib-section__title">
            {totalContributions.toLocaleString()} contribution{totalContributions !== 1 ? "s" : ""} in {selectedYear}
          </h2>

          {/* Combined card: heatmap on top, activity overview below */}
          <div className="contrib-combined-card">
            <div className="contrib-combined-card__heatmap">
              {loading ? (
                <div className="contrib-graph__loading">
                  <div className="contrib-graph__spinner" /> Loading contributions...
                </div>
              ) : heatmapOption ? (
                <>
                  <div className="contrib-graph__scroll-wrapper">
                    <div className="contrib-graph__scroll-inner">
                      <ReactECharts
                        option={heatmapOption}
                        style={{ height: "148px", minWidth: "660px", width: "100%" }}
                        notMerge={true}
                        lazyUpdate={false}
                      />
                    </div>
                  </div>
                  <div className="contrib-graph__legend">
                    <a
                      href="https://docs.github.com/articles/why-are-my-contributions-not-showing-up-on-my-profile"
                      target="_blank"
                      rel="noreferrer"
                      className="contrib-graph__legend-link"
                    >
                      Learn how we count contributions
                    </a>
                    <div className="contrib-graph__legend-colors">
                      <span className="contrib-graph__legend-label">Less</span>
                      {LEVEL_COLORS.map((color, i) => (
                        <div key={i} className="contrib-graph__legend-square" style={{ backgroundColor: color }} />
                      ))}
                      <span className="contrib-graph__legend-label">More</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="contrib-graph__loading">No contribution data available.</div>
              )}
            </div>

            <hr className="contrib-combined-card__divider" />

            {loading ? (
              <div className="contrib-graph__loading" style={{ height: 80 }}>Loading...</div>
            ) : (
              <ActivityOverview username={username} activityData={activityData} />
            )}
          </div>

          {!loading && (
            <ContributionActivity
              contributions={contributions}
              year={selectedYear}
              username={username}
            />
          )}
        </div>

        {/* ── Right: year selector ── */}
        <div className="contrib-section__year-col">
          {yearList.map((year) => (
            <button
              key={year}
              className={`contrib-section__year-btn${year === selectedYear ? " contrib-section__year-btn--active" : ""}`}
              onClick={() => onYearChange(year)}
            >
              {year}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ContributionSection;