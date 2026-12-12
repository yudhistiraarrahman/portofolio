import { useLanguage } from '../context/LanguageContext';
import { profileData, uiText } from '../data/portfolioData';
import { handleSpotlightMove } from '../utils/interactions';
import Reveal from './Reveal';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" tabIndex={-1} className="border-b border-[#232730] py-16 focus:outline-none sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 border-b border-[#232730] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs tracking-wider text-[#B8F255] uppercase">
                01 / Background
              </span>
              <h2 className="text-section-title font-display mt-2 font-bold text-[#EAEAE6]">
                {t(uiText.about.title)}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#E2E2E2] sm:text-right">
              {t(uiText.about.subtitle)}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Narrative & Focus Areas */}
          <Reveal delay={60} className="space-y-8 lg:col-span-7">
            <div className="max-w-[62ch] space-y-4 text-sm leading-relaxed text-[#E2E2E2] sm:text-base">
              {profileData.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{t(para)}</p>
              ))}
            </div>

            <div>
              <h3 className="mb-3 font-mono text-xs font-medium tracking-wider text-[#9A9CA2] uppercase">
                {t(uiText.about.highlightsTitle)}
              </h3>
              <div className="grid gap-px overflow-hidden rounded-lg border border-[#232730] bg-[#232730] sm:grid-cols-2">
                {profileData.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    onPointerMove={handleSpotlightMove}
                    className="spotlight-card flex items-start gap-3 bg-[#131519] p-4 text-sm text-[#EAEAE6] transition hover:bg-[#171A20]"
                  >
                    <span className="font-mono text-xs text-[#B8F255]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-medium">{t(item)}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Education Ledger */}
          <Reveal delay={140} className="lg:col-span-5">
            <div
              onPointerMove={handleSpotlightMove}
              className="spotlight-card rounded-lg border border-[#232730] bg-[#131519] transition hover:border-[#3A404E]"
            >
              <div className="border-b border-[#232730] px-6 py-4">
                <span className="font-mono text-xs tracking-wider text-[#9A9CA2] uppercase">
                  {t(uiText.about.educationTitle)}
                </span>
                <h3 className="font-display mt-1 text-xl font-bold text-[#EAEAE6]">
                  {profileData.education.university}
                </h3>
              </div>

              <dl className="divide-y divide-[#232730]">
                <div className="px-6 py-4">
                  <dt className="font-mono text-xs text-[#6E717A] uppercase">Program</dt>
                  <dd className="mt-1 font-medium text-[#EAEAE6]">
                    {t(profileData.education.degree)}
                  </dd>
                </div>

                <div className="grid grid-cols-2 divide-x divide-[#232730]">
                  <div className="px-6 py-4">
                    <dt className="font-mono text-xs text-[#6E717A] uppercase">Period</dt>
                    <dd className="mt-1 font-mono text-sm text-[#EAEAE6]">
                      {profileData.education.period}
                    </dd>
                  </div>
                  <div className="px-6 py-4">
                    <dt className="font-mono text-xs text-[#6E717A] uppercase">
                      {t(uiText.about.gpaLabel)}
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-[#B8F255]">
                      {profileData.education.gpa}
                    </dd>
                  </div>
                </div>

                <div className="px-6 py-4">
                  <dt className="font-mono text-xs text-[#6E717A] uppercase">
                    {t(uiText.about.thesisLabel)}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#E2E2E2]">
                    {t(profileData.education.thesis)}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
