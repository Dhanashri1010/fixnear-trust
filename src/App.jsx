// ===================================================================
// FixNear Trust - Main Application Entrypoint
// React Router DOM v6 + Lazy Code Splitting per Portal
// ===================================================================

import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { LanguageProvider } from './context/LanguageContext';
import { t } from './i18n/translations';

// Common Components (Eager loaded for immediate structure)
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import AnimatedBackground from './components/common/AnimatedBackground';
import UserActionModal from './components/common/UserActionModal';
import BookingDrawerModal from './components/customer/BookingDrawerModal';
import ProtectedRoute from './components/common/ProtectedRoute';

// Loading Fallback Component
const PageLoadingFallback = () => (
  <div style={{
    minHeight: '60vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    color: 'var(--forest-800)'
  }}>
    <div className="spinner" />
    <span style={{ fontSize: '14px', fontWeight: 600 }}>{t('common.loading', 'Loading...')}</span>
  </div>
);

// Customer Portal Pages (Lazy loaded)
const HomePage = lazy(() => import('./pages/customer/HomePage'));
const CatalogPage = lazy(() => import('./pages/customer/CatalogPage'));
const SearchPage = lazy(() => import('./pages/customer/SearchPage'));
const TechnicianProfilePageWrapper = lazy(() => import('./pages/customer/TechnicianProfilePageWrapper'));
const BookingPage = lazy(() => import('./pages/customer/BookingPage'));
const TrackingPage = lazy(() => import('./pages/customer/TrackingPage'));
const QuotationPage = lazy(() => import('./pages/customer/QuotationPage'));
const InvoicePage = lazy(() => import('./pages/customer/InvoicePage'));
const MyBookingsPage = lazy(() => import('./pages/customer/MyBookingsPage'));
const SupportPage = lazy(() => import('./pages/customer/SupportPage'));
const TermsPage = lazy(() => import('./pages/customer/TermsPage'));
const PrivacyPage = lazy(() => import('./pages/customer/PrivacyPage'));
const RefundPolicyPage = lazy(() => import('./pages/customer/RefundPolicyPage'));

// Auth Pages (Lazy loaded)
const PortalSelectionPage = lazy(() => import('./pages/auth/PortalSelectionPage'));
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const SignUpPage = lazy(() => import('./pages/auth/SignUpPage'));
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'));
const ChangePasswordPage = lazy(() => import('./pages/auth/ChangePasswordPage'));

// Provider Portal Pages (Lazy loaded)
const ProviderLoginPage = lazy(() => import('./pages/provider/ProviderLoginPage'));
const ProviderDashboardPage = lazy(() => import('./pages/provider/ProviderDashboardPage'));
const ProviderRegisterPage = lazy(() => import('./pages/provider/ProviderRegisterPage'));
const ProviderSkillTestPage = lazy(() => import('./pages/provider/ProviderSkillTestPage'));

// Admin Portal Pages (Lazy loaded)
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));

// Fallback Page
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Login-First Root Gateway (/)
function RootEntry() {
  const { currentUser, role, loading } = useAuth();
  if (loading) return <PageLoadingFallback />;
  if (!currentUser) return <PortalSelectionPage />;
  if (role === 'admin') return <Navigate to="/admin" replace />;
  if (role === 'provider') return <Navigate to="/provider/dashboard" replace />;
  return <HomePage />;
}

function AppLayout() {
  const location = useLocation();
  const { currentUser, role } = useAuth();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingModalService, setBookingModalService] = useState(null);
  const [activeUserAction, setActiveUserAction] = useState(null);

  const isAdminLogin = location.pathname === '/admin/login';
  const isProviderLogin = location.pathname === '/provider/login';
  const isGuestRoot = !currentUser && location.pathname === '/';
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/reset-password' || isAdminLogin || isProviderLogin || isGuestRoot;
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isProviderDashboard = location.pathname === '/provider' || location.pathname === '/provider/dashboard';
  const isDashboard = isAdminRoute || location.pathname.startsWith('/provider');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-canvas)', backgroundColor: 'var(--bg-warm)', position: 'relative' }}>
      
      {/* Subtle architectural & home-service animated canvas behind all content */}
      <AnimatedBackground intensity={isDashboard ? 'subtle' : 'normal'} />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Role-Isolated Top Navigation - hidden on portal selection, auth screens, Admin Console, and Partner Sidebar Dashboard */}
        {!isAuthPage && !isAdminRoute && !isProviderDashboard && <Navbar />}

        {/* Main View Router with Suspense */}
        <main style={{ flex: 1, paddingBottom: (isAuthPage || isAdminRoute || isProviderDashboard) ? '0px' : '80px' }}>
        <Suspense fallback={<PageLoadingFallback />}>
          <Routes>
            {/* Root Entry & Customer Protected Routes */}
            <Route path="/" element={<RootEntry />} />
            <Route path="/services" element={<ProtectedRoute allowedRoles={['customer']}><CatalogPage /></ProtectedRoute>} />
            <Route path="/catalog" element={<Navigate to="/services" replace />} />
            <Route path="/search" element={<ProtectedRoute allowedRoles={['customer']}><SearchPage /></ProtectedRoute>} />
            <Route path="/technician/:id" element={<ProtectedRoute allowedRoles={['customer']}><TechnicianProfilePageWrapper /></ProtectedRoute>} />
            <Route path="/book" element={<ProtectedRoute allowedRoles={['customer']}><BookingPage /></ProtectedRoute>} />
            <Route path="/track" element={<ProtectedRoute allowedRoles={['customer']}><TrackingPage /></ProtectedRoute>} />
            <Route path="/track/:id" element={<ProtectedRoute allowedRoles={['customer']}><TrackingPage /></ProtectedRoute>} />
            <Route path="/quote" element={<ProtectedRoute allowedRoles={['customer']}><QuotationPage /></ProtectedRoute>} />
            <Route path="/quote/:id" element={<ProtectedRoute allowedRoles={['customer']}><QuotationPage /></ProtectedRoute>} />
            <Route path="/invoice" element={<ProtectedRoute allowedRoles={['customer']}><InvoicePage /></ProtectedRoute>} />
            <Route path="/invoice/:id" element={<ProtectedRoute allowedRoles={['customer']}><InvoicePage /></ProtectedRoute>} />
            <Route path="/bookings" element={<ProtectedRoute allowedRoles={['customer']}><MyBookingsPage /></ProtectedRoute>} />
            <Route path="/my-bookings" element={<ProtectedRoute allowedRoles={['customer']}><MyBookingsPage /></ProtectedRoute>} />
            <Route path="/support" element={<ProtectedRoute allowedRoles={['customer']}><SupportPage /></ProtectedRoute>} />
            
            {/* Legal and Policy Routes */}
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/refund-policy" element={<RefundPolicyPage />} />

            {/* Authentication Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route 
              path="/change-password" 
              element={
                <ProtectedRoute allowedRoles={['customer', 'provider', 'admin']}>
                  <ChangePasswordPage />
                </ProtectedRoute>
              } 
            />

            {/* Service Provider Portal Routes */}
            <Route path="/provider/login" element={<ProviderLoginPage />} />
            <Route path="/provider/register" element={<ProtectedRoute allowedRoles={['provider']}><ProviderRegisterPage /></ProtectedRoute>} />
            <Route path="/provider/test" element={<ProtectedRoute allowedRoles={['provider']}><ProviderSkillTestPage /></ProtectedRoute>} />
            <Route path="/provider/test/:categoryId" element={<ProtectedRoute allowedRoles={['provider']}><ProviderSkillTestPage /></ProtectedRoute>} />
            <Route 
              path="/provider" 
              element={
                <ProtectedRoute allowedRoles={['provider']}>
                  <ProviderDashboardPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/provider/dashboard" 
              element={
                <ProtectedRoute allowedRoles={['provider']}>
                  <ProviderDashboardPage />
                </ProtectedRoute>
              } 
            />

            {/* Admin Portal Routes (Guarded for Admin) */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboardPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/*" 
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboardPage />
                </ProtectedRoute>
              } 
            />

            {/* 404 Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
        </main>

        {/* Public Customer Footer (hidden on standalone auth screens) */}
        {!isAuthPage && !isDashboard && <Footer />}
      </div>

      {/* Interactive Booking Drawer / Modal (Customer-only) */}
      {currentUser && role === 'customer' && (
        <BookingDrawerModal 
          isOpen={isBookingModalOpen}
          service={bookingModalService}
          onClose={() => setIsBookingModalOpen(false)}
        />
      )}

      {/* Account Menu Views Modal */}
      <UserActionModal 
        activeAction={activeUserAction}
        onClose={() => setActiveUserAction(null)}
      />

    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ToastProvider>
          <AuthProvider>
            <AppLayout />
          </AuthProvider>
        </ToastProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
