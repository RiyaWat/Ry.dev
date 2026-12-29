import React, { useState } from "react";
import { personalInfo } from "../data/content";
import { Send, Mail, Github, Linkedin } from "lucide-react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // No backend: the form opens the visitor's email app with everything filled in.
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in name, email and message.");
      return;
    }
    const subject = form.subject || `Hello from ${form.name}`;
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success("Opening your email app.");
  };

  return (
    <section id="contact" className="content-section contact-section">
      <div className="w-full">
        <div className="contact-grid">
          <div className="contact-info">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-red-600" />
              <span className="eyebrow">05 / Contact</span>
            </div>
            <h2 className="contact-title">
              Get in touch
            </h2>
            <p className="text-white/55 leading-relaxed max-w-md mb-10">
              I’m open to internship opportunities, projects, and conversations about tech.
            </p>

            <div className="space-y-4 text-sm">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-3 text-white/80 hover:text-red-500 transition-colors group">
                <Mail size={16} className="text-red-600/80" />
                <span className="mono break-all">{personalInfo.email}</span>
              </a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white/80 hover:text-red-500 transition-colors">
                <Github size={16} className="text-red-600/80" />
                <span className="mono">{personalInfo.githubLabel}</span>
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white/80 hover:text-red-500 transition-colors">
                <Linkedin size={16} className="text-red-600/80" />
                <span className="mono">{personalInfo.linkedinLabel}</span>
              </a>
              <div className="flex items-center gap-3 pt-4">
                <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="w-10 h-10 border border-white/10 hover:border-red-600 hover:text-red-500 text-white/70 flex items-center justify-center transition-colors">
                  <Github size={16} />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-10 h-10 border border-white/10 hover:border-red-600 hover:text-red-500 text-white/70 flex items-center justify-center transition-colors">
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2 block">Name *</label>
                <Input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="bg-transparent border-x-0 border-t-0 border-b border-white/15 rounded-none px-0 h-12 text-white focus-visible:ring-0 focus-visible:border-red-600"
                />
              </div>
              <div>
                <label className="mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2 block">Email *</label>
                <Input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="bg-transparent border-x-0 border-t-0 border-b border-white/15 rounded-none px-0 h-12 text-white focus-visible:ring-0 focus-visible:border-red-600"
                />
              </div>
              <div className="md:col-span-2">
                <label className="mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2 block">Subject</label>
                <Input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship / Project / Advice"
                  className="bg-transparent border-x-0 border-t-0 border-b border-white/15 rounded-none px-0 h-12 text-white focus-visible:ring-0 focus-visible:border-red-600"
                />
              </div>
              <div className="md:col-span-2">
                <label className="mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2 block">Message *</label>
                <Textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows={5}
                  className="bg-transparent border-x-0 border-t-0 border-b border-white/15 rounded-none px-0 text-white focus-visible:ring-0 focus-visible:border-red-600 resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="sticky-cta mt-10 inline-flex items-center gap-3 px-8 py-4 bg-red-600 text-white hover:bg-red-500 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300 mono uppercase tracking-[0.25em] text-xs"
            >
              Send Message
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
