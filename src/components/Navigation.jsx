import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  ['ABOUT', 'about'],
  ['SERVICES', 'services'],
  ['STACK', 'stack'],
  ['PROCESS', 'process'],
  ['PROJECTS', 'projects'],
  ['CONTACT', 'contact'],
];

export default function Navigation({ menuOpen, setMenuOpen }) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-35% 0px -55%', threshold: 0 });

    links.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="top-navigation">
      <a className="nav-brand" href="#intro" aria-label="Back to introduction">AARIYA M<span>.</span></a>
      <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
        {links.map(([label, id]) => (
          <a
            className={active === id ? 'active' : ''}
            href={`#${id}`}
            key={id}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMenuOpen((value) => !value)}
      >
        {menuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>
    </header>
  );
}
