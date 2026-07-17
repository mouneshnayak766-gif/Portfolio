import { useState, useEffect, useRef } from "react";

// ─── STATIC DATA ─────────────────────────────────────────────────────────────
const ME = {
  name: "Mounesh Nayak",
  roles: ["Java Backend Developer", "Spring Boot Engineer", "Full-Stack Developer", "Open Source Contributor"],
  tagline: "Building scalable web applications with Java, Spring Boot, React & MySQL.",
  email: "mounesh.nayak@example.com",
  phone: "+91 98XXXXXXXX",
  location: "Karnataka, India",
  github: "https://github.com/mounesh-nayak",
  linkedin: "https://linkedin.com/in/mounesh-nayak",
  about: "Computer Science Engineering graduate passionate about backend development. I build production-grade systems using Java and Spring Boot, design clean REST APIs, and integrate them with React frontends backed by MySQL. I'm seeking a Software Developer role where I can contribute from day one and keep growing as an engineer.",
  objective: "To secure a Software Developer position where I can apply backend skills to real-world engineering challenges, contribute to scalable system design, and grow alongside a strong engineering team.",
  education: [
    { degree: "B.Tech – Computer Science & Engineering", institution: "Sharnbasva University", period: "2022 – 2026", grade: "CGPA: 8.2" },
    { degree: "Pre-University (12th) – PCMB", institution: "Karnataka State Board", period: "2020 – 2022", grade: "81%" },
  ],
  stats: [
    { label: "Projects Built", value: 12 },
    { label: "GitHub Repos", value: 28 },
    { label: "Problems Solved", value: 300 },
    { label: "Certifications", value: 5 },
  ],
};

const SKILLS = {
  Backend: [
    { name: "Java", pct: 90 }, { name: "Spring Boot", pct: 85 },
    { name: "Spring Security", pct: 80 }, { name: "JWT Auth", pct: 78 },
    { name: "REST APIs", pct: 88 }, { name: "Maven", pct: 75 },
  ],
  Frontend: [
    { name: "React", pct: 75 }, { name: "JavaScript", pct: 78 },
    { name: "Tailwind CSS", pct: 80 }, { name: "HTML / CSS", pct: 85 },
  ],
  Database: [
    { name: "MySQL", pct: 82 }, { name: "PostgreSQL", pct: 68 }, { name: "Spring Data JPA", pct: 78 },
  ],
  "Tools & Platforms": [
    { name: "Git & GitHub", pct: 85 }, { name: "VS Code", pct: 90 },
    { name: "Postman", pct: 82 }, { name: "Docker", pct: 55 },
  ],
};

const PROJECTS = [
  { id:1, name:"FastCart E-Commerce", desc:"Full-stack e-commerce platform with real-time cart, JWT-secured admin panel, and Stripe-ready payment flow.", features:["JWT Authentication","Cart & Wishlist","Admin Dashboard","Product Management","Order Tracking"], tech:["Spring Boot","React","MySQL","JWT","Tailwind CSS"], github:"https://github.com/mounesh-nayak/fastcart", demo:"https://fastcart-demo.vercel.app", emoji:"🛒", color:"#6366f1" },
  { id:2, name:"Complaint Management System", desc:"Multi-role complaint tracking system with status workflows, email notifications, and analytics dashboard.", features:["Role-based access","Status pipeline","Email alerts","Analytics charts"], tech:["Spring Boot","React","MySQL","Spring Security"], github:"https://github.com/mounesh-nayak/complaint-mgmt", demo:"", emoji:"📋", color:"#8b5cf6" },
  { id:3, name:"Train Food Management", desc:"Passengers scan a QR code, browse the menu, pay, and track food delivery to their berth.", features:["QR-based ordering","Real-time tracking","Vendor dashboard","Payment gateway"], tech:["Flask","SQLite","Bootstrap","Python"], github:"https://github.com/mounesh-nayak/train-food", demo:"", emoji:"🚂", color:"#0ea5e9" },
  { id:4, name:"Email Spam Detector", desc:"NLP classifier trained on 5,500+ emails with 97.4% accuracy, served via a Flask REST endpoint.", features:["TF-IDF vectorizer","Naïve Bayes","REST API endpoint","97.4% accuracy"], tech:["Python","scikit-learn","Flask","NLTK"], github:"https://github.com/mounesh-nayak/spam-detector", demo:"", emoji:"📧", color:"#10b981" },
  { id:5, name:"Student Result Portal", desc:"Web app for students to view results and for faculty to publish marks securely with role-based access.", features:["Role-based auth","Result upload (CSV)","PDF export","Email notification"], tech:["Spring Boot","Thymeleaf","MySQL","Bootstrap"], github:"https://github.com/mounesh-nayak/result-portal", demo:"", emoji:"🎓", color:"#f59e0b" },
  { id:6, name:"Inventory Tracker CLI", desc:"Command-line inventory management tool with CSV import/export, low-stock alerts, and SQLite persistence.", features:["CSV import/export","Low-stock alerts","Category filtering","SQLite storage"], tech:["Python","SQLite","Click CLI"], github:"https://github.com/mounesh-nayak/inventory-cli", demo:"", emoji:"📦", color:"#ec4899" },
];

const EXPERIENCE = [
  { title:"Backend Development Intern", org:"Tech Startup (Remote)", period:"Jan 2025 – Apr 2025", type:"Internship", color:"#0ea5e9", points:["Built 12 REST API endpoints using Spring Boot and Spring Security","Designed MySQL schema for a multi-tenant SaaS application","Reduced average API response time by 34% via query optimisation"] },
  { title:"Freelance Full-Stack Developer", org:"Self-employed", period:"Jun 2024 – Present", type:"Freelance", color:"#8b5cf6", points:["Delivered complaint management system for a local NGO (React + Spring Boot)","Integrated Razorpay payment gateway for a retail client","Maintained a Flask-based inventory tool for 2 long-term clients"] },
  { title:"Academic Capstone Project Lead", org:"Sharnbasva University", period:"Aug 2024 – Mar 2025", type:"Academic", color:"#10b981", points:["Led a team of 4 to build FastCart end-to-end over 6 months","Presented to a faculty panel of 5; graded Outstanding","Open-sourced the codebase with full documentation on GitHub"] },
];

const CERTIFICATIONS = [
  { name:"Java Programming Masterclass", issuer:"Udemy", year:"2024", emoji:"☕", color:"#f59e0b" },
  { name:"Spring Boot & Spring Framework", issuer:"Udemy", year:"2024", emoji:"🍃", color:"#10b981" },
  { name:"SQL for Beginners – MySQL", issuer:"Coursera", year:"2023", emoji:"🗄️", color:"#0ea5e9" },
  { name:"AWS Cloud Practitioner Essentials", issuer:"AWS / Coursera", year:"2025", emoji:"☁️", color:"#6366f1" },
  { name:"React – The Complete Guide", issuer:"Udemy", year:"2024", emoji:"⚛️", color:"#8b5cf6" },
];

const GITHUB_STATS = {
  repos:28, stars:47, contributions:340,
  languages:[
    { name:"Java", pct:52, color:"#f59e0b" }, { name:"JavaScript", pct:22, color:"#6366f1" },
    { name:"Python", pct:16, color:"#10b981" }, { name:"HTML/CSS", pct:10, color:"#0ea5e9" },
  ],
  topRepos:[
    { name:"fastcart", stars:18, forks:6, lang:"Java" }, { name:"complaint-mgmt", stars:12, forks:3, lang:"Java" },
    { name:"spam-detector", stars:9, forks:2, lang:"Python" }, { name:"train-food", stars:8, forks:2, lang:"Python" },
  ],
};

const ACHIEVEMENTS = [
  { title:"Hackathon Runner-Up", event:"TechFest 2024 – Sharnbasva University", desc:"Built an AI-powered hospital triage bot in 24 hrs; finished 2nd among 80 teams.", emoji:"🥈" },
  { title:"Top 5% on LeetCode", event:"Competitive Programming", desc:"Solved 300+ problems; rated top 5% for Java submissions in Q1 2025.", emoji:"💡" },
  { title:"Open Source Contributor", event:"GitHub", desc:"3 PRs merged into Spring Boot template repos with 900+ combined stars.", emoji:"🌐" },
  { title:"Best Project Award", event:"University Annual Exhibition 2025", desc:"FastCart selected as the best student project across all CS batches.", emoji:"🏆" },
];

// ─── HOOKS ───────────────────────────────────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useTyping(words, speed = 75, pause = 1800) {
  const [text, setText] = useState("");
  const state = useRef({ wIdx: 0, cIdx: 0, del: false });
  useEffect(() => {
    const { wIdx, cIdx, del } = state.current;
    const word = words[wIdx];
    const delay = del ? speed / 2 : cIdx === word.length ? pause : speed;
    const t = setTimeout(() => {
      if (!del && cIdx === word.length) { state.current.del = true; return; }
      if (del && cIdx === 0) { state.current.del = false; state.current.wIdx = (wIdx + 1) % words.length; return; }
      state.current.cIdx += del ? -1 : 1;
      setText(words[state.current.wIdx].slice(0, state.current.cIdx));
    }, delay);
    return () => clearTimeout(t);
  });
  return text;
}

function useCounter(target, active, dur = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = null;
    const tick = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      setVal(Math.round(p * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target, dur]);
  return val;
}

// ─── SHARED ──────────────────────────────────────────────────────────────────
function SectionHead({ label, dark }) {
  return (
    <div className="mb-12">
      <p className="text-indigo-500 text-xs font-bold tracking-widest uppercase mb-2">{label}</p>
      <h2 className={`font-display text-4xl font-extrabold leading-tight ${dark ? "text-slate-100" : "text-slate-900"}`}>{label}</h2>
      <div className="mt-3 w-12 h-1 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
    </div>
  );
}

function Pill({ label, color, bg }) {
  return (
    <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold"
      style={{ background: bg || `${color}18`, color: color || "#6366f1" }}>
      {label}
    </span>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
function Nav({ dark, toggle }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };
  const links = ["about","skills","projects","experience","certifications","github","achievements","contact"];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md
      ${scrolled ? (dark ? "bg-slate-950/95 border-b border-slate-800 shadow-lg" : "bg-white/95 border-b border-slate-200 shadow-lg") : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <span className="font-display font-extrabold text-lg text-indigo-500">
          MN<span className={dark ? "text-slate-300" : "text-slate-700"}>.dev</span>
        </span>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <button key={l} onClick={() => go(l)}
              className={`text-sm font-medium capitalize transition-colors bg-transparent border-none cursor-pointer
                ${dark ? "text-slate-400 hover:text-indigo-400" : "text-slate-500 hover:text-indigo-600"}`}>
              {l}
            </button>
          ))}
          <button onClick={toggle}
            className={`p-2 rounded-lg text-base transition-colors border-none cursor-pointer
              ${dark ? "bg-slate-800 text-yellow-400 hover:bg-slate-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Mobile */}
        <div className="flex md:hidden items-center gap-2">
          <button onClick={toggle}
            className={`p-2 rounded-lg text-base border-none cursor-pointer ${dark ? "bg-slate-800 text-yellow-400" : "bg-slate-100 text-slate-600"}`}>
            {dark ? "☀️" : "🌙"}
          </button>
          <button onClick={() => setOpen(!open)}
            className={`p-2 rounded-lg text-lg border-none cursor-pointer ${dark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700"}`}>
            ☰
          </button>
        </div>
      </div>

      {open && (
        <div className={`md:hidden px-5 pb-4 pt-2 border-t ${dark ? "bg-slate-950 border-slate-800" : "bg-white border-slate-100"}`}>
          {links.map(l => (
            <button key={l} onClick={() => go(l)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium capitalize border-none cursor-pointer transition-colors
                ${dark ? "text-slate-300 hover:bg-slate-800 hover:text-indigo-400" : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"}`}>
              {l}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero({ dark }) {
  const role = useTyping(ME.roles);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className={`relative min-h-screen flex items-center overflow-hidden pt-16
      ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      {/* dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-40"
        style={{ backgroundImage: `radial-gradient(circle at 1px 1px, ${dark?"#334155":"#cbd5e1"} 1px, transparent 0)`, backgroundSize:"28px 28px" }} />
      {/* glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background:"radial-gradient(circle,rgba(99,102,241,0.13) 0%,transparent 70%)" }} />

      <div className="relative max-w-6xl mx-auto px-5 py-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 border
            ${dark ? "bg-indigo-950 text-indigo-400 border-indigo-800" : "bg-indigo-50 text-indigo-600 border-indigo-200"}`}>
            <span className="w-2 h-2 rounded-full bg-green-400" style={{ animation:"pulse-dot 2s infinite" }} />
            Available for opportunities
          </div>

          <h1 className={`font-display text-5xl sm:text-6xl font-black leading-tight mb-4
            ${dark ? "text-slate-50" : "text-slate-900"}`}>
            Hi, I'm<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">
              {ME.name}
            </span>
          </h1>

          <div className="font-mono-code text-lg sm:text-xl text-indigo-500 flex items-center gap-2 mb-5">
            <span className="opacity-50">&gt;</span>
            <span>{role}</span>
            <span style={{ animation:"blink 1s step-end infinite" }}>▋</span>
          </div>

          <p className={`text-base sm:text-lg leading-relaxed mb-8 max-w-lg
            ${dark ? "text-slate-400" : "text-slate-600"}`}>
            {ME.tagline}
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <button onClick={() => go("projects")}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-sm
                hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-500/25 border-none cursor-pointer">
              View Projects
            </button>
            <button onClick={() => alert("Attach your resume PDF and wire this button!")}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer
                ${dark ? "border border-slate-700 text-slate-300 hover:border-indigo-500 hover:text-indigo-400 bg-transparent" : "border border-slate-300 text-slate-700 hover:border-indigo-400 hover:text-indigo-600 bg-transparent"}`}>
              ↓ Resume
            </button>
            <button onClick={() => go("contact")}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer
                ${dark ? "border border-slate-700 text-slate-300 hover:border-violet-500 hover:text-violet-400 bg-transparent" : "border border-slate-300 text-slate-700 hover:border-violet-400 hover:text-violet-600 bg-transparent"}`}>
              Contact Me
            </button>
          </div>

          <div className="flex gap-5">
            {[{ icon:"⌥", label:"GitHub", href:ME.github },{ icon:"in", label:"LinkedIn", href:ME.linkedin },{ icon:"@", label:"Email", href:`mailto:${ME.email}` }].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className={`flex items-center gap-1.5 text-xs font-medium no-underline transition-colors
                  ${dark ? "text-slate-500 hover:text-indigo-400" : "text-slate-400 hover:text-indigo-600"}`}>
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black
                  ${dark ? "bg-slate-800" : "bg-slate-200"}`}>{s.icon}</span>
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right — Code Card */}
        <div className="hidden lg:block">
          <div className={`rounded-2xl overflow-hidden shadow-2xl border ${dark ? "border-slate-800" : "border-slate-200"}`}>
            <div className={`flex items-center gap-2 px-4 py-3 ${dark ? "bg-slate-800" : "bg-slate-100"}`}>
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <span className={`ml-2 text-xs font-mono ${dark ? "text-slate-500" : "text-slate-400"}`}>MouneshPortfolio.java</span>
            </div>
            <div className={`p-5 font-mono-code text-sm leading-7 ${dark ? "bg-slate-900 text-slate-300" : "bg-white text-slate-700"}`}>
              {[
                <span className="text-violet-400">@SpringBootApplication</span>,
                <><span className="text-sky-400">public class</span> <span className="text-yellow-300">MouneshPortfolio</span> {"{"}</>,
                <span className="opacity-0">.</span>,
                <>&nbsp;&nbsp;<span className="text-violet-400">@GetMapping</span>(<span className="text-green-400">"/about"</span>)</>,
                <>&nbsp;&nbsp;<span className="text-sky-400">public</span> <span className="text-yellow-300">Engineer</span> getMe() {"{"}</>,
                <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-sky-400">return</span> Engineer.builder()</>,
                <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.name(<span className="text-green-400">"Mounesh Nayak"</span>)</>,
                <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.stack(<span className="text-green-400">"Java · Spring · React"</span>)</>,
                <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.status(<span className="text-green-400">"Open to work ✅"</span>)</>,
                <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.build();</>,
                <>&nbsp;&nbsp;{"}"}</>,
                <>{"}"}</>,
              ].map((code, i) => (
                <div key={i} className="flex gap-4">
                  <span className={`w-5 text-right select-none shrink-0 ${dark ? "text-slate-700" : "text-slate-300"}`}>{i + 1}</span>
                  <span>{code}</span>
                </div>
              ))}
              <div className="mt-1 ml-9 w-2 h-4 bg-indigo-500 inline-block" style={{ animation:"blink 1s step-end infinite" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────
function StatCard({ label, value, dark, active }) {
  const count = useCounter(value, active);
  return (
    <div className={`text-center p-6 rounded-2xl border ${dark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
      <div className="text-4xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">
        {count}+
      </div>
      <div className={`text-xs font-medium mt-1 ${dark ? "text-slate-400" : "text-slate-500"}`}>{label}</div>
    </div>
  );
}

function About({ dark }) {
  const [ref, vis] = useInView();
  return (
    <section id="about" className={`py-24 ${dark ? "bg-slate-950" : "bg-white"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="About Me" dark={dark} />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Text col */}
          <div className={`lg:col-span-3 transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className={`text-base leading-relaxed mb-6 ${dark ? "text-slate-400" : "text-slate-600"}`}>{ME.about}</p>

            <div className={`p-5 rounded-2xl mb-8 border ${dark ? "bg-indigo-950 border-indigo-900" : "bg-indigo-50 border-indigo-200"}`}>
              <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-2">Career Objective</p>
              <p className={`text-sm leading-relaxed ${dark ? "text-indigo-300" : "text-indigo-700"}`}>{ME.objective}</p>
            </div>

            <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${dark ? "text-slate-500" : "text-slate-400"}`}>Education</p>
            {ME.education.map(e => (
              <div key={e.degree} className={`flex gap-4 p-4 rounded-xl mb-3 border ${dark ? "bg-slate-800/40 border-slate-700" : "bg-slate-50 border-slate-200"}`}>
                <div className="mt-1.5 w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                <div>
                  <p className={`font-semibold text-sm ${dark ? "text-slate-200" : "text-slate-800"}`}>{e.degree}</p>
                  <p className={`text-xs mt-0.5 ${dark ? "text-slate-500" : "text-slate-400"}`}>{e.institution} · {e.period}</p>
                  <p className="text-xs text-indigo-500 font-semibold mt-0.5">{e.grade}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats col */}
          <div className={`lg:col-span-2 transition-all duration-700 delay-150 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {ME.stats.map(s => <StatCard key={s.label} {...s} dark={dark} active={vis} />)}
            </div>
            <div className={`p-4 rounded-2xl border text-sm leading-relaxed ${dark ? "bg-slate-800 border-slate-700 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-500"}`}>
              <strong className="text-indigo-500">🎯 Currently:</strong> Preparing for placements & building FastCart v2 with microservices.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SKILLS ──────────────────────────────────────────────────────────────────
function SkillBar({ name, pct, dark }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between mb-1.5">
        <span className={`text-sm font-medium ${dark ? "text-slate-300" : "text-slate-700"}`}>{name}</span>
        <span className={`text-xs font-mono ${dark ? "text-slate-500" : "text-slate-400"}`}>{pct}%</span>
      </div>
      <div className={`h-1.5 rounded-full overflow-hidden ${dark ? "bg-slate-700" : "bg-slate-200"}`}>
        <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-1000 ease-out"
          style={{ width: vis ? `${pct}%` : "0%" }} />
      </div>
    </div>
  );
}

function Skills({ dark }) {
  const [ref, vis] = useInView();
  const catColors = { Backend:"#38bdf8", Frontend:"#a78bfa", Database:"#34d399", "Tools & Platforms":"#fbbf24" };
  return (
    <section id="skills" className={`py-24 ${dark ? "bg-slate-900" : "bg-slate-50"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="Skills" dark={dark} />
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 transition-opacity duration-700 ${vis ? "opacity-100" : "opacity-0"}`}>
          {Object.entries(SKILLS).map(([cat, items]) => (
            <div key={cat} className={`p-5 rounded-2xl border ${dark ? "bg-slate-800/50 border-slate-700" : "bg-white border-slate-200"}`}>
              <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: catColors[cat] }}>{cat}</p>
              {items.map(s => <SkillBar key={s.name} {...s} dark={dark} />)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROJECTS ────────────────────────────────────────────────────────────────
function Projects({ dark }) {
  const allTech = ["All", ...Array.from(new Set(PROJECTS.flatMap(p => p.tech)))];
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [ref, vis] = useInView();
  const filtered = PROJECTS.filter(p => {
    const okF = filter === "All" || p.tech.includes(filter);
    const okS = p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase());
    return okF && okS;
  });

  return (
    <section id="projects" className={`py-24 ${dark ? "bg-slate-950" : "bg-white"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="Projects" dark={dark} />
        {/* Controls */}
        <div className="flex flex-wrap gap-3 mb-8">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects…"
            className={`flex-1 min-w-48 px-4 py-2.5 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-indigo-500 transition-all
              ${dark ? "bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"}`} />
          <div className="flex flex-wrap gap-2">
            {allTech.map(t => (
              <button key={t} onClick={() => setFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border-none cursor-pointer transition-all
                  ${filter === t ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md" : dark ? "bg-slate-800 text-slate-400 hover:text-indigo-400" : "bg-slate-100 text-slate-500 hover:text-indigo-600"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {filtered.map((p, i) => (
            <div key={p.id}
              className={`rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1
                ${dark ? "bg-slate-900 border-slate-800 hover:border-slate-600" : "bg-white border-slate-200 hover:border-indigo-200 hover:shadow-lg"}`}
              style={{ transitionDelay:`${i*60}ms` }}>
              {/* Banner */}
              <div className="h-28 flex items-center justify-center text-4xl relative overflow-hidden"
                style={{ background:`linear-gradient(135deg,${p.color}14,${p.color}28)` }}>
                <div className="absolute inset-0" style={{ backgroundImage:`radial-gradient(circle at 1px 1px, ${p.color}22 1px, transparent 0)`, backgroundSize:"18px 18px" }} />
                <span className="drop-shadow-lg z-10">{p.emoji}</span>
              </div>
              <div className="p-5">
                <h3 className={`font-display font-bold text-base mb-2 ${dark ? "text-slate-100" : "text-slate-900"}`}>{p.name}</h3>
                <p className={`text-xs leading-relaxed mb-3 ${dark ? "text-slate-400" : "text-slate-600"}`}>{p.desc}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {p.features.map(f => <Pill key={f} label={f} color={dark?"#94a3b8":"#64748b"} bg={dark?"#1e293b":"#f8fafc"} />)}
                </div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {p.tech.map(t => <Pill key={t} label={t} color={p.color} />)}
                </div>
                <div className="flex gap-2">
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold no-underline border transition-colors
                      ${dark ? "bg-slate-800 text-slate-300 border-slate-700 hover:text-indigo-400" : "bg-slate-100 text-slate-600 border-slate-200 hover:text-indigo-600"}`}>
                    ⌥ GitHub
                  </a>
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold no-underline bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-500 hover:to-violet-500 transition-all">
                      ↗ Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className={`col-span-3 py-12 text-center text-sm ${dark ? "text-slate-500" : "text-slate-400"}`}>
              No projects match your filter.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────
function Experience({ dark }) {
  const [ref, vis] = useInView();
  return (
    <section id="experience" className={`py-24 ${dark ? "bg-slate-900" : "bg-slate-50"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="Experience" dark={dark} />
        <div className="relative">
          {/* Timeline line */}
          <div className={`absolute left-4 top-2 bottom-2 w-0.5 ${dark ? "bg-slate-800" : "bg-slate-200"}`} />
          <div className="space-y-6">
            {EXPERIENCE.map((e, i) => (
              <div key={e.title}
                className={`relative flex gap-0 transition-all duration-500 ${vis ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
                style={{ transitionDelay:`${i*120}ms` }}>
                {/* Dot */}
                <div className="relative shrink-0 w-9 flex justify-center pt-5">
                  <div className="w-3.5 h-3.5 rounded-full ring-4 ring-offset-2 shrink-0"
                    style={{ background:e.color, ringColor:`${e.color}33`, ringOffsetColor:dark?"#0f172a":"#f8fafc" }} />
                </div>
                <div className="flex-1 pl-4 pb-1">
                  <div className={`p-5 rounded-2xl border ${dark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
                    <div className="flex flex-wrap justify-between gap-2 mb-3">
                      <div>
                        <h3 className={`font-semibold text-sm ${dark ? "text-slate-100" : "text-slate-900"}`}>{e.title}</h3>
                        <p className={`text-xs mt-0.5 ${dark ? "text-slate-500" : "text-slate-400"}`}>{e.org}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Pill label={e.type} color={e.color} />
                        <span className={`text-xs ${dark ? "text-slate-600" : "text-slate-400"}`}>{e.period}</span>
                      </div>
                    </div>
                    <ul className="space-y-1 list-none p-0 m-0">
                      {e.points.map(pt => (
                        <li key={pt} className={`flex gap-2 text-xs leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>
                          <span className="text-indigo-500 shrink-0 mt-0.5">▸</span>{pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CERTIFICATIONS ──────────────────────────────────────────────────────────
function Certifications({ dark }) {
  const [ref, vis] = useInView();
  return (
    <section id="certifications" className={`py-24 ${dark ? "bg-slate-950" : "bg-white"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="Certifications" dark={dark} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTIFICATIONS.map((c, i) => (
            <div key={c.name}
              className={`flex gap-4 p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5
                ${dark ? "bg-slate-900 border-slate-800 hover:border-slate-600" : "bg-slate-50 border-slate-200 hover:border-indigo-200"}`}
              style={{ opacity:vis?1:0, transform:vis?"none":"translateY(16px)", transition:`all 0.5s ${i*70}ms ease` }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
                style={{ background:`${c.color}18` }}>
                {c.emoji}
              </div>
              <div>
                <p className={`font-semibold text-sm leading-tight ${dark ? "text-slate-200" : "text-slate-800"}`}>{c.name}</p>
                <p className={`text-xs mt-1 ${dark ? "text-slate-500" : "text-slate-400"}`}>{c.issuer} · {c.year}</p>
                <button className="text-xs text-indigo-500 hover:text-indigo-400 mt-1.5 font-semibold bg-transparent border-none cursor-pointer p-0">
                  View Certificate ↗
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── GITHUB ──────────────────────────────────────────────────────────────────
function GitHub({ dark }) {
  const [ref, vis] = useInView();
  return (
    <section id="github" className={`py-24 ${dark ? "bg-slate-900" : "bg-slate-50"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="GitHub Activity" dark={dark} />
        <div className={`grid grid-cols-3 gap-4 mb-5 transition-opacity duration-700 ${vis ? "opacity-100" : "opacity-0"}`}>
          {[{ icon:"📁", label:"Public Repos", value:GITHUB_STATS.repos },{ icon:"⭐", label:"Total Stars", value:GITHUB_STATS.stars },{ icon:"📊", label:"Contributions (yr)", value:GITHUB_STATS.contributions }].map(s => (
            <div key={s.label} className={`text-center p-6 rounded-2xl border ${dark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-3xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">{s.value}</div>
              <div className={`text-xs mt-1 ${dark ? "text-slate-500" : "text-slate-400"}`}>{s.label}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-5 rounded-2xl border ${dark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
            <p className={`text-sm font-bold mb-4 ${dark ? "text-slate-200" : "text-slate-800"}`}>Most Used Languages</p>
            {GITHUB_STATS.languages.map(l => (
              <div key={l.name} className="mb-3">
                <div className="flex justify-between mb-1.5">
                  <span className={`text-sm ${dark ? "text-slate-300" : "text-slate-700"}`}>{l.name}</span>
                  <span className={`text-xs font-mono ${dark ? "text-slate-500" : "text-slate-400"}`}>{l.pct}%</span>
                </div>
                <div className={`h-1.5 rounded-full overflow-hidden ${dark ? "bg-slate-700" : "bg-slate-200"}`}>
                  <div className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width:vis?`${l.pct}%`:"0%", background:l.color }} />
                </div>
              </div>
            ))}
            <a href={ME.github} target="_blank" rel="noopener noreferrer"
              className="inline-block mt-3 text-sm font-semibold text-indigo-500 hover:text-indigo-400 no-underline">
              View GitHub profile ↗
            </a>
          </div>
          <div className={`p-5 rounded-2xl border ${dark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
            <p className={`text-sm font-bold mb-4 ${dark ? "text-slate-200" : "text-slate-800"}`}>Top Repositories</p>
            {GITHUB_STATS.topRepos.map(r => (
              <div key={r.name} className={`flex justify-between items-center py-2.5 border-b last:border-0 ${dark ? "border-slate-700" : "border-slate-100"}`}>
                <div>
                  <p className={`text-sm font-semibold ${dark ? "text-indigo-400" : "text-indigo-600"}`}>{r.name}</p>
                  <Pill label={r.lang} color={dark?"#64748b":"#94a3b8"} bg={dark?"#0f172a":"#f1f5f9"} />
                </div>
                <div className={`flex gap-3 text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>
                  <span>⭐ {r.stars}</span>
                  <span>⑂ {r.forks}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── ACHIEVEMENTS ────────────────────────────────────────────────────────────
function Achievements({ dark }) {
  const [ref, vis] = useInView();
  return (
    <section id="achievements" className={`py-24 ${dark ? "bg-slate-950" : "bg-white"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="Achievements" dark={dark} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((a, i) => (
            <div key={a.title}
              className={`flex gap-4 p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5
                ${dark ? "bg-slate-900 border-slate-800 hover:border-indigo-800" : "bg-slate-50 border-slate-200 hover:border-indigo-200"}`}
              style={{ opacity:vis?1:0, transform:vis?"none":"translateY(16px)", transition:`all 0.5s ${i*80}ms ease` }}>
              <span className="text-3xl shrink-0">{a.emoji}</span>
              <div>
                <h3 className={`font-bold text-sm ${dark ? "text-slate-100" : "text-slate-900"}`}>{a.title}</h3>
                <p className="text-xs font-semibold text-indigo-500 my-1">{a.event}</p>
                <p className={`text-xs leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────
function Contact({ dark }) {
  const [ref, vis] = useInView();
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email = "Valid email required";
    if (form.message.length < 10) e.message = "At least 10 characters";
    return e;
  };
  const submit = () => {
    const e = validate(); setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1400);
  };

  const fieldCls = (key) =>
    `w-full px-4 py-2.5 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-indigo-500 transition-all
    ${errors[key] ? "border-red-500" : dark ? "border-slate-700" : "border-slate-200"}
    ${dark ? "bg-slate-900 text-slate-200 placeholder-slate-600" : "bg-slate-50 text-slate-800 placeholder-slate-400"}`;

  return (
    <section id="contact" className={`py-24 ${dark ? "bg-slate-900" : "bg-slate-50"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="Contact" dark={dark} />
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Info */}
          <div>
            <p className={`text-base leading-relaxed mb-8 ${dark ? "text-slate-400" : "text-slate-600"}`}>
              Open to full-time roles, internships, and freelance projects. Drop a message — I respond within 24 hours.
            </p>
            {[{ icon:"📧", label:ME.email },{ icon:"📱", label:ME.phone },{ icon:"📍", label:ME.location }].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-4 mb-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg border shrink-0
                  ${dark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>{icon}</div>
                <span className={`text-sm ${dark ? "text-slate-300" : "text-slate-700"}`}>{label}</span>
              </div>
            ))}
            <div className="flex gap-3 mt-4">
              {[{ icon:"⌥", href:ME.github },{ icon:"in", href:ME.linkedin },{ icon:"@", href:`mailto:${ME.email}` }].map((s,i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black no-underline border transition-all hover:-translate-y-0.5
                    ${dark ? "bg-slate-800 border-slate-700 text-slate-400 hover:border-indigo-500 hover:text-indigo-400" : "bg-white border-slate-200 text-slate-500 hover:border-indigo-400 hover:text-indigo-600"}`}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          {sent ? (
            <div className={`flex flex-col items-center justify-center p-10 rounded-2xl border text-center
              ${dark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
              <div className="text-5xl mb-4">✅</div>
              <h3 className={`font-bold text-lg mb-2 ${dark ? "text-slate-100" : "text-slate-900"}`}>Message sent!</h3>
              <p className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>I'll get back to you within 24 hours.</p>
              <button onClick={() => { setSent(false); setForm({ name:"", email:"", message:"" }); }}
                className="mt-4 text-sm text-indigo-500 hover:text-indigo-400 bg-transparent border-none cursor-pointer font-semibold">
                Send another →
              </button>
            </div>
          ) : (
            <div className={`p-6 rounded-2xl border space-y-4 ${dark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
              {[["name","Your Name","text","Mounesh Nayak"],["email","Email Address","email","you@example.com"]].map(([key, label, type, ph]) => (
                <div key={key}>
                  <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${dark ? "text-slate-400" : "text-slate-500"}`}>{label}</label>
                  <input type={type} value={form[key]} placeholder={ph} onChange={e => setForm({ ...form, [key]:e.target.value })}
                    className={fieldCls(key)} />
                  {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
                </div>
              ))}
              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${dark ? "text-slate-400" : "text-slate-500"}`}>Message</label>
                <textarea rows={4} placeholder="Hi Mounesh, I'd like to discuss…" value={form.message}
                  onChange={e => setForm({ ...form, message:e.target.value })}
                  className={`${fieldCls("message")} resize-none`} />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
              </div>
              <button onClick={submit} disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-sm
                  hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-500/25 border-none cursor-pointer
                  disabled:opacity-60 disabled:cursor-not-allowed">
                {loading ? "Sending…" : "Send Message →"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer({ dark }) {
  const links = ["about","skills","projects","experience","contact"];
  return (
    <footer className={`py-8 border-t ${dark ? "bg-slate-950 border-slate-800" : "bg-white border-slate-200"}`}>
      <div className="max-w-6xl mx-auto px-5 flex flex-wrap items-center justify-between gap-4">
        <span className="font-display font-extrabold text-lg text-indigo-500">
          MN<span className={dark ? "text-slate-500" : "text-slate-400"}>.dev</span>
        </span>
        <div className="flex gap-5 flex-wrap">
          {links.map(l => (
            <button key={l} onClick={() => document.getElementById(l)?.scrollIntoView({ behavior:"smooth" })}
              className={`text-xs font-medium capitalize bg-transparent border-none cursor-pointer transition-colors
                ${dark ? "text-slate-500 hover:text-indigo-400" : "text-slate-400 hover:text-indigo-600"}`}>
              {l}
            </button>
          ))}
        </div>
        <p className={`text-xs ${dark ? "text-slate-700" : "text-slate-300"}`}>© {new Date().getFullYear()} Mounesh Nayak</p>
      </div>
    </footer>
  );
}

// ─── ROOT ────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [dark, setDark] = useState(true);
  return (
    <div className={dark ? "dark" : ""}>
      <Nav dark={dark} toggle={() => setDark(d => !d)} />
      <Hero dark={dark} />
      <About dark={dark} />
      <Skills dark={dark} />
      <Projects dark={dark} />
      <Experience dark={dark} />
      <Certifications dark={dark} />
      <GitHub dark={dark} />
      <Achievements dark={dark} />
      <Contact dark={dark} />
      <Footer dark={dark} />
    </div>
  );
}
