import SectionHeader from "./SectionHeader";

const Resume = () => {
    return (
        <section id="resume" className="section">
            <SectionHeader label="Career" title="Resume" />

            <div className="resume-card">
                <p className="resume-text">
                    Download my latest resume for detailed information about my
                    education, skills, and project experience.
                </p>

                <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
                    <a
                        href="https://drive.google.com/file/d/1qiE5db137R7hKXnNp437gCvVXBMQq7yX/view?usp=sharing"
                        target="_blank"
                        className="btn ghost"
                    >
                        View Resume
                    </a>

                    <a
                        href="https://drive.google.com/file/d/1qiE5db137R7hKXnNp437gCvVXBMQq7yX/view?usp=sharing"
                        download
                        className="btn primary"
                    >
                        Download Resume
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Resume;
