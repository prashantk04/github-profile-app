// src/hooks/useContributions.js
import { useState, useEffect } from "react";
import { fetchContributionGraph } from "../services/githubService";
import { generateContributionsForYear, generateActivityForYear } from "../data/mockData";

/**
 * Fetches/generates contribution graph + activity overview data for a specific year.
 * Re-runs whenever username or year changes.
 *
 * @param {string} username
 * @param {number} year
 */
const useContributions = (username, year) => {
  const [contributions, setContributions]           = useState(null);
  const [totalContributions, setTotalContributions] = useState(0);
  const [activityData, setActivityData]             = useState(null);
  const [loading, setLoading]                       = useState(true);
  const [error, setError]                           = useState(null);
  const [usingMock, setUsingMock]                   = useState(false);

  useEffect(() => {
    if (!username || !year) return;

    const applyMock = (yr) => {
      const { weeks, totalContributions: total } = generateContributionsForYear(yr);
      const activity = generateActivityForYear(yr, total, username);
      setContributions(weeks);
      setTotalContributions(total);
      setActivityData(activity);
      setUsingMock(true);
    };

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchContributionGraph(username, year);
        if (data) {
          setContributions(data.weeks);
          setTotalContributions(data.totalContributions);
          // NOTE: real activity percentages would come from a separate API call
          // For now compute mock activity keyed to the real total so it feels coherent
          setActivityData(generateActivityForYear(year, data.totalContributions, username));
          setUsingMock(false);
        } else {
          applyMock(year);
        }
      } catch (err) {
        console.error("Contribution fetch failed:", err.message);
        setError(err.message);
        applyMock(year);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [username, year]);

  return { contributions, totalContributions, activityData, loading, error, usingMock };
};

export default useContributions;
