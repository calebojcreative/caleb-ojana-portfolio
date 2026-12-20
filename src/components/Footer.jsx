const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="footer-logo-icon">
                <img
                  src="/images/caleb-profile.jpeg"
                  alt="Caleb Ojana Williams"
                />
              </span>
              <span>Caleb Ojana Williams</span>
            </a>

            <p>
              Full-Stack developer passionate about building responsive,
              functional, and engaging digital experiences.
            </p>
          </div>

          <div className="footer-navigation">
            <h3>Quick Links</h3>

            <ul>
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-socials">
            <h3>Connect With Me</h3>

            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:your-email@example.com">Email ↗</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Powered by OJANATECH © {new Date().getFullYear()} Caleb Ojana
            Williams. All rights reserved.
          </p>

          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
