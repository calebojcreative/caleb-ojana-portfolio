import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("portfolio-theme") === "dark";
  });

  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const theme = isDarkMode ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [isDarkMode]);

  function toggleTheme() {
    setIsDarkMode((previous) => !previous);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function getHomeLink(section) {
    return isHomePage ? `#${section}` : `/#${section}`;
  }

  const navLinks = [
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  function ThemeButton() {
    return (
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={isDarkMode}
        title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        type="button"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M8.5 14.5a7 7 0 1 1 7 0c-.8.6-1.2 1.5-1.2 2.5h-4.6c0-1-.4-1.9-1.2-2.5Z" />
          <path d="M12 2v1" />
          <path d="M4.93 4.93l.7.7" />
          <path d="M2 12h1" />
          <path d="M20 12h1" />
          <path d="m18.36 4.93-.7.7" />
        </svg>
      </button>
    );
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to={getHomeLink("home")} className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <img src="/images/caleb-profile.jpeg" alt="Caleb Ojana Williams" />
          </span>
          <span className="brand-name">Caleb Ojana Williams</span>
        </Link>

        <div
          id="mobile-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >
          {navLinks.map((link) => {
            const section = link.href.split("#")[1];

            return (
              <Link
                to={getHomeLink(section)}
                key={link.label}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="mobile-theme-toggle">
            <ThemeButton />
          </div>

          <Link
            to={getHomeLink("contact")}
            className="project-button mobile-project-button"
            onClick={closeMenu}
          >
            Start a project <span>↗</span>
          </Link>
        </div>

        <div className="navbar-actions">
          <div className="desktop-theme-toggle">
            <ThemeButton />
          </div>

          <Link
            to={getHomeLink("contact")}
            className="project-button desktop-project-button"
          >
            Start a project <span>↗</span>
          </Link>
        </div>

        <button
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
