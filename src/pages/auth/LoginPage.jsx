// ===================================================================
// FixNear Trust - Customer Sign-In Portal (/login)
// Split Midnight Navy Showcase + Warm Ivory Auth Card
// Strictly accepts Customer role accounts validated by backend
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

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, role, signInWithEmail } = useAuth();
  const { showToast } = useToast();
  const { lang, changeLanguage, t, getErrorMessage } = useLanguage();

  const searchParams = new URLSearchParams(location.search);
  const redirectParam = searchParams.get('redirect');
  const from = redirectParam || location.state?.from?.pathname || null;

  // Preserve compatibility if ?role=provider is visited directly -> forward to /provider/login
  useEffect(() => {
    if (searchParams.get('role') === 'provider') {
      navigate('/provider/login', { replace: true });
    }
  }, [location.search, navigate]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Handle already-authenticated user navigating to login page
  useEffect(() => {
    if (currentUser) {
      if (role === 'admin') {
        navigate('/admin', { replace: true });
      } else if (role === 'provider') {
        navigate('/provider/dashboard', { replace: true });
      } else if (from) {
        navigate(from, { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [currentUser, role, from, navigate]);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setErrorMessage(t('common.errorGeneral', 'Please enter both your email address and password.'));
      return;
    }

    setSubmitting(true);
    setErrorMessage('');

    try {
      await signInWithEmail(email.trim().toLowerCase(), password, 'customer');
      showToast(t('common.successGeneral', 'Welcome back! Successfully logged in.'), 'success');
      navigate(from || '/', { replace: true });
    } catch (err) {
      console.error(err);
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

        {/* Left Panel: Midnight Navy Confidence Showcase */}
        <div
          className="fn-auth-split-left"
          style={{
            background: 'linear-gradient(160deg, #0D2035 0%, #142D49 65%, #1D3E63 100%)',
            color: '#F7F3EA',
            padding: '40px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ position: 'relative', zIndex: 2 }}>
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
              {t('auth.bookConfidence', 'Book Home Services with Confidence')}
            </h2>

            <p style={{ fontSize: '13.5px', color: '#DCE6EF', lineHeight: 1.6, marginBottom: '26px' }}>
              {t('portal.customerDesc', 'Verified local specialists, transparent fixed rates, and a 30-day service warranty.')}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13.5px', color: '#F7F3EA' }}>
              {[
                t('home.verifiedPros', 'Verified Technicians'),
                t('auth.securePayments', 'Safe & Protected Payments'),
                t('auth.liveTracking', 'Real-Time Job Tracking'),
                t('home.workmanshipWarranty', '30-Day Service Warranty'),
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
            color: '#DCE6EF',
            position: 'relative',
            zIndex: 2
          }}>
            {t('home.satisfactionGuarantee', '✓ 100% Satisfaction or Free Re-visit')}
          </div>
        </div>

        {/* Right Panel: Crisp White Form Card */}
        <div style={{ padding: '32px 28px', backgroundColor: '#FFFFFF' }}>
          {/* Top bar: Portal Back + Language Selector */}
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
            <div style={{ display: 'inline-flex', marginBottom: '8px' }}>
              <span className="badge badge-forest" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {t('roles.customer', 'Customer Portal')}
              </span>
            </div>
            <h1 style={{ fontSize: '23px', fontWeight: 800, color: 'var(--navy-900)', letterSpacing: '-0.02em' }}>
              {t('auth.customerLoginTitle', 'Customer Sign In')}
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
              {t('auth.customerLoginSubtitle', 'Sign in to book home repairs and track your service orders')}
            </p>
          </div>

          {errorMessage && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#FEE2E2',
              border: '1px solid #FECACA',
              color: '#B91C1C',
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '18px',
              fontSize: '13px'
            }}>
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleEmailLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: 'var(--navy-900)', marginBottom: '5px' }}>
                {t('auth.emailLabel', 'Email Address')}
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={17} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
                <input
                  type="email"
                  placeholder={t('auth.emailPlaceholder', 'name@example.com')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    height: '44px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid var(--border-light)',
                    paddingLeft: '38px',
                    paddingRight: '12px',
                    fontSize: '14px',
                    outline: 'none',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                <label style={{ fontSize: '13px', fontWeight: 700, color: 'var(--navy-900)' }}>
                  {t('auth.passwordLabel', 'Password')}
                </label>
                <Link to="/reset-password" style={{ fontSize: '12px', color: '#8B601B', textDecoration: 'none', fontWeight: 700 }}>
                  {t('auth.forgotPasswordLink', 'Forgot password?')}
                </Link>
              </div>
              <div style={{ position: 'relative' }}>
                <Lock size={17} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    height: '44px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1.5px solid var(--border-light)',
                    paddingLeft: '38px',
                    paddingRight: '38px',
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
                    top: '12px',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer'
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
                fontSize: '15px',
                justifyContent: 'center',
                marginTop: '6px'
              }}
            >
              <span>{submitting ? t('common.loading', 'Signing in...') : t('nav.login', 'Sign In')}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          {/* Sign up prompt */}
          <div style={{ textAlign: 'center', marginTop: '18px', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
            {t('auth.noAccount', "Don't have an account?")}{' '}
            <Link
              to="/signup?role=customer"
              style={{ color: 'var(--navy-800)', fontWeight: 700, textDecoration: 'underline' }}
            >
              {t('nav.signup', 'Sign Up')}
            </Link>
          </div>

          {/* Service Provider Gateway Link */}
          <div style={{
            marginTop: '20px',
            paddingTop: '16px',
            borderTop: '1px solid var(--border-light)',
            textAlign: 'center',
            fontSize: '12.5px',
            color: 'var(--text-secondary)'
          }}>
            <span>{t('auth.areYouProvider', 'Are you a technician or service partner?')}{' '}</span>
            <Link to="/provider/login" style={{ color: 'var(--navy-800)', fontWeight: 700, textDecoration: 'none' }}>
              {t('auth.servicePartnerPortalLink', 'Partner Desk Sign In')}
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
