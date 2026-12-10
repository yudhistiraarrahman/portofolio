import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { experienceData, uiText } from '../data/portfolioData';
import { handleSpotlightMove } from '../utils/interactions';
import Reveal from './Reveal';

export default function Experience() {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const activeExp = experienceData[activeIdx] || experienceData[0];

  return (
    <section id="experience" tabIndex={-1} className="border-b border-[#232730] bg-[#0F1114] py-16 focus:outline-none sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 border-b border-[#232730] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs tracking-wider text-[#B8F255] uppercase">
                04 / Experience
              </span>
              <h2 className="text-section-title font-display mt-2 font-bold text-[#EAEAE6]">
                {t(uiText.experience.title)}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#9A9CA2] sm:text-right">
              {t(uiText.experience.subtitle)}
            </p>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Role Selector List */}
            <div className="space-y-3 lg:col-span-5" role="group" aria-label={t(uiText.experience.title)}>
              {experienceData.map((exp, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveIdx(idx)}
                    onPointerMove={handleSpotlightMove}
                    className={`spotlight-card w-full rounded-lg border p-5 text-left transition active:scale-[0.99] ${
                      isSelected
                        ? 'border-[#B8F255] bg-[#131519]'
                        : 'border-[#232730] bg-[#0C0D0F] hover:border-[#3A404E] hover:bg-[#131519]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className={isSelected ? 'text-[#B8F255]' : 'text-[#6E717A]'}>
                        {String(idx + 1).padStart(2, '0')} · {t(exp.type)}
                      </span>
                      <span className="text-[#9A9CA2]">{exp.period}</span>
                    </div>
                    <h3 className="font-display mt-2 text-base font-bold text-[#EAEAE6]">
                      {t(exp.role)}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#9A9CA2]">{exp.company}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Experience Detail Panel */}
            <article
              key={activeIdx}
              onPointerMove={handleSpotlightMove}
              className="hero-stagger spotlight-card rounded-lg border border-[#232730] bg-[#131519] p-6 sm:p-8 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#232730] pb-4">
                <span className="inline-block rounded border border-[#232730] bg-[#0C0D0F] px-2.5 py-1 font-mono text-[11px] font-medium text-[#B8F255] uppercase">
                  {t(activeExp.type)}
                </span>
                <span className="font-mono text-xs text-[#9A9CA2]">{activeExp.period}</span>
              </div>

              <h3 className="font-display mt-5 text-xl font-bold text-[#EAEAE6] sm:text-2xl">
                {t(activeExp.role)}
              </h3>
              <p className="mt-1 font-mono text-xs font-medium text-[#B8F255]">
                {activeExp.company}
              </p>

              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[#C4C5C9]">
                {activeExp.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#B8F255]" aria-hidden="true" />
                    <span>{t(point)}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
