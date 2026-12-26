import { useState } from 'react';
import { ExternalLink, Play, PlayCircle } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { useInView } from '../../hooks/useInView';
import { BrandLogo } from '../ui/BrandLogo';
import './ProjectsVideoSection.css';

/**
 * Mobile-first Lite YouTube Embed showcase.
 * Displays an Impulso Digital branded poster on initial load for fast mobile speed
 * and visual cohesion; clicking Play mounts the privacy-enhanced youtube-nocookie iframe.
 */
export function ProjectsVideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const { ref, isVisible } = useInView();

  const { id, title, url, caption } = siteConfig.featuredVideo;
  const embedSrc = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;

  return (
    <section
      id="proyectos"
      ref={ref}
      className={`section projects-video reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="projects-video__layout">
          <div className="projects-video__copy">
            <span className="section-eyebrow">Proyectos en acción</span>
            <h2 className="section-title">Mira lo que crean nuestros estudiantes</h2>
            <p className="section-subtitle">{caption}</p>

            <ul className="projects-video__highlights">
              <li>Presentaciones reales de fin de curso guiadas por estudiantes</li>
              <li>Demostración de pensamiento lógico, creatividad y trabajo en equipo</li>
              <li>Acompañamiento cercano desde la idea hasta la exposición final</li>
            </ul>

            <div className="projects-video__links">
              <a
                href={siteConfig.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <PlayCircle size={18} aria-hidden="true" />
                Visitar canal de YouTube
              </a>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                Ver en YouTube
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="video-shell">
            {isPlaying ? (
              <iframe
                className="video-shell__iframe"
                src={embedSrc}
                title={`${title} — Impulso Digital`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                id="play-projects-video-btn"
                className="video-poster"
                onClick={() => setIsPlaying(true)}
                aria-label={`Reproducir video: ${title}`}
              >
                {/* Pixel-grid geometric accents echoing official YouTube banner */}
                <span className="video-poster__grid video-poster__grid--left" aria-hidden="true" />
                <span className="video-poster__grid video-poster__grid--right" aria-hidden="true" />

                <div className="video-poster__brand">
                  <BrandLogo variant="light" size="md" />
                </div>

                <span className="video-poster__play" aria-hidden="true">
                  <Play size={28} fill="currentColor" strokeWidth={1.8} />
                </span>

                <div className="video-poster__meta">
                  <span className="video-poster__kicker">Video real del curso</span>
                  <strong className="video-poster__title">{title}</strong>
                  <span className="video-poster__channel">@ImpulsoDigitalTenancingo</span>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
