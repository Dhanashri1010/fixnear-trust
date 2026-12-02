import React, { useState } from 'react';
import {
  Search,
  ShieldCheck,
  CalendarCheck,
  Award,
  Sparkles,
  Wrench,
  Zap,
  Wind,
  Droplets,
  Tv,
  IndianRupee,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import AiServiceAssistantModal from './AiServiceAssistantModal';

export default function HeroSection({ onSearch, onSelectCategory }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { t } = useLanguage();

  const handleSubmitSearch = (e) => {
    if (e) e.preventDefault();
    if (onSearch) onSearch(searchTerm);
  };

  const quickSideTiles = [
    {
      id: 'plumbing',
      icon: Droplets,
      label: t('categories.plumbing', 'Plumbing'),
      category: 'plumbing',
      iconBg: 'var(--soft-blue)',
      iconColor: 'var(--navy-800)',
      delay: '0s',
      anim: 'fn-hero-tile-a'
    },
    {
      id: 'electrical',
      icon: Zap,
      label: t('categories.electrical', 'Electrical'),
      category: 'electrical',
      iconBg: 'var(--gold-100)',
      iconColor: '#9C6C1E',
      delay: '0.4s',
      anim: 'fn-hero-tile-b'
    },
    {
      id: 'ac-cooling',
      icon: Wind,
      label: t('categories.ac-cooling', 'AC Service'),
      category: 'ac-cooling',
      iconBg: 'var(--soft-blue)',
      iconColor: 'var(--navy-800)',
      delay: '0.8s',
      anim: 'fn-hero-tile-a'
    },
    {
      id: 'appliances',
      icon: Tv,
      label: t('categories.appliances', 'Appliance'),
      category: 'appliances',
      iconBg: 'var(--gold-100)',
      iconColor: '#9C6C1E',
      delay: '1.2s',
      anim: 'fn-hero-tile-b'
    }
  ];

  const trustHighlights = [
    { icon: CalendarCheck, label: t('home.step1Title', 'Easy Booking') },
    { icon: ShieldCheck, label: t('home.verifiedPros', 'Verified Technicians') },
    { icon: IndianRupee, label: t('home.transparentPricing', 'Transparent Pricing') },
    { icon: Award, label: t('home.warrantyBadgeHero', '30-Day Warranty') }
  ];

  return (
    <section className="fn-hero-band">
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>

        {/* Top Micro Trust Strip */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '14px',
          padding: '7px 16px',
          borderRadius: 'var(--radius-full)',
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          border: '1px solid var(--border-light)',
          fontSize: '12px',
          fontWeight: 700,
          color: 'var(--navy-800)',
          marginBottom: '20px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <CheckCircle2 size={14} color="#D5A34D" />
            {t('home.verifiedPros', 'Verified Professionals')}
          </span>
          <span style={{ color: 'var(--border-light)' }}>|</span>
          <span>{t('home.transparentPricing', 'Transparent Pricing')}</span>
          <span style={{ color: 'var(--border-light)' }}>|</span>
          <span>{t('home.warrantyBadgeHero', 'Service Warranty')}</span>
        </div>

        <div className="hero-grid" style={{ marginBottom: '34px' }}>

          {/* Left Column: Bold Headline + Search + AI Helper */}
          <div>
            <h1 style={{
              fontSize: 'clamp(34px, 4.2vw, 52px)',
              fontWeight: 800,
              color: 'var(--navy-900)',
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              marginBottom: '16px'
            }}>
              {t('home.heroTitle', 'Home Services,')}{' '}
              <span style={{ color: '#B88228', display: 'inline-block' }}>
                {t('home.heroSubtitle', 'Made Simple.')}
              </span>
            </h1>

            <p style={{
              fontSize: '16.5px',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '26px',
              maxWidth: '510px'
            }}>
              {t('home.heroDesc', 'Book trusted professionals for plumbing, electrical, AC servicing, appliance repair and more — all in one place.')}
            </p>

            {/* Clean Search Box with Champagne Gold Search CTA */}
            <form
              onSubmit={handleSubmitSearch}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1.5px solid var(--border-light)',
                borderRadius: '14px',
                padding: '6px 6px 6px 16px',
                boxShadow: '0 10px 28px rgba(13, 32, 53, 0.08)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                maxWidth: '530px',
                marginBottom: '14px',
                flexWrap: 'wrap'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: '180px' }}>
                <Search size={19} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                <input
                  type="text"
                  className="fn-bare-input"
                  placeholder={t('home.searchPlaceholder', 'What service do you need?')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    flex: 1,
                    fontSize: '14.5px',
                    color: 'var(--navy-900)',
                    padding: '6px 0'
                  }}
                />
              </div>
              <button
                type="submit"
                className="btn btn-gold"
                style={{
                  borderRadius: '10px',
                  padding: '11px 24px',
                  fontSize: '14px'
                }}
              >
                {t('home.searchBtn', 'Search')}
              </button>
            </form>

            {/* AI Service Helper Trigger */}
            <div>
              <button
                type="button"
                onClick={() => setIsAiModalOpen(true)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 14px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  border: '1px solid var(--border-light)',
                  color: 'var(--navy-800)',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                <Sparkles size={14} color="#D5A34D" />
                <span>{t('home.aiAssistant', 'Not sure what is wrong? Ask Service Helper')}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Hero Technician Card + 4 Floating Side Service Cards */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            position: 'relative'
          }}>
            {/* Technician + Home Protection Card */}
            <div style={{
              position: 'relative',
              width: '260px',
              height: '290px',
              borderRadius: '28px',
              overflow: 'hidden',
              backgroundColor: 'var(--navy-800)',
              border: '3px solid #FFFFFF',
              boxShadow: '0 22px 44px rgba(13, 32, 53, 0.16)',
              flexShrink: 0
            }}>
              {!imgError ? (
                <img
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=640&q=85"
                  alt={t('home.tradeSpecialists', 'Certified FixNear Technician')}
                  onError={() => setImgError(true)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(155deg, #0D2035 0%, #1D3E63 100%)',
                  color: '#F7F3EA',
                  gap: '12px'
                }}>
                  <Wrench size={56} color="#D5A34D" />
                </div>
              )}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(13, 32, 53, 0.88) 0%, rgba(13, 32, 53, 0.1) 55%, transparent 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '16px'
              }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <ShieldCheck size={16} color="#D5A34D" />
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#E2B86B' }}>
                    {t('common.verifiedBadge', 'FixNear Verified')}
                  </span>
                </div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF' }}>
                  {t('home.tradeSpecialists', 'Background-Checked Pros')}
                </div>
              </div>
            </div>

            {/* 4 Stacked Floating Category Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '170px', flex: '1 1 170px', maxWidth: '200px' }}>
              {quickSideTiles.map((tile) => {
                const IconComp = tile.icon;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => onSelectCategory && onSelectCategory(tile.category)}
                    className={tile.anim}
                    style={{
                      animationDelay: tile.delay,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 14px',
                      borderRadius: '14px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid var(--border-light)',
                      boxShadow: '0 6px 18px rgba(13, 32, 53, 0.08)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      width: '100%'
                    }}
                  >
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      backgroundColor: tile.iconBg,
                      color: tile.iconColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <IconComp size={18} />
                    </div>
                    <span style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--navy-900)' }}>
                      {tile.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom 4 Trust Highlight Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '14px'
        }}>
          {trustHighlights.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '14px',
                  backgroundColor: 'rgba(255, 255, 255, 0.92)',
                  border: '1px solid var(--border-light)',
                  boxShadow: '0 4px 12px rgba(13, 32, 53, 0.05)',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--navy-900)'
                }}
              >
                <div style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '9px',
                  backgroundColor: 'var(--soft-blue)',
                  color: 'var(--navy-800)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <IconComp size={17} />
                </div>
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Smooth Curved Wave Divider */}
      <div style={{
        position: 'absolute',
        bottom: -1,
        left: 0,
        right: 0,
        lineHeight: 0,
        pointerEvents: 'none',
        zIndex: 1
      }}>
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" style={{ width: '100%', height: '52px', display: 'block' }}>
          <path
            d="M0,44 C320,8 620,66 960,40 C1180,22 1340,12 1440,30 L1440,72 L0,72 Z"
            fill="rgba(255, 255, 255, 0.92)"
          />
        </svg>
      </div>

      {/* Service Helper AI Modal */}
      <AiServiceAssistantModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
      />
    </section>
  );
}
