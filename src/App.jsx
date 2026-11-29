import "./App.css";
import "./styles/global.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

/*
  O site é uma página só (single page).
  Cada componente é uma seção, empilhada uma embaixo da outra.
  O menu leva até elas pelo id (#home, #about...).
*/
function App() {
  return (
    <div className="app_container">
      <Navbar />
      <main>
        <Home />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;
