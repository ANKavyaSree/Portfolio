import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import {
  Github, Linkedin, Mail, Phone, Download, ArrowRight, Code2, Database,
  Server, Layers, Sparkles, GraduationCap, Briefcase, Globe, ChevronUp,
  Copy, Check, Menu, X, MapPin, Trophy, Zap, Users, Lightbulb, Rocket,
} from "lucide-react";
import profileAsset from "@/assets/kavya-profile.png"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A.N. Kavya Sree — Full Stack Developer Portfolio" },
      { name: "description", content: "MCA student & full stack developer specializing in Java, Python, and React. Building scalable applications." },
    ],
  }),
  component: Portfolio,
});

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = {
  github: "https://github.com/ANKavyaSree",
  linkedin: "https://www.linkedin.com/in/kavyasree2005",
  leetcode: "https://leetcode.com/u/KavyasreeAN/",
  email: "ankavyasri11@gmail.com",
  phone: "+91 9346707808",
};

function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-1 origin-left z-[60]"
        children={<div className="h-full w-full" style={{ background: "var(--grad-primary)" }} />} />

      <AmbientBackground />

      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              className="h-14 w-14 rounded-full border-4 border-transparent"
              style={{ borderTopColor: "#8B5CF6", borderRightColor: "#06B6D4" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Strengths />
        <Languages />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full opacity-40 animate-blob"
        style={{ background: "radial-gradient(circle, #C4B5FD 0%, transparent 70%)" }} />
      <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full opacity-40 animate-blob"
        style={{ background: "radial-gradient(circle, #A5F3FC 0%, transparent 70%)", animationDelay: "3s" }} />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full opacity-30 animate-blob"
        style={{ background: "radial-gradient(circle, #FDE68A 0%, transparent 70%)", animationDelay: "6s" }} />
    </div>
  );
}

/* ---------- Navbar ---------- */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = NAV.map(n => document.getElementById(n.id));
      const y = window.scrollY + 120;
      for (const s of sections) {
        if (s && s.offsetTop <= y && s.offsetTop + s.offsetHeight > y) {
          setActive(s.id); break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}>
      <nav className={`mx-auto max-w-6xl px-4 sm:px-6`}>
        <div className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all ${scrolled ? "glass-strong" : "glass"}`}>
          <a href="#home" className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="h-8 w-8 rounded-xl grid place-items-center text-white"
              style={{ background: "var(--grad-primary)" }}>K</span>
            <span className="text-gradient">Kavya Sree</span>
          </a>
          <ul className="hidden md:flex items-center gap-1">
            {NAV.map(n => (
              <li key={n.id}>
                <a href={`#${n.id}`} className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-colors ${active === n.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  {n.label}
                  {active === n.id && (
                    <motion.span layoutId="navpill" className="absolute inset-0 -z-10 rounded-lg"
                      style={{ background: "linear-gradient(135deg, rgba(139,92,246,.12), rgba(6,182,212,.12))" }} />
                  )}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 btn-primary px-4 py-2 rounded-xl text-sm font-semibold">
            Hire Me <ArrowRight className="h-4 w-4" />
          </a>
          <button className="md:hidden p-2 rounded-lg" onClick={() => setOpen(o => !o)} aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="md:hidden mt-2 glass-strong rounded-2xl p-3"
            >
              {NAV.map(n => (
                <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}
                  className="block px-4 py-3 rounded-lg text-sm font-medium hover:bg-white/60">
                  {n.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

/* ---------- Hero ---------- */
const ROLES = ["MCA Student", "Full Stack Developer", "Problem Solver", "Java Enthusiast"];
function Typer() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const current = ROLES[i % ROLES.length];
    const speed = del ? 40 : 80;
    const t = setTimeout(() => {
      if (!del && text === current) { setTimeout(() => setDel(true), 1200); return; }
      if (del && text === "") { setDel(false); setI(i + 1); return; }
      setText(del ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i]);
  return <span className="text-gradient">{text}<span className="opacity-60">|</span></span>;
}

function Hero() {
  return (
    <section id="home" className="relative pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-xs font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for opportunities
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05]">
            Hi, I'm <span className="text-gradient">A.N. Kavya Sree</span>
          </h1>
          <p className="mt-5 text-2xl md:text-3xl font-display font-semibold">
            <Typer />
          </p>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Passionate about software development, problem-solving, and building scalable applications.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/resume.pdf"
              download="A.N.-Kavya-Sree-Resume.pdf"
              onClick={() => {
                try {
                  const key = "resume_downloads";
                  const n = Number(localStorage.getItem(key) || "0") + 1;
                  localStorage.setItem(key, String(n));
                  localStorage.setItem("resume_downloads_last", new Date().toISOString());
                  // Hook for analytics providers if present
                  (window as any).gtag?.("event", "resume_download", { count: n });
                  (window as any).plausible?.("Resume Download");
                  console.info("[analytics] resume_download", { count: n });
                } catch {}
              }}
              className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>

            <a href="#contact" className="glass-strong inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold hover:-translate-y-0.5 transition-transform">
              <Mail className="h-4 w-4" /> Contact Me
            </a>
            <a href={SOCIALS.github} target="_blank" rel="noreferrer" className="glass-strong inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold hover:-translate-y-0.5 transition-transform">
              <Github className="h-4 w-4" /> View GitHub
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3">
            {[
              { icon: Github, href: SOCIALS.github },
              { icon: Linkedin, href: SOCIALS.linkedin },
              { icon: Code2, href: SOCIALS.leetcode },
              { icon: Mail, href: `mailto:${SOCIALS.email}` },
            ].map((s, idx) => (
              <a key={idx} href={s.href} target="_blank" rel="noreferrer"
                className="h-11 w-11 grid place-items-center rounded-xl glass hover:-translate-y-0.5 transition-transform">
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 rounded-[3rem] opacity-60 blur-2xl"
            style={{ background: "var(--grad-primary)" }} />
          <div className="relative glass-strong rounded-[2rem] p-8">
            <div className="relative mx-auto h-56 w-56 rounded-full p-1" style={{ background: "var(--grad-primary)" }}>
              <div className="h-full w-full rounded-full bg-white overflow-hidden">
                <img src={profileAsset} alt="A.N. Kavya Sree" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="mt-6 text-center">
              <h3 className="font-display text-xl font-bold">A.N. Kavya Sree</h3>
              <p className="text-sm text-muted-foreground">MCA · Full Stack Developer</p>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[{ k: "CGPA", v: "9.21" }, { k: "B.Deg", v: "88%" }, { k: "Inter", v: "94%" }].map(s => (
                <div key={s.k} className="rounded-xl p-3 bg-white/60 border border-white/70">
                  <div className="text-lg font-bold text-gradient">{s.v}</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.k}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Floating tech icons */}
          {[
            { Icon: Code2, pos: "-top-4 -left-6", delay: 0 },
            { Icon: Database, pos: "top-1/3 -right-8", delay: 1 },
            { Icon: Layers, pos: "-bottom-4 left-8", delay: 2 },
            { Icon: Server, pos: "bottom-10 -right-4", delay: 1.5 },
          ].map(({ Icon, pos, delay }, i) => (
            <motion.div key={i} animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, delay }}
              className={`absolute ${pos} h-12 w-12 rounded-2xl glass-strong grid place-items-center`}>
              <Icon className="h-5 w-5" style={{ color: "#8B5CF6" }} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Section helpers ---------- */
function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }}
      className="text-center max-w-2xl mx-auto mb-14">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-semibold text-gradient">
        <Sparkles className="h-3 w-3" style={{ color: "#8B5CF6" }} /> {eyebrow}
      </div>
      <h2 className="mt-4 text-4xl md:text-5xl font-extrabold">{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </motion.div>
  );
}

function useCountUp(end: number, dur = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf = 0; const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setVal(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, dur]);
  return val;
}

function StatCard({ label, value, suffix = "" }: { label: string; value: number; suffix?: string }) {
  const v = useCountUp(value);
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      whileHover={{ y: -6 }} className="glass-strong rounded-2xl p-6 text-center">
      <div className="text-4xl font-extrabold text-gradient">
        {value % 1 === 0 ? Math.round(v) : v.toFixed(2)}{suffix}
      </div>
      <div className="mt-2 text-sm font-medium text-muted-foreground">{label}</div>
    </motion.div>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader eyebrow="About" title="A little about me" />
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="glass-strong rounded-3xl p-8">
            <p className="text-lg leading-relaxed text-foreground/80">
              Motivated MCA student with a strong academic record. Completed Bachelor's Degree with{" "}
              <span className="font-semibold text-gradient">88%</span> and currently pursuing MCA with a CGPA of{" "}
              <span className="font-semibold text-gradient">9.21</span>. Skilled in Java Full Stack, Python Full Stack,
              React, C, and web technologies. Passionate about software development, problem-solving, and building
              scalable applications.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Java", "Python", "React", "SQL", "Problem Solving"].map(t => (
                <span key={t} className="px-3 py-1 rounded-full text-xs font-medium bg-white/70 border border-white/80">{t}</span>
              ))}
            </div>
          </motion.div>
          <div className="grid grid-cols-2 gap-4">
            <StatCard label="MCA CGPA" value={9.21} />
            <StatCard label="Bachelor's Degree" value={88} suffix="%" />
            <StatCard label="Intermediate (MEC)" value={94} suffix="%" />
            <StatCard label="SSC GPA" value={10} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Education ---------- */
const EDU = [
  { title: "Master of Computer Applications (MCA)", meta: "Currently Pursuing", score: "CGPA 9.21", icon: GraduationCap },
  { title: "Bachelor's Degree — SV University", meta: "2022 – 2025", score: "88%", icon: GraduationCap },
  { title: "Intermediate (MEC)", meta: "Higher Secondary", score: "94%", icon: GraduationCap },
  { title: "SSC", meta: "Secondary School", score: "GPA 10", icon: GraduationCap },
];
function Education() {
  return (
    <section id="education" className="py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader eyebrow="Education" title="Academic journey" />
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-1/2"
            style={{ background: "linear-gradient(180deg, #8B5CF6, #06B6D4)" }} />
          <div className="space-y-10">
            {EDU.map((e, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`relative md:grid md:grid-cols-2 md:gap-10 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <div className={`pl-12 md:pl-0 ${i % 2 ? "md:text-left" : "md:text-right"}`}>
                  <div className="glass-strong rounded-2xl p-6 inline-block max-w-md">
                    <div className="text-xs font-semibold text-gradient uppercase tracking-wider">{e.meta}</div>
                    <h3 className="mt-1 text-xl font-bold">{e.title}</h3>
                    <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold"
                      style={{ background: "var(--grad-primary)", color: "white" }}>
                      <Trophy className="h-3.5 w-3.5" /> {e.score}
                    </div>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 h-8 w-8 rounded-full grid place-items-center text-white shadow-lg"
                  style={{ background: "var(--grad-primary)" }}>
                  <e.icon className="h-4 w-4" />
                </div>
                <div className="hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Skills ---------- */
const SKILL_GROUPS = [
  { title: "Frontend", icon: Layers, color: "#8B5CF6", skills: [
    { name: "HTML5", lvl: 92 }, { name: "CSS3", lvl: 88 }, { name: "Bootstrap", lvl: 85 }, { name: "React", lvl: 82 },
  ]},
  { title: "Backend", icon: Server, color: "#06B6D4", skills: [
    { name: "Java Full Stack", lvl: 88 }, { name: "Python Full Stack", lvl: 85 },
  ]},
  { title: "Programming", icon: Code2, color: "#F59E0B", skills: [
    { name: "Java", lvl: 90 }, { name: "Python", lvl: 86 }, { name: "C", lvl: 80 },
  ]},
  { title: "Database", icon: Database, color: "#8B5CF6", skills: [
    { name: "SQL", lvl: 88 }, { name: "Database Concepts", lvl: 85 },
  ]},
];
function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader eyebrow="Skills" title="Tools I build with" subtitle="A premium stack for end-to-end applications." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_GROUPS.map((g, i) => (
            <motion.div key={g.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.07 }} whileHover={{ y: -8 }}
              className="glass-strong rounded-3xl p-6">
              <div className="h-12 w-12 rounded-2xl grid place-items-center mb-4"
                style={{ background: `linear-gradient(135deg, ${g.color}22, ${g.color}11)` }}>
                <g.icon className="h-5 w-5" style={{ color: g.color }} />
              </div>
              <h3 className="font-bold text-lg">{g.title}</h3>
              <div className="mt-5 space-y-4">
                {g.skills.map(s => (
                  <div key={s.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium">{s.name}</span>
                      <span className="text-muted-foreground">{s.lvl}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.lvl}%` }}
                        viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full" style={{ background: "var(--grad-primary)" }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Projects ---------- */
const PROJECTS = [
  {
    title: "Library Management System",
    desc: "A system for managing books, users, and issue/return operations with clean data flow.",
    tech: ["Java", "SQL"], icon: Briefcase,
    gradient: "linear-gradient(135deg,#8B5CF6,#06B6D4)",
    code: "https://github.com/ANKavyaSree/Library_Management_System",
    demo: "https://library-management-system-yrip.onrender.com/",
  },
  {
    title: "CDC Project",
    desc: "Academic project showcasing software development and analytical skills end-to-end.",
    tech: ["Java", "Web Tech"], icon: Layers,
    gradient: "linear-gradient(135deg,#06B6D4,#F59E0B)",
    code: "https://github.com/ANKavyaSree/CDC",
    demo: "https://ankavyasree.github.io/CDC/",
  },
  {
    title: "Expense Tracker Backend",
    desc: "Backend modules for expense management, transaction tracking, and data handling.",
    tech: ["Python", "SQL"], icon: Database,
    gradient: "linear-gradient(135deg,#F59E0B,#8B5CF6)",
    code: "https://github.com/ANKavyaSree/Expense-Tracker",
    demo: "",
  },
];
function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader eyebrow="Projects" title="Things I've built" subtitle="Selected projects from coursework and personal exploration." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.article key={p.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }} whileHover={{ y: -10 }}
              className="group glass-strong rounded-3xl overflow-hidden flex flex-col">
              <div className="relative h-44 overflow-hidden" style={{ background: p.gradient }}>
                <div className="absolute inset-0 opacity-30"
                  style={{ background: "radial-gradient(circle at 30% 30%, white, transparent 60%)" }} />
                <p.icon className="absolute inset-0 m-auto h-16 w-16 text-white/90 group-hover:scale-110 transition-transform" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/70 border border-white/80">{t}</span>
                  ))}
                </div>
                <div className="mt-5 flex gap-2">
                  <a href={p.code} target="_blank" rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold glass hover:-translate-y-0.5 transition-transform">
                    <Github className="h-4 w-4" /> Code
                  </a>
                  {p.demo ? (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="flex-1 btn-primary inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold">
                      <Rocket className="h-4 w-4" /> Demo
                    </a>
                  ) : (
                    <span className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold glass opacity-60 cursor-not-allowed" title="Demo coming soon">
                      <Rocket className="h-4 w-4" /> Soon
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Strengths ---------- */
const STRENGTHS = [
  { label: "Confident", icon: Zap },
  { label: "Team Collaboration", icon: Users },
  { label: "Quick Learner", icon: Lightbulb },
  { label: "Adaptable", icon: Sparkles },
];
function Strengths() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader eyebrow="Strengths" title="What I bring" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STRENGTHS.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06 }} whileHover={{ y: -8 }}
              className="glass-strong rounded-3xl p-6 text-center">
              <div className="mx-auto h-14 w-14 rounded-2xl grid place-items-center text-white"
                style={{ background: "var(--grad-primary)" }}>
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-bold text-lg">{s.label}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Languages ---------- */
const LANGS = ["Telugu", "English", "Tamil", "Hindi"];
function Languages() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader eyebrow="Languages" title="Languages I speak" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {LANGS.map((l, i) => (
            <motion.div key={l} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05 }} whileHover={{ y: -6 }}
              className="glass-strong rounded-2xl p-6 text-center">
              <Globe className="mx-auto h-7 w-7 mb-2" style={{ color: "#8B5CF6" }} />
              <div className="font-semibold">{l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
function CopyButton({ value }: { value: string }) {
  const [done, setDone] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 1500); }}
      className="h-9 w-9 grid place-items-center rounded-lg glass hover:-translate-y-0.5 transition-transform" aria-label="Copy">
      {done ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
    </button>
  );
}
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader eyebrow="Contact" title="Let's build something" subtitle="Open to internships, full-time roles, and collaborations." />
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="glass-strong rounded-2xl p-5 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl grid place-items-center text-white" style={{ background: "var(--grad-primary)" }}>
                <Mail className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Email</div>
                <a href={`mailto:${SOCIALS.email}`} className="font-semibold truncate block">{SOCIALS.email}</a>
              </div>
              <CopyButton value={SOCIALS.email} />
            </div>
            <div className="glass-strong rounded-2xl p-5 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl grid place-items-center text-white" style={{ background: "var(--grad-primary)" }}>
                <Phone className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Phone</div>
                <a href={`tel:${SOCIALS.phone}`} className="font-semibold">{SOCIALS.phone}</a>
              </div>
              <CopyButton value={SOCIALS.phone} />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { Icon: Github, href: SOCIALS.github, label: "GitHub" },
                { Icon: Linkedin, href: SOCIALS.linkedin, label: "LinkedIn" },
                { Icon: Code2, href: SOCIALS.leetcode, label: "LeetCode" },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                  className="glass-strong rounded-2xl p-4 text-center hover:-translate-y-1 transition-transform">
                  <s.Icon className="mx-auto h-5 w-5 mb-2" style={{ color: "#8B5CF6" }} />
                  <div className="text-xs font-semibold">{s.label}</div>
                </a>
              ))}
            </div>
            <div className="glass rounded-2xl p-5 flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> Available remotely & open to relocation
            </div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 2500); }}
            className="glass-strong rounded-3xl p-7 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Name" placeholder="Your name" />
              <Field label="Email" type="email" placeholder="you@example.com" />
            </div>
            <Field label="Subject" placeholder="What's this about?" />
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message</label>
              <textarea required rows={5} placeholder="Write your message..."
                className="mt-1.5 w-full rounded-xl bg-white/70 border border-white/80 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/40 resize-none" />
            </div>
            <button className="btn-primary w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold">
              {sent ? <><Check className="h-4 w-4" /> Sent!</> : <>Send Message <ArrowRight className="h-4 w-4" /></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
function Field({ label, ...p }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input {...p} required
        className="mt-1.5 w-full rounded-xl bg-white/70 border border-white/80 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/40" />
    </div>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-strong rounded-3xl p-8 grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-lg">
              <span className="h-8 w-8 rounded-xl grid place-items-center text-white" style={{ background: "var(--grad-primary)" }}>K</span>
              <span className="text-gradient">Kavya Sree</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground max-w-xs">
              Building scalable, thoughtful software — one component at a time.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {NAV.map(n => (
                <li key={n.id}><a href={`#${n.id}`} className="text-muted-foreground hover:text-foreground">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3">Connect</h4>
            <div className="flex gap-2">
              {[
                { Icon: Github, href: SOCIALS.github },
                { Icon: Linkedin, href: SOCIALS.linkedin },
                { Icon: Code2, href: SOCIALS.leetcode },
                { Icon: Mail, href: `mailto:${SOCIALS.email}` },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noreferrer"
                  className="h-10 w-10 rounded-xl glass grid place-items-center hover:-translate-y-0.5 transition-transform">
                  <s.Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-6">
          © 2026 A.N. Kavya Sree. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

/* ---------- Back to top ---------- */
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 h-12 w-12 rounded-full btn-primary grid place-items-center"
          aria-label="Back to top">
          <ChevronUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
