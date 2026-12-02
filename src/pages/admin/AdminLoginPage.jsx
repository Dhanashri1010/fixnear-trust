// ===================================================================
// FixNear Trust - Dedicated Admin Sign-in Portal (/admin/login)
// Isolated administrative authentication (accepts admin role only)
// ===================================================================

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';
import { Shield, Lock, Mail, ArrowRight, AlertCircle, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import BrandLogo from '../../components/common/BrandLogo';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { currentUser, role, signInWithEmail } = useAuth();
  const { showToast } = useToast();
  const { t, getErrorMessage } = useLanguage();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Redirect authenticated sessions cleanly
  useEffect(() => {
    if (currentUser) {
      if (role === 'admin') {
        navigate('/admin', { replace: true });
      } else if (role === 'provider') {
        navigate('/provider/dashboard', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [currentUser, role, navigate]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setErrorMessage(t('common.errorGeneral', 'Please enter administrative email and password.'));
      return;
    }

    setSubmitting(true);
    setErrorMessage('');

    try {
      await signInWithEmail(email.trim().toLowerCase(), password, 'admin');
      showToast(t('admin.sessionVerified', 'Admin session verified. Access granted.'), 'success');
      navigate('/admin', { replace: true });
    } catch (err) {
      console.error(err);
      const msg = getErrorMessage(err, t('admin.invalidCredentials', 'Invalid administrator credentials.'));
      setErrorMessage(msg);
      showToast(msg, 'error');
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
      padding: '40px 16px',
      background: 'linear-gradient(160deg, #0D2035 0%, #142D49 100%)'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '450px',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-xl, 24px)',
        overflow: 'hidden',
        border: '1.5px solid rgba(213, 163, 77, 0.45)',
        boxShadow: '0 24px 60px rgba(8, 21, 35, 0.45)'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #0D2035 0%, #1D3E63 100%)',
          padding: '28px 28px 24px 28px',
          textAlign: 'center',
          borderBottom: '2px solid rgba(213, 163, 77, 0.4)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <BrandLogo to="/" size="md" variant="dark" showTagline={false} centered />
          </div>
          <div style={{ display: 'inline-flex', marginBottom: '8px' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(213, 163, 77, 0.16)',
              border: '1px solid rgba(213, 163, 77, 0.45)',
              color: '#E2B86B',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.04em',
              textTransform: 'uppercase'
            }}>
              <Shield size={12} />
              {t('admin.centralOps', 'Central Operations')}
            </span>
          </div>
          <h1 style={{ fontSize: '21px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em', margin: 0 }}>
            {t('admin.brandTitle', 'FixNear Administrator')}
          </h1>
          <p style={{ fontSize: '13px', color: '#DCE6EF', marginTop: '4px', marginBottom: 0 }}>
            {t('admin.staffSignIn', 'Central Operations & Support Desk')}
          </p>
        </div>
        <div style={{ padding: '28px 30px 32px 30px' }}>

        {errorMessage && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: '#FEE2E2',
            border: '1px solid #FECACA',
            color: '#B91C1C',
            padding: '12px 14px',
            borderRadius: 'var(--radius-sm, 10px)',
            marginBottom: '20px',
            fontSize: '13.5px'
          }}>
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleAdminLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary, #718078)', marginBottom: '6px' }}>
              {t('admin.emailLabel', 'Administrator Email')}
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} color="var(--text-muted, #8E9B94)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
              <input
                type="email"
                autoComplete="username"
                placeholder={t('auth.emailPlaceholder', 'name@example.com')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  height: '46px',
                  borderRadius: 'var(--radius-sm, 10px)',
                  border: '1.5px solid var(--border-light, #E6EBE7)',
                  backgroundColor: '#FFFFFF',
                  paddingLeft: '40px',
                  paddingRight: '12px',
                  fontSize: '14px',
                  color: 'var(--text-primary, #202B24)',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary, #718078)', marginBottom: '6px' }}>
              {t('admin.passwordLabel', 'Password')}
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} color="var(--text-muted, #8E9B94)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  height: '46px',
                  borderRadius: 'var(--radius-sm, 10px)',
                  border: '1.5px solid var(--border-light, #E6EBE7)',
                  backgroundColor: '#FFFFFF',
                  paddingLeft: '40px',
                  paddingRight: '42px',
                  fontSize: '14px',
                  color: 'var(--text-primary, #202B24)',
                  outline: 'none'
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={t('auth.togglePassword', 'Toggle password visibility')}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px',
                  color: 'var(--text-muted, #8E9B94)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-gold"
            style={{
              width: '100%',
              height: '48px',
              fontSize: '15px',
              fontWeight: 700,
              justifyContent: 'center',
              marginTop: '8px'
            }}
          >
            <span>{submitting ? t('common.loading', 'Verifying...') : t('nav.login', 'Log In')}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '12px', color: 'var(--text-muted, #8E9B94)' }}>
          {t('admin.securityNotice', 'Restricted staff portal. All sign-in attempts are securely recorded.')}
        </div>

        <div style={{
          marginTop: '20px',
          paddingTop: '16px',
          borderTop: '1px solid var(--border-light, #E6EBE7)',
          textAlign: 'center'
        }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--navy-800, #142D49)',
              textDecoration: 'none'
            }}
          >
            <ArrowLeft size={14} />
            <span>{t('portal.returnToSelection', 'Return to Portal Selection')}</span>
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
}
