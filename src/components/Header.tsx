import { useState, type CSSProperties } from 'react';
import { navLinks } from '../data/content';
import { useScrolled } from '../hooks/useScrolled';

interface HeaderProps {
  onToggleTheme: () => void;
}

export function Header({ onToggleTheme }: HeaderProps) {
  const scrolled = useScrolled();
  // Each click adds a full turn, so the dial always spins forward rather than unwinding.
  const [turns, setTurns] = useState(0);

  const handleToggle = () => {
    setTurns((t) => t + 1);
    onToggleTheme();
  };

  return (
    <header className={`topbar${scrolled ? ' scrolled' : ''}`}>
      <div className="topbar-inner">
        <a className="brand" href="#top" aria-label="Manjesh M Pillai, back to top">
          Manjesh<span className="brand-dot">.</span>
        </a>
        <nav className="nav" aria-label="Sections">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <button className="theme-toggle" type="button" aria-label="Switch light or dark theme" onClick={handleToggle}>
          <span className="theme-dial" style={{ '--turns': turns } as CSSProperties}>
            <svg className="theme-icon icon-sun" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
            </svg>
            <svg className="theme-icon icon-moon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.4 14.6A8.6 8.6 0 0 1 9.4 3.6a8.6 8.6 0 1 0 11 11z" />
              <path className="icon-star" d="M17 3.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z" />
            </svg>
          </span>
        </button>
      </div>
    </header>
  );
}
