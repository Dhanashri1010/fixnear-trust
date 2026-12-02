import React, { useState, useEffect } from 'react';
import {
  Wind,
  Droplets,
  Zap,
  Tv,
  Hammer,
  Sparkles,
  Wrench,
  LayoutGrid,
  ChevronUp
} from 'lucide-react';
import { servicesAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';

const ICON_MAP = {
  Wind: Wind,
  Droplets: Droplets,
  Zap: Zap,
  Tv: Tv,
  Hammer: Hammer,
  Sparkles: Sparkles,
  Wrench: Wrench,
};

export default function ServiceCategories({ selectedCategoryId, onSelectCategory }) {
  const [categories, setCategories] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();
  const INITIAL_LIMIT = 4;

  useEffect(() => {
    let isMounted = true;
    servicesAPI.getCategories()
      .then((res) => {
        if (isMounted && res.success && res.categories) {
          setCategories(res.categories);
        }
      })
      .catch((err) => {
        console.warn('Failed to load categories:', err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const hasMore = categories.length > INITIAL_LIMIT;
  const visibleCategories = showAll || !hasMore ? categories : categories.slice(0, INITIAL_LIMIT);

  return (
    <section
      id="services"
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.92)',
        padding: '28px 0 64px 0',
        borderBottom: '1px solid var(--border-light)'
      }}
    >
      <div className="container">

        {/* Centered Section Header matching Reference */}
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 36px auto' }}>
          <div style={{ display: 'inline-flex', marginBottom: '12px' }}>
            <span style={{
              fontSize: '12px',
              fontWeight: 700,
              color: 'var(--forest-800)',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border-light)',
              padding: '5px 16px',
              borderRadius: 'var(--radius-full)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              {t('home.ourServicesBadge', 'Our Services')}
            </span>
          </div>
          <h2 style={{ fontSize: '30px', fontWeight: 800, marginBottom: '8px', letterSpacing: '-0.02em', color: 'var(--forest-900)' }}>
            {t('home.browseCategories', 'Browse Essential Home Services')}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
            {t('home.browseSubtitle', 'Choose from a wide range of home maintenance and repair services')}
          </p>
        </div>

        {/* Loading / Empty */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '28px', color: 'var(--text-muted)' }}>
            {t('catalog.loadingCategories', 'Loading home services...')}
          </div>
        )}

        {!loading && categories.length === 0 && (
          <div style={{ textAlign: 'center', padding: '28px', color: 'var(--text-muted)' }}>
            {t('catalog.noActiveCategories', 'No active categories found.')}
          </div>
        )}

        {/* Horizontal Icon Tile Grid + Compact More Services Expander */}
        {!loading && categories.length > 0 && (
          <div className="fn-cat-row">
            {visibleCategories.map((cat) => {
              const IconComponent = ICON_MAP[cat.icon] || Wrench;
              const isSelected = selectedCategoryId === cat.categoryId;

              return (
                <button
                  key={cat.categoryId || cat._id}
                  type="button"
                  className="fn-cat-tile"
                  onClick={() => onSelectCategory(cat.categoryId)}
                  style={{
                    borderColor: isSelected ? 'var(--forest-700)' : 'var(--border-light)',
                    borderWidth: isSelected ? '2px' : '1px'
                  }}
                >
                  <div className="fn-cat-icon-box">
                    <IconComponent size={24} />
                  </div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    color: 'var(--forest-900)',
                    lineHeight: 1.3
                  }}>
                    {t(`categories.${cat.categoryId}`, cat.name)}
                  </div>
                  <div style={{
                    fontSize: '11.5px',
                    fontWeight: 600,
                    color: 'var(--forest-700)'
                  }}>
                    {`${t('catalog.startingFrom', 'Starting from')} ₹${cat.startingPrice}`}
                  </div>
                </button>
              );
            })}

            {hasMore && (
              <button
                type="button"
                className="fn-cat-tile"
                onClick={() => setShowAll((prev) => !prev)}
                style={{
                  backgroundColor: showAll ? 'var(--forest-50)' : '#FFFFFF',
                  borderStyle: 'dashed',
                  borderColor: 'var(--forest-300, #A8C4B4)'
                }}
              >
                <div className="fn-cat-icon-box">
                  {showAll ? <ChevronUp size={24} /> : <LayoutGrid size={24} />}
                </div>
                <div style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  color: 'var(--forest-800)',
                  lineHeight: 1.3
                }}>
                  {showAll
                    ? t('home.showLess', 'Show Less')
                    : t('home.moreServices', 'More Services')}
                </div>
                {!showAll && (
                  <div style={{
                    fontSize: '11.5px',
                    fontWeight: 600,
                    color: 'var(--text-secondary)'
                  }}>
                    {`+${categories.length - INITIAL_LIMIT}`}
                  </div>
                )}
              </button>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
