import { ClipboardList, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../config/site';
import './MobileBottomBar.css';

interface MobileBottomBarProps {
  onEnrollClick: () => void;
}

/**
 * Thumb-friendly sticky mobile CTA bar (<768px only).
 * Gives mobile visitors instant one-tap access to Enrollment or WhatsApp.
 */
export function MobileBottomBar({ onEnrollClick }: MobileBottomBarProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hola Impulso Digital, quiero consultar sobre los cursos disponibles en Tenancingo.',
  );

  return (
    <div className="mobile-bottom-bar" role="region" aria-label="Acciones rápidas">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn--secondary mobile-bottom-bar__wa"
      >
        <MessageCircle size={18} aria-hidden="true" />
        WhatsApp
      </a>
      <button
        type="button"
        id="mobile-sticky-enroll-cta"
        className="btn btn--primary mobile-bottom-bar__enroll"
        onClick={onEnrollClick}
      >
        <ClipboardList size={18} aria-hidden="true" />
        Inscribirme
      </button>
    </div>
  );
}
