import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#home" className="wordmark" onClick={() => setOpen(false)}>Ry<span className="accent">.</span></a>
        <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          {navLinks.filter((link) => link.label !== "Home").map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label === "Training" ? "Education" : link.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
