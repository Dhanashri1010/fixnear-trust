import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  UserCheck,
  Users,
  UserX,
  CalendarCheck,
  ShieldAlert,
  Wrench,
  HelpCircle,
  Star,
  Settings,
  Shield,
  FileText,
  LogOut,
  Globe
} from 'lucide-react';
import { adminAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import BrandLogo from '../common/BrandLogo';

export default function AdminNavbar({ onLogout }) {
  const location = useLocation();
  const currentPath = location.pathname;
  const { lang, changeLanguage, t } = useLanguage();

  const [stats, setStats] = useState(null);

  useEffect(() => {
    let isMounted = true;
    adminAPI.getStats()
      .then((res) => {
        const payload = res.data || res;
        if (isMounted && payload?.success) {
          setStats(payload.stats);
        }
      })
      .catch((err) => {
        console.error('Failed to load navigation badges:', err);
      });
    return () => {
      isMounted = false;
    };
  }, [currentPath]);

  const pendingApprovalsCount = stats?.needsAction?.waitingApprovals?.length || stats?.kpis?.waitingApprovals || 0;
  const openDisputesCount = stats?.needsAction?.openComplaints?.length || stats?.kpis?.openComplaints || 0;
  const flaggedProvidersCount = stats?.needsAction?.flaggedProviders?.length || 0;

  const navItems = [
    {
      id: 'overview',
      label: t('admin.overview', 'Overview'),
      path: '/admin',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'approvals',
      label: t('admin.approvals', 'Approvals'),
      path: '/admin/approvals',
      icon: UserCheck,
      badge: pendingApprovalsCount > 0 ? pendingApprovalsCount : null,
    },
    {
      id: 'providers',
      label: t('admin.providers', 'Providers'),
      path: '/admin/providers',
      icon: Users,
      badge: flaggedProvidersCount > 0 ? flaggedProvidersCount : null,
      badgeDanger: true,
    },
    {
      id: 'customers',
      label: t('admin.customers', 'Customers'),
      path: '/admin/customers',
      icon: UserX,
      badge: null,
    },
    {
      id: 'bookings',
      label: t('admin.bookings', 'Bookings Ops'),
      path: '/admin/bookings',
      icon: CalendarCheck,
      badge: null,
    },
    {
      id: 'disputes',
      label: t('admin.disputes', 'Disputes'),
      path: '/admin/disputes',
      icon: ShieldAlert,
      badge: openDisputesCount > 0 ? openDisputesCount : null,
      badgeDanger: true,
    },
    {
      id: 'services',
      label: t('admin.services', 'Services & Pricing'),
      path: '/admin/services',
      icon: Wrench,
      badge: null,
    },
    {
      id: 'questions',
      label: t('admin.questions', 'Question Bank'),
      path: '/admin/questions',
      icon: HelpCircle,
      badge: null,
    },
    {
      id: 'reviews',
      label: t('admin.reviews', 'Reviews'),
      path: '/admin/reviews',
      icon: Star,
      badge: null,
    },
    {
      id: 'admins',
      label: t('admin.users', 'Admin Users'),
      path: '/admin/admins',
      icon: Shield,
      badge: null,
    },
    {
      id: 'audit-logs',
      label: t('admin.auditLog', 'Audit Trail'),
      path: '/admin/audit-logs',
      icon: FileText,
      badge: null,
    },
    {
      id: 'settings',
      label: t('admin.settings', 'Settings'),
      path: '/admin/settings',
      icon: Settings,
      badge: null,
    },
  ];

  return (
    <aside className="fn-portal-sidebar" aria-label="Admin console navigation">
      <div>
        {/* Brand Logo + Admin Console Tag */}
        <div style={{ marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid rgba(220, 230, 239, 0.14)' }}>
          <BrandLogo to="/admin" size="sm" variant="dark" showTagline={false} />
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#E2B86B', marginTop: '8px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            {t('admin.centralOps', 'Admin Console')}
          </div>
        </div>

        {/* 12 Admin Desks Vertical Nav */}
        <nav className="fn-portal-nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.path === '/admin'
              ? (currentPath === '/admin' || currentPath === '/admin/')
              : currentPath.startsWith(item.path);

            return (
              <Link
                key={item.id}
                to={item.path}
                className={`fn-portal-nav-btn ${isActive ? 'active' : ''}`}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                  <Icon size={16} style={{ flexShrink: 0 }} />
                  <span>{item.label}</span>
                </span>

                {item.badge !== null && item.badge !== undefined && (
                  <span style={{
                    fontSize: '10.5px',
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: '9999px',
                    backgroundColor: isActive ? '#0D2035' : (item.badgeDanger ? '#DC2626' : 'rgba(213, 163, 77, 0.22)'),
                    color: isActive ? '#F7F3EA' : (item.badgeDanger ? '#FFFFFF' : '#E2B86B'),
                    lineHeight: '1.2'
                  }}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Language & Logout */}
      <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid rgba(220, 230, 239, 0.14)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', backgroundColor: 'rgba(255, 255, 255, 0.08)', padding: '6px 10px', borderRadius: '10px' }}>
          <Globe size={14} color="#D5A34D" />
          <select
            className="fn-nav-lang-select"
            value={lang}
            onChange={(e) => changeLanguage(e.target.value)}
            style={{ flex: 1 }}
            aria-label="Select Language"
          >
            <option value="en" style={{ color: '#0D2035', backgroundColor: '#FFFFFF' }}>EN</option>
            <option value="hi" style={{ color: '#0D2035', backgroundColor: '#FFFFFF' }}>HI (हिंदी)</option>
            <option value="mr" style={{ color: '#0D2035', backgroundColor: '#FFFFFF' }}>MR (मराठी)</option>
          </select>
        </div>

        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            className="fn-portal-nav-btn"
            style={{ color: '#FCA5A5', backgroundColor: 'rgba(220, 38, 38, 0.14)', border: '1px solid rgba(252, 165, 165, 0.25)' }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <LogOut size={16} />
              <span>{t('admin.signOut', 'Sign Out')}</span>
            </span>
          </button>
        )}
      </div>
    </aside>
  );
}
