import { useCallback, useMemo, useState } from 'react';
import {
  type FieldErrors,
  validateEnrollmentStepOne,
  validateEnrollmentStepTwo,
} from '../lib/validators';
import { createEnrollment } from '../services/enrollmentService';
import type {
  Course,
  EnrollmentPayload,
  EnrollmentRecord,
  StudentSegment,
} from '../types/domain';

interface UseEnrollmentFormOptions {
  courses: Course[];
  initialCourseId?: string | null;
}

const DEFAULT_STUDENT_AGE = 15;

export function useEnrollmentForm({
  courses,
  initialCourseId,
}: UseEnrollmentFormOptions) {
  const initialCourse = useMemo(
    () => courses.find((c) => c.id === initialCourseId) || courses[0],
    [courses, initialCourseId],
  );

  const [step, setStep] = useState<1 | 2>(1);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    initialCourse?.id || '',
  );
  const [selectedCohortId, setSelectedCohortId] = useState<string>(
    initialCourse?.cohorts[0]?.id || '',
  );

  const [studentName, setStudentName] = useState('');
  const [studentAge, setStudentAge] = useState<string>(String(DEFAULT_STUDENT_AGE));
  const [segment, setSegment] = useState<StudentSegment>('estudiante');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [municipality, setMunicipality] = useState('Tenancingo');
  const [institutionName, setInstitutionName] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);

  const [errors, setErrors] = useState<FieldErrors<string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<EnrollmentRecord | null>(null);

  const selectedCourse = useMemo(
    () => courses.find((c) => c.id === selectedCourseId) || courses[0],
    [courses, selectedCourseId],
  );

  const selectedCohort = useMemo(
    () =>
      selectedCourse?.cohorts.find((h) => h.id === selectedCohortId) ||
      selectedCourse?.cohorts[0],
    [selectedCourse, selectedCohortId],
  );

  const parsedAge = Number.parseInt(studentAge, 10);
  const isMinor = Number.isFinite(parsedAge) && parsedAge > 0 && parsedAge < 18;

  const selectCourse = useCallback(
    (courseId: string) => {
      const match = courses.find((c) => c.id === courseId);
      setSelectedCourseId(courseId);
      setSelectedCohortId(match?.cohorts[0]?.id || '');
      setErrors((prev) => ({ ...prev, courseId: undefined, cohortId: undefined }));
    },
    [courses],
  );

  const selectCohort = useCallback((cohortId: string) => {
    setSelectedCohortId(cohortId);
    setErrors((prev) => ({ ...prev, cohortId: undefined }));
  }, []);

  const clearFieldError = useCallback((field: string) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  }, []);

  const goToStepTwo = useCallback(() => {
    const stepOneErrors = validateEnrollmentStepOne({
      courseId: selectedCourseId,
      cohortId: selectedCohortId,
    });
    if (Object.keys(stepOneErrors).length > 0) {
      setErrors(stepOneErrors);
      return false;
    }
    setErrors({});
    setStep(2);
    return true;
  }, [selectedCourseId, selectedCohortId]);

  const handleSubmit = useCallback(async () => {
    if (!selectedCourse || !selectedCohort) return;

    const payload: EnrollmentPayload = {
      courseId: selectedCourse.id,
      courseTitle: selectedCourse.title,
      cohortId: selectedCohort.id,
      cohortLabel: `${selectedCohort.label} (${selectedCohort.schedule})`,
      modality: selectedCohort.modality,
      studentName,
      studentAge: Number.isFinite(parsedAge) ? parsedAge : 0,
      segment,
      email,
      phone,
      municipality,
      institutionName: institutionName || undefined,
      guardianName: isMinor ? guardianName : undefined,
      guardianPhone: isMinor ? guardianPhone : undefined,
      notes: notes || undefined,
      acceptedPrivacy,
    };

    const validationErrors = validateEnrollmentStepTwo(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const result = await createEnrollment(payload);
    setIsSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }

    setConfirmation(result.data);
  }, [
    selectedCourse,
    selectedCohort,
    studentName,
    parsedAge,
    segment,
    email,
    phone,
    municipality,
    institutionName,
    isMinor,
    guardianName,
    guardianPhone,
    notes,
    acceptedPrivacy,
  ]);

  const resetForm = useCallback(() => {
    setConfirmation(null);
    setStep(1);
    setStudentName('');
    setEmail('');
    setPhone('');
    setInstitutionName('');
    setGuardianName('');
    setGuardianPhone('');
    setNotes('');
    setAcceptedPrivacy(false);
    setErrors({});
    setSubmitError(null);
  }, []);

  return {
    step,
    setStep,
    selectedCourse,
    selectedCohort,
    selectedCourseId,
    selectedCohortId,
    selectCourse,
    selectCohort,
    fields: {
      studentName,
      studentAge,
      segment,
      email,
      phone,
      municipality,
      institutionName,
      guardianName,
      guardianPhone,
      notes,
      acceptedPrivacy,
    },
    setters: {
      setStudentName: (v: string) => {
        setStudentName(v);
        clearFieldError('studentName');
      },
      setStudentAge: (v: string) => {
        setStudentAge(v);
        clearFieldError('studentAge');
      },
      setSegment: (v: StudentSegment) => setSegment(v),
      setEmail: (v: string) => {
        setEmail(v);
        clearFieldError('email');
      },
      setPhone: (v: string) => {
        setPhone(v);
        clearFieldError('phone');
      },
      setMunicipality: (v: string) => {
        setMunicipality(v);
        clearFieldError('municipality');
      },
      setInstitutionName,
      setGuardianName: (v: string) => {
        setGuardianName(v);
        clearFieldError('guardianName');
      },
      setGuardianPhone: (v: string) => {
        setGuardianPhone(v);
        clearFieldError('guardianPhone');
      },
      setNotes,
      setAcceptedPrivacy: (v: boolean) => {
        setAcceptedPrivacy(v);
        clearFieldError('acceptedPrivacy');
      },
    },
    isMinor,
    errors,
    submitError,
    isSubmitting,
    confirmation,
    goToStepTwo,
    handleSubmit,
    resetForm,
  };
}
