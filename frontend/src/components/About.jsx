import React from "react";
import { personalInfo } from "../data/content";

export default function About() {
  return (
    <section id="about" className="content-section about-section">
      <div className="section-heading"><p className="eyebrow">01 / About</p><h2>About me</h2></div>
      <div className="about-copy">
        <p>I’m a software engineering student at WGU. I enjoy building web applications, working through bugs, and learning how the pieces of a system fit together.</p>
        <p>{personalInfo.lookingFor}</p>
      </div>
    </section>
  );
}
