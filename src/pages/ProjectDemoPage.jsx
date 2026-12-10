import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Monitor,
  Smartphone,
  ExternalLink,
  CheckCircle2,
  Globe,
} from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { useLanguage } from '../context/LanguageContext';
import { projectsData, uiText } from '../data/portfolioData';
import { handleSpotlightMove, navigateWithViewTransition } from '../utils/interactions';

export default function ProjectDemoPage() {
  const { slug } = useParams();
  const { t, lang } = useLanguage();
  const [viewport, setViewport] = useState('desktop'); // 'desktop' | 'mobile'
  const headingRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    headingRef.current?.focus({ preventScroll: true });
  }, [slug]);

  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-4xl px-4 py-24 text-center focus:outline-none">
        <h1 ref={headingRef} tabIndex={-1} className="font-display text-2xl font-bold text-[#EAEAE6] focus:outline-none">
          {lang === 'id' ? 'Proyek tidak ditemukan' : 'Project not found'}
        </h1>
        <a
          href={import.meta.env.BASE_URL}
          onClick={(e) => {
            e.preventDefault();
            navigateWithViewTransition(navigate, '/');
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#B8F255] px-5 py-2.5 text-sm font-semibold text-[#0C0D0F]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t(uiText.demoPage.backToPortfolio)}</span>
        </a>
      </main>
    );
  }

  const otherProjects = projectsData.filter((p) => p.slug !== project.slug);

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-[#0C0D0F] py-10 focus:outline-none sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Back Link */}
        <a
          href={`${import.meta.env.BASE_URL}#projects`}
          onClick={(e) => {
            e.preventDefault();
            navigateWithViewTransition(navigate, '/#projects');
            setTimeout(() => {
              document.getElementById('projects')?.scrollIntoView({ behavior: 'auto' });
            }, 120);
          }}
          className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#9A9CA2] transition hover:text-[#B8F255]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t(uiText.demoPage.backToPortfolio)}</span>
        </a>

        {/* Header */}
        <div className="mt-6 flex flex-col justify-between gap-4 border-b border-[#232730] pb-6 md:flex-row md:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3 font-mono text-xs">
              <span className="text-[#B8F255]">{project.category}</span>
              <span className="text-[#3A404E]" aria-hidden="true">/</span>
              <span className="text-[#6E717A]">{project.year}</span>
            </div>
            <h1
              id="case-study-heading"
              ref={headingRef}
              tabIndex={-1}
              style={{
                viewTransitionName: `project-title-${project.slug}`,
                width: 'fit-content',
              }}
              className="font-display text-2xl font-bold text-[#EAEAE6] focus:outline-none sm:text-4xl"
            >
              {project.title}
            </h1>
            <p className="mt-2 max-w-[62ch] text-sm text-[#9A9CA2] sm:text-base">
              {t(project.tagline)}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#232730] bg-[#131519] px-4 py-2.5 text-sm font-medium text-[#EAEAE6] transition hover:border-[#3A404E]"
              >
                <GithubIcon className="h-4 w-4" />
                <span>{t(uiText.projects.sourceCode)}</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#B8F255] px-4 py-2.5 text-sm font-semibold text-[#0C0D0F] transition hover:bg-[#c9f679]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Full Site</span>
              </a>
            )}
          </div>
        </div>

        {/* Live Deployed Preview (only rendered when a real liveUrl is configured) */}
        {project.liveUrl && (
          <section className="mt-8">
            <div className="mb-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[#EAEAE6]">
                  <Globe className="h-4 w-4 text-[#B8F255]" aria-hidden="true" />
                  <span>{t(uiText.demoPage.interactiveDemo)}</span>
                </h2>
                <p className="text-xs text-[#9A9CA2]">{t(uiText.demoPage.externalIframeHint)}</p>
              </div>

              <div className="inline-flex self-start rounded-md border border-[#232730] bg-[#131519] p-1" role="group" aria-label="Preview viewport">
                <button
                  type="button"
                  aria-pressed={viewport === 'desktop'}
                  onClick={() => setViewport('desktop')}
                  className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs font-medium transition ${
                    viewport === 'desktop'
                      ? 'bg-[#B8F255] text-[#0C0D0F]'
                      : 'text-[#9A9CA2] hover:text-[#EAEAE6]'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(uiText.demoPage.desktopView)}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewport === 'mobile'}
                  onClick={() => setViewport('mobile')}
                  className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs font-medium transition ${
                    viewport === 'mobile'
                      ? 'bg-[#B8F255] text-[#0C0D0F]'
                      : 'text-[#9A9CA2] hover:text-[#EAEAE6]'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(uiText.demoPage.mobileView)}</span>
                </button>
              </div>
            </div>

            <div className="flex justify-center rounded-lg border border-[#232730] bg-[#08090B] p-3 sm:p-6">
              <div
                className={`w-full overflow-hidden rounded-md border border-[#232730] bg-[#131519] transition-all duration-300 ${
                  viewport === 'mobile' ? 'max-w-[390px]' : 'max-w-full'
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#232730] bg-[#0C0D0F] px-4 py-2.5 font-mono text-[11px]">
                  <span className="truncate text-[#6E717A]">{project.liveUrl}</span>
                  <span className="text-[#B8F255] uppercase">{viewport}</span>
                </div>
                <iframe
                  src={project.liveUrl}
                  title={project.title}
                  className="h-[520px] w-full border-0 bg-white"
                />
              </div>
            </div>
          </section>
        )}

        {/* Case Study Details */}
        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <div
            onPointerMove={handleSpotlightMove}
            className="spotlight-card rounded-lg border border-[#232730] bg-[#131519] p-6"
          >
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#B8F255] uppercase">
              {t(uiText.demoPage.problemTitle)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#C4C5C9]">{t(project.problem)}</p>

            <h2 className="mt-6 font-mono text-xs font-semibold tracking-wider text-[#EAEAE6] uppercase">
              {t(uiText.demoPage.solutionTitle)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#C4C5C9]">{t(project.solution)}</p>
          </div>

          <div
            onPointerMove={handleSpotlightMove}
            className="spotlight-card rounded-lg border border-[#232730] bg-[#131519] p-6"
          >
            <h2 className="font-display text-base font-bold text-[#EAEAE6]">
              {t(uiText.demoPage.featuresTitle)}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#C4C5C9]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8F255]" aria-hidden="true" />
                  <span>{t(feat)}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-6 font-mono text-xs font-semibold tracking-wider text-[#6E717A] uppercase">
              {t(uiText.demoPage.techUsed)}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#232730] bg-[#0C0D0F] px-3 py-1 font-mono text-xs text-[#C4C5C9]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Other Projects */}
        <section className="mt-12 border-t border-[#232730] pt-10">
          <h2 className="font-display mb-5 text-lg font-bold text-[#EAEAE6]">
            {t(uiText.demoPage.otherProjects)}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {otherProjects.map((other) => (
              <a
                key={other.slug}
                href={`${import.meta.env.BASE_URL}project/${other.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithViewTransition(navigate, `/project/${other.slug}`);
                }}
                onPointerMove={handleSpotlightMove}
                className="spotlight-card rounded-lg border border-[#232730] bg-[#131519] p-5 transition hover:border-[#B8F255]/60"
              >
                <span className="font-mono text-xs text-[#B8F255]">{other.category}</span>
                <h3 className="font-display mt-1 font-bold text-[#EAEAE6]">{other.title}</h3>
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
