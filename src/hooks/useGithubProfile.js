// src/hooks/useGithubProfile.js
import { useState, useEffect } from "react";
import { fetchUserProfile } from "../services/githubService";

/**
 * Hook to fetch GitHub user profile
 * Falls back to mock data if API fails
 */
const useGithubProfile = (username) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchUserProfile(username);
        setProfile(data);
      } catch (err) {
        console.error("Profile fetch failed:", err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [username]);

  return { profile, loading, error };
};

export default useGithubProfile;
