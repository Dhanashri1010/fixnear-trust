import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  User, 
  Bell, 
  Settings, 
  LogOut, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Download,
  Trash2,
  AlertTriangle,
  Lock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { notificationsAPI, authAPI, getSocket } from '../../services/api';
import InitialsAvatar from './InitialsAvatar';
import BrandLogo from './BrandLogo';

export default function UserActionModal({ activeAction, onClose }) {
  const navigate = useNavigate();
  const { currentUser, userProfile, logOut } = useAuth();
  const { lang: currentLang, changeLanguage, t, getErrorMessage, formatDate, formatTime } = useLanguage();

  const [currentModalAction, setCurrentModalAction] = useState(activeAction);
  const [notifications, setNotifications] = useState([]);
  const [loadingNotifs, setLoadingNotifs] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [deleteSuccess, setDeleteSuccess] = useState(false);

  const handleClose = useCallback(() => {
    setCurrentModalAction(null);
    setDeleteError('');
    setDeletePassword('');
    setDeleteSuccess(false);
    if (onClose) onClose();
  }, [onClose]);

  useEffect(() => {
    setCurrentModalAction(activeAction);
    setDeleteError('');
    setDeletePassword('');
    setDeleteSuccess(false);
  }, [activeAction]);

  useEffect(() => {
    const handleCustomOpen = (e) => {
      if (e.detail) {
        setDeleteError('');
        setDeletePassword('');
        setDeleteSuccess(false);
        setCurrentModalAction(e.detail);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && currentModalAction) {
        handleClose();
      }
    };
    window.addEventListener('open-user-modal', handleCustomOpen);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('open-user-modal', handleCustomOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentModalAction, handleClose]);

  // Prevent background page scroll while modal is open
  useEffect(() => {
    if (!currentModalAction) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [currentModalAction]);

  const actionNormalized = (currentModalAction || '').toLowerCase();
  const isProfile = actionNormalized.includes('profile');
  const isNotif = actionNormalized.includes('notif');
  const isSettings = actionNormalized.includes('setting') && !isProfile;
  const isDownload = actionNormalized.includes('download') || actionNormalized.includes('data');
  const isDelete = actionNormalized.includes('delete');
  const isSignOut = actionNormalized.includes('sign');
  const isDefault = Boolean(currentModalAction) && !isProfile && !isNotif && !isSettings && !isDownload && !isDelete && !isSignOut;

  useEffect(() => {
    if (!currentModalAction || !isNotif || !currentUser) return undefined;
    let isMounted = true;
    setLoadingNotifs(true);
    notificationsAPI.getNotifications()
      .then((res) => {
        if (isMounted && res.success && res.notifications) {
          setNotifications(res.notifications);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setLoadingNotifs(false);
      });

    let socket = null;
    const handleNewNotif = (notif) => {
      setNotifications((prev) => [notif, ...prev]);
    };
    try {
      socket = getSocket();
      socket?.on('notification', handleNewNotif);
    } catch {
      // Ignore socket error if uninitialized
    }
    return () => {
      isMounted = false;
      try {
        socket?.off('notification', handleNewNotif);
      } catch {
        // Ignore cleanup error
      }
    };
  }, [currentModalAction, currentUser, isNotif]);

  if (!currentModalAction) return null;

  const handleDownloadData = async () => {
    try {
      setDownloading(true);
      const res = await authAPI.downloadMyData();
      const dataStr = typeof res === 'string' ? res : JSON.stringify(res, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fixnear-data-export-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      setDeleteError(getErrorMessage(err, t('common.errorGeneral', 'Failed to download data.')));
    } finally {
      setDownloading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!deletePassword) {
      setDeleteError(t('userActions.enterPasswordToDelete', 'Please enter your password to confirm deletion.'));
      return;
    }
    try {
      setDeleting(true);
      setDeleteError('');
      await authAPI.deleteMyAccount(deletePassword);
      setDeleteSuccess(true);
      setTimeout(async () => {
        handleClose();
        await logOut('/');
      }, 1500);
    } catch (err) {
      setDeleteError(getErrorMessage(err, t('common.errorGeneral', 'Failed to delete account.')));
    } finally {
      setDeleting(false);
    }
  };

  const handleSignOutConfirm = async () => {
    handleClose();
    await logOut('/');
  };

  const displayName = userProfile?.name || currentUser?.name || 'Customer';
  const displayEmail = userProfile?.email || currentUser?.email || '';
  const displayPhone = userProfile?.phone || currentUser?.phone || 'Not provided';
  const displayCity = userProfile?.city || currentUser?.city || 'Mumbai';

  const getActionHeading = () => {
    if (isDownload) return t('userActions.downloadTitle', 'Download My Data');
    if (isDelete) return t('userActions.deleteTitle', 'Delete My Account');
    if (isNotif) return t('notifications.title', 'Notifications');
    if (isSettings) return t('admin.navSettings', 'Settings');
    if (isProfile || isDefault) return t('accountMenu.profile', 'Profile');
    if (isSignOut) return t('accountMenu.signOut', 'Sign Out');
    return currentModalAction;
  };

  return createPortal(
    <div 
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(19, 39, 31, 0.52)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1100,
        padding: '20px'
      }}
    >
      <div 
        className="card"
        style={{
          width: '100%',
          maxWidth: '520px',
          maxHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-xl)',
          boxShadow: '0 24px 60px rgba(19, 39, 31, 0.24)',
          border: '1px solid var(--border-light)',
          animation: 'fadeInSlide 180ms ease'
        }}
      >
        {/* Sticky Modal Header */}
        <div style={{
          padding: '18px 24px',
          borderBottom: '1px solid var(--border-light)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0,
          backgroundColor: '#FFFFFF'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <BrandLogo size="sm" showTagline={false} />
            <span style={{ color: 'var(--border-light)' }}>|</span>
            <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--forest-900)', margin: 0 }}>
              {getActionHeading()}
            </h3>
          </div>

          <button 
            type="button"
            onClick={handleClose}
            aria-label={t('common.close', 'Close')}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-warm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              border: 'none'
            }}
          >
            <X size={16} color="var(--text-secondary)" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
          
          {(isProfile || isDefault) && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <InitialsAvatar
                  name={displayName}
                  avatarUrl={userProfile?.avatar || currentUser?.avatar}
                  size={64}
                />
                <div>
                  <h4 style={{ fontSize: '18px', fontWeight: 700 }}>{displayName}</h4>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{displayEmail}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{displayPhone} · {displayCity}</div>
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  {t('common.city', 'City')} & {t('common.address', 'Address')}
                </label>
                <div style={{
                  padding: '12px',
                  backgroundColor: 'var(--bg-warm)',
                  borderRadius: 'var(--radius-sm)',
                  marginTop: '6px',
                  fontSize: '13.5px',
                  border: '1px solid var(--border-light)'
                }}>
                  {displayCity}
                </div>
              </div>

              <div style={{
                padding: '14px',
                backgroundColor: 'var(--forest-50)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--forest-100)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <ShieldCheck size={20} color="var(--forest-700)" />
                <span style={{ fontSize: '13px', color: 'var(--forest-800)', fontWeight: 600 }}>
                  {t('common.warrantyBadge', '30-Day FixNear Warranty')} · {t('common.verifiedBadge', 'Verified Skill')}
                </span>
              </div>
            </div>
          )}

          {isNotif && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {loadingNotifs && (
                <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
                  {t('common.loading', 'Loading...')}
                </div>
              )}

              {!loadingNotifs && notifications.length === 0 && (
                <div style={{ textAlign: 'center', padding: '32px 16px', color: 'var(--text-muted)' }}>
                  <Bell size={32} style={{ margin: '0 auto 8px auto', opacity: 0.5 }} />
                  <div>{t('notifications.emptyNotifications', 'No new notifications right now.')}</div>
                </div>
              )}

              {!loadingNotifs && notifications.map((notif) => (
                <div
                  key={notif._id}
                  style={{
                    padding: '12px 14px',
                    backgroundColor: notif.isRead ? 'var(--bg-warm)' : 'var(--forest-50)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-light)'
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '13.5px', color: 'var(--forest-900)' }}>
                    {notif.code ? t(`notifications.type${notif.type ? notif.type.charAt(0).toUpperCase() + notif.type.slice(1) : 'System'}`, notif.title) : notif.title}
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {notif.message}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {formatTime(notif.createdAt)} · {formatDate(notif.createdAt)}
                  </div>
                </div>
              ))}
            </div>
          )}

          {isSettings && (
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {/* Language Preference */}
                <div style={{ paddingBottom: '14px', borderBottom: '1px solid var(--border-light)' }}>
                  <label style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--forest-900)', display: 'block', marginBottom: '4px' }}>
                    {t('common.language', 'Platform Language')}
                  </label>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    {t('userActions.langDesc', 'Select your preferred language across bookings, invoices, and alerts.')}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {[
                      { code: 'en', label: 'English' },
                      { code: 'hi', label: 'हिंदी (Hindi)' },
                      { code: 'mr', label: 'मराठी (Marathi)' }
                    ].map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          changeLanguage(l.code);
                          authAPI.updatePreferredLanguage(l.code).catch(() => {});
                        }}
                        className={`btn btn-sm ${currentLang === l.code ? 'btn-primary' : 'btn-outline'}`}
                        style={{ fontSize: '12px', padding: '6px 12px' }}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Account Security & Password */}
                <div style={{ paddingBottom: '14px', borderBottom: '1px solid var(--border-light)' }}>
                  <label style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--forest-900)', display: 'block', marginBottom: '4px' }}>
                    {t('auth.changePassword', 'Account Security')}
                  </label>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                    {t('userActions.securityDesc', 'Manage login credentials, update passwords, and maintain active session security.')}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      navigate('/change-password');
                    }}
                    className="btn btn-outline btn-sm"
                    style={{ fontSize: '12.5px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <Lock size={14} />
                    <span>{t('auth.changePassword', 'Change Password')}</span>
                  </button>
                </div>

                {/* Privacy & Data */}
                <div style={{ paddingBottom: '14px', borderBottom: '1px solid var(--border-light)' }}>
                  <label style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--forest-900)', display: 'block', marginBottom: '4px' }}>
                    {t('userActions.downloadTitle', 'Download My Account Data')}
                  </label>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                    {t('userActions.downloadDesc', 'Download a copy of your profile details, booking history, reviews, and support messages.')}
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleDownloadData}
                    disabled={downloading}
                    style={{ fontSize: '12.5px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <Download size={14} />
                    <span>{downloading ? t('common.loading', 'Loading...') : t('userActions.downloadBtn', 'Download My Data File')}</span>
                  </button>
                </div>

                {/* Sign Out Section with Confirmation */}
                <div style={{
                  padding: '14px',
                  backgroundColor: '#FEF2F2',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid #FCA5A5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#991B1B', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <LogOut size={16} />
                      <span>{t('accountMenu.signOut', 'Sign Out of Account')}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#7F1D1D', marginTop: '2px' }}>
                      {t('userActions.signOutDesc', 'End current session on this device securely.')}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentModalAction('Sign out');
                    }}
                    style={{
                      backgroundColor: '#DC2626',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: 'var(--radius-xs)',
                      padding: '6px 14px',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <LogOut size={14} />
                    <span>{t('accountMenu.signOut', 'Sign Out')}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {isDownload && (
            <div style={{ textAlign: 'center', padding: '16px 0' }}>
              <div style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                backgroundColor: 'var(--forest-50)',
                color: 'var(--forest-700)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px auto'
              }}>
                <Download size={26} />
              </div>
              <h4 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>
                {t('userActions.downloadTitle', 'Download My Data')}
              </h4>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.5 }}>
                {t('userActions.downloadDesc', 'Download a copy of your profile details, booking history, reviews, and support messages.')}
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleDownloadData}
                disabled={downloading}
                style={{ width: '100%', padding: '10px', justifyContent: 'center' }}
              >
                {downloading ? t('common.loading', 'Loading...') : t('userActions.downloadBtn', 'Download My Data File')}
              </button>
            </div>
          )}

          {isDelete && (
            <div style={{ padding: '8px 0' }}>
              <div style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                backgroundColor: '#FEE2E2',
                color: '#B91C1C',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px auto'
              }}>
                <Trash2 size={26} />
              </div>

              <h4 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px', textAlign: 'center' }}>
                {t('userActions.deleteTitle', 'Delete My Account')}
              </h4>

              <div style={{
                backgroundColor: '#FEF2F2',
                border: '1px solid #FCA5A5',
                borderRadius: 'var(--radius-sm)',
                padding: '12px',
                marginBottom: '16px',
                fontSize: '12.5px',
                color: '#991B1B',
                lineHeight: 1.45
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, marginBottom: '4px' }}>
                  <AlertTriangle size={15} /> {t('userActions.deleteTitle', 'Delete Account')}
                </div>
                {t('userActions.deleteWarning', 'Account deletion is permanent. Your personal contact details and ID verification documents will be permanently removed. Billing records are kept as required by law.')}
              </div>

              {deleteError && (
                <div style={{
                  padding: '10px 12px',
                  backgroundColor: '#FEE2E2',
                  border: '1px solid #EF4444',
                  borderRadius: 'var(--radius-sm)',
                  color: '#B91C1C',
                  fontSize: '12.5px',
                  marginBottom: '14px'
                }}>
                  {deleteError}
                </div>
              )}

              {deleteSuccess ? (
                <div style={{
                  padding: '16px',
                  backgroundColor: '#ECFDF5',
                  border: '1px solid #10B981',
                  borderRadius: 'var(--radius-sm)',
                  color: '#065F46',
                  textAlign: 'center',
                  fontSize: '13.5px',
                  fontWeight: 600
                }}>
                  <CheckCircle2 size={24} style={{ margin: '0 auto 8px auto' }} />
                  {t('common.successGeneral', 'Account successfully deleted.')}
                </div>
              ) : (
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>
                    {t('userActions.enterPasswordToDelete', 'Enter your password to confirm deletion:')}
                  </label>
                  <div style={{ position: 'relative', marginBottom: '16px' }}>
                    <input
                      type="password"
                      className="input"
                      value={deletePassword}
                      onChange={(e) => setDeletePassword(e.target.value)}
                      placeholder="••••••••"
                      style={{ width: '100%', paddingLeft: '36px' }}
                    />
                    <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                  </div>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleClose}
                      style={{ flex: 1, justifyContent: 'center' }}
                    >
                      {t('common.cancel', 'Cancel')}
                    </button>
                    <button
                      type="button"
                      onClick={handleDeleteAccount}
                      disabled={deleting || !deletePassword}
                      style={{
                        flex: 1,
                        backgroundColor: '#DC2626',
                        color: '#FFF',
                        fontWeight: 700,
                        border: 'none',
                        borderRadius: 'var(--radius-sm)',
                        padding: '10px 16px',
                        cursor: deleting || !deletePassword ? 'not-allowed' : 'pointer',
                        opacity: deleting || !deletePassword ? 0.6 : 1,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                      }}
                    >
                      {deleting ? t('common.loading', 'Deleting...') : t('userActions.deleteBtn', 'Permanently Delete Account')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {isSignOut && (
            <div style={{ textAlign: 'center', padding: '16px 0' }}>
              <div style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                backgroundColor: '#FEE2E2',
                color: '#B91C1C',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px auto'
              }}>
                <LogOut size={26} />
              </div>
              <h4 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>
                {t('accountMenu.signOut', 'Sign Out')}
              </h4>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                {t('auth.loginSubtitle', 'Are you sure you want to sign out?')}
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="button" className="btn btn-outline" onClick={handleClose} style={{ flex: 1, justifyContent: 'center' }}>
                  {t('common.cancel', 'Cancel')}
                </button>
                <button 
                  type="button"
                  className="btn btn-primary" 
                  onClick={handleSignOutConfirm}
                  style={{ flex: 1, backgroundColor: '#B91C1C', justifyContent: 'center' }}
                >
                  {t('accountMenu.signOut', 'Sign Out')}
                </button>
              </div>
            </div>
          )}

          {!isSignOut && (
            <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-light)', textAlign: 'right' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleClose}>
                {t('common.close', 'Close')}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>,
    document.body
  );
}
