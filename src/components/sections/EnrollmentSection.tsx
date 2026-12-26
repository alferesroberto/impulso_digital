import { type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Database,
  MessageCircle,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { buildWhatsAppUrl, isSupabaseConfigured } from '../../config/site';
import { MUNICIPALITIES_SUGGESTIONS } from '../../data/courses';
import { useEnrollmentForm } from '../../hooks/useEnrollmentForm';
import { useInView } from '../../hooks/useInView';
import type { Course, ModalityType, StudentSegment } from '../../types/domain';
import './EnrollmentSection.css';

interface EnrollmentSectionProps {
  courses: Course[];
  initialCourseId?: string | null;
}

const MODALITY_LABELS: Record<ModalityType, string> = {
  presencial: 'Presencial',
  hibrida: 'Híbrida (Presencial + virtual)',
  institucional: 'En institución',
};

const SEGMENT_OPTIONS: { value: StudentSegment; label: string }[] = [
  { value: 'estudiante', label: 'Estudiante (básica o bachillerato)' },
  { value: 'joven_profesional', label: 'Joven / Emprendedor' },
  { value: 'padre_familia', label: 'Padre o madre inscribiendo a mi hijo/a' },
  { value: 'institucion', label: 'Representante de centro educativo' },
];

export function EnrollmentSection({
  courses,
  initialCourseId,
}: EnrollmentSectionProps) {
  const { ref, isVisible } = useInView(0.08);
  const {
    step,
    setStep,
    selectedCourse,
    selectedCohort,
    selectedCourseId,
    selectedCohortId,
    selectCourse,
    selectCohort,
    fields,
    setters,
    isMinor,
    errors,
    submitError,
    isSubmitting,
    confirmation,
    goToStepTwo,
    handleSubmit,
    resetForm,
  } = useEnrollmentForm({ courses, initialCourseId });

  const onFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      goToStepTwo();
      return;
    }
    await handleSubmit();
  };

  return (
    <section
      id="inscripciones"
      ref={ref}
      className={`section enrollment-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Área de inscripciones</span>
          <h2 className="section-title">Aparta tu cupo en menos de dos minutos</h2>
          <p className="section-subtitle">
            Completa tu preinscripción desde el celular o la computadora. Te enviaremos tu código de
            referencia al instante para confirmar horario y pago por WhatsApp.
          </p>
        </div>

        <div className="enrollment-layout">
          {/* Main Enrollment Card */}
          <div className="enrollment-card">
            {confirmation ? (
              <div className="enroll-receipt" role="status" aria-live="polite">
                <div className="enroll-receipt__badge">
                  <CheckCircle2 size={32} aria-hidden="true" />
                </div>
                <span className="enroll-receipt__eyebrow">¡Preinscripción registrada!</span>
                <h3 className="enroll-receipt__title">
                  Gracias, {confirmation.studentName.split(' ')[0]}
                </h3>
                <p className="enroll-receipt__subtitle">
                  Guardamos tu solicitud con el siguiente código de referencia:
                </p>

                <div className="enroll-receipt__code">{confirmation.referenceCode}</div>

                <dl className="enroll-receipt__details">
                  <div>
                    <dt>Curso</dt>
                    <dd>{confirmation.courseTitle}</dd>
                  </div>
                  <div>
                    <dt>Horario</dt>
                    <dd>{confirmation.cohortLabel}</dd>
                  </div>
                  <div>
                    <dt>Modalidad</dt>
                    <dd>{MODALITY_LABELS[confirmation.modality]}</dd>
                  </div>
                  <div>
                    <dt>Municipio</dt>
                    <dd>{confirmation.municipality}</dd>
                  </div>
                </dl>

                {confirmation.persistedTo === 'local_demo' && (
                  <p className="enroll-demo-note">
                    Registro guardado en modo vista previa local. Al conectar tus variables de
                    Supabase en Vercel, se guardará automáticamente en PostgreSQL.
                  </p>
                )}

                <div className="enroll-receipt__actions">
                  <a
                    href={buildWhatsAppUrl(
                      `Hola Impulso Digital, acabo de preinscribirme con el código ${confirmation.referenceCode}.\nEstudiante: ${confirmation.studentName}\nCurso: ${confirmation.courseTitle}\nHorario: ${confirmation.cohortLabel}\n¿Cómo confirmo mi cupo?`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--lg btn--block"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    Confirmar cupo por WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn btn--secondary btn--block"
                    onClick={resetForm}
                  >
                    Inscribir a otra persona
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onFormSubmit} noValidate>
                {/* Stepper */}
                <div className="stepper" aria-label="Pasos de inscripción">
                  <button
                    type="button"
                    className={`stepper__item ${step === 1 ? 'stepper__item--active' : 'stepper__item--done'}`}
                    onClick={() => setStep(1)}
                  >
                    <span className="stepper__num">1</span>
                    <span>Curso y horario</span>
                  </button>
                  <div className="stepper__line" aria-hidden="true" />
                  <button
                    type="button"
                    className={`stepper__item ${step === 2 ? 'stepper__item--active' : ''}`}
                    onClick={() => {
                      if (step === 1) goToStepTwo();
                    }}
                  >
                    <span className="stepper__num">2</span>
                    <span>Tus datos</span>
                  </button>
                </div>

                {step === 1 ? (
                  <div className="enroll-step">
                    <fieldset className="enroll-fieldset">
                      <legend className="enroll-fieldset__legend">
                        1. Elige el curso o taller que te interesa
                      </legend>
                      <div className="course-picker">
                        {courses.map((course) => {
                          const isSelected = course.id === selectedCourseId;
                          return (
                            <label
                              key={course.id}
                              className={`picker-card ${isSelected ? 'picker-card--selected' : ''}`}
                            >
                              <input
                                type="radio"
                                name="enrollment-course"
                                value={course.id}
                                checked={isSelected}
                                onChange={() => selectCourse(course.id)}
                              />
                              <div className="picker-card__info">
                                <span className="picker-card__title">{course.shortTitle}</span>
                                <span className="picker-card__meta">
                                  {course.durationWeeks} sem · {course.ageRange}
                                </span>
                              </div>
                              <span className="picker-card__price">
                                ${course.monthlyPriceUsd}
                                <small>/mes</small>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                      {errors.courseId && <span className="field__error">{errors.courseId}</span>}
                    </fieldset>

                    {selectedCourse && (
                      <fieldset className="enroll-fieldset">
                        <legend className="enroll-fieldset__legend">
                          2. Selecciona un horario disponible
                        </legend>
                        <div className="cohort-picker">
                          {selectedCourse.cohorts.map((cohort) => {
                            const isSelected = cohort.id === selectedCohortId;
                            return (
                              <label
                                key={cohort.id}
                                className={`cohort-option ${isSelected ? 'cohort-option--selected' : ''}`}
                              >
                                <input
                                  type="radio"
                                  name="enrollment-cohort"
                                  value={cohort.id}
                                  checked={isSelected}
                                  onChange={() => selectCohort(cohort.id)}
                                />
                                <div className="cohort-option__main">
                                  <strong>{cohort.label}</strong>
                                  <span>{cohort.schedule}</span>
                                  <small>{MODALITY_LABELS[cohort.modality]}</small>
                                </div>
                                <div className="cohort-option__side">
                                  <span className="cohort-option__date">
                                    <CalendarDays size={13} aria-hidden="true" />
                                    {cohort.startDate}
                                  </span>
                                  <span className="cohort-option__seats">
                                    <Users size={13} aria-hidden="true" />
                                    {cohort.seatsRemaining} cupos
                                  </span>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                        {errors.cohortId && <span className="field__error">{errors.cohortId}</span>}
                      </fieldset>
                    )}

                    <div className="enroll-actions">
                      <button
                        type="submit"
                        id="enroll-next-step-btn"
                        className="btn btn--primary btn--lg btn--block"
                      >
                        Continuar con mis datos
                        <ArrowRight size={18} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="enroll-step">
                    <div className="enroll-grid">
                      <div className="field enroll-field--full">
                        <label className="field__label" htmlFor="enroll-name">
                          Nombre completo del estudiante <span className="field__required">*</span>
                        </label>
                        <input
                          id="enroll-name"
                          type="text"
                          autoComplete="name"
                          className="input"
                          value={fields.studentName}
                          onChange={(e) => setters.setStudentName(e.target.value)}
                          placeholder="Ej. María José Hernández"
                          aria-invalid={Boolean(errors.studentName)}
                        />
                        {errors.studentName && (
                          <span className="field__error">{errors.studentName}</span>
                        )}
                      </div>

                      <div className="field">
                        <label className="field__label" htmlFor="enroll-age">
                          Edad <span className="field__required">*</span>
                        </label>
                        <input
                          id="enroll-age"
                          type="number"
                          inputMode="numeric"
                          min={8}
                          max={85}
                          className="input"
                          value={fields.studentAge}
                          onChange={(e) => setters.setStudentAge(e.target.value)}
                          aria-invalid={Boolean(errors.studentAge)}
                        />
                        {errors.studentAge && (
                          <span className="field__error">{errors.studentAge}</span>
                        )}
                      </div>

                      <div className="field">
                        <label className="field__label" htmlFor="enroll-segment">
                          ¿Quién realiza la inscripción?
                        </label>
                        <select
                          id="enroll-segment"
                          className="select"
                          value={fields.segment}
                          onChange={(e) =>
                            setters.setSegment(e.target.value as StudentSegment)
                          }
                        >
                          {SEGMENT_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="field">
                        <label className="field__label" htmlFor="enroll-email">
                          Correo electrónico <span className="field__required">*</span>
                        </label>
                        <input
                          id="enroll-email"
                          type="email"
                          autoComplete="email"
                          className="input"
                          value={fields.email}
                          onChange={(e) => setters.setEmail(e.target.value)}
                          placeholder="nombre@correo.com"
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email && <span className="field__error">{errors.email}</span>}
                      </div>

                      <div className="field">
                        <label className="field__label" htmlFor="enroll-phone">
                          Teléfono / WhatsApp <span className="field__required">*</span>
                        </label>
                        <input
                          id="enroll-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          className="input"
                          value={fields.phone}
                          onChange={(e) => setters.setPhone(e.target.value)}
                          placeholder="7XXX-XXXX"
                          aria-invalid={Boolean(errors.phone)}
                        />
                        {errors.phone && <span className="field__error">{errors.phone}</span>}
                      </div>

                      <div className="field">
                        <label className="field__label" htmlFor="enroll-municipality">
                          Municipio / Comunidad <span className="field__required">*</span>
                        </label>
                        <input
                          id="enroll-municipality"
                          list="enroll-municipalities"
                          className="input"
                          value={fields.municipality}
                          onChange={(e) => setters.setMunicipality(e.target.value)}
                          placeholder="Tenancingo"
                          aria-invalid={Boolean(errors.municipality)}
                        />
                        <datalist id="enroll-municipalities">
                          {MUNICIPALITIES_SUGGESTIONS.map((m) => (
                            <option key={m} value={m} />
                          ))}
                        </datalist>
                        {errors.municipality && (
                          <span className="field__error">{errors.municipality}</span>
                        )}
                      </div>

                      <div className="field">
                        <label className="field__label" htmlFor="enroll-school">
                          Centro educativo (opcional)
                        </label>
                        <input
                          id="enroll-school"
                          type="text"
                          className="input"
                          value={fields.institutionName}
                          onChange={(e) => setters.setInstitutionName(e.target.value)}
                          placeholder="Si aplica"
                        />
                      </div>
                    </div>

                    {/* Conditional parent/guardian fields for minors */}
                    {isMinor && (
                      <div className="guardian-box">
                        <div className="guardian-box__header">
                          <ShieldCheck size={18} aria-hidden="true" />
                          <span>Datos del padre, madre o encargado (menor de 18 años)</span>
                        </div>
                        <div className="enroll-grid">
                          <div className="field">
                            <label className="field__label" htmlFor="enroll-guardian-name">
                              Nombre del encargado <span className="field__required">*</span>
                            </label>
                            <input
                              id="enroll-guardian-name"
                              type="text"
                              className="input"
                              value={fields.guardianName}
                              onChange={(e) => setters.setGuardianName(e.target.value)}
                              placeholder="Nombre y apellido"
                              aria-invalid={Boolean(errors.guardianName)}
                            />
                            {errors.guardianName && (
                              <span className="field__error">{errors.guardianName}</span>
                            )}
                          </div>
                          <div className="field">
                            <label className="field__label" htmlFor="enroll-guardian-phone">
                              WhatsApp del encargado <span className="field__required">*</span>
                            </label>
                            <input
                              id="enroll-guardian-phone"
                              type="tel"
                              inputMode="tel"
                              className="input"
                              value={fields.guardianPhone}
                              onChange={(e) => setters.setGuardianPhone(e.target.value)}
                              placeholder="7XXX-XXXX"
                              aria-invalid={Boolean(errors.guardianPhone)}
                            />
                            {errors.guardianPhone && (
                              <span className="field__error">{errors.guardianPhone}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="field">
                      <label className="field__label" htmlFor="enroll-notes">
                        ¿Alguna meta o duda antes de empezar? (opcional)
                      </label>
                      <textarea
                        id="enroll-notes"
                        className="textarea"
                        value={fields.notes}
                        onChange={(e) => setters.setNotes(e.target.value)}
                        placeholder="Cuéntanos si tienes experiencia previa o si llevarás tu propia laptop."
                      />
                    </div>

                    <div className="consent-block">
                      <label className="consent-label">
                        <input
                          id="enroll-privacy"
                          type="checkbox"
                          checked={fields.acceptedPrivacy}
                          onChange={(e) => setters.setAcceptedPrivacy(e.target.checked)}
                          aria-invalid={Boolean(errors.acceptedPrivacy)}
                        />
                        <span>
                          Autorizo a Impulso Digital a usar estos datos únicamente para gestionar mi
                          inscripción y contactarme sobre este curso.
                        </span>
                      </label>
                      {errors.acceptedPrivacy && (
                        <span className="field__error">{errors.acceptedPrivacy}</span>
                      )}
                    </div>

                    {submitError && (
                      <p className="enroll-submit-error" role="alert">
                        {submitError}
                      </p>
                    )}

                    <div className="enroll-actions enroll-actions--split">
                      <button
                        type="button"
                        className="btn btn--secondary"
                        onClick={() => setStep(1)}
                      >
                        <ArrowLeft size={16} aria-hidden="true" />
                        Atrás
                      </button>
                      <button
                        type="submit"
                        id="enroll-submit-btn"
                        className="btn btn--primary btn--lg"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Registrando...' : 'Confirmar preinscripción'}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>

          {/* Selection Summary Sidebar */}
          <aside className="enrollment-summary" aria-label="Resumen de tu selección">
            <h3 className="enrollment-summary__heading">Resumen de tu selección</h3>
            {selectedCourse && (
              <div className="summary-course">
                <img
                  src={selectedCourse.image}
                  alt={selectedCourse.imageAlt}
                  className="summary-course__img"
                />
                <div>
                  <span className="summary-course__cat">{selectedCourse.categoryLabel}</span>
                  <strong className="summary-course__title">{selectedCourse.title}</strong>
                </div>
              </div>
            )}

            {selectedCohort && selectedCourse && (
              <dl className="summary-list">
                <div>
                  <dt>Horario</dt>
                  <dd>{selectedCohort.schedule}</dd>
                </div>
                <div>
                  <dt>Inicio estimado</dt>
                  <dd>{selectedCohort.startDate}</dd>
                </div>
                <div>
                  <dt>Duración</dt>
                  <dd>
                    {selectedCourse.durationWeeks} semanas ({selectedCourse.durationHours} h)
                  </dd>
                </div>
                <div>
                  <dt>Cuota referencial</dt>
                  <dd className="summary-price">${selectedCourse.monthlyPriceUsd} USD / mes</dd>
                </div>
              </dl>
            )}

            <div className="summary-note">
              <ShieldCheck size={18} aria-hidden="true" />
              <p>
                No realizas ningún cobro en línea. Primero aseguramos tu lugar y luego coordinamos
                el pago presencial o por transferencia.
              </p>
            </div>

            <div className="summary-db-status">
              <Database size={14} aria-hidden="true" />
              <span>
                {isSupabaseConfigured
                  ? 'Conectado a base de datos Supabase'
                  : 'Modo vista previa · Listo para conectar Supabase'}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
