import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer style={{
      background: 'linear-gradient(180deg, #142D49 0%, #0D2035 100%)',
      color: '#F7F3EA',
      borderTop: '3px solid rgba(213, 163, 77, 0.45)',
      padding: '56px 0 32px 0'
    }}>
      <div className="container">

        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '40px',
          marginBottom: '48px'
        }}>
          {/* Col 1: Brand */}
          <div>
            <div style={{ marginBottom: '14px' }}>
              <BrandLogo to="/" size="md" variant="dark" showTagline={false} />
            </div>
            <p style={{ fontSize: '13.5px', color: '#DCE6EF', lineHeight: 1.6, marginBottom: '16px' }}>
              {t('footer.tagline', 'Verified local home repairs and maintenance with upfront pricing, certified technicians, and a 30-day warranty.')}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span className="badge badge-sage" style={{ fontSize: '11px' }}>
                <CheckCircle2 size={12} />
                {t('common.warrantyBadge', '30-Day FixNear Warranty')}
              </span>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#E2B86B' }}>
              {t('footer.servicesCol', 'Popular Services')}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: '#DCE6EF' }}>
              <Link to="/services?category=ac-cooling">{t('categories.ac-cooling', 'Air Conditioner')}</Link>
              <Link to="/services?category=plumbing">{t('categories.plumbing', 'Plumbing Repairs')}</Link>
              <Link to="/services?category=electrical">{t('categories.electrical', 'Electrical Safety')}</Link>
              <Link to="/services?category=appliances">{t('categories.appliances', 'Home Appliances')}</Link>
              <Link to="/services">{t('catalog.title', 'Complete Catalog')}</Link>
            </div>
          </div>

          {/* Col 3: Support & Help */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#E2B86B' }}>
              {t('nav.help', 'Help & Support')}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: '#DCE6EF' }}>
              <Link to="/support">{t('support.title', 'Support Desk')}</Link>
              <Link to="/bookings">{t('nav.myBookings', 'My Bookings')}</Link>
              <Link to="/refund-policy">{t('footer.refundPolicy', 'Refund Policy')}</Link>
              <Link to="/terms">{t('footer.terms', 'Terms of Service')}</Link>
              <Link to="/privacy">{t('footer.privacy', 'Privacy Policy')}</Link>
            </div>
          </div>

          {/* Col 4: Trust Standard */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#E2B86B' }}>
              {t('home.howItWorks', 'How FixNear Works')}
            </h4>
            <p style={{ fontSize: '13px', color: '#DCE6EF', lineHeight: 1.6, marginBottom: '14px' }}>
              {t('home.heroDesc', 'Explore transparent service rates, certified local specialists, and a 30-day workmanship guarantee. Zero hidden callout fees.')}
            </p>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              backgroundColor: 'rgba(213, 163, 77, 0.16)',
              border: '1px solid rgba(213, 163, 77, 0.4)',
              borderRadius: 'var(--radius-sm)',
              fontSize: '11.5px',
              color: '#E2B86B',
              fontWeight: 600
            }}>
              <ShieldCheck size={14} color="#D5A34D" />
              <span>{t('common.verifiedTechnician', 'Background-Verified Specialist')}</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          paddingTop: '24px',
          borderTop: '1px solid rgba(220, 230, 239, 0.16)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '12.5px',
          color: '#B8C8D8'
        }}>
          <div>
            {t('footer.copyright', '© 2026 FixNear Trust. All rights reserved.')}
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <Link to="/terms" style={{ color: '#DCE6EF' }}>{t('footer.terms', 'Terms of Service')}</Link>
            <Link to="/privacy" style={{ color: '#DCE6EF' }}>{t('footer.privacy', 'Privacy Policy')}</Link>
            <Link to="/refund-policy" style={{ color: '#DCE6EF' }}>{t('footer.refundPolicy', 'Refund Policy')}</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
