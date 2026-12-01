import { ArrowUpRight, Github, Layers3 } from "lucide-react";

export default function ProjectCard({ project, index }) {
  return (
    <article className="project-card">
      <div className="project-topline"><span className="project-index">0{index + 1}</span><span className="project-category">{project.category}</span><Layers3 size={19} className="project-symbol"/></div>
      <div className="project-body">
        <div className="project-status"><span className="status-dot"/>{project.status}</div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
      </div>
      <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="project-links">
        {project.href && <a href={project.href} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={15}/></a>}
        {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.name} source code`}><Github size={17}/></a>}
        {!project.href && !project.repo && <span className="private-note">Details coming soon</span>}
      </div>
    </article>
  );
}