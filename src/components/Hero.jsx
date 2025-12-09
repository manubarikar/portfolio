import { profile } from "../data/profile";
import profileImg from "../assets/image.png";

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-left">
        <p className="hero-tag">Software Engineer • Full-Stack Developer</p>
        <h1 className="hero-title">
          Hi, I'm <span className="accent">{profile.name}</span>
        </h1>
        <p className="hero-subtitle">{profile.summary}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn primary">
            View Projects
          </a>
          <a href="#contact" className="btn ghost">
            Contact Me
          </a>
        </div>
        <div className="hero-meta">
          <span>{profile.location}</span>
          <span>•</span>
          <span>{profile.email}</span>
        </div>
      </div>
      <div className="hero-right">
        <div className="profile-card">
          <div className="hero-right">
            <div className="hero-right">
              <div className="photo-card">
                <img
                  src={profileImg}
                  alt="Manan profile"
                  className="hero-photo"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
