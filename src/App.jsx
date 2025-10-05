import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="font-sans">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Achievements />
      <Certifications />
      <Contact />
    </div>
  );
}

export default App;
