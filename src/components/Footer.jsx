import { useLanguage } from '../context/LanguageContext';
import { profileData, uiText } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#232730] bg-[#0C0D0F] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center text-xs text-[#6E717A] sm:flex-row sm:px-6 sm:text-left sm:text-sm">
        <p>
          © {CURRENT_YEAR}{' '}
          <span className="font-medium text-[#C4C5C9]">{profileData.name}</span>.{' '}
          {t(uiText.footer.rights)}
        </p>
        <p className="font-mono text-xs text-[#6E717A]">Surabaya · ID</p>
      </div>
    </footer>
  );
}
