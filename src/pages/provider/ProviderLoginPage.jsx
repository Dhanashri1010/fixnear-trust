// ===================================================================
// FixNear Trust - Dedicated Service Provider Sign-in Portal (/provider/login)
// Split Midnight Navy Showcase + Warm Ivory Partner Card
// Strictly accepts Service Provider role accounts validated by backend
// ===================================================================

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';
import BrandLogo from '../../components/common/BrandLogo';
import {
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Eye,
  EyeOff,
  Globe,
  CheckCircle2
} from 'lucide-react';

export default function ProviderLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, role, signInWithEmail } = useAuth();
  const { showToast } = useToast();
  const { lang, changeLanguage, t, getErrorMessage } = useLanguage();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const searchParams = new URLSearchParams(location.search);
  const from = searchParams.get('redirect') || location.state?.from?.pathname || '/provider/dashboard';

  // If already logged in, send to their legitimate portal
  useEffect(() => {
    if (currentUser) {
      if (role === 'provider') {
        navigate(from, { replace: true });
      } else if (role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [currentUser, role, from, navigate]);

  const handleProviderLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setErrorMessage(t('common.errorGeneral', 'Please enter your registered partner email and password.'));
      return;
    }

    setSubmitting(true);
    setErrorMessage('');

    try {
      await signInWithEmail(email.trim().toLowerCase(), password, 'provider');
      showToast(t('common.successGeneral', 'Welcome to FixNear Partner Desk!'), 'success');
      navigate('/provider/dashboard', { replace: true });
    } catch (err) {
      console.error('Provider sign-in error:', err);
      const message = getErrorMessage(err, t('errors.INVALID_CREDENTIALS', 'Invalid email or password.'));
      setErrorMessage(message);
      showToast(message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 16px',
      backgroundColor: 'transparent'
    }}>
      <div className="fn-auth-split">

        {/* Left Panel: Midnight Navy Partner Showcase */}
        <div
          className="fn-auth-split-left"
          style={{
            background: 'linear-gradient(160deg, #0D2035 0%, #142D49 65%, #1D3E63 100%)',
            color: '#F7F3EA',
            padding: '40px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ marginBottom: '28px' }}>
              <BrandLogo to="/" size="md" variant="dark" showTagline />
            </div>

            <h2 style={{
              fontSize: 'clamp(24px, 3vw, 30px)',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.2,
              marginBottom: '14px'
            }}>
              {t('auth.partnerConfidence', 'Grow Your Home-Service Craft with FixNear')}
            </h2>

            <p style={{ fontSize: '13.5px', color: '#DCE6EF', lineHeight: 1.6, marginBottom: '26px' }}>
              {t('providerAuth.signInSubtitle', 'Access your active jobs, extra quotation submissions, ratings & weekly payouts.')}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13.5px', color: '#F7F3EA' }}>
              {[
                t('portal.provPoint1', 'Real-time local job requests & dispatch alerts'),
                t('portal.provPoint2', 'Skill certification & ID verification onboarding'),
                t('portal.provPoint3', 'Clear earnings tracker & fast payouts'),
                t('providerDashboard.commissionTitle', 'Fair Partner Commission Structure'),
              ].map((point, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle2 size={17} color="#D5A34D" style={{ flexShrink: 0 }} />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            marginTop: '32px',
            padding: '14px 16px',
            borderRadius: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(213, 163, 77, 0.3)',
            fontSize: '12px',
            color: '#DCE6EF'
          }}>
            {t('provider.partnerNetwork', 'FIXNEAR PARTNER NETWORK')}
          </div>
        </div>

        {/* Right Panel: Crisp White Form Card */}
        <div style={{ padding: '32px 28px', backgroundColor: '#FFFFFF' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '22px',
            paddingBottom: '14px',
            borderBottom: '1px solid var(--border-light)',
            flexWrap: 'wrap'
          }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '12.5px',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                textDecoration: 'none'
              }}
            >
              <ArrowLeft size={14} />
              <span>{t('portal.backToSelection', 'Portals')}</span>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Globe size={14} color="var(--navy-800)" />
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
                    padding: '3px 9px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '11px',
                    fontWeight: lang === item.code ? 700 : 500,
                    backgroundColor: lang === item.code ? 'var(--navy-800)' : 'var(--soft-blue)',
                    color: lang === item.code ? '#FFFFFF' : 'var(--navy-900)',
                    minHeight: '30px'
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '22px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              <span className="badge badge-yellow" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {t('roles.provider', 'Service Partner Portal')}
              </span>
            </div>

            <h1 style={{ fontSize: '23px', fontWeight: 800, color: 'var(--navy-900)', letterSpacing: '-0.02em', marginBottom: '4px' }}>
              {t('providerAuth.signInTitle', 'Partner Desk Sign-In')}
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {t('providerAuth.signInSubtitle', 'Access your active jobs, extra quotation submissions, ratings & weekly payouts.')}
            </p>
          </div>

          {errorMessage && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#FEF2F2',
              border: '1px solid #FECACA',
              borderRadius: 'var(--radius-sm)',
              padding: '12px 14px',
              marginBottom: '20px',
              color: '#991B1B',
              fontSize: '13.5px'
            }}>
              <AlertCircle size={18} color="#DC2626" style={{ flexShrink: 0 }} />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleProviderLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: 'var(--navy-900)', marginBottom: '6px' }}>
                {t('auth.email', 'Partner Registered Email')}
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('auth.emailPlaceholder', 'name@example.com')}
                  style={{
                    width: '100%',
                    height: '44px',
                    padding: '10px 12px 10px 38px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid var(--border-light)',
                    backgroundColor: '#FFFFFF',
                    fontSize: '14px',
                    outline: 'none',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: 700, color: 'var(--navy-900)' }}>
                  {t('auth.password', 'Account Password')}
                </label>
                <Link to="/reset-password" style={{ fontSize: '12px', color: '#8B601B', textDecoration: 'none', fontWeight: 700 }}>
                  {t('auth.forgotPassword', 'Forgot?')}
                </Link>
              </div>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: '100%',
                    height: '44px',
                    padding: '10px 38px 10px 38px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid var(--border-light)',
                    backgroundColor: '#FFFFFF',
                    fontSize: '14px',
                    outline: 'none',
                    color: 'var(--text-primary)'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn btn-gold"
              style={{
                width: '100%',
                height: '46px',
                padding: '12px',
                fontSize: '14.5px',
                fontWeight: 700,
                justifyContent: 'center',
                marginTop: '6px',
                borderRadius: 'var(--radius-sm)'
              }}
            >
              {submitting ? (
                <span>{t('common.processing', 'Verifying Partner Credentials...')}</span>
              ) : (
                <>
                  <span>{t('providerAuth.enterPartnerDesk', 'Sign In to Partner Desk')}</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div style={{ marginTop: '24px', paddingTop: '18px', borderTop: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', textAlign: 'center' }}>
            <div>
              <span style={{ color: 'var(--text-secondary)' }}>{t('providerAuth.notRegisteredPartner', 'New professional?')} </span>
              <Link to="/signup?role=provider" style={{ color: 'var(--navy-800)', fontWeight: 700, textDecoration: 'none' }}>
                {t('providerAuth.registerAsPartner', 'Join & Register as Service Partner →')}
              </Link>
            </div>

            <div>
              <span style={{ color: 'var(--text-muted)' }}>{t('providerAuth.customerLookingForService', 'Looking to book services as customer?')} </span>
              <Link to="/login" style={{ color: 'var(--navy-900)', fontWeight: 600, textDecoration: 'underline' }}>
                {t('providerAuth.customerSignInLink', 'Customer Sign In')}
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
