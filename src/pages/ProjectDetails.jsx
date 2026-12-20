import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import projects from "../data/projects";
import SEO from "../components/SEO";
import "../styles/ProjectDetails.css";

function ProjectDetails() {
  const { slug } = useParams();

  const project = projects.find((item) => item.slug === slug);
  const projectIndex = projects.findIndex((item) => item.slug === slug);

  const previousProject = projects[projectIndex - 1];
  const nextProject = projects[projectIndex + 1];

  if (!project) {
    return (
      <>
        <Navbar />
        <main className="project-not-found">
          <h1>Project Not Found</h1>
          <p>The project you're looking for doesn't exist.</p>
          <Link to="/">Return to Homepage</Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <SEO
        title={`${project.title} | Caleb Ojana Williams`}
        description={project.description}
      />
      <Navbar />

      <main className="project-details">
        {/* Project Hero */}
        <section className="project-details-hero">
          <div className="project-details-container">
            <Link to="/#work" className="back-to-projects">
              ← Back to Projects
            </Link>

            <span className="project-details-category">{project.category}</span>

            <h1>{project.title}</h1>

            <p className="project-details-description">{project.description}</p>

            <div className="project-details-links">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-live-link"
                >
                  Visit Live Website ↗
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github-link"
                >
                  View GitHub ↗
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Project Overview */}
        <section className="project-overview-section">
          <div className="project-details-container">
            <span className="project-section-label">ABOUT THE PROJECT</span>

            <h2>Project Overview</h2>

            <p>{project.overview}</p>
          </div>
        </section>

        {/* Key Highlights */}
        <section className="project-highlights-section">
          <div className="project-details-container">
            <span className="project-section-label">WHAT IT OFFERS</span>

            <h2>Key Highlights</h2>

            <div className="project-highlights-grid">
              {project.highlights.map((highlight, index) => (
                <article className="project-highlight-card" key={highlight}>
                  <span className="highlight-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{highlight}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="project-tech-section">
          <div className="project-details-container">
            <span className="project-section-label">DEVELOPMENT STACK</span>

            <h2>Technologies Used</h2>

            <div className="project-details-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Screenshots */}
        <section className="project-showcase">
          <div className="project-details-container">
            <span className="project-section-label">PROJECT GALLERY</span>

            <h2>Visual Showcase</h2>

            <p>
              A look at the project's interface across desktop and mobile
              screens.
            </p>

            <div className="project-showcase-image">
              <h3>Desktop Experience</h3>

              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} desktop screenshot`}
                  loading="lazy"
                />
              ) : (
                <p>Desktop screenshot coming soon.</p>
              )}
            </div>

            <div className="project-showcase-image mobile-showcase">
              <h3>Mobile Experience</h3>

              {project.mobileImage ? (
                <img
                  src={project.mobileImage}
                  alt={`${project.title} mobile screenshot`}
                  loading="lazy"
                />
              ) : (
                <p>Mobile screenshot coming soon.</p>
              )}
            </div>

            <Link to="/#work" className="back-to-projects bottom-back-link">
              ← Explore More Projects
            </Link>
          </div>
        </section>

        <section className="project-navigation">
          <div className="project-details-container">
            <span className="project-section-label">KEEP EXPLORING</span>

            <h2>More Projects</h2>

            <div className="project-navigation-grid">
              {previousProject ? (
                <Link
                  to={`/projects/${previousProject.slug}`}
                  className="project-navigation-card previous-project"
                >
                  <span>← Previous Project</span>
                  <h3>{previousProject.title}</h3>
                </Link>
              ) : (
                <div />
              )}

              {nextProject ? (
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="project-navigation-card next-project"
                >
                  <span>Next Project →</span>
                  <h3>{nextProject.title}</h3>
                </Link>
              ) : (
                <div />
              )}
            </div>

            <Link to="/#work" className="all-projects-link">
              View All Projects
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default ProjectDetails;
