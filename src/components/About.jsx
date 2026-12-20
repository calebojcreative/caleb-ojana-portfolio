function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-heading">
        <span className="section-label">01 — ABOUT ME</span>
        <h2>
          A little about <span>who I am.</span>
        </h2>
        <p>The person behind the pixels, ideas and code.</p>
      </div>

      <div className="about-grid">
        {/* Developer ID Card */}
        <div className="developer-card">
          <div className="card-top">
            <span>DEVELOPER ID</span>
            <span>NO. 001</span>
          </div>

          <div className="developer-avatar">
            <img src="/images/caleb-profile.jpeg" alt="Caleb Ojana Williams" />
          </div>

          <h3>Caleb Ojana Williams</h3>
          <p className="developer-role">FULL STACK DEVELOPER</p>

          <div className="card-divider"></div>

          <div className="developer-details">
            <div>
              <span>LOCATION</span>
              <strong>Lagos, Nigeria</strong>
            </div>

            <div>
              <span>EDUCATION</span>
              <strong>B.Sc. Computer Science</strong>
            </div>

            <div>
              <span>STATUS</span>
              <strong className="available">
                ● Available for opportunities
              </strong>
            </div>
          </div>

          <div className="card-footer">
            <span>OJANATECH</span>
            <span>EST. 2026</span>
          </div>
        </div>

        {/* About Description */}
        <div className="about-content">
          <span className="content-label">HELLO, I'M CALEB</span>

          <h3>
            I turn ideas into
            <span> digital experiences.</span>
          </h3>

          <p>
            I'm a Computer Science graduate from the University of Benin,
            Nigeria with a growing passion for full stack development and
            building meaningful digital products.
          </p>

          <p>
            My journey involves exploring how design and technology come
            together to create responsive, intuitive and engaging experiences
            for users.
          </p>

          <p>
            I enjoy working with HTML, CSS, JavaScript, React, and many more,
            continuously improving my skills through practical projects and
            experimentation.
          </p>

          <div className="about-highlights">
            <div className="highlight">
              <span>01</span>
              <strong>Creative thinking</strong>
            </div>

            <div className="highlight">
              <span>02</span>
              <strong>Continuous learning</strong>
            </div>

            <div className="highlight">
              <span>03</span>
              <strong>Problem solving</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
