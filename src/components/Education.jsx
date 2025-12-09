import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

const Education = () => {
  const edu = profile.education[0];

  return (
    <section id="education" className="section">
      <SectionHeader label="Academics" title="Education" />
      <div className="timeline-card">
        <div className="timeline-dot" />
        <div className="timeline-content">
          <p className="timeline-duration">{edu.duration}</p>
          <h3 className="timeline-title">{edu.degree}</h3>
          <p className="timeline-institute">{edu.institute}</p>
          <p className="timeline-meta">
            Location: {edu.location} · CGPA: <span className="accent">{edu.cgpa}</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;
