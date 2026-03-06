import React, { useState, useEffect, useRef } from 'react';

export function BreathingOverlay({ theme, onClose }) {
  const [phase, setPhase] = useState('');
  const [cycle, setCycle] = useState(0);
  const activeRef = useRef(true);
  const th = theme;

  useEffect(() => {
    activeRef.current = true;
    runCycle(0);
    return () => { activeRef.current = false; };
  }, []);

  const runCycle = (cy) => {
    if (!activeRef.current || cy >= 4) {
      if (activeRef.current) onClose();
      return;
    }
    setCycle(cy);
    
    setPhase('Inspire...');
    setTimeout(() => {
      if (!activeRef.current) return;
      setPhase('Retiens...');
      setTimeout(() => {
        if (!activeRef.current) return;
        setPhase('Expire...');
        setTimeout(() => {
          if (!activeRef.current) return;
          setPhase('Pause...');
          setTimeout(() => {
            if (!activeRef.current) return;
            runCycle(cy + 1);
          }, 2000);
        }, 4000);
      }, 4000);
    }, 4000);
  };

  const stop = () => {
    activeRef.current = false;
    onClose();
  };

  const isExpanded = phase === 'Inspire...' || phase === 'Retiens...';

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(8, 6, 16, 0.95)',
      backdropFilter: 'blur(24px)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 30,
    }}>
      {/* Breathing circle */}
      <div style={{
        width: isExpanded ? 200 : 90,
        height: isExpanded ? 200 : 90,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${th.accent1}30, ${th.accent2}10)`,
        border: `2px solid ${th.accent1}44`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 4s cubic-bezier(0.4, 0, 0.2, 1)',
        fontSize: 18,
        color: th.accent1,
        fontWeight: 300,
        animation: 'breatheGlow 4s ease-in-out infinite',
      }}>
        {phase}
      </div>

      <div style={{
        marginTop: 28,
        fontSize: 13,
        color: th.sub,
      }}>
        Cycle {cycle + 1} / 4
      </div>

      <button
        onClick={stop}
        style={{
          marginTop: 18,
          background: 'rgba(255,255,255,0.08)',
          border: 'none',
          borderRadius: 20,
          padding: '10px 24px',
          color: th.sub,
          cursor: 'pointer',
          fontSize: 13,
          fontFamily: 'inherit',
          fontWeight: 600,
          transition: 'background 0.2s',
        }}
      >
        Arrêter
      </button>
    </div>
  );
}
