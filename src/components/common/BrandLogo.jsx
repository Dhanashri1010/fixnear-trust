// ===================================================================
// FixNear Trust - Consistent Reusable BrandLogo Component
// Maintains the exact ShieldCheck icon, FixNear wordmark, Trust badge,
// and forest-green identity across all customer, provider, and admin pages.
// ===================================================================

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { t, getLanguage, subscribeLanguageChange } from '../../i18n/translations';

const SIZE_PRESETS = {
  sm: {
    boxSize: '34px',
    radius: '10px',
    iconSize: 19,
    titleSize: '16px',
    badgeSize: '9px',
    badgePadding: '1px 5px',
    taglineSize: '10px',
    gap: '8px',
  },
  md: {
    boxSize: '40px',
    radius: '12px',
    iconSize: 24,
    titleSize: '20px',
    badgeSize: '10px',
    badgePadding: '2px 6px',
    taglineSize: '11px',
    gap: '10px',
  },
  lg: {
    boxSize: '46px',
    radius: '14px',
    iconSize: 27,
    titleSize: '22px',
    badgeSize: '10.5px',
    badgePadding: '2px 7px',
    taglineSize: '11.5px',
    gap: '12px',
  },
};

export default function BrandLogo({
  to = null,
  size = 'md',
  showTagline = false,
  centered = false,
  title = 'FixNear Trust',
  style = {},
}) {
  const [, setLang] = useState(() => getLanguage());

  useEffect(() => {
    return subscribeLanguageChange((nextLang) => setLang(nextLang));
  }, []);

  const preset = SIZE_PRESETS[size] || SIZE_PRESETS.md;

  const content = (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: centered ? 'center' : 'flex-start',
        gap: preset.gap,
        textAlign: 'left',
        flexShrink: 0,
        ...style,
      }}
    >
      <div
        style={{
          width: preset.boxSize,
          height: preset.boxSize,
          borderRadius: preset.radius,
          backgroundColor: 'var(--forest-700, #244A3A)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          boxShadow: 'var(--shadow-sm, 0 1px 3px rgba(32, 43, 36, 0.08))',
          flexShrink: 0,
        }}
      >
        <ShieldCheck size={preset.iconSize} strokeWidth={2.25} />
      </div>

      <div style={{ lineHeight: 1.15 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: preset.titleSize,
              fontWeight: 800,
              color: 'var(--forest-900, #13271F)',
              letterSpacing: '-0.03em',
            }}
          >
            {t('brand.name', 'FixNear')}
          </span>
          <span
            style={{
              fontSize: preset.badgeSize,
              fontWeight: 800,
              letterSpacing: '0.08em',
              backgroundColor: 'var(--forest-100, #E8F0EA)',
              color: 'var(--forest-700, #244A3A)',
              padding: preset.badgePadding,
              borderRadius: '4px',
              textTransform: 'uppercase',
              border: '1px solid rgba(36, 74, 58, 0.12)',
              lineHeight: 1.2,
            }}
          >
            {t('brand.tagline', 'Trust')}
          </span>
        </div>

        {showTagline && (
          <div
            className="fn-brand-tagline"
            style={{
              fontSize: preset.taglineSize,
              color: 'var(--text-muted, #8E9B94)',
              fontWeight: 500,
              marginTop: '2px',
            }}
          >
            {t('nav.tagline', 'Verified Home Services')}
          </div>
        )}
      </div>
    </div>
  );

  if (to) {
    return (
      <Link
        to={to}
        title={title}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          textDecoration: 'none',
          flexShrink: 0,
        }}
      >
        {content}
      </Link>
    );
  }

  return content;
}
