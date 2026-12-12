import { ArrowDown, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { projectsData, skillsData, uiText } from '../data/portfolioData';
import { handleSpotlightMove } from '../utils/interactions';
import Reveal from './Reveal';

function countProjectsForSkill(skill) {
  const normalized = skill.toLowerCase();
  return projectsData.filter((project) =>
    project.tech.some((t) => {
      const techLower = t.toLowerCase();
      return techLower.includes(normalized) || normalized.includes(techLower);
    })
  ).length;
}

export default function Skills({ selectedSkill, onSelectSkill }) {
  const { t, lang } = useLanguage();

  const matchingCount = selectedSkill ? countProjectsForSkill(selectedSkill) : 0;

  return (
    <section id="skills" tabIndex={-1} className="border-b border-[#232730] bg-[#0F1114] py-16 focus:outline-none sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-8 flex flex-col gap-3 border-b border-[#232730] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs tracking-wider text-[#B8F255] uppercase">
                02 / Capabilities
              </span>
              <h2 className="text-section-title font-display mt-2 font-bold text-[#EAEAE6]">
                {t(uiText.skills.title)}
              </h2>
            </div>
            <div className="sm:text-right">
              <p className="max-w-md text-sm text-[#E2E2E2]">
                {t(uiText.skills.subtitle)}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#B8F255]">
                {lang === 'id'
                  ? 'Klik keahlian untuk menyorot proyek terkait'
                  : 'Click a skill to highlight related projects'}
              </p>
            </div>
          </div>
        </Reveal>

        {selectedSkill && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#B8F255]/40 bg-[#B8F255]/10 px-4 py-3 text-xs"
          >
            <div className="flex flex-wrap items-center gap-2 text-[#EAEAE6]">
              <span className="font-mono font-semibold text-[#B8F255]">{selectedSkill}</span>
              <span>—</span>
              <span>
                {matchingCount > 0
                  ? lang === 'id'
                    ? `Digunakan pada ${matchingCount} proyek di bawah`
                    : `Used across ${matchingCount} project(s) below`
                  : lang === 'id'
                    ? 'Kompetensi pendukung & praktik kerja'
                    : 'Supporting capability & workflow practice'}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {matchingCount > 0 && (
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1 font-mono font-semibold text-[#B8F255] hover:underline"
                >
                  <span>{lang === 'id' ? 'Lihat Proyek' : 'View Projects'}</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onSelectSkill(null)}
                className="inline-flex items-center gap-1 rounded border border-[#232730] bg-[#131519] px-2 py-1 font-mono text-[11px] text-[#EAEAE6] hover:border-[#3A404E]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          </div>
        )}

        <div className="grid gap-px overflow-hidden rounded-lg border border-[#232730] bg-[#232730] md:grid-cols-2">
          {skillsData.map((group, idx) => (
            <Reveal key={idx} delay={idx * 65}>
              <div
                onPointerMove={handleSpotlightMove}
                className="spotlight-card h-full bg-[#131519] p-6 sm:p-8"
              >
                <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-[#232730] pb-4">
                  <h3 className="font-display text-lg font-bold text-[#EAEAE6]">
                    {t(group.category)}
                  </h3>
                  <span className="font-mono text-xs text-[#B8F255]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const isSelected = selectedSkill === skill;
                    const projectHits = countProjectsForSkill(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onSelectSkill(isSelected ? null : skill)}
                        className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-xs transition active:scale-[0.97] ${
                          isSelected
                            ? 'border-[#B8F255] bg-[#B8F255] font-semibold text-[#0C0D0F]'
                            : 'border-[#232730] bg-[#0C0D0F] text-[#C4C5C9] hover:border-[#B8F255]/50 hover:text-[#EAEAE6]'
                        }`}
                      >
                        <span>{skill}</span>
                        {projectHits > 0 && (
                          <span
                            className={`text-[10px] ${
                              isSelected ? 'text-[#0C0D0F]/75' : 'text-[#B8F255]'
                            }`}
                          >
                            ({projectHits})
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
