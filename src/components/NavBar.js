import React from 'react';
import { t } from '../data/translations';

export function NavBar({ currentView, onNavigate, theme, lang = 'fr' }) {
  const TABS = [
    { id: 'home', icon: '🏠', label: t('home', lang) },
    { id: 'journal', icon: '📝', label: t('journal', lang) },
    { id: 'stats', icon: '📊', label: 'Stats' },
    { id: 'profile', icon: '👤', label: t('profile', lang) },
  ];
  const th = theme;

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      background: th.dark ? 'rgba(14,10,22,0.96)' : 'rgba(248,246,240,0.96)',
      backdropFilter: 'blur(20px)',
      borderTop: `1px solid ${th.text}08`,
      display: 'flex',
      justifyContent: 'center',
      zIndex: 10,
      padding: '0 0 env(safe-area-inset-bottom)',
    }}>
      {TABS.map(tab => {
        const active = currentView === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            style={{
              flex: 1,
              maxWidth: 90,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              padding: '10px 6px 8px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: active ? th.accent1 : `${th.sub}66`,
              fontSize: 9,
              letterSpacing: 1.2,
              textTransform: 'uppercase',
              fontWeight: active ? 800 : 500,
              fontFamily: 'inherit',
              borderTop: active ? `2px solid ${th.accent1}` : '2px solid transparent',
              transition: 'all 0.25s',
            }}
          >
            <span style={{
              fontSize: 19,
              transition: 'transform 0.3s',
              transform: active ? 'scale(1.15)' : 'scale(1)',
            }}>
              {tab.icon}
            </span>
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
