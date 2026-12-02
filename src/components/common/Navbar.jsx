// ===================================================================
// FixNear Trust - Universal Navigation Bar
// React Router + AuthContext aware + Real-time location selector
// ===================================================================

import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShieldCheck,
  MapPin,
  Search,
  ChevronDown,
  Wrench,
  Navigation,
  LogIn,
  Globe,
  Check
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import AvatarDropdown from './AvatarDropdown';
import InitialsAvatar from './InitialsAvatar';
import BrandLogo from './BrandLogo';

const MAJOR_CITIES = [
  'Mumbai',
  'Bengaluru',
  'Delhi NCR',
  'Pune',
  'Hyderabad',
  'Kolkata',
  'Chennai',
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, userProfile, role, selectedCity, setSelectedCity } = useAuth();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [customCityInput, setCustomCityInput] = useState('');
  const [navSearch, setNavSearch] = useState('');
  const { lang: currentLang, changeLanguage, t } = useLanguage();

  const cityDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(e.target)) {
        setIsCityDropdownOpen(false);
      }
    };
    if (isCityDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCityDropdownOpen]);

  const handleLanguageChange = (lang) => {
    changeLanguage(lang);
  };

  const handleNavSearch = (e) => {
    if (e.key === 'Enter' && navSearch.trim()) {
      navigate(`/search?q=${encodeURIComponent(navSearch.trim())}`);
    }
  };

  const handleSelectCity = (city) => {
    setSelectedCity(city);
    setIsCityDropdownOpen(false);
  };

  const handleCustomCitySubmit = (e) => {
    e.preventDefault();
    if (customCityInput.trim()) {
      setSelectedCity(customCityInput.trim());
      setCustomCityInput('');
      setIsCityDropdownOpen(false);
    }
  };

  const displayName = userProfile?.name || currentUser?.name || 'Customer';
  const isProviderPortal = role === 'provider';

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 900 }} className="glass-nav">
      <div className="fn-nav-inner" style={{ maxWidth: '1440px', width: '100%', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px', gap: '16px' }}>

        {/* Brand Logo */}
        <BrandLogo
          to={isProviderPortal ? '/provider/dashboard' : '/'}
          size="md"
          variant="dark"
          showTagline
          title={isProviderPortal ? 'Partner Desk' : 'Return to Home'}
        />

        {/* Real Dynamic Location Selector Pill (Customer Storefront Only) */}
        {!isProviderPortal && (
        <div style={{ position: 'relative' }} ref={cityDropdownRef}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '7px 12px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(220, 230, 239, 0.22)',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'border-color 150ms ease'
            }}
            title="Click to select city"
            className="nav-desktop-links"
            onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
          >
            <MapPin size={16} color="#D5A34D" />
            <span style={{ color: '#F7F3EA', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {selectedCity || 'Mumbai'}
            </span>
            <ChevronDown size={14} color="#DCE6EF" />
          </div>

          {/* City Picker Dropdown */}
          {isCityDropdownOpen && (
            <div style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              left: 0,
              width: '240px',
              backgroundColor: '#FFFFFF',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--border-light)',
              padding: '8px',
              zIndex: 1000,
            }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', padding: '6px 8px' }}>
                {t('nav.selectCity', 'Select Your Service City')}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                {MAJOR_CITIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => handleSelectCity(c)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-sm)',
                      background: selectedCity === c ? 'var(--forest-50)' : 'none',
                      color: selectedCity === c ? 'var(--forest-800)' : 'var(--text-primary)',
                      fontWeight: selectedCity === c ? 700 : 500,
                      fontSize: '13px',
                      cursor: 'pointer',
                      border: 'none',
                      textAlign: 'left',
                      width: '100%',
                    }}
                  >
                    <span>{c}</span>
                    {selectedCity === c && <Check size={14} color="var(--forest-700)" />}
                  </button>
                ))}
              </div>

              {/* Custom Area / City input */}
              <form onSubmit={handleCustomCitySubmit} style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid var(--border-light)' }}>
                <input
                  type="text"
                  placeholder="Or type custom city..."
                  value={customCityInput}
                  onChange={(e) => setCustomCityInput(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '6px 8px',
                    fontSize: '12px',
                    borderRadius: '4px',
                    border: '1px solid var(--border-light)',
                    outline: 'none',
                  }}
                />
              </form>
            </div>
          )}
        </div>
        )}

        {/* Search Bar in Navbar (Customer Storefront Only) */}
        {!isProviderPortal && (
        <div
          className="nav-desktop-links"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.96)',
            border: '1px solid rgba(220, 230, 239, 0.35)',
            borderRadius: 'var(--radius-full)',
            padding: '5px 14px',
            width: '190px',
            flexShrink: 0
          }}
        >
          <Search size={14} color="var(--navy-800)" style={{ flexShrink: 0 }} />
          <input
            type="text"
            className="fn-bare-input"
            placeholder={t('common.searchPlaceholder', 'Search services...')}
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
            onKeyDown={handleNavSearch}
            style={{
              fontSize: '13px',
              width: '100%',
              color: 'var(--text-primary)'
            }}
          />
        </div>
        )}

        {/* Navigation Links — Strictly Isolated by Role */}
        <nav className="nav-desktop-links" style={{ display: 'flex', alignItems: 'center', gap: '20px', flexShrink: 0 }}>
          {isProviderPortal ? (
            /* ===================== PROVIDER DESK PORTAL ===================== */
            <>
              <Link
                to="/provider/dashboard"
                style={{
                  fontSize: '13.5px',
                  fontWeight: (location.pathname === '/provider/dashboard' && (!location.search || location.search.includes('active-jobs'))) ? 700 : 500,
                  color: (location.pathname === '/provider/dashboard' && (!location.search || location.search.includes('active-jobs'))) ? '#FFFFFF' : '#DCE6EF',
                  borderBottom: (location.pathname === '/provider/dashboard' && (!location.search || location.search.includes('active-jobs'))) ? '2px solid #D5A34D' : '2px solid transparent',
                  paddingBottom: '4px',
                  textDecoration: 'none'
                }}
              >
                {t('providerDashboard.title', 'Dashboard')}
              </Link>

              <Link
                to="/provider/dashboard?tab=active-jobs"
                style={{
                  fontSize: '13.5px',
                  fontWeight: location.search.includes('active') ? 700 : 500,
                  color: location.search.includes('active') ? '#FFFFFF' : '#DCE6EF',
                  borderBottom: location.search.includes('active') ? '2px solid #D5A34D' : '2px solid transparent',
                  paddingBottom: '4px',
                  textDecoration: 'none'
                }}
              >
                {t('providerDashboard.tabActiveJobs', 'Active Jobs')}
              </Link>

              <Link
                to="/provider/dashboard?tab=history"
                style={{
                  fontSize: '13.5px',
                  fontWeight: location.search.includes('history') ? 700 : 500,
                  color: location.search.includes('history') ? '#FFFFFF' : '#DCE6EF',
                  borderBottom: location.search.includes('history') ? '2px solid #D5A34D' : '2px solid transparent',
                  paddingBottom: '4px',
                  textDecoration: 'none'
                }}
              >
                {t('providerDashboard.tabHistory', 'History')}
              </Link>

              <Link
                to="/provider/dashboard?tab=earnings"
                style={{
                  fontSize: '13.5px',
                  fontWeight: location.search.includes('earnings') ? 700 : 500,
                  color: location.search.includes('earnings') ? '#FFFFFF' : '#DCE6EF',
                  borderBottom: location.search.includes('earnings') ? '2px solid #D5A34D' : '2px solid transparent',
                  paddingBottom: '4px',
                  textDecoration: 'none'
                }}
              >
                {t('providerDashboard.tabEarnings', 'Earnings')}
              </Link>

              <Link
                to="/provider/dashboard?tab=reviews"
                style={{
                  fontSize: '13.5px',
                  fontWeight: location.search.includes('reviews') ? 700 : 500,
                  color: location.search.includes('reviews') ? '#FFFFFF' : '#DCE6EF',
                  borderBottom: location.search.includes('reviews') ? '2px solid #D5A34D' : '2px solid transparent',
                  paddingBottom: '4px',
                  textDecoration: 'none'
                }}
              >
                {t('providerDashboard.tabReviews', 'Ratings & Reviews')}
              </Link>
            </>
          ) : (
            /* ===================== CUSTOMER STOREFRONT (MARKETPLACE) ===================== */
            <>
              <Link
                to="/"
                style={{
                  fontSize: '13.5px',
                  fontWeight: location.pathname === '/' ? 700 : 500,
                  color: location.pathname === '/' ? '#FFFFFF' : '#DCE6EF',
                  borderBottom: location.pathname === '/' ? '2px solid #D5A34D' : '2px solid transparent',
                  paddingBottom: '4px',
                  textDecoration: 'none'
                }}
              >
                {t('nav.home', 'Home')}
              </Link>

              <Link
                to="/services"
                style={{
                  fontSize: '13.5px',
                  fontWeight: location.pathname.startsWith('/services') ? 700 : 500,
                  color: location.pathname.startsWith('/services') ? '#FFFFFF' : '#DCE6EF',
                  borderBottom: location.pathname.startsWith('/services') ? '2px solid #D5A34D' : '2px solid transparent',
                  paddingBottom: '4px',
                  textDecoration: 'none'
                }}
              >
                {t('nav.catalog', 'Services')}
              </Link>

              {role === 'customer' && currentUser && (
                <Link
                  to="/bookings"
                  style={{
                    fontSize: '13.5px',
                    fontWeight: location.pathname === '/bookings' ? 700 : 500,
                    color: location.pathname === '/bookings' ? '#FFFFFF' : '#DCE6EF',
                    borderBottom: location.pathname === '/bookings' ? '2px solid #D5A34D' : '2px solid transparent',
                    paddingBottom: '4px',
                    textDecoration: 'none'
                  }}
                >
                  {t('nav.myBookings', 'My Bookings')}
                </Link>
              )}

              <Link
                to="/track"
                style={{
                  fontSize: '13.5px',
                  fontWeight: location.pathname.startsWith('/track') ? 700 : 500,
                  color: location.pathname.startsWith('/track') ? '#FFFFFF' : '#DCE6EF',
                  borderBottom: location.pathname.startsWith('/track') ? '2px solid #D5A34D' : '2px solid transparent',
                  paddingBottom: '4px',
                  textDecoration: 'none'
                }}
              >
                {t('nav.trackJob', 'Track Job')}
              </Link>

              <Link
                to="/support"
                style={{
                  fontSize: '13.5px',
                  fontWeight: location.pathname === '/support' ? 700 : 500,
                  color: location.pathname === '/support' ? '#FFFFFF' : '#DCE6EF',
                  borderBottom: location.pathname === '/support' ? '2px solid #D5A34D' : '2px solid transparent',
                  paddingBottom: '4px',
                  textDecoration: 'none'
                }}
              >
                {t('nav.help', 'Help & Support')}
              </Link>
            </>
          )}
        </nav>

        {/* Actions & Avatar / Login Trigger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>

          {/* Language Selector Dropdown */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 10px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid rgba(220, 230, 239, 0.28)',
            backgroundColor: 'rgba(13, 32, 53, 0.55)',
            fontSize: '12px',
            color: '#FFFFFF'
          }}>
            <Globe size={14} color="#D5A34D" />
            <select
              className="fn-nav-lang-select"
              value={currentLang}
              onChange={(e) => handleLanguageChange(e.target.value)}
              aria-label="Select Language"
            >
              <option value="en" style={{ color: '#0D2035', backgroundColor: '#FFFFFF' }}>EN</option>
              <option value="hi" style={{ color: '#0D2035', backgroundColor: '#FFFFFF' }}>HI (हिंदी)</option>
              <option value="mr" style={{ color: '#0D2035', backgroundColor: '#FFFFFF' }}>MR (मराठी)</option>
            </select>
          </div>

          {/* Role-Specific Action Pill */}
          {isProviderPortal ? (
            <Link
              to="/provider/dashboard"
              className="badge"
              style={{
                backgroundColor: 'rgba(213, 163, 77, 0.18)',
                color: '#E2B86B',
                fontWeight: 700,
                fontSize: '12px',
                padding: '7px 12px',
                borderRadius: 'var(--radius-sm)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                border: '1px solid rgba(213, 163, 77, 0.45)'
              }}
            >
              <Wrench size={13} />
              <span>{t('providerDashboard.partnerDesk', 'Partner Desk')}</span>
            </Link>
          ) : (
            <Link
              to="/book"
              className="btn btn-gold btn-sm"
              style={{ textDecoration: 'none', padding: '7px 14px', borderRadius: 'var(--radius-sm)' }}
            >
              <Wrench size={14} />
              <span>{t('common.bookNow', 'Book Now')}</span>
            </Link>
          )}

          {/* User Account Avatar or Log In Button */}
          {currentUser ? (
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '4px 10px 4px 5px',
                  borderRadius: 'var(--radius-full)',
                  border: '1.5px solid',
                  borderColor: isDropdownOpen ? '#D5A34D' : 'rgba(220, 230, 239, 0.25)',
                  transition: 'border-color 150ms ease',
                  background: 'rgba(255, 255, 255, 0.08)',
                  cursor: 'pointer'
                }}
                title="Open Account Menu"
                aria-label="Account Menu"
              >
                <div style={{ position: 'relative' }}>
                  <InitialsAvatar
                    name={displayName}
                    avatarUrl={userProfile?.avatar || currentUser?.avatar}
                    size={32}
                  />
                  <span style={{
                    position: 'absolute',
                    bottom: '0',
                    right: '0',
                    width: '9px',
                    height: '9px',
                    backgroundColor: '#10B981',
                    borderRadius: '50%',
                    border: '2px solid #142D49'
                  }} />
                </div>
                <span className="nav-desktop-links" style={{ fontSize: '12.5px', fontWeight: 600, color: '#F7F3EA', maxWidth: '90px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {displayName.split(' ')[0]}
                </span>
                <ChevronDown size={14} color="#DCE6EF" />
              </button>

              <AvatarDropdown
                isOpen={isDropdownOpen}
                onClose={() => setIsDropdownOpen(false)}
                onSelectOption={(option) => {
                  setIsDropdownOpen(false);
                  window.dispatchEvent(new CustomEvent('open-user-modal', { detail: option }));
                }}
              />
            </div>
          ) : (
            <Link
              to="/login"
              className="btn btn-secondary btn-sm"
              style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <LogIn size={14} />
              <span>{t('nav.login', 'Log In')}</span>
            </Link>
          )}

        </div>

      </div>
    </header>
  );
}
