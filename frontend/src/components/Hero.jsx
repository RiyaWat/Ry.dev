import React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import MaskScene from "./MaskScene";
import { personalInfo } from "../data/content";

export default function Hero() {
  return (
    <section id="home" className="intro">
      <div className="intro-copy">
        <p className="eyebrow"><span className="accent-dot" /> Ry Reign · Portfolio</p>
        <h1>Hey, I’m Ry<span className="accent">.</span></h1>
        <p className="intro-description">I’m a software engineering student building web apps and exploring IT support.</p>
        <div className="intro-actions">
          <a className="primary-link" href="#projects">View projects <ArrowDown size={16} /></a>
          <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
        </div>
        <p className="intro-location">{personalInfo.location}</p>
      </div>
      <div className="mask-panel">
        <div className="mask-stage"><MaskScene /></div>
        <p className="mask-caption">Interactive 3D model <span>·</span> Drag to rotate</p>
      </div>
    </section>
  );
}
