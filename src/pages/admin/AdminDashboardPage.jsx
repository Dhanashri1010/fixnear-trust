import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { Shield } from 'lucide-react';

// Admin Sub-Components (12 Complete Real MongoDB Desks)
import AdminNavbar from '../../components/admin/AdminNavbar';
import AdminOverviewTab from '../../components/admin/AdminOverviewTab';
import AdminApprovalsDesk from '../../components/admin/AdminApprovalsDesk';
import AdminProvidersDesk from '../../components/admin/AdminProvidersDesk';
import AdminCustomersDesk from '../../components/admin/AdminCustomersDesk';
import AdminBookingsDesk from '../../components/admin/AdminBookingsDesk';
import AdminServicesDesk from '../../components/admin/AdminServicesDesk';
import AdminQuestionsDesk from '../../components/admin/AdminQuestionsDesk';
import AdminSettingsDesk from '../../components/admin/AdminSettingsDesk';
import AdminDisputesDesk from '../../components/admin/AdminDisputesDesk';
import AdminReviewsDesk from '../../components/admin/AdminReviewsDesk';
import AdminUsersDesk from '../../components/admin/AdminUsersDesk';
import AdminAuditLogDesk from '../../components/admin/AdminAuditLogDesk';

export default function AdminDashboardPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, role, logOut } = useAuth();
  const { t } = useLanguage();

  useEffect(() => {
    if (role && role !== 'admin') {
      navigate('/admin/login');
    }
  }, [role, navigate]);

  const pathname = location.pathname.replace(/\/$/, '');

  const renderActiveDesk = () => {
    switch (pathname) {
      case '/admin/approvals':
        return <AdminApprovalsDesk />;
      case '/admin/providers':
        return <AdminProvidersDesk />;
      case '/admin/customers':
        return <AdminCustomersDesk />;
      case '/admin/bookings':
        return <AdminBookingsDesk />;
      case '/admin/services':
        return <AdminServicesDesk />;
      case '/admin/questions':
        return <AdminQuestionsDesk />;
      case '/admin/settings':
        return <AdminSettingsDesk />;
      case '/admin/disputes':
        return <AdminDisputesDesk />;
      case '/admin/reviews':
        return <AdminReviewsDesk />;
      case '/admin/admins':
        return <AdminUsersDesk />;
      case '/admin/audit-logs':
        return <AdminAuditLogDesk />;
      case '/admin':
      case '/admin/dashboard':
      default:
        return <AdminOverviewTab />;
    }
  };

  return (
    <div className="fn-portal-shell">
      {/* Left Midnight Navy Administration Sidebar */}
      <AdminNavbar onLogout={async () => { await logOut('/'); }} />

      {/* Main Warm Ivory Administration Workspace */}
      <div className="fn-portal-main">
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

          {/* Top Midnight Navy Administration Command Header */}
          <div style={{
            background: 'linear-gradient(135deg, #0D2035 0%, #142D49 65%, #1D3E63 100%)',
            borderRadius: '18px',
            padding: '22px 26px',
            boxShadow: 'var(--shadow-md)',
            border: '1.5px solid rgba(213, 163, 77, 0.35)',
            marginBottom: '22px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            color: '#F7F3EA'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '23px', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                  {t('admin.deskTitle', 'Administration Dashboard')}
                </h1>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(213, 163, 77, 0.18)',
                  border: '1px solid rgba(213, 163, 77, 0.45)',
                  color: '#E2B86B',
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}>
                  <Shield size={12} />
                  {t('admin.centralOps')}
                </span>
              </div>
              <p style={{ fontSize: '13px', color: '#DCE6EF', marginTop: '5px', marginBottom: 0 }}>
                {t('admin.governanceTitle')}
              </p>
            </div>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 14px',
              borderRadius: '12px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(220, 230, 239, 0.2)',
              fontSize: '13px',
              fontWeight: 700,
              color: '#F7F3EA'
            }}>
              <Shield size={15} color="#D5A34D" />
              <span>{currentUser?.name || t('roles.admin', 'Administrator')}</span>
            </div>
          </div>

          {/* Dynamic Desk Workspace */}
          <div>
            {renderActiveDesk()}
          </div>

        </div>
      </div>
    </div>
  );
}
