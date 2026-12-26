import { getSupabaseClient } from '../lib/supabaseClient';
import { generateReferenceCode, normalizePhone } from '../lib/validators';
import type {
  ApiResult,
  EnrollmentPayload,
  EnrollmentRecord,
  SchoolInquiryPayload,
  SchoolInquiryRecord,
} from '../types/domain';

const LOCAL_ENROLLMENTS_KEY = 'impulso_digital_enrollments_v1';
const LOCAL_INQUIRIES_KEY = 'impulso_digital_school_inquiries_v1';

function readLocalList<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function saveLocalItem<T>(key: string, item: T): void {
  try {
    const current = readLocalList<T>(key);
    window.localStorage.setItem(key, JSON.stringify([item, ...current].slice(0, 20)));
  } catch {
    // Ignore storage quota errors in private browsing mode
  }
}

/**
 * Registers a student pre-enrollment in Supabase when configured,
 * or safely persists a local demo record when env variables are not yet set.
 */
export async function createEnrollment(
  payload: EnrollmentPayload,
): Promise<ApiResult<EnrollmentRecord>> {
  const referenceCode = generateReferenceCode('ID');
  const normalizedStudentPhone = normalizePhone(payload.phone);
  const normalizedGuardianPhone = payload.guardianPhone
    ? normalizePhone(payload.guardianPhone)
    : undefined;

  const supabase = await getSupabaseClient();

  if (supabase) {
    try {
      const { error } = await supabase.from('enrollments').insert({
        reference_code: referenceCode,
        course_slug: payload.courseId,
        course_title: payload.courseTitle,
        cohort_code: payload.cohortId,
        cohort_label: payload.cohortLabel,
        modality: payload.modality,
        student_name: payload.studentName.trim(),
        student_age: payload.studentAge,
        segment: payload.segment,
        email: payload.email.trim().toLowerCase(),
        phone: normalizedStudentPhone,
        municipality: payload.municipality.trim(),
        institution_name: payload.institutionName?.trim() || null,
        guardian_name: payload.guardianName?.trim() || null,
        guardian_phone: normalizedGuardianPhone || null,
        notes: payload.notes?.trim() || null,
        accepted_privacy: payload.acceptedPrivacy,
        status: 'pendiente',
      });

      if (error) {
        console.error('Supabase enrollment error:', error);
        return {
          ok: false,
          error:
            'No pudimos registrar tu inscripción en este momento. Intenta de nuevo o escríbenos por WhatsApp.',
        };
      }

      const record: EnrollmentRecord = {
        ...payload,
        phone: normalizedStudentPhone,
        guardianPhone: normalizedGuardianPhone,
        id: crypto.randomUUID(),
        referenceCode,
        status: 'pendiente',
        createdAt: new Date().toISOString(),
        persistedTo: 'supabase',
      };

      saveLocalItem(LOCAL_ENROLLMENTS_KEY, record);
      return { ok: true, data: record };
    } catch (err) {
      console.error('Unexpected enrollment error:', err);
      return {
        ok: false,
        error: 'Ocurrió un problema de conexión. Verifica tu internet e intenta nuevamente.',
      };
    }
  }

  // Simulated short delay so UX feels realistic in local preview before Supabase is wired
  await new Promise((resolve) => setTimeout(resolve, 420));

  const demoRecord: EnrollmentRecord = {
    ...payload,
    phone: normalizedStudentPhone,
    guardianPhone: normalizedGuardianPhone,
    id: crypto.randomUUID(),
    referenceCode,
    status: 'pendiente',
    createdAt: new Date().toISOString(),
    persistedTo: 'local_demo',
  };

  saveLocalItem(LOCAL_ENROLLMENTS_KEY, demoRecord);
  return { ok: true, data: demoRecord };
}

/**
 * Saves an institutional workshop request from a school or director.
 */
export async function createSchoolInquiry(
  payload: SchoolInquiryPayload,
): Promise<ApiResult<SchoolInquiryRecord>> {
  const referenceCode = generateReferenceCode('ESC');
  const normalizedPhone = normalizePhone(payload.phone);
  const supabase = await getSupabaseClient();

  if (supabase) {
    try {
      const { error } = await supabase.from('school_inquiries').insert({
        reference_code: referenceCode,
        institution_name: payload.institutionName.trim(),
        contact_name: payload.contactName.trim(),
        contact_role: payload.contactRole.trim(),
        email: payload.email.trim().toLowerCase(),
        phone: normalizedPhone,
        municipality: payload.municipality.trim(),
        estimated_students: payload.estimatedStudents,
        interested_topics: payload.interestedTopics,
        message: payload.message?.trim() || null,
        status: 'nueva',
      });

      if (error) {
        console.error('Supabase school inquiry error:', error);
        return {
          ok: false,
          error: 'No pudimos enviar la solicitud institucional. Intenta de nuevo por favor.',
        };
      }

      const record: SchoolInquiryRecord = {
        ...payload,
        phone: normalizedPhone,
        id: crypto.randomUUID(),
        referenceCode,
        createdAt: new Date().toISOString(),
        persistedTo: 'supabase',
      };
      saveLocalItem(LOCAL_INQUIRIES_KEY, record);
      return { ok: true, data: record };
    } catch (err) {
      console.error('Unexpected school inquiry error:', err);
      return {
        ok: false,
        error: 'Error de conexión al enviar tu solicitud. Intenta nuevamente.',
      };
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 400));

  const demoRecord: SchoolInquiryRecord = {
    ...payload,
    phone: normalizedPhone,
    id: crypto.randomUUID(),
    referenceCode,
    createdAt: new Date().toISOString(),
    persistedTo: 'local_demo',
  };
  saveLocalItem(LOCAL_INQUIRIES_KEY, demoRecord);
  return { ok: true, data: demoRecord };
}

export function getRecentLocalEnrollments(): EnrollmentRecord[] {
  return readLocalList<EnrollmentRecord>(LOCAL_ENROLLMENTS_KEY);
}
