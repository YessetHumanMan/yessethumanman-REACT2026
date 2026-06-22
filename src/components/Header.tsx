import { getTranslations } from 'next-intl/server';
import { Link } from '../i18n/navigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';

type HeaderProps = {
  locale: string;
};

export async function Header({ locale }: HeaderProps) {
  const nav = await getTranslations({ locale, namespace: 'nav' });
  const header = await getTranslations({ locale, namespace: 'header' });

  return (
    <div className="header">
      <div className="top-bar">
        <nav className="nav-links" aria-label="Main navigation">
          <Link href={{ pathname: '/', query: { page: 1 } }}>{nav('home')}</Link>
          <Link href="/about">{nav('about')}</Link>
        </nav>
        <div className="top-controls">
          <LanguageSwitcher />
          <ThemeSwitcher label="Theme" />
        </div>
      </div>
      <h1>{header('title')}</h1>
      <p>{header('subtitle')}</p>
    </div>
  );
}
