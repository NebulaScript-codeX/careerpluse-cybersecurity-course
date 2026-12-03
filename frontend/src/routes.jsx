import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './features/landing/LandingPage.jsx';
import CourseHome from './features/course/pages/CourseHome.jsx';
import ModulePage from './features/course/pages/ModulePage.jsx';
import LessonPage from './features/course/pages/LessonPage.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/course" element={<CourseHome />} />
      <Route path="/courses/:courseId" element={<CourseHome />} />
      <Route path="/courses/:courseId/module/:moduleId" element={<ModulePage />} />
      <Route
        path="/courses/:courseId/module/:moduleId/lesson/:lessonId"
        element={<LessonPage />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
