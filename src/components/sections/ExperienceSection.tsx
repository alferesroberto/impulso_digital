import { useState } from 'react';
import { Expand } from 'lucide-react';
import { BRAND_SHOWCASE_ITEMS } from '../../data/courses';
import { useInView } from '../../hooks/useInView';
import type { BrandShowcaseItem } from '../../types/domain';
import { Modal } from '../ui/Modal';
import './ExperienceSection.css';

export function ExperienceSection() {
  const [selectedItem, setSelectedItem] = useState<BrandShowcaseItem | null>(null);
  const { ref, isVisible } = useInView();

  return (
    <section
      id="experiencia"
      ref={ref}
      className={`section section--surface reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Experiencia Impulso Digital</span>
          <h2 className="section-title">Una academia pensada con identidad y orden</h2>
          <p className="section-subtitle">
            Desde tu carnet y evaluación de competencias hasta tu certificado final, cuidamos cada
            detalle para ofrecer confianza a estudiantes, familias e instituciones.
          </p>
        </div>

        <div className="showcase-grid">
          {BRAND_SHOWCASE_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`showcase-card ${idx === 0 ? 'showcase-card--featured' : ''}`}
              onClick={() => setSelectedItem(item)}
              aria-label={`Ampliar ${item.title}`}
            >
              <div
                className={`showcase-card__media ${item.fit === 'contain' ? 'showcase-card__media--contain' : ''}`}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  decoding="async"
                  className={`showcase-card__image ${item.fit === 'contain' ? 'showcase-card__image--contain' : ''}`}
                />
                <span className="showcase-card__zoom" aria-hidden="true">
                  <Expand size={16} />
                </span>
              </div>
              <div className="showcase-card__body">
                <span className="showcase-card__tag">{item.tag}</span>
                <h3 className="showcase-card__title">{item.title}</h3>
                <p className="showcase-card__caption">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        eyebrow={selectedItem?.tag}
        title={selectedItem?.title || ''}
        maxWidth="lg"
      >
        {selectedItem && (
          <div className="showcase-lightbox">
            <img
              src={selectedItem.image}
              alt={selectedItem.imageAlt}
              className="showcase-lightbox__image"
            />
            <p className="showcase-lightbox__caption">{selectedItem.caption}</p>
          </div>
        )}
      </Modal>
    </section>
  );
}
