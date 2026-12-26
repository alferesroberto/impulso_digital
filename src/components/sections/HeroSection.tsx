import { ArrowRight, Award, Cpu, MapPin } from 'lucide-react';
import { siteConfig } from '../../config/site';
import './HeroSection.css';

interface HeroSectionProps {
  onEnrollClick: () => void;
}

export function HeroSection({ onEnrollClick }: HeroSectionProps) {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__location">
            <MapPin size={14} aria-hidden="true" />
            <span>{siteConfig.subtitle} · {siteConfig.locationShort}</span>
          </p>

          <h1 className="hero__title">
            Transforma tu impulso en oportunidad
          </h1>

          <p className="hero__lead">
            Formación tecnológica <strong>100% práctica con herramientas reales desde el primer día</strong>.
            Aprende programación, robótica con Arduino, ofimática, inteligencia artificial e impresión 3D
            creando proyectos que te preparan para estudiar, trabajar y emprender.
          </p>

          <div className="hero__actions">
            <button
              type="button"
              id="hero-enroll-cta"
              className="btn btn--primary btn--lg hero__cta-primary"
              onClick={onEnrollClick}
            >
              Inscribirme ahora
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <a href="#cursos" className="btn btn--secondary btn--lg hero__cta-secondary">
              Explorar cursos
            </a>
          </div>

          <dl className="hero__highlights" aria-label="Características principales">
            <div className="hero__highlight">
              <dt className="hero__highlight-label">
                <Cpu size={16} aria-hidden="true" />
                Enfoque
              </dt>
              <dd className="hero__highlight-value">Kits y equipos reales</dd>
            </div>
            <div className="hero__highlight">
              <dt className="hero__highlight-label">
                <Award size={16} aria-hidden="true" />
                Reconocimiento
              </dt>
              <dd className="hero__highlight-value">Certificado por nivel</dd>
            </div>
            <div className="hero__highlight">
              <dt className="hero__highlight-label">
                Modalidad
              </dt>
              <dd className="hero__highlight-value">Presencial e híbrida</dd>
            </div>
          </dl>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <img
              src="/assets/hero-robotics.webp"
              alt="Estudiantes de Impulso Digital armando un carrito robótico con Arduino y laptops"
              width={1344}
              height={756}
              fetchPriority="high"
              className="hero__image"
            />
          </div>
          {/* Subtle brand-logo geometric block motif */}
          <div className="hero__accent-mark" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
