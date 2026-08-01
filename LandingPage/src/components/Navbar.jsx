import { useEffect, useState } from 'react';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import { appLinks } from '../config';

const navItems = [
      ['#roles', 'Roles'],
      ['#features', 'Features'],
      ['#showcase', 'Showcase'],
      ['#why', 'Why Us'],
];

export default function Navbar({ theme, onToggle }) {
      const [isMenuOpen, setIsMenuOpen] = useState(false);

      useEffect(() => {
            const handleResize = () => {
                  if (window.innerWidth > 900) {
                        setIsMenuOpen(false);
                  }
            };

            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
      }, []);

      const closeMenu = () => setIsMenuOpen(false);

      return (
            <header className="site-header">
                  <div className="container">
                        <div className="nav-shell">
                              <div className="nav-brand-row">
                                    <BrandLogo compact />
                                    <button
                                          type="button"
                                          className={`nav-menu-toggle ${isMenuOpen ? 'nav-menu-toggle--open' : ''}`}
                                          aria-expanded={isMenuOpen}
                                          aria-controls="site-navigation"
                                          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                                          onClick={() => setIsMenuOpen((prev) => !prev)}
                                    >
                                          <span />
                                          <span />
                                          <span />
                                    </button>
                              </div>

                              <div className={`nav-panel ${isMenuOpen ? 'nav-panel--open' : ''}`} id="site-navigation">
                                    <div className="nav-panel__inner">
                                          <nav className="main-nav">
                                                {navItems.map(([href, label]) => (
                                                      <a key={href} href={href} onClick={closeMenu}>
                                                            {label}
                                                      </a>
                                                ))}
                                          </nav>

                                          <div className="nav-actions">
                                                <a className="nav-link" href={appLinks.login} onClick={closeMenu}>
                                                      Login
                                                </a>
                                                <a className="btn btn--small btn--primary nav-cta" href={appLinks.signup} onClick={closeMenu}>
                                                      Start Free
                                                </a>
                                                <ThemeToggle theme={theme} onToggle={onToggle} />
                                          </div>
                                    </div>
                              </div>
                        </div>
                  </div>
            </header>
      );
}
