import { useEffect, useId, useRef, useState } from 'react';
import { Mail, MapPin, Send, CheckCircle, Phone, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { useLanguage } from '../context/LanguageContext';
import { profileData, uiText } from '../data/portfolioData';
import { handleSpotlightMove } from '../utils/interactions';
import Reveal from './Reveal';

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const timeoutRef = useRef(null);
  const headingId = useId();
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setSubmitted(false), 5000);
  };

  const directLinks = [
    {
      label: 'Email',
      value: profileData.contacts.email,
      href: `mailto:${profileData.contacts.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'WhatsApp',
      value: profileData.contacts.phone,
      href: profileData.contacts.whatsapp,
      icon: Phone,
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/yudhistiraarrahman',
      href: profileData.contacts.github,
      icon: GithubIcon,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: 'Yudhistira Ar Rahmanu',
      href: profileData.contacts.linkedin,
      icon: LinkedinIcon,
      external: true,
    },
  ];

  return (
    <section id="contact" tabIndex={-1} className="bg-[#0F1114] py-16 focus:outline-none sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 border-b border-[#232730] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs tracking-wider text-[#B8F255] uppercase">
                06 / Contact
              </span>
              <h2 id={headingId} className="text-section-title font-display mt-2 font-bold text-[#EAEAE6]">
                {t(uiText.contact.title)}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#9A9CA2] sm:text-right">
              {t(uiText.contact.subtitle)}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Ledger */}
          <Reveal delay={60} className="lg:col-span-5">
            <div
              onPointerMove={handleSpotlightMove}
              className="spotlight-card overflow-hidden rounded-lg border border-[#232730] bg-[#131519]"
            >
              <div className="border-b border-[#232730] px-5 py-3.5 font-mono text-xs tracking-wider text-[#9A9CA2] uppercase">
                {t(uiText.contact.directContact)}
              </div>

              <div className="divide-y divide-[#232730] text-sm">
                {directLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      className="flex items-center justify-between gap-3 px-5 py-4 text-[#EAEAE6] transition hover:bg-[#181B20]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0 text-[#B8F255]" aria-hidden="true" />
                        <div className="min-w-0">
                          <span className="block font-mono text-[11px] text-[#6E717A] uppercase">
                            {item.label}
                          </span>
                          <span className="block truncate font-medium text-[#EAEAE6]">
                            {item.value}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6E717A]" aria-hidden="true" />
                    </a>
                  );
                })}

                <div className="flex items-center gap-3 px-5 py-4 text-[#9A9CA2]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#9A9CA2]" aria-hidden="true" />
                  <span className="text-xs sm:text-sm">{t(profileData.contacts.location)}</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={130} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              aria-labelledby={headingId}
              onPointerMove={handleSpotlightMove}
              className="spotlight-card rounded-lg border border-[#232730] bg-[#131519] p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={nameId}
                    className="mb-2 block font-mono text-xs font-medium text-[#9A9CA2] uppercase"
                  >
                    {t(uiText.contact.nameLabel)}
                  </label>
                  <input
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t(uiText.contact.namePlaceholder)}
                    className="w-full rounded-md border border-[#2D323E] bg-[#0C0D0F] px-3.5 py-3 text-base text-[#EAEAE6] placeholder-[#6E717A] focus:border-[#B8F255] sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor={emailId}
                    className="mb-2 block font-mono text-xs font-medium text-[#9A9CA2] uppercase"
                  >
                    {t(uiText.contact.emailLabel)}
                  </label>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={t(uiText.contact.emailPlaceholder)}
                    className="w-full rounded-md border border-[#2D323E] bg-[#0C0D0F] px-3.5 py-3 text-base text-[#EAEAE6] placeholder-[#6E717A] focus:border-[#B8F255] sm:text-sm"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor={messageId}
                  className="mb-2 block font-mono text-xs font-medium text-[#9A9CA2] uppercase"
                >
                  {t(uiText.contact.messageLabel)}
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  rows={4}
                  required
                  enterKeyHint="send"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={t(uiText.contact.messagePlaceholder)}
                  className="w-full rounded-md border border-[#2D323E] bg-[#0C0D0F] px-3.5 py-3 text-base text-[#EAEAE6] placeholder-[#6E717A] focus:border-[#B8F255] sm:text-sm"
                />
              </div>

              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 flex items-center gap-2 rounded-md border border-[#B8F255]/40 bg-[#B8F255]/10 px-4 py-3 text-sm text-[#B8F255]"
                >
                  <CheckCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t(uiText.contact.sentSuccess)}</span>
                </div>
              )}

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#B8F255] px-6 py-3 text-sm font-semibold text-[#0C0D0F] transition hover:bg-[#c9f679] active:scale-[0.98] sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{t(uiText.contact.sendBtn)}</span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
