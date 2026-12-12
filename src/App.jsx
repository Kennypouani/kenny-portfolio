
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./components/Projects";
import AgriGest from "./pages/AgriGest/AgriGest";
import Contact from "./components/Contact";
import Education from "./sections/Education";

function App() {
  const currentPath = window.location.pathname;

  if (currentPath === "/projects/agrigest") {
    return <AgriGest />;
  }

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact />
    </>
  );
}

export default App;
