import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Training from "../components/Training";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Footer from "../components/Footer";


export default function Portfolio() {

  return (
    <div className="relative">

      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Training />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
