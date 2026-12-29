import React from "react";
import { skills } from "../data/content";

const groups = [
  { title: "Front end", names: ["HTML", "CSS / Tailwind", "JavaScript", "React"] },
  { title: "Back end & data", names: ["Python / FastAPI", "SQL", "MongoDB"] },
  { title: "Tools & design", names: ["Git / GitHub", "UI / UX design", "Chrome Extension API"] },
];

export default function Skills() {
  return (
    <section id="skills" className="content-section">
      <div className="section-heading"><p className="eyebrow">04 / Skills</p><h2>Tools I work with</h2></div>
      <div className="skill-groups">
        {groups.map((group) => (
          <div key={group.title} className="skill-group">
            <h3>{group.title}</h3>
            <ul>{group.names.filter((name) => skills.some((skill) => skill.name === name)).map((name) => <li key={name}>{name}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
