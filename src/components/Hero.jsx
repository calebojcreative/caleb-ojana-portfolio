function Hero() {
  return (
    <section className="hero" id="home">
      {/* Introduction */}
      <div className="hero-content">
        <div className="hero-badges">
          <span className="availability">● OPEN TO WORK</span>

          <span className="badge">FULL-STACK DEVELOPER</span>

          <span className="badge">LAGOS, NG</span>
        </div>

        <h1>
          I build fast websites that bring your business{" "}
          <span>more customers.</span>
        </h1>

        <p className="hero-description">
          I'm <strong>Caleb Ojana Williams</strong>, a Computer Science
          graduate, and Full-Stack Developer passionate about building
          responsive, interactive and user-friendly web applications.
        </p>

        <div className="hero-buttons">
          <a href="#work" className="primary-button">
            View my work ↗
          </a>

          <a href="#contact" className="secondary-button">
            Get in touch
          </a>

          <a
            href="/Caleb_Ojana_Williams_Full_Stack_Developer_Resume.docx"
            className="cv-link"
            download="Caleb_Ojana_Williams_Full_Stack_Developer_Resume.docx"
          >
            ↓ Download CV
          </a>
        </div>
      </div>

      {/* Terminal interface */}
      <div className="hero-terminal">
        <div className="terminal-header">
          <div className="terminal-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <span>~/YOUR-NEXT-BUILD</span>

          <span className="terminal-live">● LIVE</span>
        </div>

        <div className="terminal-content">
          <p className="terminal-line terminal-line-1">
            <span className="terminal-typing">
              $ ship --for "your next project"
            </span>
          </p>

          <p className="terminal-line terminal-line-2">
            <span className="terminal-typing">
              <span>→ frontend</span> React · JavaScript · CSS
            </span>
          </p>
          <p className="terminal-line terminal-line-3">
            <span className="terminal-typing">
              <span>→ backend</span> Next · Supabase · Node
            </span>
          </p>

          <p className="terminal-line terminal-line-4">
            <span className="terminal-typing">
              <span>→ tools</span> Vite · Git · GitHub
            </span>
          </p>

          <p className="terminal-line terminal-line-5">
            <span className="terminal-typing">
              <span>→ focus</span> Responsive interfaces
            </span>
          </p>

          <p className="terminal-line terminal-line-6">
            <span className="terminal-typing terminal-success">
              ✓ Ready to build something great
            </span>
          </p>
        </div>

        <div className="terminal-progress"></div>

        <div className="terminal-footer">↻ BUILT WITH CURIOSITY AND CODE</div>
      </div>
    </section>
  );
}

export default Hero;
