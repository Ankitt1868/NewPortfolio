import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Certifications from "./components/Certifications";
import Analytics from "./pages/Analytics";
import ScrollToTop from "./components/ScrollToTop";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

function App() {
  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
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
              <Certifications />
              <Contact />
              <ScrollToTop />
              <FloatingWhatsApp />
            </>
          }
        />

        {/* ANALYTICS DEMO PAGE */}
        <Route path="/analytics" element={<Analytics />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
