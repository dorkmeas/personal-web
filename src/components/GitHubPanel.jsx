import { ArrowUpRight, GitFork, Github, Star } from "lucide-react";
import { profile } from "../data/profile";
import { useGitHub } from "../hooks/useGitHub";

export default function GitHubPanel() {
  const { user, repos, loading, error } = useGitHub();
  return (
    <div className="github-panel">
      <div className="github-profile">
        <img src={user?.avatar_url || "https://github.com/DorkMeas.png"} alt="Dork Meas GitHub avatar" loading="lazy"/>
        <div><span className="eyebrow">OPEN SOURCE PROFILE</span><h3>{user?.name || profile.name}</h3><a href={profile.github} target="_blank" rel="noreferrer">@{profile.username} <ArrowUpRight size={14}/></a></div>
        <a className="github-follow" href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> View profile</a>
      </div>
      {loading ? <p className="api-message">Loading public GitHub data…</p> : error ? <p className="api-message">{error} <a href={profile.github}>Open GitHub profile</a>.</p> : <>
        <div className="github-stats">
          <div><strong>{user?.public_repos ?? "—"}</strong><span>Public repositories</span></div>
          <div><strong>{user?.followers ?? "—"}</strong><span>Followers</span></div>
          <div><strong>{user?.following ?? "—"}</strong><span>Following</span></div>
        </div>
        <div className="repo-list">
          <div className="repo-list-heading"><span>Recently updated repositories</span><span>LIVE API</span></div>
          {repos.map(repo => <a className="repo-row" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id}>
            <span className="repo-name"><Github size={15}/>{repo.name}</span><span className="repo-description">{repo.description || "No description provided."}</span>
            <span className="repo-metrics"><span><Star size={13}/>{repo.stargazers_count}</span><span><GitFork size={13}/>{repo.forks_count}</span></span><ArrowUpRight size={15}/>
          </a>)}
          {!repos.length && <p className="api-message">No public repositories found.</p>}
        </div>
      </>}
    </div>
  );
}