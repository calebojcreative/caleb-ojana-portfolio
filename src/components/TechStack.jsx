import { useEffect, useState } from "react";

const technologies = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Redux",
  "NextJS",
  "TypeScript",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "NodeJS",
  "ExpressJS",
  "MongoDB",
  "Mongoose",
  "Supabase",
  "Vercel",
  "VS Code",
];

const statistics = [
  {
    value: 17,
    suffix: "",
    label: "Technologies in my toolkit",
  },
  {
    value: 1,
    suffix: "",
    label: "Computer Science degree",
  },
];

function TechStack() {
  return (
    <section className="tech-section">
      {/* Scrolling Marquee */}
      <div className="marquee">
        <div className="marquee-track">
          {[...technologies, ...technologies].map((technology, index) => (
            <span className="marquee-item" key={index}>
              ✳ {technology}
            </span>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <div className="tech-container">
        <div className="section-heading">
          <span className="section-label">02 — MY TOOLKIT</span>

          <h2>
            Technologies I <span>work with.</span>
          </h2>

          <p>Tools and technologies I use to bring digital ideas to life.</p>
        </div>

        <div className="tech-grid">
          {technologies.map((technology, index) => (
            <div className="tech-card" key={technology}>
              <span className="tech-number">0{index + 1}</span>

              <h3>{technology}</h3>

              <span className="tech-status">✓ Part of my toolkit</span>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <Statistics />
      </div>
    </section>
  );
}

function Statistics() {
  const [counts, setCounts] = useState(statistics.map(() => 0));

  useEffect(() => {
    if (counts.every((count, index) => count >= statistics[index].value)) {
      return;
    }

    const timeout = setTimeout(() => {
      setCounts((previousCounts) =>
        previousCounts.map((count, index) =>
          count < statistics[index].value ? count + 1 : count,
        ),
      );
    }, 200);

    return () => clearTimeout(timeout);
  }, [counts]);

  return (
    <div className="statistics">
      {statistics.map((statistic, index) => (
        <div className="stat-card" key={statistic.label}>
          <h3>
            {counts[index]}
            {statistic.suffix}
          </h3>

          <p>{statistic.label}</p>
        </div>
      ))}
    </div>
  );
}

export default TechStack;
