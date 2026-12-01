import { useEffect, useState } from "react";

const USERNAME = "DorkMeas";
const API = "https://api.github.com";

export function useGitHub() {
  const [data, setData] = useState({ user: null, repos: [], loading: true, error: "" });

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const headers = { Accept: "application/vnd.github+json" };
        const [userResponse, repoResponse] = await Promise.all([
          fetch(`${API}/users/${USERNAME}`, { headers, signal: controller.signal }),
          fetch(`${API}/users/${USERNAME}/repos?sort=updated&per_page=100`, { headers, signal: controller.signal })
        ]);
        if (!userResponse.ok || !repoResponse.ok) throw new Error("GitHub data is temporarily unavailable.");
        const [user, repos] = await Promise.all([userResponse.json(), repoResponse.json()]);
        setData({ user, repos: repos.filter(repo => !repo.fork).slice(0, 6), loading: false, error: "" });
      } catch (error) {
        if (error.name !== "AbortError") setData(current => ({ ...current, loading: false, error: error.message }));
      }
    }
    load();
    return () => controller.abort();
  }, []);

  return data;
}