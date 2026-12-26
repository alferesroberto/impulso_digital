import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { BrandLogo } from '../ui/BrandLogo';
import './Header.css';

interface HeaderProps {
  onEnrollClick: () => void;
}

export function Header({ onEnrollClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleLinkClick = () => setIsMenuOpen(false);

  const handleMobileEnroll = () => {
    setIsMenuOpen(false);
    onEnrollClick();
  };

  return (
    <>
      <a className="skip-link" href="#contenido-principal">
        Ir al contenido principal
      </a>

      <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a
            href="#inicio"
            className="site-header__brand"
            aria-label="Impulso Digital — Ir al inicio"
          >
            <BrandLogo size="sm" />
          </a>

          <nav className="site-nav" aria-label="Navegación principal">
            {siteConfig.navLinks.map((item) => (
              <a key={item.href} href={item.href} className="site-nav__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              id="header-enroll-cta"
              className="btn btn--primary btn--sm site-header__cta"
              onClick={onEnrollClick}
            >
              Inscribirme
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>

            <button
              type="button"
              id="mobile-menu-toggle"
              className="site-header__menu-btn"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menú móvil"
        >
          <div className="mobile-drawer__backdrop" onClick={handleLinkClick} />
          <div className="mobile-drawer__panel">
            <div className="mobile-drawer__header">
              <BrandLogo size="sm" />
              <button
                type="button"
                className="site-header__menu-btn"
                onClick={handleLinkClick}
                aria-label="Cerrar menú"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="mobile-drawer__links" aria-label="Enlaces móviles">
              {siteConfig.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-drawer__link"
                  onClick={handleLinkClick}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mobile-drawer__footer">
              <button
                type="button"
                className="btn btn--primary btn--block"
                onClick={handleMobileEnroll}
              >
                Ir a inscripciones
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <p className="mobile-drawer__location">{siteConfig.locationFull}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
