import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { certificatesData, uiText } from '../data/portfolioData';
import { handleSpotlightMove } from '../utils/interactions';
import Reveal from './Reveal';

export default function Certificates() {
  const { t } = useLanguage();

  return (
    <section id="certificates" tabIndex={-1} className="border-b border-[#232730] py-16 focus:outline-none sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 border-b border-[#232730] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs tracking-wider text-[#B8F255] uppercase">
                05 / Milestones
              </span>
              <h2 className="text-section-title font-display mt-2 font-bold text-[#EAEAE6]">
                {t(uiText.certificates.title)}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#E2E2E2] sm:text-right">
              {t(uiText.certificates.subtitle)}
            </p>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <ol className="divide-y divide-[#232730] overflow-hidden rounded-lg border border-[#232730] bg-[#131519]">
            {certificatesData.map((cert, idx) => (
              <li
                key={idx}
                onPointerMove={handleSpotlightMove}
                className="spotlight-card flex flex-col justify-between gap-4 p-5 transition hover:bg-[#181B20] sm:flex-row sm:items-center sm:px-6"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#B8F255]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-[#EAEAE6]">{cert.title}</h3>
                    <p className="mt-1 text-sm text-[#9A9CA2]">{cert.issuer}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pl-8 sm:pl-0">
                  <span className="font-mono text-xs text-[#6E717A]">{cert.year}</span>
                  {cert.credentialUrl && cert.credentialUrl !== '#' && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#B8F255] hover:underline"
                    >
                      <span>{t(uiText.certificates.verify)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
