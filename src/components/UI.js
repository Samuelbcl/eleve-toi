import React, { useState, useEffect, useRef } from 'react';

/* ═══ FadeIn ═══ */
export function FadeIn({ children, delay = 0, style = {} }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(16px)',
      transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ═══ Card ═══ */
export function Card({ children, delay = 0, glow = false, theme, style = {} }) {
  const [hovered, setHovered] = useState(false);
  const th = theme;

  return (
    <FadeIn delay={delay}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: glow
            ? `linear-gradient(135deg, ${th.accent1}10, ${th.accent2}08)`
            : th.card,
          backdropFilter: 'blur(24px)',
          borderRadius: 20,
          padding: 22,
          marginTop: 16,
          border: glow
            ? `1px solid ${th.accent1}30`
            : hovered
              ? `1px solid ${th.text}18`
              : `1px solid ${th.text}0c`,
          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
          boxShadow: hovered
            ? '0 12px 40px rgba(0,0,0,0.22)'
            : '0 4px 16px rgba(0,0,0,0.06)',
          ...style,
        }}
      >
        {children}
      </div>
    </FadeIn>
  );
}

/* ═══ Label ═══ */
export function Label({ theme, children }) {
  return (
    <div style={{
      fontSize: 11,
      letterSpacing: 2.5,
      textTransform: 'uppercase',
      color: theme.sub,
      fontWeight: 700,
    }}>
      {children}
    </div>
  );
}

/* ═══ Animated Background ═══ */
export function AnimatedBackground({ theme }) {
  const th = theme;
  
  const orbs = [
    { size: 180, top: '10%', left: '-5%', delay: 0, dur: 12, accent: th.accent1, opacity: '12' },
    { size: 120, top: '60%', left: '70%', delay: -2, dur: 15, accent: th.accent2, opacity: '0a' },
    { size: 200, top: '30%', left: '50%', delay: -4, dur: 18, accent: th.accent1, opacity: '10' },
    { size: 90, top: '80%', left: '20%', delay: -6, dur: 14, accent: th.accent2, opacity: '08' },
    { size: 150, top: '5%', left: '85%', delay: -3, dur: 16, accent: th.accent1, opacity: '0e' },
  ];

  const particles = [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({
    size: [3, 2, 4, 2, 3, 2, 4, 3][i],
    left: `${10 + i * 11}%`,
    delay: i * -2,
    dur: 15 + i * 3,
  }));

  const stars = th.dark ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => ({
    top: `${5 + i * 9}%`,
    left: `${3 + i * 10}%`,
    delay: i * -0.7,
    dur: 3 + i * 0.5,
  })) : [];

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {/* Floating orbs */}
      {orbs.map((orb, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: orb.size,
          height: orb.size,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${orb.accent}${orb.opacity}, transparent 70%)`,
          top: orb.top,
          left: orb.left,
          animation: `orbFloat ${orb.dur}s ease-in-out infinite`,
          animationDelay: `${orb.delay}s`,
          filter: 'blur(40px)',
        }} />
      ))}
      
      {/* Rising particles */}
      {particles.map((p, i) => (
        <div key={`p${i}`} style={{
          position: 'absolute',
          width: p.size,
          height: p.size,
          borderRadius: '50%',
          background: `${th.accent1}44`,
          left: p.left,
          animation: `driftUp ${p.dur}s linear infinite`,
          animationDelay: `${p.delay}s`,
        }} />
      ))}
      
      {/* Stars (dark themes only) */}
      {stars.map((s, i) => (
        <div key={`s${i}`} style={{
          position: 'absolute',
          width: 2,
          height: 2,
          borderRadius: '50%',
          background: '#fff',
          top: s.top,
          left: s.left,
          animation: `twinkle ${s.dur}s ease-in-out infinite`,
          animationDelay: `${s.delay}s`,
        }} />
      ))}
    </div>
  );
}

/* ═══ Confetti ═══ */
export function Confetti({ trigger }) {
  const [pieces, setPieces] = useState([]);
  const prevTrigger = useRef(0);

  useEffect(() => {
    if (trigger <= prevTrigger.current) return;
    prevTrigger.current = trigger;

    const colors = ['#f4b860', '#e8644a', '#ff6b8a', '#64ffda', '#c084fc', '#fff', '#e8a87c'];
    const newPieces = Array.from({ length: 28 }, (_, i) => ({
      id: Date.now() + i,
      x: 10 + Math.random() * 80,
      size: 4 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 0.6,
      duration: 1.3 + Math.random() * 1,
      dx: (Math.random() - 0.5) * 60,
      shape: Math.random() > 0.5 ? '50%' : '2px',
    }));

    setPieces(newPieces);
    const timer = setTimeout(() => setPieces([]), 3000);
    return () => clearTimeout(timer);
  }, [trigger]);

  if (!pieces.length) return null;

  return (
    <>
      {pieces.map(p => (
        <div key={p.id} style={{
          position: 'fixed',
          top: -10,
          left: `${p.x}%`,
          width: p.size,
          height: p.size,
          background: p.color,
          borderRadius: p.shape,
          zIndex: 50,
          pointerEvents: 'none',
          marginLeft: p.dx,
          animation: `confettiFall ${p.duration}s ${p.delay}s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`,
        }} />
      ))}
    </>
  );
}

/* ═══ Progress Bar ═══ */
export function ProgressBar({ value, theme, height = 5 }) {
  const grd = `linear-gradient(90deg, ${theme.accent2}, ${theme.accent1})`;
  return (
    <div style={{
      width: '100%',
      height,
      background: `${theme.text}0a`,
      borderRadius: 10,
      overflow: 'hidden',
    }}>
      <div style={{
        height: '100%',
        width: `${Math.min(100, Math.max(0, value))}%`,
        borderRadius: 10,
        background: grd,
        transition: 'width 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }} />
    </div>
  );
}

/* ═══ Checkbox ═══ */
export function Checkbox({ checked, theme, onClick, size = 22 }) {
  const grd = `linear-gradient(135deg, ${theme.accent2}, ${theme.accent1})`;
  return (
    <div
      onClick={onClick}
      style={{
        width: size,
        height: size,
        borderRadius: 6,
        flexShrink: 0,
        cursor: 'pointer',
        border: checked ? 'none' : `2px solid ${theme.text}18`,
        background: checked ? grd : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.45,
        color: '#fff',
        fontWeight: 700,
        transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        transform: checked ? 'scale(1.1)' : 'scale(1)',
      }}
    >
      {checked ? '✓' : ''}
    </div>
  );
}

/* ═══ Button ═══ */
export function Button({ children, onClick, disabled, theme, variant = 'primary', style = {} }) {
  const grd = `linear-gradient(135deg, ${theme.accent2}, ${theme.accent1})`;
  
  const baseStyle = variant === 'primary' ? {
    background: grd,
    border: 'none',
    color: theme.dark ? '#1a1423' : '#fff',
    fontWeight: 800,
    boxShadow: `0 6px 24px ${theme.accent1}33`,
  } : {
    background: `${theme.text}08`,
    border: `1px solid ${theme.text}10`,
    color: theme.text,
    fontWeight: 600,
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        borderRadius: 12,
        padding: '12px 24px',
        cursor: disabled ? 'default' : 'pointer',
        fontSize: 14,
        fontFamily: 'inherit',
        width: '100%',
        textAlign: 'center',
        opacity: disabled ? 0.35 : 1,
        transition: 'opacity 0.3s, transform 0.2s',
        ...baseStyle,
        ...style,
      }}
    >
      {children}
    </button>
  );
}
