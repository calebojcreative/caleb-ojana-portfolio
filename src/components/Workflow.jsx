const workflowSteps = [
  {
    number: "01",
    title: "Discovery & Planning",
    description:
      "Understanding the project requirements, goals, target audience, and expectations before development begins.",
    icon: "⌕",
  },
  {
    number: "02",
    title: "Design & Structure",
    description:
      "Planning the layout, organizing content, and establishing the visual direction and structure of the website.",
    icon: "✎",
  },
  {
    number: "03",
    title: "Development",
    description:
      "Turning the plan into a functional website using modern frontend technologies and clean, maintainable code.",
    icon: "⌘",
  },
  {
    number: "04",
    title: "Testing & Delivery",
    description:
      "Testing responsiveness and functionality, fixing issues, and preparing the finished project for delivery.",
    icon: "✓",
  },
];

function Workflow() {
  return (
    <section className="workflow-section" id="workflow">
      <div className="workflow-container">
        <div className="section-heading">
          <span className="section-label">HOW I WORK</span>
          <h2>My Development Process</h2>
          <p>
            A simple, structured approach to turning ideas into meaningful
            digital experiences.
          </p>
        </div>

        <div className="workflow-grid">
          {workflowSteps.map((step) => (
            <article className="workflow-card" key={step.number}>
              <div className="workflow-card-top">
                <span className="workflow-number">{step.number}</span>

                <span className="workflow-icon">{step.icon}</span>
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Workflow;
