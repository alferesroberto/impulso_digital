import { Check } from 'lucide-react';
import { EVALUATED_COMPETENCIES, METHODOLOGY_PILLARS } from '../../data/courses';
import { useInView } from '../../hooks/useInView';
import './MethodologySection.css';

export function MethodologySection() {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="metodologia"
      ref={ref}
      className={`section section--muted reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Nuestra metodología</span>
          <h2 className="section-title">Aprender haciendo, con impacto real</h2>
          <p className="section-subtitle">
            En lugar de memorizar teoría desactualizada, cada clase se construye alrededor de retos
            reales que despiertan curiosidad, lógica y confianza digital.
          </p>
        </div>

        <ol className="pillars-grid">
          {METHODOLOGY_PILLARS.map((pillar) => (
            <li key={pillar.id} className="pillar-card">
              <span className="pillar-card__num" aria-hidden="true">
                {pillar.number}
              </span>
              <h3 className="pillar-card__title">{pillar.title}</h3>
              <p className="pillar-card__desc">{pillar.description}</p>
            </li>
          ))}
        </ol>

        <div className="competencies-band">
          <div className="competencies-band__header">
            <h3 className="competencies-band__title">
              6 competencias que evaluamos en cada taller
            </h3>
            <p className="competencies-band__desc">
              Basado en nuestra hoja oficial de evaluación para estudiantes e instituciones.
            </p>
          </div>
          <ul className="competencies-list">
            {EVALUATED_COMPETENCIES.map((item) => (
              <li key={item} className="competency-item">
                <Check size={16} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
