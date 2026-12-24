import type { Content, Locale, SectionId } from '@/content/types';
import { LanguageSwitch } from './language-switch';
import { MobileMenu } from './mobile-menu';
import { ThemeToggle } from './theme-toggle';

const ORDER: SectionId[] = ['projects', 'about', 'skills', 'experience', 'contact'];

export function SiteHeader({ locale, content }: { locale: Locale; content: Content }) {
  const { nav, ui } = content;
  const links = ORDER.map((id) => ({ href: `#${id}`, label: nav[id] }));

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg">
      <div className="container-page flex h-18 items-center">
        <a href="#main" className="mr-auto py-3 font-display text-lg font-semibold">
          Alexis Cruz
        </a>
        <nav aria-label={ui.sections} className="hidden md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center px-2.5 text-[15px] font-medium text-muted transition-colors duration-200 hover:text-accent lg:px-3"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center md:ml-4">
          <LanguageSwitch locale={locale} label={ui.otherLanguage} />
          <ThemeToggle label={ui.theme} />
          <MobileMenu
            links={links}
            label={ui.sections}
            openLabel={ui.openMenu}
            closeLabel={ui.closeMenu}
          />
        </div>
      </div>
    </header>
  );
}
