import { useEffect } from "react";
import Navbar from "./components/Navbar";
import BottomMenu from "./components/BottomMenu";
import ScrollUpBtn from "./components/ScrollUpBtn";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./style.css";
import useMainJsEffects from "./hooks/useMainJsEffects";

function App() {
  useMainJsEffects();

  return (
    <>
      <ScrollUpBtn />
      <Navbar />
      <BottomMenu />
      <Home />
      <About />
      <Services />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}

export default App;