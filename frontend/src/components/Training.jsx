import React from "react";
import { training } from "../data/content";

export default function Training() {
  return (
    <section id="training" className="content-section">
      <div className="section-heading"><p className="eyebrow">03 / Education</p><h2>Education</h2></div>
      {training.map((item) => (
        <article className="education-card" key={item.id}>
          <p className="eyebrow">{item.company} · {item.location}</p>
          <h3>{item.role}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </section>
  );
}
