import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

const About = () => {
  return (
    <section id="about" className="section">
      <SectionHeader label="Introduction" title="About Me" />
      <div className="about-grid">
        <p className="about-text">
          I'm a Computer Science undergraduate at{" "}
          <strong>Atria Institute of Technology</strong>, passionate about
          building interactive systems, scalable backend services, and intelligent applications.
          I enjoy working across the stack in building modern
          web apps using MERN stack.
        </p>
        <div className="about-highlight">
          <p className="about-label">Current Education</p>
          <p className="about-value">
            {profile.education[0].degree}
            <br />
            <span className="muted">{profile.education[0].institute}</span>
          </p>
          <p className="about-meta">
            CGPA: <span className="accent">{profile.education[0].cgpa}</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
