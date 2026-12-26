import { useState, type FormEvent } from 'react';
import { Building2, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../../config/site';
import { MUNICIPALITIES_SUGGESTIONS, SCHOOL_TOPICS } from '../../data/courses';
import { useInView } from '../../hooks/useInView';
import { type FieldErrors, validateSchoolInquiry } from '../../lib/validators';
import { createSchoolInquiry } from '../../services/enrollmentService';
import type { SchoolInquiryRecord } from '../../types/domain';
import { Modal } from '../ui/Modal';
import './SchoolsSection.css';

export function SchoolsSection() {
  const { ref, isVisible } = useInView();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [institutionName, setInstitutionName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactRole, setContactRole] = useState('Dirección / Coordinación');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [municipality, setMunicipality] = useState('Tenancingo');
  const [estimatedStudents, setEstimatedStudents] = useState('25');
  const [interestedTopics, setInterestedTopics] = useState<string[]>([
    SCHOOL_TOPICS[1],
  ]);
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FieldErrors<string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<SchoolInquiryRecord | null>(null);

  const toggleTopic = (topic: string) => {
    setInterestedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic],
    );
    setErrors((prev) => ({ ...prev, interestedTopics: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      institutionName,
      contactName,
      contactRole,
      email,
      phone,
      municipality,
      estimatedStudents: Number.parseInt(estimatedStudents, 10) || 0,
      interestedTopics,
      message: message || undefined,
    };

    const validationErrors = validateSchoolInquiry(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);
    const result = await createSchoolInquiry(payload);
    setIsSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }
    setConfirmation(result.data);
  };

  const resetModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setConfirmation(null);
      setErrors({});
      setSubmitError(null);
    }, 200);
  };

  return (
    <section
      id="colegios"
      ref={ref}
      className={`section section--muted reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="schools-card">
          <div className="schools-card__content">
            <span className="section-eyebrow schools-card__eyebrow">
              <Building2 size={15} aria-hidden="true" />
              Centros educativos e instituciones
            </span>
            <h2 className="schools-card__title">
              Lleva talleres de informática y robótica a tu escuela
            </h2>
            <p className="schools-card__desc">
              Acompañamos a centros escolares públicos y privados de Tenancingo y zonas cercanas
              con charlas demostrativas gratuitas, laboratorios prácticos y programas adaptados a
              cada grado para estudiantes y docentes.
            </p>

            <ul className="schools-card__benefits">
              <li>
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>Propuesta formal adaptable a horarios escolares</span>
              </li>
              <li>
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>Equipos demostrativos y kits Arduino incluidos en el taller</span>
              </li>
              <li>
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>Informe de evaluación de competencias y certificados</span>
              </li>
            </ul>
          </div>

          <div className="schools-card__actions">
            <button
              type="button"
              id="school-proposal-btn"
              className="btn btn--primary btn--lg btn--block"
              onClick={() => setIsModalOpen(true)}
            >
              Solicitar propuesta institucional
            </button>
            <a
              href={buildWhatsAppUrl(
                'Hola Roberto, represento a un centro educativo y nos gustaría conocer la propuesta de talleres de Impulso Digital.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--block"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Hablar directo con {siteConfig.founderName.split(' ')[0]}
            </a>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={resetModal}
        eyebrow="Alianzas educativas"
        title="Solicitar propuesta para tu institución"
        maxWidth="lg"
      >
        {confirmation ? (
          <div className="school-success">
            <div className="school-success__icon">
              <CheckCircle2 size={32} aria-hidden="true" />
            </div>
            <h3>Solicitud recibida</h3>
            <p>
              Código de referencia: <strong>{confirmation.referenceCode}</strong>
            </p>
            <p className="school-success__note">
              Nos pondremos en contacto con <strong>{confirmation.contactName}</strong> para
              coordinar una presentación formal en {confirmation.institutionName}.
            </p>
            <a
              href={buildWhatsAppUrl(
                `Hola Impulso Digital, envié una solicitud institucional (${confirmation.referenceCode}) para ${confirmation.institutionName} (${confirmation.estimatedStudents} estudiantes aprox.).`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Dar seguimiento por WhatsApp
            </a>
          </div>
        ) : (
          <form className="school-form" onSubmit={handleSubmit} noValidate>
            <div className="school-form__grid">
              <div className="field">
                <label className="field__label" htmlFor="school-name">
                  Nombre de la institución <span className="field__required">*</span>
                </label>
                <input
                  id="school-name"
                  className="input"
                  value={institutionName}
                  onChange={(e) => {
                    setInstitutionName(e.target.value);
                    setErrors((p) => ({ ...p, institutionName: undefined }));
                  }}
                  placeholder="Ej. Centro Escolar Cantón..."
                  aria-invalid={Boolean(errors.institutionName)}
                />
                {errors.institutionName && (
                  <span className="field__error">{errors.institutionName}</span>
                )}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="school-contact">
                  Persona de contacto <span className="field__required">*</span>
                </label>
                <input
                  id="school-contact"
                  className="input"
                  value={contactName}
                  onChange={(e) => {
                    setContactName(e.target.value);
                    setErrors((p) => ({ ...p, contactName: undefined }));
                  }}
                  placeholder="Nombre y apellido"
                  aria-invalid={Boolean(errors.contactName)}
                />
                {errors.contactName && <span className="field__error">{errors.contactName}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="school-role">
                  Cargo <span className="field__required">*</span>
                </label>
                <input
                  id="school-role"
                  className="input"
                  value={contactRole}
                  onChange={(e) => setContactRole(e.target.value)}
                  aria-invalid={Boolean(errors.contactRole)}
                />
                {errors.contactRole && <span className="field__error">{errors.contactRole}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="school-students">
                  Estudiantes estimados <span className="field__required">*</span>
                </label>
                <input
                  id="school-students"
                  type="number"
                  min={5}
                  max={500}
                  className="input"
                  value={estimatedStudents}
                  onChange={(e) => setEstimatedStudents(e.target.value)}
                  aria-invalid={Boolean(errors.estimatedStudents)}
                />
                {errors.estimatedStudents && (
                  <span className="field__error">{errors.estimatedStudents}</span>
                )}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="school-email">
                  Correo electrónico <span className="field__required">*</span>
                </label>
                <input
                  id="school-email"
                  type="email"
                  className="input"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="direccion@escuela.edu.sv"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="field__error">{errors.email}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="school-phone">
                  Teléfono / WhatsApp <span className="field__required">*</span>
                </label>
                <input
                  id="school-phone"
                  type="tel"
                  className="input"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setErrors((p) => ({ ...p, phone: undefined }));
                  }}
                  placeholder="7XXX-XXXX"
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && <span className="field__error">{errors.phone}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="school-municipality">
                  Municipio <span className="field__required">*</span>
                </label>
                <input
                  id="school-municipality"
                  list="school-municipalities"
                  className="input"
                  value={municipality}
                  onChange={(e) => setMunicipality(e.target.value)}
                />
                <datalist id="school-municipalities">
                  {MUNICIPALITIES_SUGGESTIONS.map((m) => (
                    <option key={m} value={m} />
                  ))}
                </datalist>
              </div>
            </div>

            <fieldset className="school-topics">
              <legend className="field__label">
                Temáticas de interés <span className="field__required">*</span>
              </legend>
              <div className="school-topics__grid">
                {SCHOOL_TOPICS.map((topic) => {
                  const checked = interestedTopics.includes(topic);
                  return (
                    <label
                      key={topic}
                      className={`topic-chip ${checked ? 'topic-chip--checked' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleTopic(topic)}
                      />
                      <span>{topic}</span>
                    </label>
                  );
                })}
              </div>
              {errors.interestedTopics && (
                <span className="field__error">{errors.interestedTopics}</span>
              )}
            </fieldset>

            <div className="field">
              <label className="field__label" htmlFor="school-message">
                Comentarios adicionales (opcional)
              </label>
              <textarea
                id="school-message"
                className="textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Grados participantes, días disponibles o si cuentan con aula de cómputo."
              />
            </div>

            {submitError && (
              <p className="school-form__error" role="alert">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              className="btn btn--primary btn--lg btn--block"
              disabled={isSubmitting}
            >
              <Send size={17} aria-hidden="true" />
              {isSubmitting ? 'Enviando solicitud...' : 'Enviar solicitud'}
            </button>
          </form>
        )}
      </Modal>
    </section>
  );
}
