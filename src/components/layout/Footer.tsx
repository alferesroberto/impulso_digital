import { Mail, MapPin, MessageCircle, PlayCircle } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../../config/site';
import { BrandLogo } from '../ui/BrandLogo';
import './Footer.css';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hola Impulso Digital, me gustaría recibir información sobre sus cursos y próximos horarios.',
  );

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <BrandLogo variant="light" size="md" />
            <p className="site-footer__tagline">
              “{siteConfig.tagline}”
            </p>
            <p className="site-footer__desc">
              {siteConfig.subtitle} dedicada al aprendizaje práctico de tecnología, programación,
              robótica con Arduino e inteligencia artificial para niños, jóvenes e instituciones.
            </p>
          </div>

          <div>
            <h3 className="site-footer__heading">Explorar</h3>
            <ul className="site-footer__list">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="site-footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#inscripciones" className="site-footer__link">
                  Área de inscripciones
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Contacto</h3>
            <ul className="site-footer__list">
              <li className="site-footer__meta">
                <MapPin size={16} aria-hidden="true" />
                <span>{siteConfig.locationFull}</span>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__link site-footer__meta"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>WhatsApp: {siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="site-footer__link site-footer__meta"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__link site-footer__meta"
                >
                  <PlayCircle size={16} aria-hidden="true" />
                  <span>YouTube: @ImpulsoDigitalTenancingo</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. Iniciativa educativa liderada por{' '}
            {siteConfig.founderName}.
          </p>
          <p className="site-footer__program">
            Estrategia de incubación · Proyecto ALDEA — El Salvador
          </p>
        </div>
      </div>
    </footer>
  );
}
