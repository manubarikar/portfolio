import { GitHubCalendar } from "react-github-calendar";
import SectionHeader from "./SectionHeader";

const GitHubStats = () => {
  return (
    <section id="github" className="section">
      <SectionHeader label="Code Activity" title="GitHub Stats" />

      <div className="github-grid">
        <div className="github-card">
          <p className="github-title">Contribution Activity</p>

          <GitHubCalendar
            username="manubarikar"
            blockSize={14}
            blockMargin={5}
            fontSize={14}
            colorScheme="dark"
          />
        </div>

        <div className="github-card">
          <p className="github-title">Profile Overview</p>
          <div className="github-stats">
            <img
              src="https://github-readme-stats-git-masterorg.vercel.app/api?username=manubarikar&show_icons=true&theme=tokyonight"
              alt="GitHub stats"
            />
            <img
              src="https://github-readme-stats-git-masterorg.vercel.app/api/top-langs/?username=manubarikar&layout=compact&theme=tokyonight"
              alt="Top languages"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GitHubStats;