import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { AuthPage } from './pages/auth/AuthPage';
import { VerifyEmailPage } from './pages/auth/VerifyEmailPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ResourcesPage } from './pages/resources/ResourcesPage';
import { BookingsPage } from './pages/bookings/BookingsPage';
import { AdminPage } from './pages/admin/AdminPage';
import { HomePage } from './pages/public/HomePage';
import { CoursesPage } from './pages/courses/CoursesPage';
import { CoursePlayerPage } from './pages/courses/CoursePlayerPage';
import { CreateCourseModal } from './components/courses/CreateCourseModal';
import { ExplorePage } from './pages/public/ExplorePage';
import ContactPage from './pages/public/ContactUsPage';
import CookiePolicyPage from './pages/public/CookiePolicyPage';
import PrivacyPolicyPage from './pages/public/PrivacyPolicyPage';
import TermsOfServicePage from './pages/public/TermsOfServicePage';
import AboutUsPage from './pages/public/AboutUsPage';
import ExamTipsPage from './pages/public/ExamTipsPage';

const CoursesRouteView = () => {
  const [builderOpen, setBuilderOpen] = useState(false);
  return (
    <>
      <CoursesPage onOpenCreate={() => setBuilderOpen(true)} />
      <CreateCourseModal isOpen={builderOpen} onClose={() => setBuilderOpen(false)} />
    </>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route  path='/contact' element={<ContactPage />}/>
        <Route path='/cookie-policy' element={<CookiePolicyPage />} />
        <Route path='/privacy-policy' element={<PrivacyPolicyPage />} />
        <Route path='/terms-of-service' element={<TermsOfServicePage />} />
        <Route path='/about-us' element={<AboutUsPage />} />
        <Route path='/exam-tips'  element={<ExamTipsPage />}/>
        <Route path="/login" element={<AuthPage initialMode="login" />} />
        <Route path="/register" element={<AuthPage initialMode="register" />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<ResourcesPage />} />
            <Route path="courses" element={<CoursesRouteView />} />
            <Route path="courses/:id" element={<CoursePlayerPage />} />
            <Route path="bookings" element={<BookingsPage />} />

            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="admin" element={<AdminPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;