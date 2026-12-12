import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download, Mail, Pause, Play } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { useLanguage } from '../context/LanguageContext';
import { profileData, uiText } from '../data/portfolioData';
import { handleSpotlightMove } from '../utils/interactions';

const tickerItems = [
  'Node.js',
  'SQLite',
  'Python',
  'Flask',
  'YOLOv8',
  'TensorFlow',
  'React',
  'Roboflow',
  'JavaScript',
  'MySQL',
];

function formatSurabayaTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '19:30:00';
  }
}

export default function Hero() {
  const { t, lang } = useLanguage();
  const [localTime, setLocalTime] = useState(() => formatSurabayaTime());
  const [tickerPaused, setTickerPaused] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setLocalTime(formatSurabayaTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-[#232730] pt-14 sm:pt-20">
      {/* Subtle architectural dot-matrix depth */}
      <div
        aria-hidden="true"
        className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-75"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          {/* Editorial Lead */}
          <div className="lg:col-span-8">
            <div
              className="hero-stagger mb-5 inline-flex items-center gap-2.5 font-mono text-xs tracking-wider text-[#9A9CA2] uppercase"
              style={{ animationDelay: '0ms' }}
            >
              <span className="h-2 w-2 bg-[#B8F255]" aria-hidden="true" />
              <span>{t(uiText.hero.badge)}</span>
            </div>

            <h1
              className="hero-stagger text-hero-display font-display font-bold text-[#EAEAE6]"
              style={{ animationDelay: '70ms' }}
            >
              <span className="mb-2 block text-base font-medium tracking-normal text-[#9A9CA2] sm:text-lg">
                {t(uiText.hero.greeting)}
              </span>
              {profileData.name}
            </h1>

            <p
              className="hero-stagger mt-5 font-mono text-sm font-medium text-[#B8F255] sm:text-base"
              style={{ animationDelay: '140ms' }}
            >
              {t(profileData.role)}
            </p>

            <p
              className="hero-stagger mt-5 max-w-[60ch] text-base leading-relaxed text-[#E2E2E2] sm:text-lg"
              style={{ animationDelay: '210ms' }}
            >
              {t(profileData.heroBio)}
            </p>

            {/* Primary Actions */}
            <div
              className="hero-stagger mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
              style={{ animationDelay: '280ms' }}
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#B8F255] px-6 py-3 text-sm font-semibold text-[#0C0D0F] transition hover:bg-[#c9f679] active:scale-[0.98]"
              >
                <span>{t(uiText.hero.viewProjects)}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Technical Dossier Panel */}
          <aside className="hero-stagger lg:col-span-4" style={{ animationDelay: '180ms' }}>
            <div
              onPointerMove={handleSpotlightMove}
              className="spotlight-card group rounded-lg border border-[#232730] bg-[#131519] transition hover:border-[#3A404E]"
            >
              <div className="flex items-center justify-between border-b border-[#232730] px-4 py-3 font-mono text-[11px] tracking-wider text-[#9A9CA2] uppercase">
                <span>Profile Spec</span>
                <span className="inline-flex items-center gap-1.5 text-[#B8F255]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#B8F255] motion-safe:animate-pulse"
                    aria-hidden="true"
                  />
                  <span>Available</span>
                </span>
              </div>

              <div className="flex items-center gap-4 border-b border-[#232730] p-4">
                <div className="overflow-hidden rounded border border-[#232730]">
                  <img
                    src={`${import.meta.env.BASE_URL}profile.jpg`}
                    alt={profileData.name}
                    width={408}
                    height={612}
                    fetchPriority="high"
                    decoding="async"
                    className="h-20 w-14 shrink-0 object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display truncate text-sm font-bold text-[#EAEAE6]">
                    {profileData.name}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-[#9A9CA2]">
                    {profileData.education.university}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#B8F255]">
                    {t(uiText.about.gpaLabel)} {profileData.education.gpa}
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-[#232730] text-sm">
                <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                  <dt className="font-mono text-xs text-[#6E717A] uppercase">Local Time</dt>
                  <dd className="font-mono text-xs font-medium text-[#EAEAE6]">
                    {localTime} WIB
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                  <dt className="font-mono text-xs text-[#6E717A] uppercase">Base</dt>
                  <dd className="text-right font-medium text-[#EAEAE6]">Surabaya, ID</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                  <dt className="font-mono text-xs text-[#6E717A] uppercase">Core</dt>
                  <dd className="text-right font-mono text-xs text-[#EAEAE6]">
                    HTML · CSS · JavaScript · Node.js · Python · Flask · YOLOv8
                  </dd>
                </div>
              </dl>

              <div className="grid grid-cols-3 divide-x divide-[#232730] border-t border-[#232730]">
                <a
                  href={profileData.contacts.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex items-center justify-center gap-1.5 py-3 font-mono text-xs text-[#9A9CA2] transition hover:bg-[#181B20] hover:text-[#EAEAE6]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={profileData.contacts.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex items-center justify-center gap-1.5 py-3 font-mono text-xs text-[#9A9CA2] transition hover:bg-[#181B20] hover:text-[#EAEAE6]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${profileData.contacts.email}`}
                  aria-label="Email"
                  className="flex items-center justify-center gap-1.5 py-3 font-mono text-xs text-[#9A9CA2] transition hover:bg-[#181B20] hover:text-[#EAEAE6]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Accessible Tech Stack Ticker */}
      <div
        className="marquee-container relative border-t border-[#232730] bg-[#0F1114]"
        data-paused={tickerPaused ? 'true' : 'false'}
      >
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
          <div className="min-w-0 flex-1 overflow-hidden">
            <div className="marquee-track flex w-max items-center gap-8 font-mono text-xs text-[#9A9CA2]">
              {[...tickerItems, ...tickerItems].map((item, idx) => (
                <span key={idx} className="inline-flex shrink-0 items-center gap-3">
                  <span className="h-1 w-1 bg-[#B8F255]" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setTickerPaused((prev) => !prev)}
            aria-label={
              tickerPaused
                ? lang === 'id'
                  ? 'Putar ticker teknologi'
                  : 'Play tech stack ticker'
                : lang === 'id'
                  ? 'Jeda ticker teknologi'
                  : 'Pause tech stack ticker'
            }
            className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#232730] bg-[#131519] px-2.5 py-1 font-mono text-[11px] text-[#9A9CA2] transition hover:border-[#3A404E] hover:text-[#EAEAE6]"
          >
            {tickerPaused ? (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
