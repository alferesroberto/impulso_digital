import { useCallback, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { MobileBottomBar } from './components/layout/MobileBottomBar';
import { CoursesSection } from './components/sections/CoursesSection';
import { EnrollmentSection } from './components/sections/EnrollmentSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { FaqSection } from './components/sections/FaqSection';
import { HeroSection } from './components/sections/HeroSection';
import { MethodologySection } from './components/sections/MethodologySection';
import { ProjectsVideoSection } from './components/sections/ProjectsVideoSection';
import { SchoolsSection } from './components/sections/SchoolsSection';
import { INITIAL_COURSES } from './data/courses';

export function App() {
  const [courseSelection, setCourseSelection] = useState<{
    id: string | null;
    rev: number;
  }>({ id: null, rev: 0 });

  const scrollToEnrollment = useCallback(() => {
    const target = document.getElementById('inscripciones');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectCourseForEnrollment = useCallback(
    (courseId: string) => {
      setCourseSelection((prev) => ({ id: courseId, rev: prev.rev + 1 }));
      requestAnimationFrame(scrollToEnrollment);
    },
    [scrollToEnrollment],
  );

  return (
    <div className="app-shell">
      <Header onEnrollClick={scrollToEnrollment} />

      <main id="contenido-principal">
        <HeroSection onEnrollClick={scrollToEnrollment} />
        <CoursesSection
          courses={INITIAL_COURSES}
          onSelectForEnrollment={handleSelectCourseForEnrollment}
        />
        <ProjectsVideoSection />
        <MethodologySection />
        <ExperienceSection />
        <SchoolsSection />
        <EnrollmentSection
          key={courseSelection.rev}
          courses={INITIAL_COURSES}
          initialCourseId={courseSelection.id}
        />
        <FaqSection />
      </main>

      <Footer />
      <MobileBottomBar onEnrollClick={scrollToEnrollment} />
    </div>
  );
}

export default App;
