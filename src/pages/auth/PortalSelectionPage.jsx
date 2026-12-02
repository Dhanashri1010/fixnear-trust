// ===================================================================
// FixNear Trust - Login-First Welcome & Portal Selection Screen (/)
// Deep Midnight Navy Banner + Warm Ivory Portal Cards (Customer & Provider)
// Strict Role Separation: Admin portal stays independent on /admin/login
// ===================================================================

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Wrench,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  BadgeCheck,
  Globe
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import BrandLogo from '../../components/common/BrandLogo';

export default function PortalSelectionPage() {
  const { lang, changeLanguage, t } = useLanguage();
  const [heroImgErr, setHeroImgErr] = useState(false);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: 'transparent',
      paddingBottom: '56px'
    }}>
      {/* Deep Midnight Navy Top Hero Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #0D2035 0%, #142D49 62%, #1D3E63 100%)',
        color: '#F7F3EA',
        padding: '24px 16px 104px 16px',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '3px solid rgba(213, 163, 77, 0.45)'
      }}>
        {/* Subtle Architectural Home Background Accent */}
        {!heroImgErr && (
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
            alt=""
            aria-hidden="true"
            onError={() => setHeroImgErr(true)}
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              height: '100%',
              width: '55%',
              objectFit: 'cover',
              opacity: 0.18,
              maskImage: 'linear-gradient(to left, rgba(0,0,0,0.9), transparent)',
              WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.9), transparent)',
              pointerEvents: 'none'
            }}
          />
        )}

        <div className="container" style={{ maxWidth: '1000px', position: 'relative', zIndex: 2 }}>
          {/* Top Navigation Strip inside Banner */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px',
            marginBottom: '40px'
          }}>
            <BrandLogo to="/" size="md" variant="dark" showTagline />

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              padding: '6px 10px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(220, 230, 239, 0.2)'
            }}>
              <Globe size={14} color="#D5A34D" />
              <div style={{ display: 'flex', gap: '4px' }}>
                {[
                  { code: 'en', label: 'EN' },
                  { code: 'hi', label: 'हिन्दी' },
                  { code: 'mr', label: 'मराठी' },
                ].map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => changeLanguage(item.code)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '12px',
                      fontWeight: lang === item.code ? 700 : 500,
                      backgroundColor: lang === item.code ? '#D5A34D' : 'transparent',
                      color: lang === item.code ? '#0D2035' : '#DCE6EF',
                      border: 'none',
                      cursor: 'pointer',
                      minHeight: '30px'
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Banner Welcome Text */}
          <div style={{ maxWidth: '640px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '5px 12px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(213, 163, 77, 0.16)',
              border: '1px solid rgba(213, 163, 77, 0.45)',
              color: '#E2B86B',
              fontSize: '12px',
              fontWeight: 700,
              marginBottom: '14px'
            }}>
              <ShieldCheck size={14} />
              <span>{t('common.verifiedBadge', 'FixNear Trust Standard')}</span>
            </div>

            <h1 style={{
              fontSize: 'clamp(30px, 4.2vw, 44px)',
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '-0.03em',
              lineHeight: 1.14,
              marginBottom: '12px'
            }}>
              {t('auth.welcomeTitle', 'Welcome to FixNear Trust')}
            </h1>

            <p style={{
              fontSize: '15.5px',
              color: '#DCE6EF',
              lineHeight: 1.6,
              margin: 0
            }}>
              {t('portal.welcomeSub', 'Your trusted platform for home repair and maintenance services — with upfront pricing, verified specialists, and a 30-day warranty.')}
            </p>
          </div>
        </div>
      </div>

      {/* Overlapping Warm Ivory Portal Selection Cards */}
      <div className="container" style={{ maxWidth: '960px', marginTop: '-64px', position: 'relative', zIndex: 3 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))',
          gap: '24px',
          marginBottom: '28px'
        }}>

          {/* Portal 1: Customer */}
          <div
            className="card card-hover"
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 'var(--radius-xl)',
              padding: '30px 26px',
              border: '1.5px solid var(--border-light)',
              boxShadow: '0 16px 36px rgba(13, 32, 53, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '18px'
              }}>
                <div style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '16px',
                  backgroundColor: 'var(--gold-100)',
                  color: '#8B601B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--gold-200)'
                }}>
                  <User size={26} />
                </div>
                <span className="badge badge-forest" style={{ fontSize: '11px' }}>
                  {t('portal.customerBadge', 'Homeowners & Residents')}
                </span>
              </div>

              <h2 style={{ fontSize: '23px', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '8px' }}>
                {t('auth.customerChoice', 'Customer')}
              </h2>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '18px' }}>
                {t('portal.customerDesc', 'Book verified professionals for your home needs, compare transparent rates, and pay safely after inspection.')}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px', fontSize: '13px', color: 'var(--navy-900)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={15} color="#D5A34D" />
                  <span>{t('portal.custPoint1', 'Verified technicians & transparent rate cards')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={15} color="#D5A34D" />
                  <span>{t('portal.custPoint2', 'Live job tracking & online repair quote approval')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={15} color="#D5A34D" />
                  <span>{t('portal.custPoint3', '30-day workmanship guarantee & safe payments')}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link
                to="/login"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '12px 18px', fontSize: '14.5px', textDecoration: 'none' }}
              >
                <span>{t('auth.continueCustomer', 'Continue as Customer')}</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/signup?role=customer"
                className="btn btn-outline"
                style={{ width: '100%', justifyContent: 'center', padding: '10px 16px', fontSize: '13px', textDecoration: 'none' }}
              >
                <span>{t('portal.createCustomerAccount', 'Create Customer Account')}</span>
              </Link>
            </div>
          </div>

          {/* Portal 2: Service Provider */}
          <div
            className="card card-hover"
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 'var(--radius-xl)',
              padding: '30px 26px',
              border: '1.5px solid var(--border-light)',
              boxShadow: '0 16px 36px rgba(13, 32, 53, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '18px'
              }}>
                <div style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '16px',
                  backgroundColor: 'var(--soft-blue)',
                  color: 'var(--navy-800)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(20, 45, 73, 0.14)'
                }}>
                  <Wrench size={25} />
                </div>
                <span className="badge badge-yellow" style={{ fontSize: '11px' }}>
                  {t('portal.providerBadge', 'Technicians & Specialists')}
                </span>
              </div>

              <h2 style={{ fontSize: '23px', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '8px' }}>
                {t('providerDashboard.partnerDesk', 'Service Provider')}
              </h2>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '18px' }}>
                {t('portal.providerDesc', 'Join as a verified technician, receive local job requests, submit parts quotes, and grow your earnings.')}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px', fontSize: '13px', color: 'var(--navy-900)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={15} color="#142D49" />
                  <span>{t('portal.provPoint1', 'Real-time local job requests & dispatch alerts')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={15} color="#142D49" />
                  <span>{t('portal.provPoint2', 'Skill certification & ID verification onboarding')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={15} color="#142D49" />
                  <span>{t('portal.provPoint3', 'Clear earnings tracker & fast payouts')}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link
                to="/provider/login"
                className="btn btn-gold"
                style={{ width: '100%', justifyContent: 'center', padding: '12px 18px', fontSize: '14.5px', textDecoration: 'none' }}
              >
                <span>{t('auth.continueProvider', 'Continue as Provider')}</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/signup?role=provider"
                className="btn btn-outline"
                style={{ width: '100%', justifyContent: 'center', padding: '10px 16px', fontSize: '13px', textDecoration: 'none' }}
              >
                <span>{t('portal.registerAsPartner', 'Register as Service Provider')}</span>
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Trust Strip */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
          padding: '16px 22px',
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-light)',
          fontSize: '13px',
          color: 'var(--navy-900)',
          fontWeight: 600,
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BadgeCheck size={17} color="#D5A34D" />
            <span>{t('home.kycVerified', 'ID & Skill Verified')}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={17} color="#142D49" />
            <span>{t('home.upfrontRateCard', 'Upfront Rate Card')}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={17} color="#D5A34D" />
            <span>{t('home.warrantyBadgeHero', '30-Day Warranty')}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
