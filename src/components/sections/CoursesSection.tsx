import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Users } from 'lucide-react';
import { COURSE_CATEGORIES } from '../../data/courses';
import { useInView } from '../../hooks/useInView';
import type { Course, CourseCategory } from '../../types/domain';
import { Modal } from '../ui/Modal';
import './CoursesSection.css';

interface CoursesSectionProps {
  courses: Course[];
  onSelectForEnrollment: (courseId: string) => void;
}

export function CoursesSection({
  courses,
  onSelectForEnrollment,
}: CoursesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');
  const [previewCourse, setPreviewCourse] = useState<Course | null>(null);
  const { ref, isVisible } = useInView();

  const filteredCourses = useMemo(() => {
    if (activeCategory === 'all') return courses;
    return courses.filter((course) => course.category === activeCategory);
  }, [courses, activeCategory]);

  const handleEnrollFromModal = (courseId: string) => {
    setPreviewCourse(null);
    onSelectForEnrollment(courseId);
  };

  return (
    <section
      id="cursos"
      ref={ref}
      className={`section section--surface reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="courses-top">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">Oferta formativa</span>
            <h2 className="section-title">Cursos prácticos para crear tu futuro digital</h2>
            <p className="section-subtitle">
              Programas accesibles con grupos reducidos para acompañarte de cerca desde tu primer
              circuito, línea de código o proyecto escolar.
            </p>
          </div>

          <div
            className="category-tabs"
            role="tablist"
            aria-label="Filtrar cursos por área"
          >
            {COURSE_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`category-tab ${isActive ? 'category-tab--active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="courses-grid">
          {filteredCourses.map((course) => {
            const totalSeatsLeft = course.cohorts.reduce(
              (acc, cohort) => acc + cohort.seatsRemaining,
              0,
            );
            return (
              <article key={course.id} className="course-card">
                <div className="course-card__media">
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    loading="lazy"
                    width={800}
                    height={500}
                    className="course-card__image"
                  />
                  <span className="course-card__level">{course.level}</span>
                </div>

                <div className="course-card__body">
                  <div className="course-card__meta-top">
                    <span className="course-card__category">{course.categoryLabel}</span>
                    <span className="course-card__price">
                      ${course.monthlyPriceUsd}<span>/mes ref.</span>
                    </span>
                  </div>

                  <h3 className="course-card__title">{course.title}</h3>
                  <p className="course-card__summary">{course.summary}</p>

                  <dl className="course-card__stats">
                    <div>
                      <dt className="sr-only">Duración</dt>
                      <dd>
                        <Clock size={14} aria-hidden="true" />
                        {course.durationWeeks} semanas · {course.durationHours} h
                      </dd>
                    </div>
                    <div>
                      <dt className="sr-only">Cupos</dt>
                      <dd>
                        <Users size={14} aria-hidden="true" />
                        {totalSeatsLeft} cupos disp.
                      </dd>
                    </div>
                  </dl>

                  <div className="course-card__actions">
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      onClick={() => setPreviewCourse(course)}
                    >
                      Ver temario
                    </button>
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() => onSelectForEnrollment(course.id)}
                    >
                      Inscribirme
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="courses-footnote">
          * Cuotas mensuales referenciales. Pregunta por tarifas especiales para grupos familiares,
          estudiantes referidos y convenios con centros educativos.
        </p>
      </div>

      {/* Syllabus & Details Modal */}
      <Modal
        isOpen={Boolean(previewCourse)}
        onClose={() => setPreviewCourse(null)}
        eyebrow={previewCourse?.categoryLabel}
        title={previewCourse?.title || ''}
      >
        {previewCourse && (
          <div className="course-modal">
            <img
              src={previewCourse.image}
              alt={previewCourse.imageAlt}
              className="course-modal__image"
            />
            <p className="course-modal__desc">{previewCourse.description}</p>

            <div className="course-modal__outcome">
              <strong>Proyecto final:</strong> {previewCourse.projectOutcome}
            </div>

            <div className="course-modal__block">
              <h4 className="course-modal__heading">¿Qué aprenderás?</h4>
              <ul className="course-modal__list">
                {previewCourse.syllabus.map((topic) => (
                  <li key={topic}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="course-modal__block">
              <h4 className="course-modal__heading">Horarios próximos</h4>
              <div className="course-modal__cohorts">
                {previewCourse.cohorts.map((cohort) => (
                  <div key={cohort.id} className="course-modal__cohort">
                    <div>
                      <strong>{cohort.label}</strong>
                      <span>{cohort.schedule}</span>
                    </div>
                    <span className="course-modal__cohort-date">
                      Inicio: {cohort.startDate}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="course-modal__footer">
              <div>
                <span className="course-modal__price-label">Inversión referencial</span>
                <strong className="course-modal__price">
                  ${previewCourse.monthlyPriceUsd} USD / mes
                </strong>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => handleEnrollFromModal(previewCourse.id)}
              >
                Apartar cupo
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
