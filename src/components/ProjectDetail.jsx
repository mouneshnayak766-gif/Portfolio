import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiGithub, FiExternalLink } from 'react-icons/fi';
import { projects, projectDetailPage } from '../data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-950 px-5 py-20 text-slate-300 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-slate-900/70 p-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">{projectDetailPage.notFoundTitle}</p>
          <h1 className="mt-4 text-3xl font-semibold text-slate-50">{projectDetailPage.notFoundDescription}</h1>
          <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky-500 px-4 py-3 text-sm font-semibold text-white">
            <FiArrowLeft /> {projectDetailPage.backToPortfolio}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-5 py-20 text-slate-300 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300">
          <FiArrowLeft /> {projectDetailPage.backToPortfolio}
        </Link>

        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="mt-8 rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 sm:p-10">
          <div className={`rounded-[1.5rem] bg-gradient-to-br ${project.accent} p-10 text-center`}>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-900/70">{projectDetailPage.featuredLabel}</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">{project.name}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-900/80">{project.summary}</p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-slate-100">{projectDetailPage.overviewTitle}</h2>
                <p className="mt-3 text-sm leading-8 text-slate-400">{project.overview}</p>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-100">{projectDetailPage.featuresTitle}</h2>
                <ul className="mt-3 space-y-3 text-sm text-slate-400">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-100">{projectDetailPage.techTitle}</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((tool) => (
                    <span key={tool} className="rounded-full border border-white/10 bg-slate-800/70 px-3 py-2 text-sm text-slate-300">{tool}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-800/70 p-6">
                <h2 className="text-xl font-semibold text-slate-100">{projectDetailPage.challengesTitle}</h2>
                <ul className="mt-3 space-y-3 text-sm text-slate-400">
                  {project.challenges.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-violet-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-800/70 p-6">
                <h2 className="text-xl font-semibold text-slate-100">{projectDetailPage.learningTitle}</h2>
                <p className="mt-3 text-sm leading-8 text-slate-400">{project.whatILearned}</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-800/70 p-6">
                <h2 className="text-xl font-semibold text-slate-100">{projectDetailPage.linksTitle}</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {project.github ? <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300"><FiGithub /> {projectDetailPage.githubLabel}</a> : null}
                  {project.demo ? <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-sky-400"><FiExternalLink /> {projectDetailPage.liveDemoLabel}</a> : null}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {project.screenshots.map((image, index) => (
              <div key={`${project.slug}-${index}`} className="rounded-[1.5rem] border border-white/10 bg-slate-800/70 p-4">
                <img src={image} alt={`${project.name} screenshot ${index + 1}`} className="h-56 w-full rounded-[1rem] object-cover" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
