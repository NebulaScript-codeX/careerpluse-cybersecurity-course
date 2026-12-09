import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from '../../Landing/frontend/LandingPage.jsx';
import LoginPage from './features/auth/LoginPage.jsx';
import ProtectedRoute from './components/auth/ProtectedRoute.jsx';

const loadStudentDashboard = () => import('../../Dashboard/frontend/pages/StudentDashboard.jsx');
export const prefetchCourseDashboard = () => {
  loadStudentDashboard();
};

const EnrollmentPage = lazy(() => import('./features/enrollment/EnrollmentPage.jsx'));
const StudentDashboard = lazy(loadStudentDashboard);
const LearningMapPage = lazy(() => import('./features/portal/pages/LearningMapPage.jsx'));
const SyllabusPage = lazy(() => import('./features/portal/pages/SyllabusPage.jsx'));
const PortalLessonPage = lazy(() => import('./features/portal/pages/PortalLessonPage.jsx'));
const PracticeLabsPage = lazy(() => import('./features/portal/pages/PracticeLabsPage.jsx'));
const LabWorkspacePage = lazy(() => import('./features/portal/pages/LabWorkspacePage.jsx'));
const InvestigationsPage = lazy(() => import('./features/portal/pages/InvestigationsPage.jsx'));
const InvestigationWorkspacePage = lazy(() =>
  import('../../Investigation/frontend/pages/InvestigationWorkspacePage.jsx')
);
const InvestigationReportPage = lazy(() =>
  import('../../Investigation/frontend/pages/InvestigationReportPage.jsx')
);
const CtfArenaPage = lazy(() => import('../../CtfArena/frontend/pages/CtfArenaPage.jsx'));
const SecurityToolsPage = lazy(() => import('./features/portal/pages/SecurityToolsPage.jsx'));
const ProjectsPage = lazy(() => import('./features/portal/pages/ProjectsPage.jsx'));
const ProjectWorkspacePage = lazy(() =>
  import('../../Projects/frontend/pages/ProjectWorkspacePage.jsx')
);
const ProjectPortfolioPage = lazy(() =>
  import('../../Projects/frontend/pages/ProjectPortfolioPage.jsx')
);
const AchievementsPage = lazy(() => import('../../Achievements/frontend/pages/AchievementsPage.jsx'));
const LeaderboardPage = lazy(() => import('../../Leaderboard/frontend/pages/LeaderboardPage.jsx'));
const ProfilePage = lazy(() => import('../../Profile/frontend/pages/ProfilePage.jsx'));
const CareerKitPage = lazy(() => import('./features/portal/pages/CareerKitPage.jsx'));
const CourseCompletionPage = lazy(() => import('./features/portal/pages/CourseCompletionPage.jsx'));
const CourseHome = lazy(() => import('./features/course/pages/CourseHome.jsx'));
const ModulePage = lazy(() => import('./features/course/pages/ModulePage.jsx'));
const LessonPage = lazy(() => import('./features/course/pages/LessonPage.jsx'));

export default function AppRoutes() {
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
          Loading...
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/enrollment"
          element={
            <ProtectedRoute>
              <EnrollmentPage />
            </ProtectedRoute>
          }
        />

        {/* Student Learning Portal */}
        <Route path="/course" element={<ProtectedRoute requireEnrollment><StudentDashboard /></ProtectedRoute>} />
        <Route path="/course/map" element={<LearningMapPage />} />
        <Route path="/course/syllabus" element={<SyllabusPage />} />
        <Route path="/course/module/:moduleId/lesson/:lessonId" element={<PortalLessonPage />} />
        <Route path="/course/labs" element={<ProtectedRoute requireEnrollment><PracticeLabsPage /></ProtectedRoute>} />
        <Route path="/course/labs/:labId" element={<ProtectedRoute requireEnrollment><LabWorkspacePage /></ProtectedRoute>} />
        <Route path="/course/investigations" element={<ProtectedRoute requireEnrollment><InvestigationsPage /></ProtectedRoute>} />
        <Route path="/course/investigations/:caseId" element={<ProtectedRoute requireEnrollment><InvestigationWorkspacePage /></ProtectedRoute>} />
        <Route path="/course/investigations/:caseId/report" element={<ProtectedRoute requireEnrollment><InvestigationReportPage /></ProtectedRoute>} />
        <Route path="/course/ctf" element={<ProtectedRoute requireEnrollment><CtfArenaPage /></ProtectedRoute>} />
        <Route path="/course/tools" element={<ProtectedRoute requireEnrollment><SecurityToolsPage /></ProtectedRoute>} />
        <Route path="/course/projects" element={<ProtectedRoute requireEnrollment><ProjectsPage /></ProtectedRoute>} />
        <Route path="/course/projects/portfolio" element={<ProtectedRoute requireEnrollment><ProjectPortfolioPage /></ProtectedRoute>} />
        <Route path="/course/projects/:projectId" element={<ProtectedRoute requireEnrollment><ProjectWorkspacePage /></ProtectedRoute>} />
        <Route path="/course/achievements" element={<ProtectedRoute requireEnrollment><AchievementsPage /></ProtectedRoute>} />
        <Route path="/course/leaderboard" element={<ProtectedRoute requireEnrollment><LeaderboardPage /></ProtectedRoute>} />
        <Route path="/course/profile" element={<ProtectedRoute requireEnrollment><ProfilePage /></ProtectedRoute>} />
        <Route path="/course/career-kit" element={<ProtectedRoute requireEnrollment><CareerKitPage /></ProtectedRoute>} />
        <Route path="/course/complete" element={<ProtectedRoute requireEnrollment><CourseCompletionPage /></ProtectedRoute>} />

        {/* Legacy course routes */}
        <Route path="/courses/:courseId" element={<CourseHome />} />
        <Route path="/courses/:courseId/module/:moduleId" element={<ModulePage />} />
        <Route path="/courses/:courseId/module/:moduleId/lesson/:lessonId" element={<LessonPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
