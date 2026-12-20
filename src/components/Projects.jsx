import { Link } from "react-router-dom";
import projects from "../data/projects";

function Projects() {
  return (
    <section className="projects-section" id="work">
      <div className="projects-container">
        <div className="section-heading">
          <span className="section-label">MY RECENT WORK</span>
          <h2>Featured Projects</h2>
          <p>
            A selection of projects that demonstrate my development journey and
            practical experience.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.slug}>
              <Link
                to={`/projects/${project.slug}`}
                className="project-card-image-link"
                aria-label={`View ${project.title} project`}
              >
                <div className="project-image">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} website preview`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="project-placeholder">
                      <span>{project.number}</span>
                      <p>{project.title}</p>
                    </div>
                  )}
                </div>
              </Link>

              <div className="project-content">
                <span className="project-category">{project.category}</span>

                <h3>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="project-title-link"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="project-description">{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="view-project-link"
                  >
                    View Project →
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
