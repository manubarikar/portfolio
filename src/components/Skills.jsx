import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

const SkillGroup = ({ title, items }) => (
  <div className="skill-card">
    <p className="skill-title">{title}</p>
    <div className="skill-chips">
      {items.map((item) => (
        <span key={item} className="chip">
          {item}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => {
  const { skills } = profile;
  return (
    <section id="skills" className="section">
      <SectionHeader label="Tech Stack" title="Skills" />
      <div className="skills-grid">
        <SkillGroup title="Programming Languages" items={skills.languages} />
        <SkillGroup title="Web Development" items={skills.web} />
        <SkillGroup title="Tools & Platforms" items={skills.tools} />
        <SkillGroup title="Databases" items={skills.databases} />
        <SkillGroup title="Core Competencies" items={skills.core} />
        <SkillGroup title="Soft Skills" items={skills.soft} />
      </div>
    </section>
  );
};

export default Skills;
