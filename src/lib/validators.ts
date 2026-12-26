import type { EnrollmentPayload, SchoolInquiryPayload } from '../types/domain';

export type FieldErrors<T extends string = string> = Partial<Record<T, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates Salvadoran local (8 digits) or international (+503...) phone numbers.
 */
export function isValidPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length === 8 || (digits.length === 11 && digits.startsWith('503'));
}

export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 8) {
    return `+503 ${digits.slice(0, 4)}-${digits.slice(4)}`;
  }
  if (digits.length === 11 && digits.startsWith('503')) {
    return `+503 ${digits.slice(3, 7)}-${digits.slice(7)}`;
  }
  return raw.trim();
}

export function validateEnrollmentStepOne(data: Pick<EnrollmentPayload, 'courseId' | 'cohortId'>): FieldErrors<'courseId' | 'cohortId'> {
  const errors: FieldErrors<'courseId' | 'cohortId'> = {};
  if (!data.courseId) {
    errors.courseId = 'Selecciona un curso o taller.';
  }
  if (!data.cohortId) {
    errors.cohortId = 'Elige un horario disponible.';
  }
  return errors;
}

export function validateEnrollmentStepTwo(
  data: EnrollmentPayload,
): FieldErrors<keyof EnrollmentPayload> {
  const errors: FieldErrors<keyof EnrollmentPayload> = {};

  if (!data.studentName.trim() || data.studentName.trim().length < 4) {
    errors.studentName = 'Escribe el nombre completo del estudiante.';
  }

  if (!Number.isFinite(data.studentAge) || data.studentAge < 8 || data.studentAge > 85) {
    errors.studentAge = 'Ingresa una edad válida (entre 8 y 85 años).';
  }

  if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }

  if (!isValidPhone(data.phone)) {
    errors.phone = 'Usa un teléfono de 8 dígitos (ej. 7590-1373).';
  }

  if (!data.municipality.trim() || data.municipality.trim().length < 3) {
    errors.municipality = 'Indica tu municipio o comunidad.';
  }

  // Minors under 18 require parent/guardian contact info
  if (data.studentAge > 0 && data.studentAge < 18) {
    if (!data.guardianName?.trim() || data.guardianName.trim().length < 4) {
      errors.guardianName = 'Para menores de 18 años se requiere el nombre del encargado.';
    }
    if (!data.guardianPhone || !isValidPhone(data.guardianPhone)) {
      errors.guardianPhone = 'Ingresa un número de teléfono válido del encargado.';
    }
  }

  if (!data.acceptedPrivacy) {
    errors.acceptedPrivacy = 'Debes aceptar el uso de tus datos para gestionar tu inscripción.';
  }

  return errors;
}

export function validateSchoolInquiry(
  data: SchoolInquiryPayload,
): FieldErrors<keyof SchoolInquiryPayload> {
  const errors: FieldErrors<keyof SchoolInquiryPayload> = {};

  if (!data.institutionName.trim() || data.institutionName.trim().length < 4) {
    errors.institutionName = 'Escribe el nombre del centro educativo.';
  }
  if (!data.contactName.trim() || data.contactName.trim().length < 4) {
    errors.contactName = 'Escribe el nombre de la persona de contacto.';
  }
  if (!data.contactRole.trim()) {
    errors.contactRole = 'Indica tu cargo (ej. Director, Docente).';
  }
  if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Ingresa un correo válido.';
  }
  if (!isValidPhone(data.phone)) {
    errors.phone = 'Usa un teléfono de 8 dígitos (ej. 7590-1373).';
  }
  if (!data.municipality.trim()) {
    errors.municipality = 'Indica el municipio del centro educativo.';
  }
  if (!Number.isFinite(data.estimatedStudents) || data.estimatedStudents < 5) {
    errors.estimatedStudents = 'Indica un estimado de al menos 5 estudiantes.';
  }
  if (!data.interestedTopics.length) {
    errors.interestedTopics = 'Selecciona al menos una temática de interés.';
  }

  return errors;
}

export function generateReferenceCode(prefix = 'ID'): string {
  const year = new Date().getFullYear();
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${year}-${suffix}`;
}
