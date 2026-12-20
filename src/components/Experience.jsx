const experiences = [
  {
    period: "Academic Background",
    role: "Bachelor of Science in Computer Science",
    organization: "University of Benin",
    description:
      "Built a foundation in computer science, programming concepts, problem-solving, and software development.",
    type: "Education",
  },
  {
    period: "Project Experience",
    role: "Full-Stack Developer",
    organization: "Personal & Academic Projects",
    description:
      "Developed practical web projects, including a food courier website, an interactive Bible quiz application, and other full-stack interfaces using modern web technologies.",
    type: "Development",
  },
  {
    period: "Professional Background",
    role: "Cinematographer & Visual Storyteller",
    organization: "Film & Content Production",
    description:
      "Worked on films, advertisements, and digital content productions, developing creativity, visual communication, collaboration, and attention to detail.",
    type: "Creative Experience",
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <div className="section-heading">
          <span className="section-label">MY JOURNEY</span>
          <h2>Experience & Background</h2>
          <p>
            My academic foundation, practical development experience, and
            professional journey.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((experience, index) => (
            <article className="experience-item" key={experience.role}>
              <div className="experience-timeline">
                <span className="timeline-dot"></span>

                {index !== experiences.length - 1 && (
                  <span className="timeline-line"></span>
                )}
              </div>

              <div className="experience-card">
                <div className="experience-card-header">
                  <span className="experience-type">{experience.type}</span>

                  <span className="experience-period">{experience.period}</span>
                </div>

                <h3>{experience.role}</h3>

                <h4>{experience.organization}</h4>

                <p>{experience.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
