import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import Analytics from "./pages/Analytics";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* MAIN PORTFOLIO PAGE */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Contact />
            </>
          }
        />

        {/* ANALYTICS DEMO PAGE */}
        <Route path="/analytics" element={<Analytics />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
