import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

const Certificates = () => {
  return (
    <section id="certificates" className="section">
      <SectionHeader label="Upskilling" title="Certificates" />
      <div className="cert-grid">
        {profile.certificates.map((cert) => (
          <div key={cert} className="cert-card">
            <p>{cert}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
