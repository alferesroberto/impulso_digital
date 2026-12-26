import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/courses';
import { useInView } from '../../hooks/useInView';
import './FaqSection.css';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const { ref, isVisible } = useInView();

  return (
    <section
      id="faq"
      ref={ref}
      className={`section section--surface reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container faq-container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Preguntas frecuentes</span>
          <h2 className="section-title">Resolvemos tus dudas antes de iniciar</h2>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span>{item.question}</span>
                  <ChevronDown size={20} className="faq-item__chevron" aria-hidden="true" />
                </button>
                <div
                  id={`panel-${item.id}`}
                  role="region"
                  className="faq-item__panel"
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
