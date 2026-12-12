import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { useLanguage } from '../context/LanguageContext';
import { projectsData, uiText } from '../data/portfolioData';
import { handleSpotlightMove, navigateWithViewTransition } from '../utils/interactions';
import Reveal from './Reveal';

function projectMatchesSkill(project, skill) {
  if (!skill) return false;
  const normalized = skill.toLowerCase();
  return project.tech.some((t) => {
    const techLower = t.toLowerCase();
    return techLower.includes(normalized) || normalized.includes(techLower);
  });
}

export default function ProjectsSection({ selectedSkill, onClearSkill }) {
  const { t, lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('ALL');
  const navigate = useNavigate();

  const categories = ['ALL', ...Array.from(new Set(projectsData.map((p) => p.category)))];

  const filteredProjects =
    activeCategory === 'ALL'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  const useEditorialShowcase = activeCategory === 'ALL' && filteredProjects.length === 4;

  const handleCategoryChange = (cat) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !prefersReduced) {
      document.startViewTransition(() => setActiveCategory(cat));
    } else {
      setActiveCategory(cat);
    }
  };

  const openCaseStudy = (event, slug) => {
    event.preventDefault();
    navigateWithViewTransition(navigate, `/project/${slug}`);
  };

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="border-b border-[#D2D2CC] bg-[#0F1114] py-16 text-[#0C0D0F] focus:outline-none sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#D0D0C8] pb-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block rounded bg-[#0C0D0F] px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-[#B8F255] uppercase">
                03 / Selected Work
              </span>
              <h2 className="text-section-title font-display mt-3 font-bold text-[#EAEAE6]">
                {t(uiText.projects.title)}
              </h2>
              <p className="mt-2 max-w-[58ch] text-sm text-[#EAEAE6]">
                {t(uiText.projects.subtitle)}
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2" role="group" aria-label={t(uiText.projects.title)}>
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleCategoryChange(cat)}
                    className={`rounded-md px-3.5 py-2 font-mono text-xs font-medium transition active:scale-[0.97] ${
                      isActive
                        ? 'bg-[#0C0D0F] text-[#B8F255]'
                        : 'border border-[#C8C8C0] bg-[#F7F7F3] text-[#4A4D55] hover:border-[#0C0D0F] hover:text-[#0C0D0F]'
                    }`}
                  >
                    {cat === 'ALL' ? t(uiText.projects.allFilter) : cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {selectedSkill && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#0C0D0F] bg-[#F7F7F3] px-4 py-3 text-xs">
            <span className="font-mono text-[#0C0D0F]">
              {lang === 'id' ? 'Menyorot proyek dengan teknologi:' : 'Highlighting projects using:'}{' '}
              <strong className="rounded bg-[#0C0D0F] px-2 py-0.5 text-[#B8F255]">
                {selectedSkill}
              </strong>
            </span>
            <button
              type="button"
              onClick={onClearSkill}
              className="inline-flex items-center gap-1 rounded border border-[#C8C8C0] bg-[#EAEAE6] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0C0D0F] hover:border-[#0C0D0F]"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              <span>{lang === 'id' ? 'Hapus Sorotan' : 'Clear Highlight'}</span>
            </button>
          </div>
        )}

        {/* Size-Aware Asymmetric Project Grid */}
        <div
          className={
            useEditorialShowcase
              ? 'grid gap-6 md:grid-cols-2 lg:grid-cols-6'
              : 'grid gap-6 md:grid-cols-2'
          }
        >
          {filteredProjects.map((project, idx) => {
            const isLeadCard = useEditorialShowcase && idx === 0;
            const spanClass = useEditorialShowcase
              ? isLeadCard
                ? 'md:col-span-2 lg:col-span-6'
                : 'lg:col-span-2'
              : '';
            const isSkillMatch = projectMatchesSkill(project, selectedSkill);
            const isDimmed = Boolean(selectedSkill) && !isSkillMatch;

            return (
              <Reveal key={project.slug} delay={idx * 65} className={spanClass}>
                <article
                  onPointerMove={handleSpotlightMove}
                  className={`project-card spotlight-card spotlight-card-light group h-full rounded-lg border p-6 transition sm:p-8 ${
                    isSkillMatch
                      ? 'border-[#0C0D0F] bg-[#FFFFFF] ring-2 ring-[#0C0D0F]/15'
                      : 'border-[#D0D0C8] bg-[#0F1114] hover:border-[#0C0D0F]/60 hover:bg-[#232730]'
                  } ${isDimmed ? 'opacity-55' : 'opacity-100'}`}
                >
                  <div className="project-card-grid h-full">
                    {/* Primary Column */}
                    <div className="flex flex-col justify-between">
                      <div>
                        <header className="mb-4 flex items-center justify-between gap-3 border-b border-[#E0E0D8] pb-3 font-mono text-xs">
                          <span className="font-semibold text-[#B8F255]">
                            {String(idx + 1).padStart(2, '0')} · {project.category}
                          </span>
                          <span className="text-[#5C6068]">{project.year}</span>
                        </header>

                        <h3
                          style={{
                            viewTransitionName: `project-title-${project.slug}`,
                            width: 'fit-content',
                          }}
                          className="font-display text-xl font-bold text-[#EAEAE6] sm:text-2xl"
                        >
                          {project.title}
                        </h3>

                        <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#E2E2E2]">
                          {t(project.description)}
                        </p>
                      </div>

                      <footer className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                        <a
                          href={`${import.meta.env.BASE_URL}project/${project.slug}`}
                          onClick={(e) => openCaseStudy(e, project.slug)}
                          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0C0D0F] px-4 py-2.5 text-xs font-semibold text-[#EAEAE6] transition hover:bg-[#1E2128] active:scale-[0.98] sm:text-sm"
                        >
                          <span>{t(uiText.projects.launchDemo)}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#B8F255]" aria-hidden="true" />
                        </a>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#C8C8C0] bg-[#EAEAE6] px-4 py-2.5 text-xs font-medium text-[#0C0D0F] transition hover:border-[#0C0D0F] sm:text-sm"
                          >
                            <GithubIcon className="h-4 w-4" />
                            <span>{t(uiText.projects.sourceCode)}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#4A4D55]" aria-hidden="true" />
                          </a>
                        )}
                      </footer>
                    </div>

                    {/* Secondary Column */}
                    <div className="space-y-5 border-t border-[#E0E0D8] pt-5 md:border-t-0 md:pt-0">
                      <div>
                        <p className="mb-2.5 font-mono text-[11px] font-semibold tracking-wider text-[#5C6068] uppercase">
                          {t(uiText.demoPage.featuresTitle)}
                        </p>
                        <ul className="space-y-2 text-xs leading-relaxed text-[#E2E2E2] sm:text-sm">
                          {project.features.slice(0, isLeadCard ? 3 : 2).map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B8F255]"
                                aria-hidden="true"
                              />
                              <span>{t(feat)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="mb-2.5 font-mono text-[11px] font-semibold tracking-wider text-[#5C6068] uppercase">
                          {t(uiText.demoPage.techUsed)}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((tech) => {
                            const techMatch =
                              selectedSkill &&
                              (tech.toLowerCase().includes(selectedSkill.toLowerCase()) ||
                                selectedSkill.toLowerCase().includes(tech.toLowerCase()));
                            return (
                              <span
                                key={tech}
                                className={`rounded border px-2.5 py-1 font-mono text-xs ${
                                  techMatch
                                    ? 'border-[#0C0D0F] bg-[#0C0D0F] font-semibold text-[#B8F255]'
                                    : 'border-[#D4D4CC] bg-[#EAEAE6] text-[#2A2D34]'
                                }`}
                              >
                                {tech}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
