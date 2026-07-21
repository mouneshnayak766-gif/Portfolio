import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { profile } from '../data/profile';
import { skillGroups, skillsSection } from '../data/skills';
import { projects, projectActionLabels, projectsSection } from '../data/projects';
import { education, educationSection } from '../data/education';
import { certificates, certificatesSection } from '../data/certificates';
import { contactSection } from '../data/contact';
import SectionHeading from './SectionHeading';

function TopNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <a href="#hero" className="text-lg font-semibold tracking-wide text-slate-100">{profile.name}</a>
        <nav className="hidden items-center gap-6 md:flex">
          {profile.navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-slate-400 transition hover:text-sky-400">
              {link.label}
            </a>
          ))}
        </nav>
        <a href={`mailto:${profile.email}`} className="rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-400 transition hover:bg-sky-500/20">
          {contactSection.navLabel}
        </a>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.2),_transparent_40%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="mb-4 inline-flex rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-300">
            {profile.availability}
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl lg:text-6xl">
            {profile.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
              {profile.ctaLabels.primary}
            </a>
            <a href={profile.resume} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300">
              {profile.ctaLabels.secondary}
            </a>
            <a href="#contact" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300">
              {profile.ctaLabels.tertiary}
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            {profile.heroHighlights.map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-slate-300">
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-sky-950/30">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-slate-400">{profile.hero.currentFocusLabel}</p>
                <p className="text-xl font-semibold text-slate-100">{profile.hero.currentFocusValue}</p>
              </div>
              <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-300">
                {profile.hero.badge}
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {profile.hero.items.map((item) => (
                <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-800/70 px-4 py-3 text-sm text-slate-300">
                  <span>{item}</span>
                  <span className="text-sky-400">↗</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] sm:p-10">
        <SectionHeading eyebrow={profile.aboutSection.eyebrow} title={profile.aboutSection.title} description={profile.aboutSection.description} />
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }}>
            <p className="text-lg leading-8 text-slate-400">{profile.about}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {profile.aboutPoints.map((point) => (
                <div key={point} className="rounded-2xl border border-white/10 bg-slate-800/70 p-4 text-sm leading-7 text-slate-300">
                  {point}
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="rounded-[1.5rem] border border-sky-400/20 bg-sky-500/10 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">{profile.atAGlance.label}</p>
            <div className="mt-4 space-y-4 text-sm text-slate-300">
              {profile.atAGlance.items.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3">
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TechStackSection() {
  return (
    <section id="tech-stack" className="px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={skillsSection.eyebrow} title={skillsSection.title} description={skillsSection.description} />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, index) => (
            <motion.article key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.08 }} className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
              <div className={`mb-4 h-1.5 rounded-full bg-gradient-to-r ${group.accent}`} />
              <h3 className="text-xl font-semibold text-slate-100">{group.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-sky-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/70 shadow-lg shadow-slate-950/20">
      <div className={`flex h-40 items-center justify-center bg-gradient-to-br ${project.accent}`}>
        <img src={project.thumbnail} alt={`${project.name} preview`} className="h-24 w-24 object-contain" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-100">{project.name}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-400">{project.shortDescription}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span key={item} className="rounded-full border border-white/10 bg-slate-800/80 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
              {item}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.github ? <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300"><FiGithub /> {projectActionLabels.github}</a> : null}
          {project.demo ? <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-sky-400"><FiArrowUpRight /> {projectActionLabels.liveDemo}</a> : null}
          <a href={`/project/${project.slug}`} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300">{projectActionLabels.viewDetails}</a>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={projectsSection.eyebrow} title={projectsSection.title} description={projectsSection.description} />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section id="education" className="px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 sm:p-10">
        <SectionHeading eyebrow={educationSection.eyebrow} title={educationSection.title} description={educationSection.description} />
        <div className="grid gap-5 lg:grid-cols-2">
          {education.map((item) => (
            <motion.article key={item.degree} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4 }} className="rounded-[1.5rem] border border-white/10 bg-slate-800/70 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">{item.period}</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-100">{item.degree}</h3>
              <p className="mt-2 text-slate-400">{item.institution}</p>
              <p className="mt-4 text-sm leading-7 text-slate-400">{item.details}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CertificatesSection() {
  return (
    <section id="certificates" className="px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={certificatesSection.eyebrow} title={certificatesSection.title} description={certificatesSection.description} />
        <div className="grid gap-5 md:grid-cols-3">
          {certificates.map((item) => (
            <motion.article key={item.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4 }} className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">{item.year}</p>
              <h3 className="mt-3 text-lg font-semibold text-slate-100">{item.name}</h3>
              <p className="mt-2 text-sm text-slate-400">{item.issuer}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeading eyebrow={contactSection.eyebrow} title={contactSection.title} description={contactSection.description} />
            <div className="mt-6 flex flex-wrap gap-4">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300"><FiMail /> {profile.email}</a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300"><FiGithub /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300"><FiLinkedin /> LinkedIn</a>
            </div>
          </div>
          <motion.form initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="rounded-[1.5rem] border border-white/10 bg-slate-800/70 p-6">
            <h3 className="text-xl font-semibold text-slate-100">{contactSection.formTitle}</h3>
            <div className="mt-5 space-y-4">
              <input className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-slate-200 outline-none transition focus:border-sky-400" placeholder={contactSection.formFields.name} />
              <input className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-slate-200 outline-none transition focus:border-sky-400" placeholder={contactSection.formFields.email} />
              <textarea className="min-h-[140px] w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-slate-200 outline-none transition focus:border-sky-400" placeholder={contactSection.formFields.message} />
              <button type="button" className="rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">{contactSection.formFields.button}</button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500 sm:px-8 lg:px-10">
      <p>{profile.footerNote}</p>
    </footer>
  );
}

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <TopNav />
      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <ProjectsSection />
      <EducationSection />
      <CertificatesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
