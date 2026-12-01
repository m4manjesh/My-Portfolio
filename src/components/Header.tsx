import { navLinks } from '../data/content';
import { useScrolled } from '../hooks/useScrolled';

interface HeaderProps {
  onToggleTheme: () => void;
}

export function Header({ onToggleTheme }: HeaderProps) {
  const scrolled = useScrolled();
  return (
    <header className={`topbar${scrolled ? ' scrolled' : ''}`}>
      <div className="topbar-inner">
        <a className="brand" href="#top" aria-label="Manjesh M Pillai, back to top">
          <span className="brand-br">&lt;</span>MJ<span className="brand-sl">&nbsp;/</span>
          <span className="brand-br">&gt;</span>
        </a>
        <nav className="nav" aria-label="Sections">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <button className="theme-toggle" type="button" aria-label="Switch light or dark theme" onClick={onToggleTheme}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z" />
          </svg>
        </button>
      </div>
    </header>
  );
}
