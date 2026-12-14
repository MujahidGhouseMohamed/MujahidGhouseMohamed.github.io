import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  ABOUT,
  CERTIFICATIONS,
  EDUCATION,
  ENGINEERING_APPROACH,
  PROFILE,
  PROJECTS,
  PUBLICATION,
  SKILL_CATEGORIES,
  type ProjectCaseStudy,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroPipelineVisual } from './components/HeroPipelineVisual';
import { getSkillIcon } from './components/TechIcons';
import { ProjectArchitectureDiagram } from './components/ProjectArchitectureDiagram';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';

type ProjectFilter = 'All' | ProjectCaseStudy['category'];

const CATEGORY_FILTERS: ProjectFilter[] = [
  'All',
  'Data Engineering',
  'Streaming & Cloud',
  'AI & Computer Vision',
];

const CORE_STACK_STRIP = [
  'Python',
  'SQL',
  'PySpark',
  'Databricks',
  'Apache Airflow',
  'Apache Kafka',
  'Snowflake',
  'Microsoft Azure',
];

export const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilter>('All');
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback: mailto link remains directly clickable
    }
  };

  return (
    <div id="top" className="relative min-h-screen overflow-x-hidden bg-black font-inter text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#ef233c] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Global Red Noir Atmospheric Background */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0505] to-black" />
        <div className="stars-1 absolute left-0 top-0 h-[1px] w-[1px] animate-[animStar_50s_linear_infinite] bg-transparent" />
        <div className="stars-2 absolute left-0 top-0 h-[2px] w-[2px] animate-[animStar_80s_linear_infinite] bg-transparent" />
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/5 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(circle_at_center,black_40%,transparent_80%)]" />
      </div>

      <Navbar />

      <main id="main-content" className="relative z-10">
        {/* HERO SECTION */}
        <section className="flex min-h-screen flex-col justify-between pt-32 pb-0">
          <div className="mx-auto w-full max-w-6xl px-6 pb-16">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Hero Left Content */}
              <div className="text-center lg:col-span-7 lg:text-left">
                <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ef233c]" />
                  </span>
                  <span className="font-manrope text-xs font-medium tracking-wide text-red-100/90">
                    {PROFILE.location} · Open to Entry-Level & Graduate Roles
                  </span>
                </div>

                {/* Portrait + Role Lockup */}
                <div className="mb-5 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                  <img
                    src={PROFILE.photoPath}
                    alt="Portrait of Mujahid Ghouse Mohamed"
                    width={72}
                    height={72}
                    className="h-[72px] w-[72px] shrink-0 rounded-full border-2 border-[#ef233c]/70 object-cover object-top shadow-[0_0_24px_rgba(239,35,60,0.22)]"
                  />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                      B.Tech AI & Data Science · {EDUCATION.cgpa} CGPA
                    </p>
                    <p className="mt-1 font-mono text-xs font-medium text-red-200/90 sm:text-sm">
                      {PROFILE.headline}
                    </p>
                  </div>
                </div>

                <h1 className="font-manrope text-4xl font-semibold leading-[1.08] tracking-tighter sm:text-6xl lg:text-7xl">
                  <span className="block bg-gradient-to-b from-white via-white to-white/45 bg-clip-text text-transparent">
                    {PROFILE.name}
                  </span>
                  <span className="mt-2 block text-3xl font-semibold sm:text-5xl">
                    <span className="bg-gradient-to-b from-white via-white to-white/50 bg-clip-text text-transparent">
                      Aspiring{' '}
                    </span>
                    <span className="relative inline-block text-[#ef233c]">
                      Data Engineer
                      <svg
                        className="absolute -bottom-2 left-0 h-3 w-full text-[#ef233c] opacity-70"
                        viewBox="0 0 100 10"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M0 5 Q 50 10 100 5"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                        />
                      </svg>
                    </span>
                  </span>
                </h1>

                <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg lg:mx-0">
                  {PROFILE.heroIntro}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                  <a
                    href="#projects"
                    className="shiny-cta group inline-flex items-center justify-center px-8 py-3.5"
                  >
                    <span className="relative z-10 flex items-center gap-2 text-sm font-semibold text-white">
                      <span>Explore My Work</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </a>

                  <a
                    href={PROFILE.cvPath}
                    download={PROFILE.cvFileName}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-7 py-3.5 text-sm font-medium text-zinc-200 transition-all hover:border-white/25 hover:bg-zinc-800 hover:text-white"
                  >
                    <Download className="h-4 w-4 text-[#ef233c]" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>

                  <a
                    href="#contact"
                    className="px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                  >
                    Contact Me
                  </a>
                </div>

                {/* Quick links */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400 lg:justify-start">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <Github className="h-4 w-4 text-[#ef233c]" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <Linkedin className="h-4 w-4 text-[#ef233c]" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#ef233c]" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                </div>
              </div>

              {/* Hero Right: 3D ETL Pipeline Visual */}
              <div className="lg:col-span-5">
                <HeroPipelineVisual variant="hero" mode="medallion" />
              </div>
            </div>
          </div>

          {/* Core Stack Strip (styled after reference Logo Strip) */}
          <div className="w-full border-y border-white/5 bg-white/[0.02] py-8 backdrop-blur-sm">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 md:flex-row md:gap-12">
              <p className="shrink-0 font-mono text-xs font-bold uppercase tracking-widest text-zinc-500">
                Core Stack:
              </p>
              <div className="flex w-full flex-wrap items-center justify-center gap-x-8 gap-y-3 md:justify-between">
                {CORE_STACK_STRIP.map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-2 font-manrope text-sm font-semibold text-zinc-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ef233c]" />
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT ME SECTION */}
        <section id="about" className="px-6 py-24 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 max-w-3xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ef233c]">
                About Me
              </p>
              <h2 className="mt-3 font-manrope text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Building Reliable Data Pipelines from{' '}
                <span className="text-[#ef233c]">Ingestion to Analytics</span>
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              {/* Portrait & Facts Card */}
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-zinc-900/50 to-black p-6 lg:col-span-4">
                <div className="overflow-hidden rounded-lg border border-white/10 bg-zinc-950">
                  <img
                    src={PROFILE.photoPath}
                    alt="Mujahid Ghouse Mohamed"
                    loading="lazy"
                    width={400}
                    height={440}
                    className="aspect-[4/4.2] w-full object-cover object-top"
                  />
                </div>

                <dl className="mt-5 divide-y divide-white/10">
                  {ABOUT.highlights.map((item) => (
                    <div key={item.label} className="flex items-start justify-between gap-3 py-3">
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        {item.label}
                      </dt>
                      <dd className="text-right text-xs font-medium text-zinc-200">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Bio Card */}
              <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-zinc-900/40 to-black p-8 transition-all hover:border-white/20 lg:col-span-8">
                <div className="relative z-10 space-y-5">
                  {ABOUT.paragraphs.map((text, idx) => (
                    <p key={idx} className="text-base leading-relaxed text-zinc-300 sm:text-[17px]">
                      {text}
                    </p>
                  ))}
                </div>

                <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <a
                    href={PROFILE.cvPath}
                    download={PROFILE.cvFileName}
                    className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#ef233c] transition hover:text-white"
                  >
                    <span>Download Full CV (PDF)</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <span className="font-mono text-xs text-zinc-500">
                    {EDUCATION.university} · {EDUCATION.honors}
                  </span>
                </div>

                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-10"
                  style={{
                    background: 'radial-gradient(circle at top right, #ef233c, transparent 70%)',
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS BENTO SECTION */}
        <section id="skills" className="border-t border-white/5 px-6 py-24 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-16 max-w-3xl text-center">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ef233c]">
                Technical Capabilities
              </p>
              <h2 className="mt-3 font-manrope text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Tools & Technologies <span className="text-[#ef233c]">in Practice</span>
              </h2>
              <p className="mt-4 text-base font-light text-zinc-400">
                Grouped by data engineering function—reflecting hands-on academic and project
                implementation without arbitrary skill percentages.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {SKILL_CATEGORIES.map((category, idx) => (
                <div
                  key={category.id}
                  className={`group relative overflow-hidden rounded-xl border border-white/10 p-7 transition-all hover:border-white/20 ${
                    idx === 1
                      ? 'bg-gradient-to-b from-zinc-900/60 to-black'
                      : 'bg-black'
                  }`}
                >
                  <div className="relative z-10">
                    <h3 className="font-manrope text-xl font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-400">{category.subtitle}</p>

                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {category.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                        >
                          <div className="mt-0.5">{getSkillIcon(item.name)}</div>
                          <div>
                            <span className="block text-sm font-medium text-white">{item.name}</span>
                            {item.note && (
                              <span className="mt-0.5 block text-[11px] leading-snug text-zinc-400">
                                {item.note}
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-10"
                    style={{
                      background: 'radial-gradient(circle at top right, #ef233c, transparent 70%)',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS CASE STUDIES */}
        <section id="projects" className="border-t border-white/5 px-6 py-24 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ef233c]">
                  Featured Work
                </p>
                <h2 className="mt-3 font-manrope text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                  Engineering Case Studies
                </h2>
                <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
                  Inspect each system’s architecture, data flow, and implementation details. Click any
                  case study to open the interactive breakdown.
                </p>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter projects by domain"
              >
                {CATEGORY_FILTERS.map((filter) => {
                  const active = selectedCategory === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setSelectedCategory(filter)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'bg-[#ef233c] text-white'
                          : 'border border-white/10 bg-white/5 text-zinc-400 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-6">
              {visibleProjects.map((project, idx) => {
                const isLead = idx === 0 && selectedCategory === 'All';
                return (
                  <article
                    key={project.id}
                    id={project.slug}
                    className={`relative rounded-xl border p-7 transition-all sm:p-8 ${
                      isLead
                        ? 'border-[#ef233c] bg-zinc-900/40 shadow-[0_0_30px_rgba(239,35,60,0.1)]'
                        : 'border-white/10 bg-black hover:border-white/25'
                    }`}
                  >
                    {isLead && (
                      <div className="absolute -top-3 left-7 rounded-full bg-[#ef233c] px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
                        Core Data Engineering
                      </div>
                    )}

                    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                      <div className="lg:col-span-6">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                          <span className="text-[#ef233c]">{project.category}</span>
                          <span>•</span>
                          <span>{project.role}</span>
                          <span>•</span>
                          <span>{project.period}</span>
                        </div>

                        <h3 className="mt-3 font-manrope text-2xl font-bold text-white sm:text-3xl">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                          {project.shortDescription}
                        </p>

                        <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
                          {project.implementationDetails.slice(0, 2).map((line, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#ef233c]"
                                aria-hidden="true"
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                              isLead
                                ? 'bg-[#ef233c] text-white hover:bg-red-700'
                                : 'bg-white text-black hover:bg-[#ef233c] hover:text-white'
                            }`}
                          >
                            <span>Inspect Case Study</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>

                          {project.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-[#ef233c] hover:text-white"
                            >
                              <span>{link.label}</span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-6">
                        <ProjectArchitectureDiagram nodes={project.architectureNodes} compact />
                        <p className="mt-2.5 font-mono text-[11px] leading-relaxed text-zinc-500">
                          {project.architectureSummary}
                        </p>
                      </div>
                    </div>

                    <noscript>
                      <div className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-zinc-300">
                        <p>
                          <strong className="text-white">Problem:</strong> {project.problemStatement}
                        </p>
                        <p>
                          <strong className="text-white">Role & Contribution:</strong>{' '}
                          {project.myContribution}
                        </p>
                        <p>
                          <strong className="text-white">Technical Approach:</strong>{' '}
                          {project.technicalApproach}
                        </p>
                        <ul className="list-disc space-y-1 pl-5">
                          {project.implementationDetails.map((item, idx2) => (
                            <li key={idx2}>{item}</li>
                          ))}
                        </ul>
                        <p>
                          <strong className="text-white">Outcome:</strong> {project.documentedOutcome}
                        </p>
                      </div>
                    </noscript>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* RESEARCH & PUBLICATIONS (Dark Red Noir surface, zero eye-strain) */}
        <section id="research" className="border-t border-white/5 px-6 py-24 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-xl border border-[#ef233c]/40 bg-gradient-to-b from-[#17070a] via-zinc-950 to-black p-8 shadow-[0_0_40px_rgba(239,35,60,0.08)] sm:p-12">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
                <div className="max-w-3xl">
                  <div className="mb-5 flex flex-wrap items-center gap-2.5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#ef233c]/35 bg-[#ef233c]/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-red-200">
                      <BookOpen className="h-3.5 w-3.5 text-[#ef233c]" aria-hidden="true" />
                      <span>{PUBLICATION.venue}</span>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-zinc-300">
                      {PUBLICATION.role}
                    </span>
                  </div>

                  <h2 className="font-manrope text-2xl font-bold leading-tight text-white sm:text-4xl">
                    “{PUBLICATION.title}”
                  </h2>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-black/60 p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#ef233c]">
                        Research Topic
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                        {PUBLICATION.topic}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black/60 p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                        Contribution
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                        {PUBLICATION.contribution}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 lg:pt-2">
                  <a
                    href={PUBLICATION.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#ef233c] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-700"
                  >
                    <span>Read Published Paper</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS (adapted from Red Noir Pricing Cards) */}
        <section id="education" className="border-t border-white/5 bg-black px-6 py-24 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 text-center">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ef233c]">
                Academic Foundation
              </p>
              <h2 className="mt-3 font-manrope text-3xl font-semibold text-white sm:text-5xl">
                Education & Certifications
              </h2>
              <p className="mt-3 text-zinc-400">
                Formal degree credentials and verified technical coursework.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Highlighted Degree Card */}
              <div className="relative flex flex-col justify-between rounded-xl border border-[#ef233c] bg-zinc-900/40 p-8 shadow-[0_0_30px_rgba(239,35,60,0.1)] lg:col-span-5">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#ef233c] px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                  {EDUCATION.honors}
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <GraduationCap className="h-6 w-6 text-[#ef233c]" aria-hidden="true" />
                    <span className="font-mono text-xs text-zinc-400">{EDUCATION.period}</span>
                  </div>

                  <h3 className="mt-5 font-manrope text-2xl font-bold text-white">
                    {EDUCATION.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#ef233c]">{EDUCATION.university}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">{EDUCATION.college}</p>

                  <div className="mt-7 flex items-baseline gap-2 border-y border-white/10 py-5">
                    <span className="font-manrope text-5xl font-bold text-white">
                      {EDUCATION.cgpa}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                      / 10.0 CGPA
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-3 text-xs leading-relaxed text-zinc-300">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#ef233c]" aria-hidden="true" />
                  <span>
                    Published author in Springer Nature’s AISR series (ICAISDA 2025) alongside
                    project work across ETL, streaming, and AI systems.
                  </span>
                </div>
              </div>

              {/* Certifications Card */}
              <div className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-black p-8 transition-all hover:border-zinc-700 lg:col-span-7">
                <div>
                  <h3 className="font-manrope text-xl font-bold text-white">
                    Verified Certifications
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Accreditations and technical coursework documented on my CV
                  </p>

                  <ul className="mt-6 divide-y divide-white/10">
                    {CERTIFICATIONS.map((cert) => (
                      <li
                        key={cert.title}
                        className="flex items-center justify-between gap-4 py-4"
                      >
                        <div className="flex items-start gap-3">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#ef233c]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-medium text-white">{cert.title}</p>
                            <p className="text-xs text-zinc-400">{cert.issuer}</p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-xs text-zinc-300">
                          {cert.year}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ENGINEERING APPROACH */}
        <section id="approach" className="border-t border-white/5 px-6 py-24 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ef233c]">
                Workflow
              </p>
              <h2 className="mt-3 font-manrope text-3xl font-semibold text-white sm:text-4xl">
                How I Approach Data Engineering
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                A structured general workflow guiding how I understand requirements, profile data,
                build pipelines, and validate execution.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ENGINEERING_APPROACH.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-white/10 bg-zinc-950/80 p-5 transition hover:border-[#ef233c]/50"
                >
                  <span className="font-mono text-xs font-bold text-[#ef233c]">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-2 font-manrope text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT CTA SECTION (adapted from Red Noir CTA Waitlist) */}
        <section id="contact" className="border-t border-white/5 bg-zinc-950/40 px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ef233c]">
              Contact
            </p>
            <h2 className="mt-3 font-manrope text-4xl font-bold tracking-tighter text-white sm:text-6xl">
              Ready to <span className="text-[#ef233c]">Contribute?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {PROFILE.availability}. Based in {PROFILE.location} and open to entry-level Data
              Engineering, Cloud Engineering, and ETL roles.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="shiny-cta inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white"
              >
                <Mail className="relative z-10 h-4 w-4 text-[#ef233c]" aria-hidden="true" />
                <span className="relative z-10">Email {PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-6 py-3.5 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-zinc-800"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-[#ef233c]" aria-hidden="true" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFileName}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-medium text-white transition hover:border-[#ef233c]"
              >
                <Download className="h-4 w-4 text-[#ef233c]" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>

            <div className="mx-auto mt-10 grid max-w-2xl gap-3 text-left sm:grid-cols-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-black/70 px-4 py-3 text-xs transition hover:border-[#ef233c]"
              >
                <span className="flex items-center gap-2 font-medium text-zinc-200">
                  <Linkedin className="h-4 w-4 text-[#ef233c]" aria-hidden="true" />
                  LinkedIn
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-black/70 px-4 py-3 text-xs transition hover:border-[#ef233c]"
              >
                <span className="flex items-center gap-2 font-medium text-zinc-200">
                  <Github className="h-4 w-4 text-[#ef233c]" aria-hidden="true" />
                  GitHub
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/70 px-4 py-3 text-xs text-zinc-300">
                <MapPin className="h-4 w-4 text-[#ef233c]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* RED NOIR FOOTER WITH WATERMARK */}
      <footer className="relative overflow-hidden border-t border-zinc-900 bg-black pb-10 pt-16">
        <div className="relative z-10 mx-auto mb-16 grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="h-4 w-4 rotate-45 rounded-[2px] bg-[#ef233c]" />
              <span className="font-manrope text-xl font-bold tracking-tight text-white">
                {PROFILE.name}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-500">
              Early-career Data Engineer with a B.Tech in Artificial Intelligence and Data Science
              (Pondicherry University, 8.63 CGPA, First Class with Distinction).
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#ef233c]">
              Sections
            </h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="transition-colors hover:text-white">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="transition-colors hover:text-white">
                  Projects
                </a>
              </li>
              <li>
                <a href="#education" className="transition-colors hover:text-white">
                  Education
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#ef233c]">
              Connect
            </h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <a href={`mailto:${PROFILE.email}`} className="transition-colors hover:text-white">
                  Email
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvFileName}
                  className="transition-colors hover:text-white"
                >
                  Download CV
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Huge Outlined Watermark Text */}
        <div
          className="pointer-events-none flex items-center justify-center py-6 opacity-25 select-none"
          aria-hidden="true"
        >
          <span className="font-manrope text-[15vw] font-bold leading-none tracking-tighter text-stroke">
            MUJAHID
          </span>
        </div>

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between border-t border-zinc-900 px-6 pt-8 text-[10px] uppercase tracking-widest text-zinc-600 md:flex-row">
          <p>© {new Date().getFullYear()} Mujahid Ghouse Mohamed. All rights reserved.</p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <a href="#top" className="hover:text-zinc-400">
              Top
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-400"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-400"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>

      <ProjectCaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
};

export default App;
