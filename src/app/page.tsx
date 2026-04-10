"use client";

import { motion } from "framer-motion";
import { 
  GitBranch as Github, 
  Link as Linkedin, 
  Mail, 
  ExternalLink, 
  Award, 
  ChevronRight,
  MessageSquare,
  Database,
  BarChart3,
  ShieldCheck,
  Globe,
  Briefcase
} from "lucide-react";
import { personalInfo, stats, skillCategories, experience, featuredProjects, certifications } from "@/data/resume-data";
import { useState } from "react";
import { useChat } from "ai/react";

export default function PortfolioPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { messages, input, handleInputChange, handleSubmit } = useChat();

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-cyan-500/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-indigo-500/10 blur-[100px] rounded-full" />
        
        <div className="text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-neural-cyan via-neural-purple to-neural-pink bg-clip-text text-transparent pb-2">
              {personalInfo.name}
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 font-medium mt-4">
              {personalInfo.title}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center gap-4"
          >
            <a href={`mailto:${personalInfo.email}`} className="bg-neural-cyan text-neural-bg px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform flex items-center gap-2">
              <Mail className="w-4 h-4" /> Contact Me
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="border border-neural-border bg-white/5 backdrop-blur-sm px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors flex items-center gap-2">
              <Github className="w-4 h-4" /> GitHub
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto pt-12"
          >
            {stats.map((stat, i) => (
              <div key={i} className="space-y-1">
                <div className="text-3xl font-bold text-neural-cyan">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="space-y-12">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-bold glow-cyan">Technical Arsenal</h2>
          <div className="h-px flex-1 bg-neural-border" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="neural-card p-6 space-y-4"
            >
              <div className="text-3xl bg-white/5 w-12 h-12 flex items-center justify-center rounded-lg border border-neural-border" style={{ borderColor: category.color + "40" }}>
                {category.icon}
              </div>
              <h3 className="text-xl font-bold" style={{ color: category.color }}>{category.name}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, j) => (
                  <li key={j} className="flex items-center gap-2 text-slate-400 text-sm italic">
                    <ChevronRight className="w-3 h-3 text-neural-cyan opacity-50" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="space-y-16">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-bold glow-purple">Career Trajectory</h2>
          <div className="h-px flex-1 bg-neural-border" />
        </div>

        <div className="space-y-12">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-12 border-l-2 border-neural-border group"
            >
              <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-neural-bg border-2 border-neural-purple group-hover:scale-125 group-hover:bg-neural-purple transition-all shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-neural-cyan transition-colors">{exp.title}</h3>
                  <div className="text-neural-cyan font-medium">{exp.company}</div>
                </div>
                <div className="text-sm font-bold px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-neural-border whitespace-nowrap">
                  {exp.period}
                </div>
              </div>

              <div className="neural-card p-6 bg-white/5">
                <p className="text-slate-300 mb-6 leading-relaxed italic border-l-2 border-neural-cyan/30 pl-4">
                  {exp.description}
                </p>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {exp.highlights.map((highlight, j) => (
                    <div key={j} className="flex gap-3 text-sm text-slate-400">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neural-cyan shrink-0" />
                      {highlight}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t, k) => (
                    <span key={k} className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded bg-neural-purple/10 text-neural-purple border border-neural-purple/20">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Showcase */}
      <section id="projects" className="space-y-12">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-bold glow-cyan">Featured Initiatives</h2>
          <div className="h-px flex-1 bg-neural-border" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="neural-card flex flex-col h-full bg-white/[0.02]"
            >
              <div className="h-2 w-full" style={{ backgroundColor: project.domainColor }} />
              <div className="p-8 space-y-4 flex-1">
                <div className="flex justify-between items-start">
                  <div className="text-[10px] uppercase tracking-widest font-black text-slate-500 mb-2">{project.domain}</div>
                  <Database className="w-5 h-5 text-neural-cyan opacity-20" />
                </div>
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed italic">{project.description}</p>
                <div className="bg-neural-cyan/5 border border-neural-cyan/10 p-4 rounded-lg">
                  <div className="text-[10px] uppercase font-black text-neural-cyan mb-1 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Impact
                  </div>
                  <p className="text-sm font-medium text-slate-200">{project.impact}</p>
                </div>
              </div>
              <div className="px-8 py-6 border-t border-neural-border flex flex-wrap gap-2">
                {project.tech.map((t, j) => (
                  <span key={j} className="text-[9px] font-bold text-slate-500 uppercase">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Certifications Section */}
      <section className="neural-card p-12 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
          <Award className="w-48 h-48 text-neural-amber" />
        </div>
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 text-neural-amber mb-4">
            <Award className="w-6 h-6" />
            <h2 className="text-xl font-bold tracking-widest uppercase">Certifications & Growth</h2>
          </div>
          {certifications.map((cert, i) => (
            <div key={i} className="space-y-2">
              <h3 className="text-3xl font-bold italic">{cert.title}</h3>
              <p className="text-neural-cyan font-medium">{cert.issuer} • {cert.date}</p>
              <p className="text-slate-400 mt-4 leading-relaxed">
                {cert.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* AI Chat Drawer Placeholder */}
      <div className="fixed bottom-8 right-8 z-50">
        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="bg-neural-cyan text-neural-bg w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:rotate-12 transition-all group"
        >
          <MessageSquare className="w-6 h-6 group-hover:scale-110" />
        </button>
      </div>

      {isChatOpen && (
        <div className="fixed bottom-28 right-8 w-80 md:w-96 h-[500px] z-50 bg-neural-surface border border-neural-border rounded-2xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl">
          <div className="bg-neural-card p-4 border-b border-neural-border flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-neural-cyan flex items-center justify-center text-neural-bg font-bold text-xs italic">GB</div>
              <div>
                <div className="text-xs font-black uppercase text-neural-cyan tracking-widest">Assistant</div>
                <div className="text-[10px] text-slate-400">Ask about her experience</div>
              </div>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="text-slate-500 hover:text-white">×</button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-slate-500 mt-20 text-sm">
                How can I help you today regarding Gangabai's career?
              </div>
            )}
            {messages.map((m: any) => (
              <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] p-3 rounded-xl text-sm ${m.role === "user" ? "bg-neural-cyan text-neural-bg font-medium" : "bg-white/5 border border-white/10 text-slate-300 italic"}`}>
                  {m.content}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="p-4 border-t border-neural-border bg-neural-card">
            <input
              value={input}
              onChange={handleInputChange}
              className="w-full bg-neural-bg border border-neural-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neural-cyan text-white italic"
              placeholder="Ask anything..."
            />
          </form>
        </div>
      )}

      {/* Footer */}
      <footer className="pt-24 pb-12 text-center space-y-8">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-neural-border to-transparent" />
        <div className="flex justify-center gap-6">
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-neural-cyan"><Linkedin className="w-6 h-6" /></a>
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-neural-cyan"><Github className="w-6 h-6" /></a>
          <a href={`mailto:${personalInfo.email}`} className="text-slate-500 hover:text-neural-cyan"><Mail className="w-6 h-6" /></a>
        </div>
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] font-black text-slate-500 italic">
            Built by <a href="https://www.intelliforge.tech/" target="_blank" className="text-neural-cyan hover:underline">IntelliForge AI</a>
          </p>
          <div className="text-[10px] text-slate-600 font-bold italic">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All corporate identifiers belong to their respective owners.
          </div>
          <p className="text-[10px] text-slate-700 max-w-sm mx-auto">
            Want a neural profile like this? <a href="https://chat.whatsapp.com/LDqzLHYMlhg9GiO0yRrUOS?mode=gi_t" className="text-neural-cyan" target="_blank">Join our community</a>.
          </p>
        </div>
      </footer>
    </main>
  );
}
