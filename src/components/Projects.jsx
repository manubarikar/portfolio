import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

const Projects = () => {
  return (
    <section id="projects" className="section">
      <SectionHeader label="Work Showcase" title="Projects" />
      <div className="projects-grid">
        {profile.projects.map((project) => (
          <article key={project.name} className="project-card">
            <div className="project-header">
              <h3 className="project-title">{project.name}</h3>
              <p className="project-desc">{project.description}</p>
            </div>
            <ul className="project-details">
              {project.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <div className="project-footer">
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t} className="chip small">
                    {t}
                  </span>
                ))}
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
