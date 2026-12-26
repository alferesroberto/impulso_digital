/**
 * Strict domain models shared across UI, services, and Supabase integration.
 */

export type CourseCategory = 'all' | 'codigo' | 'robotica' | 'productividad';

export type ModalityType = 'presencial' | 'hibrida' | 'institucional';

export type StudentSegment =
  | 'estudiante'
  | 'joven_profesional'
  | 'padre_familia'
  | 'institucion';

export type CourseLevel = 'Básico' | 'Intermedio' | 'Avanzado' | 'Inicial';

export interface CourseCohort {
  id: string;
  label: string;
  schedule: string;
  modality: ModalityType;
  startDate: string;
  seatsTotal: number;
  seatsRemaining: number;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: Exclude<CourseCategory, 'all'>;
  categoryLabel: string;
  level: CourseLevel;
  ageRange: string;
  durationWeeks: number;
  durationHours: number;
  monthlyPriceUsd: number;
  summary: string;
  description: string;
  projectOutcome: string;
  tools: string[];
  syllabus: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
  cohorts: CourseCohort[];
}

export interface EnrollmentPayload {
  courseId: string;
  courseTitle: string;
  cohortId: string;
  cohortLabel: string;
  modality: ModalityType;
  studentName: string;
  studentAge: number;
  segment: StudentSegment;
  email: string;
  phone: string;
  municipality: string;
  institutionName?: string;
  guardianName?: string;
  guardianPhone?: string;
  notes?: string;
  acceptedPrivacy: boolean;
}

export interface EnrollmentRecord extends EnrollmentPayload {
  id: string;
  referenceCode: string;
  status: 'pendiente' | 'confirmada' | 'en_espera';
  createdAt: string;
  persistedTo: 'supabase' | 'local_demo';
}

export interface SchoolInquiryPayload {
  institutionName: string;
  contactName: string;
  contactRole: string;
  email: string;
  phone: string;
  municipality: string;
  estimatedStudents: number;
  interestedTopics: string[];
  message?: string;
}

export interface SchoolInquiryRecord extends SchoolInquiryPayload {
  id: string;
  referenceCode: string;
  createdAt: string;
  persistedTo: 'supabase' | 'local_demo';
}

export interface BrandShowcaseItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  tag: string;
  fit?: 'cover' | 'contain';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };
