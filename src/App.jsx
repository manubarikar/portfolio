import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Resume from "./components/Resume";
import GradientBlob from "./components/GradientBlob";
import GitHubStats from "./components/GitHubStats";

function App() {
  return (
    <div className="app-root">
      <GradientBlob />
      <Navbar />
      <main className="main">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <GitHubStats />
        
        <Resume />
        <Contact />
      </main>
    </div>
  );
}

export default App;
