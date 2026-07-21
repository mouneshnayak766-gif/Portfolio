import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════════════════
// SECTION 1 — HOOKS (shared by wizard + portfolio)
// ═══════════════════════════════════════════════════════════════════════
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useTyping(words = [], speed = 75, pause = 1800) {
  const [text, setText] = useState("");
  const state = useRef({ wIdx: 0, cIdx: 0, del: false });
  useEffect(() => {
    if (!words.length) return;
    const { wIdx, cIdx, del } = state.current;
    const word = words[wIdx] || "";
    const delay = del ? speed / 2 : cIdx === word.length ? pause : speed;
    const t = setTimeout(() => {
      if (!del && cIdx === word.length) { state.current.del = true; return; }
      if (del && cIdx === 0) {
        state.current.del = false;
        state.current.wIdx = (wIdx + 1) % words.length;
        return;
      }
      state.current.cIdx += del ? -1 : 1;
      setText((words[state.current.wIdx] || "").slice(0, state.current.cIdx));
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

// ═══════════════════════════════════════════════════════════════════════
// SECTION 2 — SHARED UI ATOMS
// ═══════════════════════════════════════════════════════════════════════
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

// ═══════════════════════════════════════════════════════════════════════
// SECTION 3 — ONBOARDING WIZARD
// ═══════════════════════════════════════════════════════════════════════

// ── wizard helpers ────────────────────────────────────────────────────
const PROJ_COLORS = ["#6366f1","#8b5cf6","#0ea5e9","#10b981","#f59e0b","#ec4899","#ef4444","#14b8a6"];
const PROJ_EMOJIS = ["🛒","📋","🚂","📧","🎓","📦","🚀","🌐","🎯","💡"];
const SKILL_CATS  = ["Backend","Frontend","Database","Tools & Platforms","DevOps","Mobile","Other"];
const EXP_TYPES   = ["Internship","Freelance","Academic","Full-time","Part-time","Contract"];

function WizInput({ label, value, onChange, placeholder, type = "text", required, hint, dark }) {
  return (
    <div className="mb-4">
      <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${dark ? "text-slate-400" : "text-slate-500"}`}>
        {label}{required && <span className="text-red-400 ml-1">*</span>}
      </label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-indigo-500 transition-all
          ${dark ? "bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-600" : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"}`} />
      {hint && <p className={`text-xs mt-1 ${dark ? "text-slate-500" : "text-slate-400"}`}>{hint}</p>}
    </div>
  );
}

function WizTextarea({ label, value, onChange, placeholder, rows = 3, required, dark }) {
  return (
    <div className="mb-4">
      <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${dark ? "text-slate-400" : "text-slate-500"}`}>
        {label}{required && <span className="text-red-400 ml-1">*</span>}
      </label>
      <textarea rows={rows} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none
          ${dark ? "bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-600" : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"}`} />
    </div>
  );
}

function AddBtn({ onClick, label, dark }) {
  return (
    <button type="button" onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-dashed transition-all cursor-pointer
        ${dark ? "border-slate-600 text-slate-400 hover:border-indigo-500 hover:text-indigo-400 bg-transparent" : "border-slate-300 text-slate-500 hover:border-indigo-400 hover:text-indigo-600 bg-transparent"}`}>
      + {label}
    </button>
  );
}

function RemoveBtn({ onClick, dark }) {
  return (
    <button type="button" onClick={onClick}
      className={`text-xs px-2 py-1 rounded-lg border cursor-pointer transition-all
        ${dark ? "border-red-900 text-red-500 hover:bg-red-950 bg-transparent" : "border-red-200 text-red-400 hover:bg-red-50 bg-transparent"}`}>
      ✕
    </button>
  );
}

// Progress bar
function WizProgress({ step, total, dark }) {
  const pct = Math.round(((step) / total) * 100);
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className={`text-xs font-semibold ${dark ? "text-slate-400" : "text-slate-500"}`}>Step {step} of {total}</span>
        <span className="text-xs font-semibold text-indigo-500">{pct}%</span>
      </div>
      <div className={`h-1.5 rounded-full overflow-hidden ${dark ? "bg-slate-800" : "bg-slate-200"}`}>
        <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
          style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

// ── STEP 1: Personal Info ─────────────────────────────────────────────
function StepPersonal({ data, setData, dark }) {
  const upd = (k) => (v) => setData(d => ({ ...d, [k]: v }));
  const addRole = () => setData(d => ({ ...d, roles: [...d.roles, ""] }));
  const updRole = (i, v) => setData(d => { const r = [...d.roles]; r[i] = v; return { ...d, roles: r }; });
  const delRole = (i) => setData(d => ({ ...d, roles: d.roles.filter((_, j) => j !== i) }));

  return (
    <div>
      <h2 className={`font-display text-2xl font-bold mb-1 ${dark ? "text-slate-100" : "text-slate-900"}`}>👤 Personal Info</h2>
      <p className={`text-sm mb-6 ${dark ? "text-slate-400" : "text-slate-500"}`}>Your identity — shown in Hero, Footer & Contact.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <WizInput label="Full Name" value={data.name} onChange={upd("name")} placeholder="e.g. Mounesh Nayak" required dark={dark} />
        <WizInput label="Email" type="email" value={data.email} onChange={upd("email")} placeholder="you@example.com" required dark={dark} />
        <WizInput label="Phone" value={data.phone} onChange={upd("phone")} placeholder="+91 9XXXXXXXXX" dark={dark} />
        <WizInput label="Location" value={data.location} onChange={upd("location")} placeholder="e.g. Karnataka, India" dark={dark} />
        <WizInput label="GitHub URL" value={data.github} onChange={upd("github")} placeholder="https://github.com/username" dark={dark} />
        <WizInput label="LinkedIn URL" value={data.linkedin} onChange={upd("linkedin")} placeholder="https://linkedin.com/in/username" dark={dark} />
      </div>

      <WizInput label="Tagline" value={data.tagline} onChange={upd("tagline")} placeholder="One line about what you build…" required dark={dark}
        hint="Shown below your name in the hero section." />

      {/* Roles / Typing ticker */}
      <div className="mb-4">
        <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${dark ? "text-slate-400" : "text-slate-500"}`}>
          Roles <span className="text-red-400">*</span>
          <span className={`ml-2 normal-case font-normal ${dark ? "text-slate-500" : "text-slate-400"}`}>— animated typing ticker in hero</span>
        </label>
        {data.roles.map((r, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input value={r} onChange={e => updRole(i, e.target.value)} placeholder={`Role ${i + 1}, e.g. Java Backend Developer`}
              className={`flex-1 px-4 py-2.5 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-indigo-500
                ${dark ? "bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-600" : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"}`} />
            {data.roles.length > 1 && <RemoveBtn onClick={() => delRole(i)} dark={dark} />}
          </div>
        ))}
        <AddBtn onClick={addRole} label="Add Role" dark={dark} />
      </div>

      <WizTextarea label="Short Bio / About" value={data.about} onChange={upd("about")} rows={3}
        placeholder="2–3 sentences about your background and what you're looking for…" required dark={dark} />
      <WizTextarea label="Career Objective" value={data.objective} onChange={upd("objective")} rows={2}
        placeholder="What kind of role are you seeking?" dark={dark} />
    </div>
  );
}

// ── STEP 2: Education & Stats ─────────────────────────────────────────
function StepEducation({ data, setData, dark }) {
  const addEdu = () => setData(d => ({ ...d, education: [...d.education, { degree: "", institution: "", period: "", grade: "" }] }));
  const updEdu = (i, k, v) => setData(d => { const ed = [...d.education]; ed[i] = { ...ed[i], [k]: v }; return { ...d, education: ed }; });
  const delEdu = (i) => setData(d => ({ ...d, education: d.education.filter((_, j) => j !== i) }));
  const updStat = (i, k, v) => setData(d => { const st = [...d.stats]; st[i] = { ...st[i], [k]: v }; return { ...d, stats: st }; });

  return (
    <div>
      <h2 className={`font-display text-2xl font-bold mb-1 ${dark ? "text-slate-100" : "text-slate-900"}`}>🎓 Education & Stats</h2>
      <p className={`text-sm mb-6 ${dark ? "text-slate-400" : "text-slate-500"}`}>Shown in the About section.</p>

      <p className={`text-xs font-bold uppercase tracking-wider mb-3 ${dark ? "text-slate-400" : "text-slate-500"}`}>Education</p>
      {data.education.map((e, i) => (
        <div key={i} className={`p-4 rounded-xl border mb-3 ${dark ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-200"}`}>
          <div className="flex justify-between items-center mb-3">
            <span className={`text-xs font-semibold ${dark ? "text-slate-400" : "text-slate-500"}`}>Entry {i + 1}</span>
            {data.education.length > 1 && <RemoveBtn onClick={() => delEdu(i)} dark={dark} />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <WizInput label="Degree" value={e.degree} onChange={v => updEdu(i,"degree",v)} placeholder="B.Tech – CSE" dark={dark} />
            <WizInput label="Institution" value={e.institution} onChange={v => updEdu(i,"institution",v)} placeholder="University name" dark={dark} />
            <WizInput label="Period" value={e.period} onChange={v => updEdu(i,"period",v)} placeholder="2022 – 2026" dark={dark} />
            <WizInput label="Grade / CGPA" value={e.grade} onChange={v => updEdu(i,"grade",v)} placeholder="CGPA: 8.2" dark={dark} />
          </div>
        </div>
      ))}
      <AddBtn onClick={addEdu} label="Add Education" dark={dark} />

      <p className={`text-xs font-bold uppercase tracking-wider mb-3 mt-8 ${dark ? "text-slate-400" : "text-slate-500"}`}>Animated Stats (shown in About)</p>
      <div className="grid grid-cols-2 gap-4">
        {data.stats.map((s, i) => (
          <div key={i} className={`p-3 rounded-xl border ${dark ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-200"}`}>
            <WizInput label="Label" value={s.label} onChange={v => updStat(i,"label",v)} placeholder="Projects Built" dark={dark} />
            <WizInput label="Value" type="number" value={s.value} onChange={v => updStat(i,"value",Number(v))} placeholder="12" dark={dark} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ── STEP 3: Skills ────────────────────────────────────────────────────
function StepSkills({ data, setData, dark }) {
  const cats = Object.keys(data);
  const addSkill = (cat) => setData(d => ({ ...d, [cat]: [...(d[cat]||[]), { name:"", pct:70 }] }));
  const updSkill = (cat, i, k, v) => setData(d => { const arr=[...d[cat]]; arr[i]={...arr[i],[k]:v}; return {...d,[cat]:arr}; });
  const delSkill = (cat, i) => setData(d => ({ ...d, [cat]: d[cat].filter((_,j)=>j!==i) }));
  const addCat = () => {
    const name = prompt("Category name (e.g. DevOps):"); 
    if (name && !data[name]) setData(d => ({ ...d, [name]: [] }));
  };
  const delCat = (cat) => setData(d => { const n={...d}; delete n[cat]; return n; });

  return (
    <div>
      <h2 className={`font-display text-2xl font-bold mb-1 ${dark ? "text-slate-100" : "text-slate-900"}`}>⚡ Skills</h2>
      <p className={`text-sm mb-6 ${dark ? "text-slate-400" : "text-slate-500"}`}>Add categories and set proficiency 0–100.</p>

      {cats.map(cat => (
        <div key={cat} className={`p-4 rounded-xl border mb-4 ${dark ? "bg-slate-800/50 border-slate-700" : "bg-slate-50 border-slate-200"}`}>
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-bold text-indigo-500">{cat}</span>
            <RemoveBtn onClick={() => delCat(cat)} dark={dark} />
          </div>
          {(data[cat]||[]).map((s, i) => (
            <div key={i} className="flex gap-2 mb-2 items-center">
              <input value={s.name} onChange={e => updSkill(cat,i,"name",e.target.value)} placeholder="Skill name"
                className={`flex-1 px-3 py-2 rounded-lg text-sm border outline-none focus:ring-2 focus:ring-indigo-500
                  ${dark ? "bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-600" : "bg-white border-slate-200 text-slate-800 placeholder-slate-400"}`} />
              <input type="number" min="0" max="100" value={s.pct} onChange={e => updSkill(cat,i,"pct",Number(e.target.value))}
                className={`w-20 px-3 py-2 rounded-lg text-sm border outline-none focus:ring-2 focus:ring-indigo-500 text-center
                  ${dark ? "bg-slate-900 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-800"}`} />
              <span className={`text-xs ${dark?"text-slate-500":"text-slate-400"}`}>%</span>
              <RemoveBtn onClick={() => delSkill(cat,i)} dark={dark} />
            </div>
          ))}
          <AddBtn onClick={() => addSkill(cat)} label="Add Skill" dark={dark} />
        </div>
      ))}
      <AddBtn onClick={addCat} label="Add Category" dark={dark} />
    </div>
  );
}

// ── STEP 4: Projects ──────────────────────────────────────────────────
function StepProjects({ data, setData, dark }) {
  const add = () => setData(d => ([...d, { id: Date.now(), name:"", desc:"", features:[""], tech:[""], github:"", demo:"", emoji:"🚀", color: PROJ_COLORS[d.length % PROJ_COLORS.length] }]));
  const upd = (i, k, v) => setData(d => { const a=[...d]; a[i]={...a[i],[k]:v}; return a; });
  const del = (i) => setData(d => d.filter((_,j)=>j!==i));

  const updArr = (i, k, ai, v) => setData(d => { const a=[...d]; const arr=[...a[i][k]]; arr[ai]=v; a[i]={...a[i],[k]:arr}; return a; });
  const addArr = (i, k) => setData(d => { const a=[...d]; a[i]={...a[i],[k]:[...a[i][k],""]}; return a; });
  const delArr = (i, k, ai) => setData(d => { const a=[...d]; a[i]={...a[i],[k]:a[i][k].filter((_,j)=>j!==ai)}; return a; });

  return (
    <div>
      <h2 className={`font-display text-2xl font-bold mb-1 ${dark ? "text-slate-100" : "text-slate-900"}`}>🚀 Projects</h2>
      <p className={`text-sm mb-6 ${dark ? "text-slate-400" : "text-slate-500"}`}>Add your best projects. They'll be filterable by tech.</p>

      {data.map((p, i) => (
        <div key={p.id} className={`p-5 rounded-2xl border mb-5 ${dark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <select value={p.emoji} onChange={e => upd(i,"emoji",e.target.value)}
                className={`w-14 px-2 py-1.5 rounded-lg text-sm border outline-none ${dark?"bg-slate-900 border-slate-700 text-slate-200":"bg-slate-50 border-slate-200 text-slate-800"}`}>
                {PROJ_EMOJIS.map(em => <option key={em} value={em}>{em}</option>)}
              </select>
              <input type="color" value={p.color} onChange={e => upd(i,"color",e.target.value)}
                className="w-8 h-8 rounded cursor-pointer border-none outline-none" title="Accent color" />
              <span className={`font-semibold text-sm ${dark?"text-slate-200":"text-slate-800"}`}>Project {i+1}</span>
            </div>
            <RemoveBtn onClick={() => del(i)} dark={dark} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <WizInput label="Project Name" value={p.name} onChange={v=>upd(i,"name",v)} placeholder="FastCart E-Commerce" required dark={dark} />
            <WizInput label="GitHub URL" value={p.github} onChange={v=>upd(i,"github",v)} placeholder="https://github.com/…" dark={dark} />
            <WizInput label="Live Demo URL" value={p.demo} onChange={v=>upd(i,"demo",v)} placeholder="https://…  (optional)" dark={dark} />
          </div>
          <WizTextarea label="Description" value={p.desc} onChange={v=>upd(i,"desc",v)} placeholder="What does this project do?" required dark={dark} />

          {/* Features */}
          <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${dark?"text-slate-400":"text-slate-500"}`}>Features</label>
          {p.features.map((f, fi) => (
            <div key={fi} className="flex gap-2 mb-2">
              <input value={f} onChange={e=>updArr(i,"features",fi,e.target.value)} placeholder="e.g. JWT Authentication"
                className={`flex-1 px-3 py-2 rounded-lg text-sm border outline-none focus:ring-2 focus:ring-indigo-500
                  ${dark?"bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-600":"bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"}`} />
              {p.features.length > 1 && <RemoveBtn onClick={()=>delArr(i,"features",fi)} dark={dark} />}
            </div>
          ))}
          <AddBtn onClick={()=>addArr(i,"features")} label="Feature" dark={dark} />

          {/* Tech */}
          <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 mt-4 ${dark?"text-slate-400":"text-slate-500"}`}>Tech Stack</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {p.tech.map((t, ti) => (
              <div key={ti} className="flex items-center gap-1">
                <input value={t} onChange={e=>updArr(i,"tech",ti,e.target.value)} placeholder="e.g. React"
                  className={`px-3 py-1.5 rounded-lg text-xs border outline-none w-32 focus:ring-2 focus:ring-indigo-500
                    ${dark?"bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-600":"bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"}`} />
                {p.tech.length > 1 && <RemoveBtn onClick={()=>delArr(i,"tech",ti)} dark={dark} />}
              </div>
            ))}
            <AddBtn onClick={()=>addArr(i,"tech")} label="Tech" dark={dark} />
          </div>
        </div>
      ))}
      <AddBtn onClick={add} label="Add Project" dark={dark} />
    </div>
  );
}

// ── STEP 5: Experience ────────────────────────────────────────────────
function StepExperience({ data, setData, dark }) {
  const add = () => setData(d => ([...d, { title:"", org:"", period:"", type:"Internship", color:"#0ea5e9", points:[""] }]));
  const upd = (i, k, v) => setData(d => { const a=[...d]; a[i]={...a[i],[k]:v}; return a; });
  const del = (i) => setData(d => d.filter((_,j)=>j!==i));
  const updPt = (i, pi, v) => setData(d => { const a=[...d]; const pts=[...a[i].points]; pts[pi]=v; a[i]={...a[i],points:pts}; return a; });
  const addPt = (i) => setData(d => { const a=[...d]; a[i]={...a[i],points:[...a[i].points,""]}; return a; });
  const delPt = (i, pi) => setData(d => { const a=[...d]; a[i]={...a[i],points:a[i].points.filter((_,j)=>j!==pi)}; return a; });

  return (
    <div>
      <h2 className={`font-display text-2xl font-bold mb-1 ${dark ? "text-slate-100" : "text-slate-900"}`}>💼 Experience</h2>
      <p className={`text-sm mb-6 ${dark ? "text-slate-400" : "text-slate-500"}`}>Timeline layout — internships, freelance, academic.</p>

      {data.map((e, i) => (
        <div key={i} className={`p-5 rounded-2xl border mb-4 ${dark?"bg-slate-800 border-slate-700":"bg-white border-slate-200"}`}>
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <input type="color" value={e.color} onChange={ev=>upd(i,"color",ev.target.value)}
                className="w-8 h-8 rounded cursor-pointer border-none outline-none" />
              <span className={`font-semibold text-sm ${dark?"text-slate-200":"text-slate-800"}`}>Entry {i+1}</span>
            </div>
            <RemoveBtn onClick={()=>del(i)} dark={dark} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <WizInput label="Job Title" value={e.title} onChange={v=>upd(i,"title",v)} placeholder="Backend Development Intern" dark={dark} />
            <WizInput label="Organisation" value={e.org} onChange={v=>upd(i,"org",v)} placeholder="Company / University" dark={dark} />
            <WizInput label="Period" value={e.period} onChange={v=>upd(i,"period",v)} placeholder="Jan 2025 – Apr 2025" dark={dark} />
            <div className="mb-4">
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${dark?"text-slate-400":"text-slate-500"}`}>Type</label>
              <select value={e.type} onChange={ev=>upd(i,"type",ev.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl text-sm border outline-none ${dark?"bg-slate-800 border-slate-700 text-slate-200":"bg-slate-50 border-slate-200 text-slate-800"}`}>
                {EXP_TYPES.map(t=><option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${dark?"text-slate-400":"text-slate-500"}`}>Bullet Points</label>
          {e.points.map((pt, pi) => (
            <div key={pi} className="flex gap-2 mb-2">
              <input value={pt} onChange={ev=>updPt(i,pi,ev.target.value)} placeholder="What did you accomplish?"
                className={`flex-1 px-3 py-2 rounded-lg text-sm border outline-none focus:ring-2 focus:ring-indigo-500
                  ${dark?"bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-600":"bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"}`} />
              {e.points.length > 1 && <RemoveBtn onClick={()=>delPt(i,pi)} dark={dark} />}
            </div>
          ))}
          <AddBtn onClick={()=>addPt(i)} label="Point" dark={dark} />
        </div>
      ))}
      <AddBtn onClick={add} label="Add Experience" dark={dark} />
    </div>
  );
}

// ── STEP 6: Certifications & Achievements ─────────────────────────────
function StepCertsAchievements({ certs, setCerts, achievements, setAchievements, dark }) {
  const addCert = () => setCerts(d=>[...d,{name:"",issuer:"",year:"",emoji:"📜",color:"#6366f1"}]);
  const updCert = (i,k,v) => setCerts(d=>{const a=[...d];a[i]={...a[i],[k]:v};return a;});
  const delCert = (i) => setCerts(d=>d.filter((_,j)=>j!==i));

  const addAch = () => setAchievements(d=>[...d,{title:"",event:"",desc:"",emoji:"🏆"}]);
  const updAch = (i,k,v) => setAchievements(d=>{const a=[...d];a[i]={...a[i],[k]:v};return a;});
  const delAch = (i) => setAchievements(d=>d.filter((_,j)=>j!==i));

  const CERT_EMOJIS = ["📜","☕","🍃","🗄️","☁️","⚛️","🐍","🔧","🚀","💡"];

  return (
    <div>
      <h2 className={`font-display text-2xl font-bold mb-1 ${dark?"text-slate-100":"text-slate-900"}`}>🏅 Certs & Achievements</h2>
      <p className={`text-sm mb-6 ${dark?"text-slate-400":"text-slate-500"}`}>Add certifications and notable achievements.</p>

      {/* Certifications */}
      <p className={`text-xs font-bold uppercase tracking-wider mb-3 ${dark?"text-slate-400":"text-slate-500"}`}>Certifications</p>
      {certs.map((c,i)=>(
        <div key={i} className={`flex gap-3 items-start p-4 rounded-xl border mb-3 ${dark?"bg-slate-800 border-slate-700":"bg-slate-50 border-slate-200"}`}>
          <select value={c.emoji} onChange={e=>updCert(i,"emoji",e.target.value)}
            className={`w-12 px-1 py-1.5 rounded-lg text-sm border outline-none ${dark?"bg-slate-900 border-slate-700 text-slate-200":"bg-white border-slate-200"}`}>
            {CERT_EMOJIS.map(em=><option key={em} value={em}>{em}</option>)}
          </select>
          <input type="color" value={c.color} onChange={e=>updCert(i,"color",e.target.value)}
            className="w-8 h-8 rounded cursor-pointer border-none outline-none mt-0.5" />
          <div className="flex-1 grid grid-cols-3 gap-2">
            <input value={c.name} onChange={e=>updCert(i,"name",e.target.value)} placeholder="Certification name"
              className={`col-span-3 sm:col-span-1 px-3 py-2 rounded-lg text-sm border outline-none focus:ring-2 focus:ring-indigo-500
                ${dark?"bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-600":"bg-white border-slate-200 text-slate-800 placeholder-slate-400"}`} />
            <input value={c.issuer} onChange={e=>updCert(i,"issuer",e.target.value)} placeholder="Issuer (Udemy)"
              className={`px-3 py-2 rounded-lg text-sm border outline-none focus:ring-2 focus:ring-indigo-500
                ${dark?"bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-600":"bg-white border-slate-200 text-slate-800 placeholder-slate-400"}`} />
            <input value={c.year} onChange={e=>updCert(i,"year",e.target.value)} placeholder="2024"
              className={`px-3 py-2 rounded-lg text-sm border outline-none focus:ring-2 focus:ring-indigo-500
                ${dark?"bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-600":"bg-white border-slate-200 text-slate-800 placeholder-slate-400"}`} />
          </div>
          <RemoveBtn onClick={()=>delCert(i)} dark={dark} />
        </div>
      ))}
      <AddBtn onClick={addCert} label="Add Certification" dark={dark} />

      {/* Achievements */}
      <p className={`text-xs font-bold uppercase tracking-wider mb-3 mt-8 ${dark?"text-slate-400":"text-slate-500"}`}>Achievements</p>
      {achievements.map((a,i)=>(
        <div key={i} className={`p-4 rounded-xl border mb-3 ${dark?"bg-slate-800 border-slate-700":"bg-slate-50 border-slate-200"}`}>
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <select value={a.emoji} onChange={e=>updAch(i,"emoji",e.target.value)}
                className={`w-12 px-1 py-1.5 rounded-lg text-sm border outline-none ${dark?"bg-slate-900 border-slate-700 text-slate-200":"bg-white border-slate-200"}`}>
                {["🏆","🥈","🥉","💡","🌐","🎯","🔥","⭐"].map(em=><option key={em} value={em}>{em}</option>)}
              </select>
              <span className={`text-sm font-semibold ${dark?"text-slate-300":"text-slate-600"}`}>Achievement {i+1}</span>
            </div>
            <RemoveBtn onClick={()=>delAch(i)} dark={dark} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <WizInput label="Title" value={a.title} onChange={v=>updAch(i,"title",v)} placeholder="Hackathon Runner-Up" dark={dark} />
            <WizInput label="Event / Platform" value={a.event} onChange={v=>updAch(i,"event",v)} placeholder="TechFest 2024" dark={dark} />
          </div>
          <WizTextarea label="Description" value={a.desc} onChange={v=>updAch(i,"desc",v)} rows={2} placeholder="Short description…" dark={dark} />
        </div>
      ))}
      <AddBtn onClick={addAch} label="Add Achievement" dark={dark} />
    </div>
  );
}

// ── STEP 7: GitHub Stats ──────────────────────────────────────────────
function StepGitHub({ data, setData, dark }) {
  const upd = (k) => (v) => setData(d => ({ ...d, [k]: v }));
  const updLang = (i,k,v) => setData(d=>{const a=[...d.languages];a[i]={...a[i],[k]:v};return{...d,languages:a};});
  const addLang = () => setData(d=>({...d,languages:[...d.languages,{name:"",pct:10,color:"#6366f1"}]}));
  const delLang = (i) => setData(d=>({...d,languages:d.languages.filter((_,j)=>j!==i)}));
  const updRepo = (i,k,v) => setData(d=>{const a=[...d.topRepos];a[i]={...a[i],[k]:v};return{...d,topRepos:a};});
  const addRepo = () => setData(d=>({...d,topRepos:[...d.topRepos,{name:"",stars:0,forks:0,lang:""}]}));
  const delRepo = (i) => setData(d=>({...d,topRepos:d.topRepos.filter((_,j)=>j!==i)}));

  return (
    <div>
      <h2 className={`font-display text-2xl font-bold mb-1 ${dark?"text-slate-100":"text-slate-900"}`}>🐙 GitHub Stats</h2>
      <p className={`text-sm mb-6 ${dark?"text-slate-400":"text-slate-500"}`}>Numbers shown in the GitHub Activity section.</p>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[["repos","Public Repos"],["stars","Total Stars"],["contributions","Contributions (yr)"]].map(([k,lbl])=>(
          <div key={k}>
            <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${dark?"text-slate-400":"text-slate-500"}`}>{lbl}</label>
            <input type="number" value={data[k]} onChange={e=>setData(d=>({...d,[k]:Number(e.target.value)}))} placeholder="0"
              className={`w-full px-4 py-2.5 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-indigo-500
                ${dark?"bg-slate-800 border-slate-700 text-slate-200":"bg-slate-50 border-slate-200 text-slate-800"}`} />
          </div>
        ))}
      </div>

      <p className={`text-xs font-bold uppercase tracking-wider mb-3 ${dark?"text-slate-400":"text-slate-500"}`}>Languages</p>
      {data.languages.map((l,i)=>(
        <div key={i} className="flex items-center gap-2 mb-2">
          <input value={l.name} onChange={e=>updLang(i,"name",e.target.value)} placeholder="Java"
            className={`flex-1 px-3 py-2 rounded-lg text-sm border outline-none focus:ring-2 focus:ring-indigo-500
              ${dark?"bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-600":"bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"}`} />
          <input type="number" min="1" max="100" value={l.pct} onChange={e=>updLang(i,"pct",Number(e.target.value))}
            className={`w-20 px-3 py-2 rounded-lg text-sm border outline-none text-center ${dark?"bg-slate-800 border-slate-700 text-slate-200":"bg-slate-50 border-slate-200 text-slate-800"}`} />
          <span className={`text-xs ${dark?"text-slate-500":"text-slate-400"}`}>%</span>
          <input type="color" value={l.color} onChange={e=>updLang(i,"color",e.target.value)} className="w-8 h-8 rounded cursor-pointer border-none outline-none" />
          <RemoveBtn onClick={()=>delLang(i)} dark={dark} />
        </div>
      ))}
      <AddBtn onClick={addLang} label="Language" dark={dark} />

      <p className={`text-xs font-bold uppercase tracking-wider mb-3 mt-6 ${dark?"text-slate-400":"text-slate-500"}`}>Top Repositories</p>
      {data.topRepos.map((r,i)=>(
        <div key={i} className="flex items-center gap-2 mb-2">
          <input value={r.name} onChange={e=>updRepo(i,"name",e.target.value)} placeholder="repo-name"
            className={`flex-1 px-3 py-2 rounded-lg text-sm border outline-none focus:ring-2 focus:ring-indigo-500
              ${dark?"bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-600":"bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"}`} />
          <input value={r.lang} onChange={e=>updRepo(i,"lang",e.target.value)} placeholder="Java"
            className={`w-24 px-3 py-2 rounded-lg text-sm border outline-none ${dark?"bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-600":"bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"}`} />
          <input type="number" value={r.stars} onChange={e=>updRepo(i,"stars",Number(e.target.value))} placeholder="⭐"
            className={`w-16 px-2 py-2 rounded-lg text-sm border outline-none text-center ${dark?"bg-slate-800 border-slate-700 text-slate-200":"bg-slate-50 border-slate-200 text-slate-800"}`} />
          <input type="number" value={r.forks} onChange={e=>updRepo(i,"forks",Number(e.target.value))} placeholder="⑂"
            className={`w-16 px-2 py-2 rounded-lg text-sm border outline-none text-center ${dark?"bg-slate-800 border-slate-700 text-slate-200":"bg-slate-50 border-slate-200 text-slate-800"}`} />
          <RemoveBtn onClick={()=>delRepo(i)} dark={dark} />
        </div>
      ))}
      <AddBtn onClick={addRepo} label="Repo" dark={dark} />
    </div>
  );
}

// ── WIZARD SHELL ─────────────────────────────────────────────────────
const STEPS = [
  "Personal Info",
  "Education & Stats",
  "Skills",
  "Projects",
  "Experience",
  "Certs & Achievements",
  "GitHub Stats",
];

function Wizard({ onComplete, dark, toggleDark, initialData }) {
  const [step, setStep] = useState(1);

  // Global form state — seeded from initialData when editing an existing portfolio,
  // otherwise falls back to blank defaults for a first-time run.
  const [personal, setPersonal] = useState(initialData?.personal ?? {
    name: "", roles: [""], tagline: "", email: "", phone: "", location: "",
    github: "", linkedin: "", about: "", objective: "",
    education: [{ degree:"", institution:"", period:"", grade:"" }],
    stats: [
      { label:"Projects Built", value:0 },
      { label:"GitHub Repos", value:0 },
      { label:"Problems Solved", value:0 },
      { label:"Certifications", value:0 },
    ],
  });
  const [skills, setSkills] = useState(initialData?.skills ?? {
    Backend: [], Frontend: [], Database: [], "Tools & Platforms": [],
  });
  const [projects, setProjects]       = useState(initialData?.projects ?? []);
  const [experience, setExperience]   = useState(initialData?.experience ?? []);
  const [certs, setCerts]             = useState(initialData?.certs ?? []);
  const [achievements, setAchievements] = useState(initialData?.achievements ?? []);
  const [githubStats, setGithubStats] = useState(initialData?.githubStats ?? {
    repos:0, stars:0, contributions:0,
    languages:[{ name:"", pct:50, color:"#6366f1" }],
    topRepos:[{ name:"", stars:0, forks:0, lang:"" }],
  });

  const next = () => setStep(s => Math.min(s + 1, STEPS.length));
  const prev = () => setStep(s => Math.max(s - 1, 1));

  const finish = () => {
    onComplete({ personal, skills, projects, experience, certs, achievements, githubStats });
  };

  return (
    <div className={`min-h-screen ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      {/* Top bar */}
      <div className={`fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-5 border-b backdrop-blur-md
        ${dark ? "bg-slate-950/95 border-slate-800" : "bg-white/95 border-slate-200"}`}>
        <span className="font-display font-extrabold text-lg text-indigo-500">
          Portfolio<span className={dark ? "text-slate-500" : "text-slate-400"}>.builder</span>
        </span>
        <div className="flex items-center gap-3">
          <span className={`text-xs font-medium ${dark?"text-slate-500":"text-slate-400"}`}>{STEPS[step-1]}</span>
          <button onClick={toggleDark}
            className={`p-2 rounded-lg text-sm border-none cursor-pointer ${dark?"bg-slate-800 text-yellow-400":"bg-slate-100 text-slate-600"}`}>
            {dark?"☀️":"🌙"}
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-5 pt-24 pb-20">
        <WizProgress step={step} total={STEPS.length} dark={dark} />

        {/* Steps */}
        {step === 1 && <StepPersonal data={personal} setData={setPersonal} dark={dark} />}
        {step === 2 && <StepEducation data={personal} setData={setPersonal} dark={dark} />}
        {step === 3 && <StepSkills data={skills} setData={setSkills} dark={dark} />}
        {step === 4 && <StepProjects data={projects} setData={setProjects} dark={dark} />}
        {step === 5 && <StepExperience data={experience} setData={setExperience} dark={dark} />}
        {step === 6 && <StepCertsAchievements certs={certs} setCerts={setCerts} achievements={achievements} setAchievements={setAchievements} dark={dark} />}
        {step === 7 && <StepGitHub data={githubStats} setData={setGithubStats} dark={dark} />}

        {/* Nav buttons */}
        <div className="flex justify-between items-center mt-10 pt-6 border-t border-slate-800">
          <button onClick={prev} disabled={step === 1}
            className={`px-6 py-2.5 rounded-xl font-semibold text-sm border cursor-pointer transition-all
              ${step===1 ? "opacity-30 cursor-not-allowed" : ""}
              ${dark?"border-slate-700 text-slate-300 hover:border-indigo-500 hover:text-indigo-400 bg-transparent":"border-slate-300 text-slate-600 hover:border-indigo-400 hover:text-indigo-600 bg-transparent"}`}>
            ← Back
          </button>

          <div className="flex gap-1">
            {STEPS.map((_,i)=>(
              <div key={i} className={`w-2 h-2 rounded-full transition-all ${i+1===step ? "bg-indigo-500 w-5" : i+1<step ? "bg-indigo-700" : dark?"bg-slate-700":"bg-slate-300"}`} />
            ))}
          </div>

          {step < STEPS.length ? (
            <button onClick={next}
              className="px-6 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-500 hover:to-violet-500 transition-all border-none cursor-pointer shadow-lg shadow-indigo-500/25">
              Next →
            </button>
          ) : (
            <button onClick={finish}
              className="px-6 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-400 hover:to-emerald-500 transition-all border-none cursor-pointer shadow-lg shadow-green-500/25">
              ✓ Build Portfolio
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// SECTION 4 — PORTFOLIO DISPLAY (receives user data as props)
// ═══════════════════════════════════════════════════════════════════════
function Nav({ dark, toggle, name, onEdit }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior:"smooth" }); setOpen(false); };
  const links = ["about","skills","projects","experience","certifications","github","achievements","contact"];
  const initials = name ? name.split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2) : "MN";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md
      ${scrolled ? (dark?"bg-slate-950/95 border-b border-slate-800 shadow-lg":"bg-white/95 border-b border-slate-200 shadow-lg"):"bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <span className="font-display font-extrabold text-lg text-indigo-500">
          {initials}<span className={dark?"text-slate-300":"text-slate-700"}>.dev</span>
        </span>
        <div className="hidden md:flex items-center gap-6">
          {links.map(l=>(
            <button key={l} onClick={()=>go(l)}
              className={`text-sm font-medium capitalize transition-colors bg-transparent border-none cursor-pointer
                ${dark?"text-slate-400 hover:text-indigo-400":"text-slate-500 hover:text-indigo-600"}`}>
              {l}
            </button>
          ))}
          <button onClick={onEdit}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-all
              ${dark?"border-slate-700 text-slate-400 hover:border-indigo-500 hover:text-indigo-400 bg-transparent":"border-slate-300 text-slate-500 hover:border-indigo-400 hover:text-indigo-600 bg-transparent"}`}>
            ✎ Edit
          </button>
          <button onClick={toggle}
            className={`p-2 rounded-lg text-base transition-colors border-none cursor-pointer
              ${dark?"bg-slate-800 text-yellow-400 hover:bg-slate-700":"bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
            {dark?"☀️":"🌙"}
          </button>
        </div>
        <div className="flex md:hidden items-center gap-2">
          <button onClick={toggle} className={`p-2 rounded-lg text-base border-none cursor-pointer ${dark?"bg-slate-800 text-yellow-400":"bg-slate-100 text-slate-600"}`}>{dark?"☀️":"🌙"}</button>
          <button onClick={()=>setOpen(!open)} className={`p-2 rounded-lg text-lg border-none cursor-pointer ${dark?"bg-slate-800 text-slate-300":"bg-slate-100 text-slate-700"}`}>☰</button>
        </div>
      </div>
      {open && (
        <div className={`md:hidden px-5 pb-4 pt-2 border-t ${dark?"bg-slate-950 border-slate-800":"bg-white border-slate-100"}`}>
          {links.map(l=>(
            <button key={l} onClick={()=>go(l)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium capitalize border-none cursor-pointer transition-colors
                ${dark?"text-slate-300 hover:bg-slate-800 hover:text-indigo-400":"text-slate-600 hover:bg-slate-50 hover:text-indigo-600"}`}>
              {l}
            </button>
          ))}
          <button onClick={onEdit} className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium border-none cursor-pointer ${dark?"text-indigo-400 hover:bg-slate-800":"text-indigo-600 hover:bg-slate-50"}`}>✎ Edit Info</button>
        </div>
      )}
    </nav>
  );
}

function Hero({ dark, ME }) {
  const role = useTyping(ME.roles.filter(Boolean));
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
  return (
    <section id="hero" className={`relative min-h-screen flex items-center overflow-hidden pt-16 ${dark?"bg-slate-950":"bg-slate-50"}`}>
      <div className="absolute inset-0 pointer-events-none opacity-40"
        style={{ backgroundImage:`radial-gradient(circle at 1px 1px, ${dark?"#334155":"#cbd5e1"} 1px, transparent 0)`, backgroundSize:"28px 28px" }} />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background:"radial-gradient(circle,rgba(99,102,241,0.13) 0%,transparent 70%)" }} />

      <div className="relative max-w-6xl mx-auto px-5 py-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 border
            ${dark?"bg-indigo-950 text-indigo-400 border-indigo-800":"bg-indigo-50 text-indigo-600 border-indigo-200"}`}>
            <span className="w-2 h-2 rounded-full bg-green-400" style={{ animation:"pulse-dot 2s infinite" }} />
            Available for opportunities
          </div>
          <h1 className={`font-display text-5xl sm:text-6xl font-black leading-tight mb-4 ${dark?"text-slate-50":"text-slate-900"}`}>
            Hi, I'm<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">
              {ME.name || "Your Name"}
            </span>
          </h1>
          <div className="font-mono-code text-lg sm:text-xl text-indigo-500 flex items-center gap-2 mb-5">
            <span className="opacity-50">&gt;</span>
            <span>{role}</span>
            <span style={{ animation:"blink 1s step-end infinite" }}>▋</span>
          </div>
          <p className={`text-base sm:text-lg leading-relaxed mb-8 max-w-lg ${dark?"text-slate-400":"text-slate-600"}`}>{ME.tagline}</p>
          <div className="flex flex-wrap gap-3 mb-8">
            <button onClick={()=>go("projects")}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-sm hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-500/25 border-none cursor-pointer">
              View Projects
            </button>
            <button className={`px-6 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer
              ${dark?"border border-slate-700 text-slate-300 hover:border-indigo-500 hover:text-indigo-400 bg-transparent":"border border-slate-300 text-slate-700 hover:border-indigo-400 hover:text-indigo-600 bg-transparent"}`}
              onClick={()=>alert("Attach your resume PDF and wire this button!")}>
              ↓ Resume
            </button>
            <button onClick={()=>go("contact")}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer
                ${dark?"border border-slate-700 text-slate-300 hover:border-violet-500 hover:text-violet-400 bg-transparent":"border border-slate-300 text-slate-700 hover:border-violet-400 hover:text-violet-600 bg-transparent"}`}>
              Contact Me
            </button>
          </div>
          <div className="flex gap-5">
            {[{ icon:"⌥", label:"GitHub", href:ME.github },{ icon:"in", label:"LinkedIn", href:ME.linkedin },{ icon:"@", label:"Email", href:`mailto:${ME.email}` }].map(s=>(
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className={`flex items-center gap-1.5 text-xs font-medium no-underline transition-colors ${dark?"text-slate-500 hover:text-indigo-400":"text-slate-400 hover:text-indigo-600"}`}>
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black ${dark?"bg-slate-800":"bg-slate-200"}`}>{s.icon}</span>
                {s.label}
              </a>
            ))}
          </div>
        </div>
        {/* Code card */}
        <div className="hidden lg:block">
          <div className={`rounded-2xl overflow-hidden shadow-2xl border ${dark?"border-slate-800":"border-slate-200"}`}>
            <div className={`flex items-center gap-2 px-4 py-3 ${dark?"bg-slate-800":"bg-slate-100"}`}>
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <span className={`ml-2 text-xs font-mono ${dark?"text-slate-500":"text-slate-400"}`}>Portfolio.java</span>
            </div>
            <div className={`p-5 font-mono-code text-sm leading-7 ${dark?"bg-slate-900 text-slate-300":"bg-white text-slate-700"}`}>
              {[
                <span className="text-violet-400">@SpringBootApplication</span>,
                <><span className="text-sky-400">public class</span> <span className="text-yellow-300">Portfolio</span> {"{"}</>,
                <span className="opacity-0">.</span>,
                <>&nbsp;&nbsp;<span className="text-violet-400">@GetMapping</span>(<span className="text-green-400">"/about"</span>)</>,
                <>&nbsp;&nbsp;<span className="text-sky-400">public</span> <span className="text-yellow-300">Engineer</span> getMe() {"{"}</>,
                <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-sky-400">return</span> Engineer.builder()</>,
                <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.name(<span className="text-green-400">"{ME.name || "Your Name"}"</span>)</>,
                <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.roles(<span className="text-green-400">"{(ME.roles||[]).filter(Boolean)[0]||"Developer"}"</span>)</>,
                <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.status(<span className="text-green-400">"Open to work ✅"</span>)</>,
                <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.build();</>,
                <>&nbsp;&nbsp;{"}"}</>,
                <>{"}"}</>,
              ].map((code,i)=>(
                <div key={i} className="flex gap-4">
                  <span className={`w-5 text-right select-none shrink-0 ${dark?"text-slate-700":"text-slate-300"}`}>{i+1}</span>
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

function StatCard({ label, value, dark, active }) {
  const count = useCounter(Number(value)||0, active);
  return (
    <div className={`text-center p-6 rounded-2xl border ${dark?"bg-slate-800 border-slate-700":"bg-white border-slate-200"}`}>
      <div className="text-4xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">{count}+</div>
      <div className={`text-xs font-medium mt-1 ${dark?"text-slate-400":"text-slate-500"}`}>{label}</div>
    </div>
  );
}

function About({ dark, ME }) {
  const [ref, vis] = useInView();
  return (
    <section id="about" className={`py-24 ${dark?"bg-slate-950":"bg-white"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="About Me" dark={dark} />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          <div className={`lg:col-span-3 transition-all duration-700 ${vis?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
            <p className={`text-base leading-relaxed mb-6 ${dark?"text-slate-400":"text-slate-600"}`}>{ME.about}</p>
            {ME.objective && (
              <div className={`p-5 rounded-2xl mb-8 border ${dark?"bg-indigo-950 border-indigo-900":"bg-indigo-50 border-indigo-200"}`}>
                <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-2">Career Objective</p>
                <p className={`text-sm leading-relaxed ${dark?"text-indigo-300":"text-indigo-700"}`}>{ME.objective}</p>
              </div>
            )}
            {ME.education && ME.education.filter(e=>e.degree).length > 0 && (
              <>
                <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${dark?"text-slate-500":"text-slate-400"}`}>Education</p>
                {ME.education.filter(e=>e.degree).map((e,i)=>(
                  <div key={i} className={`flex gap-4 p-4 rounded-xl mb-3 border ${dark?"bg-slate-800/40 border-slate-700":"bg-slate-50 border-slate-200"}`}>
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                    <div>
                      <p className={`font-semibold text-sm ${dark?"text-slate-200":"text-slate-800"}`}>{e.degree}</p>
                      <p className={`text-xs mt-0.5 ${dark?"text-slate-500":"text-slate-400"}`}>{e.institution}{e.period&&` · ${e.period}`}</p>
                      {e.grade&&<p className="text-xs text-indigo-500 font-semibold mt-0.5">{e.grade}</p>}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
          <div className={`lg:col-span-2 transition-all duration-700 delay-150 ${vis?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {ME.stats.map(s=><StatCard key={s.label} {...s} dark={dark} active={vis} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillBar({ name, pct, dark }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between mb-1.5">
        <span className={`text-sm font-medium ${dark?"text-slate-300":"text-slate-700"}`}>{name}</span>
        <span className={`text-xs font-mono ${dark?"text-slate-500":"text-slate-400"}`}>{pct}%</span>
      </div>
      <div className={`h-1.5 rounded-full overflow-hidden ${dark?"bg-slate-700":"bg-slate-200"}`}>
        <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-1000 ease-out"
          style={{ width: vis?`${pct}%`:"0%" }} />
      </div>
    </div>
  );
}

function Skills({ dark, SKILLS }) {
  const [ref, vis] = useInView();
  const cats = Object.keys(SKILLS).filter(c=>SKILLS[c].length>0);
  const catColors = ["#38bdf8","#a78bfa","#34d399","#fbbf24","#f87171","#fb923c"];
  return (
    <section id="skills" className={`py-24 ${dark?"bg-slate-900":"bg-slate-50"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="Skills" dark={dark} />
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 transition-opacity duration-700 ${vis?"opacity-100":"opacity-0"}`}>
          {cats.map((cat,ci)=>(
            <div key={cat} className={`p-5 rounded-2xl border ${dark?"bg-slate-800/50 border-slate-700":"bg-white border-slate-200"}`}>
              <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: catColors[ci%catColors.length] }}>{cat}</p>
              {SKILLS[cat].filter(s=>s.name).map(s=><SkillBar key={s.name} {...s} dark={dark} />)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects({ dark, PROJECTS }) {
  const allTech = ["All",...Array.from(new Set(PROJECTS.flatMap(p=>p.tech.filter(Boolean))))];
  const [filter,setFilter] = useState("All");
  const [search,setSearch] = useState("");
  const [ref,vis] = useInView();
  const filtered = PROJECTS.filter(p=>{
    const okF = filter==="All"||p.tech.includes(filter);
    const okS = p.name.toLowerCase().includes(search.toLowerCase())||p.desc.toLowerCase().includes(search.toLowerCase());
    return okF&&okS;
  });
  return (
    <section id="projects" className={`py-24 ${dark?"bg-slate-950":"bg-white"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="Projects" dark={dark} />
        <div className="flex flex-wrap gap-3 mb-8">
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search projects…"
            className={`flex-1 min-w-48 px-4 py-2.5 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-indigo-500 transition-all
              ${dark?"bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-500":"bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"}`} />
          <div className="flex flex-wrap gap-2">
            {allTech.map(t=>(
              <button key={t} onClick={()=>setFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border-none cursor-pointer transition-all
                  ${filter===t?"bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md":dark?"bg-slate-800 text-slate-400 hover:text-indigo-400":"bg-slate-100 text-slate-500 hover:text-indigo-600"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 transition-all duration-700 ${vis?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
          {filtered.map((p,i)=>(
            <div key={p.id}
              className={`rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1
                ${dark?"bg-slate-900 border-slate-800 hover:border-slate-600":"bg-white border-slate-200 hover:border-indigo-200 hover:shadow-lg"}`}
              style={{ transitionDelay:`${i*60}ms` }}>
              <div className="h-28 flex items-center justify-center text-4xl relative overflow-hidden"
                style={{ background:`linear-gradient(135deg,${p.color}14,${p.color}28)` }}>
                <div className="absolute inset-0" style={{ backgroundImage:`radial-gradient(circle at 1px 1px, ${p.color}22 1px, transparent 0)`, backgroundSize:"18px 18px" }} />
                <span className="drop-shadow-lg z-10">{p.emoji}</span>
              </div>
              <div className="p-5">
                <h3 className={`font-display font-bold text-base mb-2 ${dark?"text-slate-100":"text-slate-900"}`}>{p.name}</h3>
                <p className={`text-xs leading-relaxed mb-3 ${dark?"text-slate-400":"text-slate-600"}`}>{p.desc}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {p.features.filter(Boolean).map(f=><Pill key={f} label={f} color={dark?"#94a3b8":"#64748b"} bg={dark?"#1e293b":"#f8fafc"} />)}
                </div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {p.tech.filter(Boolean).map(t=><Pill key={t} label={t} color={p.color} />)}
                </div>
                <div className="flex gap-2">
                  {p.github&&<a href={p.github} target="_blank" rel="noopener noreferrer"
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold no-underline border transition-colors
                      ${dark?"bg-slate-800 text-slate-300 border-slate-700 hover:text-indigo-400":"bg-slate-100 text-slate-600 border-slate-200 hover:text-indigo-600"}`}>
                    ⌥ GitHub
                  </a>}
                  {p.demo&&<a href={p.demo} target="_blank" rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold no-underline bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-500 hover:to-violet-500 transition-all">
                    ↗ Live Demo
                  </a>}
                </div>
              </div>
            </div>
          ))}
          {filtered.length===0&&<p className={`col-span-3 py-12 text-center text-sm ${dark?"text-slate-500":"text-slate-400"}`}>No projects match your filter.</p>}
        </div>
      </div>
    </section>
  );
}

function Experience({ dark, EXPERIENCE }) {
  const [ref,vis] = useInView();
  return (
    <section id="experience" className={`py-24 ${dark?"bg-slate-900":"bg-slate-50"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="Experience" dark={dark} />
        <div className="relative">
          <div className={`absolute left-4 top-2 bottom-2 w-0.5 ${dark?"bg-slate-800":"bg-slate-200"}`} />
          <div className="space-y-6">
            {EXPERIENCE.map((e,i)=>(
              <div key={i} className={`relative flex gap-0 transition-all duration-500 ${vis?"opacity-100 translate-x-0":"opacity-0 -translate-x-4"}`}
                style={{ transitionDelay:`${i*120}ms` }}>
                <div className="relative shrink-0 w-9 flex justify-center pt-5">
                  <div className="w-3.5 h-3.5 rounded-full shrink-0" style={{ background:e.color, boxShadow:`0 0 0 3px ${e.color}33` }} />
                </div>
                <div className="flex-1 pl-4 pb-1">
                  <div className={`p-5 rounded-2xl border ${dark?"bg-slate-800 border-slate-700":"bg-white border-slate-200"}`}>
                    <div className="flex flex-wrap justify-between gap-2 mb-3">
                      <div>
                        <h3 className={`font-semibold text-sm ${dark?"text-slate-100":"text-slate-900"}`}>{e.title}</h3>
                        <p className={`text-xs mt-0.5 ${dark?"text-slate-500":"text-slate-400"}`}>{e.org}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Pill label={e.type} color={e.color} />
                        <span className={`text-xs ${dark?"text-slate-600":"text-slate-400"}`}>{e.period}</span>
                      </div>
                    </div>
                    <ul className="space-y-1 list-none p-0 m-0">
                      {e.points.filter(Boolean).map((pt,pi)=>(
                        <li key={pi} className={`flex gap-2 text-xs leading-relaxed ${dark?"text-slate-400":"text-slate-600"}`}>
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

function Certifications({ dark, CERTIFICATIONS }) {
  const [ref,vis] = useInView();
  return (
    <section id="certifications" className={`py-24 ${dark?"bg-slate-950":"bg-white"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="Certifications" dark={dark} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTIFICATIONS.filter(c=>c.name).map((c,i)=>(
            <div key={i}
              className={`flex gap-4 p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5
                ${dark?"bg-slate-900 border-slate-800 hover:border-slate-600":"bg-slate-50 border-slate-200 hover:border-indigo-200"}`}
              style={{ opacity:vis?1:0, transform:vis?"none":"translateY(16px)", transition:`all 0.5s ${i*70}ms ease` }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0" style={{ background:`${c.color}18` }}>{c.emoji}</div>
              <div>
                <p className={`font-semibold text-sm leading-tight ${dark?"text-slate-200":"text-slate-800"}`}>{c.name}</p>
                <p className={`text-xs mt-1 ${dark?"text-slate-500":"text-slate-400"}`}>{c.issuer}{c.year&&` · ${c.year}`}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GitHub({ dark, GITHUB_STATS }) {
  const [ref,vis] = useInView();
  return (
    <section id="github" className={`py-24 ${dark?"bg-slate-900":"bg-slate-50"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="GitHub Activity" dark={dark} />
        <div className={`grid grid-cols-3 gap-4 mb-5 transition-opacity duration-700 ${vis?"opacity-100":"opacity-0"}`}>
          {[{ icon:"📁",label:"Public Repos",value:GITHUB_STATS.repos },{ icon:"⭐",label:"Total Stars",value:GITHUB_STATS.stars },{ icon:"📊",label:"Contributions (yr)",value:GITHUB_STATS.contributions }].map(s=>(
            <div key={s.label} className={`text-center p-6 rounded-2xl border ${dark?"bg-slate-800 border-slate-700":"bg-white border-slate-200"}`}>
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-3xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">{s.value}</div>
              <div className={`text-xs mt-1 ${dark?"text-slate-500":"text-slate-400"}`}>{s.label}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-5 rounded-2xl border ${dark?"bg-slate-800 border-slate-700":"bg-white border-slate-200"}`}>
            <p className={`text-sm font-bold mb-4 ${dark?"text-slate-200":"text-slate-800"}`}>Most Used Languages</p>
            {GITHUB_STATS.languages.filter(l=>l.name).map(l=>(
              <div key={l.name} className="mb-3">
                <div className="flex justify-between mb-1.5">
                  <span className={`text-sm ${dark?"text-slate-300":"text-slate-700"}`}>{l.name}</span>
                  <span className={`text-xs font-mono ${dark?"text-slate-500":"text-slate-400"}`}>{l.pct}%</span>
                </div>
                <div className={`h-1.5 rounded-full overflow-hidden ${dark?"bg-slate-700":"bg-slate-200"}`}>
                  <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width:vis?`${l.pct}%`:"0%", background:l.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className={`p-5 rounded-2xl border ${dark?"bg-slate-800 border-slate-700":"bg-white border-slate-200"}`}>
            <p className={`text-sm font-bold mb-4 ${dark?"text-slate-200":"text-slate-800"}`}>Top Repositories</p>
            {GITHUB_STATS.topRepos.filter(r=>r.name).map(r=>(
              <div key={r.name} className={`flex justify-between items-center py-2.5 border-b last:border-0 ${dark?"border-slate-700":"border-slate-100"}`}>
                <div>
                  <p className={`text-sm font-semibold ${dark?"text-indigo-400":"text-indigo-600"}`}>{r.name}</p>
                  <Pill label={r.lang||"?"} color={dark?"#64748b":"#94a3b8"} bg={dark?"#0f172a":"#f1f5f9"} />
                </div>
                <div className={`flex gap-3 text-xs ${dark?"text-slate-500":"text-slate-400"}`}>
                  <span>⭐ {r.stars}</span><span>⑂ {r.forks}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Achievements({ dark, ACHIEVEMENTS }) {
  const [ref,vis] = useInView();
  return (
    <section id="achievements" className={`py-24 ${dark?"bg-slate-950":"bg-white"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="Achievements" dark={dark} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ACHIEVEMENTS.filter(a=>a.title).map((a,i)=>(
            <div key={i}
              className={`flex gap-4 p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5
                ${dark?"bg-slate-900 border-slate-800 hover:border-indigo-800":"bg-slate-50 border-slate-200 hover:border-indigo-200"}`}
              style={{ opacity:vis?1:0, transform:vis?"none":"translateY(16px)", transition:`all 0.5s ${i*80}ms ease` }}>
              <span className="text-3xl shrink-0">{a.emoji}</span>
              <div>
                <h3 className={`font-bold text-sm ${dark?"text-slate-100":"text-slate-900"}`}>{a.title}</h3>
                <p className="text-xs font-semibold text-indigo-500 my-1">{a.event}</p>
                <p className={`text-xs leading-relaxed ${dark?"text-slate-400":"text-slate-600"}`}>{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ dark, ME }) {
  const [ref,vis] = useInView();
  const [form,setForm] = useState({ name:"", email:"", message:"" });
  const [errors,setErrors] = useState({});
  const [loading,setLoading] = useState(false);
  const [sent,setSent] = useState(false);

  const validate = () => {
    const e={};
    if (!form.name.trim()) e.name="Required";
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email="Valid email required";
    if (form.message.length<10) e.message="At least 10 characters";
    return e;
  };
  const submit = () => {
    const e=validate(); setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    setTimeout(()=>{ setLoading(false); setSent(true); }, 1400);
  };

  const fieldCls = (key) =>
    `w-full px-4 py-2.5 rounded-xl text-sm border outline-none focus:ring-2 focus:ring-indigo-500 transition-all
    ${errors[key]?"border-red-500":dark?"border-slate-700":"border-slate-200"}
    ${dark?"bg-slate-900 text-slate-200 placeholder-slate-600":"bg-slate-50 text-slate-800 placeholder-slate-400"}`;

  return (
    <section id="contact" className={`py-24 ${dark?"bg-slate-900":"bg-slate-50"}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <SectionHead label="Contact" dark={dark} />
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 transition-all duration-700 ${vis?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
          <div>
            <p className={`text-base leading-relaxed mb-8 ${dark?"text-slate-400":"text-slate-600"}`}>Open to full-time roles, internships, and freelance projects. Drop a message — I respond within 24 hours.</p>
            {[{ icon:"📧",label:ME.email },{ icon:"📱",label:ME.phone },{ icon:"📍",label:ME.location }].filter(x=>x.label).map(({ icon,label })=>(
              <div key={label} className="flex items-center gap-4 mb-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg border shrink-0 ${dark?"bg-slate-800 border-slate-700":"bg-white border-slate-200"}`}>{icon}</div>
                <span className={`text-sm ${dark?"text-slate-300":"text-slate-700"}`}>{label}</span>
              </div>
            ))}
            <div className="flex gap-3 mt-4">
              {[{ icon:"⌥",href:ME.github },{ icon:"in",href:ME.linkedin },{ icon:"@",href:`mailto:${ME.email}` }].filter(s=>s.href).map((s,i)=>(
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black no-underline border transition-all hover:-translate-y-0.5
                    ${dark?"bg-slate-800 border-slate-700 text-slate-400 hover:border-indigo-500 hover:text-indigo-400":"bg-white border-slate-200 text-slate-500 hover:border-indigo-400 hover:text-indigo-600"}`}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          {sent?(
            <div className={`flex flex-col items-center justify-center p-10 rounded-2xl border text-center ${dark?"bg-slate-800 border-slate-700":"bg-white border-slate-200"}`}>
              <div className="text-5xl mb-4">✅</div>
              <h3 className={`font-bold text-lg mb-2 ${dark?"text-slate-100":"text-slate-900"}`}>Message sent!</h3>
              <p className={`text-sm ${dark?"text-slate-400":"text-slate-500"}`}>I'll get back to you within 24 hours.</p>
              <button onClick={()=>{ setSent(false); setForm({ name:"",email:"",message:"" }); }}
                className="mt-4 text-sm text-indigo-500 hover:text-indigo-400 bg-transparent border-none cursor-pointer font-semibold">
                Send another →
              </button>
            </div>
          ):(
            <div className={`p-6 rounded-2xl border space-y-4 ${dark?"bg-slate-800 border-slate-700":"bg-white border-slate-200"}`}>
              {[["name","Your Name","text","Your name"],["email","Email Address","email","you@example.com"]].map(([key,label,type,ph])=>(
                <div key={key}>
                  <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${dark?"text-slate-400":"text-slate-500"}`}>{label}</label>
                  <input type={type} value={form[key]} placeholder={ph} onChange={e=>setForm({...form,[key]:e.target.value})} className={fieldCls(key)} />
                  {errors[key]&&<p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
                </div>
              ))}
              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${dark?"text-slate-400":"text-slate-500"}`}>Message</label>
                <textarea rows={4} placeholder="Hi, I'd like to discuss…" value={form.message} onChange={e=>setForm({...form,message:e.target.value})}
                  className={`${fieldCls("message")} resize-none`} />
                {errors.message&&<p className="text-red-400 text-xs mt-1">{errors.message}</p>}
              </div>
              <button onClick={submit} disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-sm hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-500/25 border-none cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
                {loading?"Sending…":"Send Message →"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer({ dark, ME, onEdit }) {
  const links = ["about","skills","projects","experience","contact"];
  const initials = ME.name ? ME.name.split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2) : "MN";
  return (
    <footer className={`py-8 border-t ${dark?"bg-slate-950 border-slate-800":"bg-white border-slate-200"}`}>
      <div className="max-w-6xl mx-auto px-5 flex flex-wrap items-center justify-between gap-4">
        <span className="font-display font-extrabold text-lg text-indigo-500">
          {initials}<span className={dark?"text-slate-500":"text-slate-400"}>.dev</span>
        </span>
        <div className="flex gap-5 flex-wrap">
          {links.map(l=>(
            <button key={l} onClick={()=>document.getElementById(l)?.scrollIntoView({ behavior:"smooth" })}
              className={`text-xs font-medium capitalize bg-transparent border-none cursor-pointer transition-colors ${dark?"text-slate-500 hover:text-indigo-400":"text-slate-400 hover:text-indigo-600"}`}>
              {l}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <button onClick={onEdit}
            className={`text-xs font-medium bg-transparent border-none cursor-pointer text-indigo-500 hover:text-indigo-400`}>
            ✎ Edit Portfolio
          </button>
          <p className={`text-xs ${dark?"text-slate-700":"text-slate-300"}`}>© {new Date().getFullYear()} {ME.name||"Portfolio"}</p>
        </div>
      </div>
    </footer>
  );
}

// ─── Portfolio Display Shell ──────────────────────────────────────────
function PortfolioDisplay({ userData, dark, toggleDark, onEdit }) {
  const { personal, skills, projects, experience, certs, achievements, githubStats } = userData;
  return (
    <div className={dark?"dark":""}>
      <Nav dark={dark} toggle={toggleDark} name={personal.name} onEdit={onEdit} />
      <Hero dark={dark} ME={personal} />
      <About dark={dark} ME={personal} />
      {Object.keys(skills).some(k=>skills[k].length>0) && <Skills dark={dark} SKILLS={skills} />}
      {projects.length>0 && <Projects dark={dark} PROJECTS={projects} />}
      {experience.length>0 && <Experience dark={dark} EXPERIENCE={experience} />}
      {certs.length>0 && <Certifications dark={dark} CERTIFICATIONS={certs} />}
      <GitHub dark={dark} GITHUB_STATS={githubStats} />
      {achievements.length>0 && <Achievements dark={dark} ACHIEVEMENTS={achievements} />}
      <Contact dark={dark} ME={personal} />
      <Footer dark={dark} ME={personal} onEdit={onEdit} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// SECTION 5 — ROOT (orchestrates wizard ↔ portfolio)
// ═══════════════════════════════════════════════════════════════════════
const STORAGE_KEY = "portfolio-data";

function LoadingScreen({ dark }) {
  return (
    <div className={`min-h-screen flex items-center justify-center ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className={`text-sm font-medium ${dark ? "text-slate-500" : "text-slate-400"}`}>Loading…</div>
    </div>
  );
}

export default function Portfolio() {
  const [dark, setDark]         = useState(true);
  // "loading" while we check storage, then "wizard" or "portfolio"
  const [phase, setPhase]       = useState("loading");
  const [userData, setUserData] = useState(null);
  const [saveError, setSaveError] = useState(false);

  // On mount, check persistent storage for a previously-saved portfolio.
  // shared=true means this is stored per-artifact, not per-visitor — anyone who
  // opens this same artifact link sees the same saved data (that's what makes
  // it visible when shared). It also means the LAST person to save wins if two
  // people ever fill out the wizard on the same link at the same time.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const result = await window.storage.get(STORAGE_KEY, true);
        if (cancelled) return;
        if (result && result.value) {
          setUserData(JSON.parse(result.value));
          setPhase("portfolio");
        } else {
          setPhase("wizard");
        }
      } catch (err) {
        // No saved data yet (or storage unavailable) — start fresh.
        if (!cancelled) setPhase("wizard");
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const handleComplete = async (data) => {
    setUserData(data);
    setPhase("portfolio");
    setSaveError(false);
    window.scrollTo({ top: 0 });
    try {
      const result = await window.storage.set(STORAGE_KEY, JSON.stringify(data), true);
      if (!result) setSaveError(true);
    } catch (err) {
      setSaveError(true);
    }
  };

  const handleEdit = () => {
    setPhase("wizard");
    window.scrollTo({ top: 0 });
  };

  if (phase === "loading") {
    return <LoadingScreen dark={dark} />;
  }

  if (phase === "wizard" || !userData) {
    return (
      <Wizard
        onComplete={handleComplete}
        dark={dark}
        toggleDark={() => setDark(d => !d)}
        initialData={userData}
      />
    );
  }

  return (
    <>
      {saveError && (
        <div className={`text-center text-xs py-2 px-4 ${dark ? "bg-red-950 text-red-400" : "bg-red-50 text-red-600"}`}>
          Couldn't save your changes to storage — they'll be lost on reload. Try again from Edit Portfolio.
        </div>
      )}
      <PortfolioDisplay
        userData={userData}
        dark={dark}
        toggleDark={() => setDark(d => !d)}
        onEdit={handleEdit}
      />
    </>
  );
}
