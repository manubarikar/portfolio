import { useTheme } from "../context/ThemeContext";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const Navbar = () => {
  const { theme, setTheme } = useTheme();

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header className="navbar">
      <div className="nav-left" onClick={() => handleScroll("hero")}>
        <span className="nav-logo">MB</span>
        <span className="nav-name">Manan</span>
      </div>

      <nav className="nav-links">
        {["about", "skills", "education", "projects", "github",  "resume", "contact"].map(
          (id) => (
            <button
              key={id}
              onClick={() => handleScroll(id)}
              className="nav-link"
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          )
        )}

        {/* ✅ SOCIAL ICONS */}
        <div className="nav-social">
          <a
            href="https://www.linkedin.com/in/b-s-manan"
            target="_blank"
            rel="noreferrer"
            className="nav-icon"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://github.com/mananbarikar"
            target="_blank"
            rel="noreferrer"
            className="nav-icon"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </div>

      </nav>

    </header>
  );
};

export default Navbar;
