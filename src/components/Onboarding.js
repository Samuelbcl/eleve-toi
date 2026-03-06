import React, { useState } from 'react';
import { FadeIn, AnimatedBackground } from './UI';
import { THEMES } from '../data/themes';
import { ONBOARDING_STEPS } from '../data/content';
import { generatePersonalContent } from '../data/ai';

export function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    notifCount: 3, notifFrom: '08:00', notifTo: '21:00',
    theme: 'aurora', lang: 'fr',
  });
  const [loading, setLoading] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
  const [aiContent, setAiContent] = useState(null);

  const set = (k, v) => setAnswers(p => ({ ...p, [k]: v }));
  const toggleMulti = (k, v) => {
    const cur = answers[k] || [];
    set(k, cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v]);
  };

  const th = THEMES.find(t => t.id === answers.theme) || THEMES[0];
  const grd = `linear-gradient(135deg, ${th.accent1}, ${th.accent2})`;
  const cur = ONBOARDING_STEPS[step];

  const canNext = () => {
    if (!cur) return false;
    if (['splash', 'notifications', 'theme'].includes(cur.tp)) return true;
    if (cur.tp === 'text') return (answers[cur.id] || '').trim().length > 0;
    if (cur.tp === 'choice') return !!answers[cur.id];
    if (cur.tp === 'multi') return (answers[cur.id] || []).length > 0;
    return true;
  };

  const next = async () => {
    if (step < ONBOARDING_STEPS.length - 1) {
      setStep(step + 1);
      return;
    }
    // Final step - generate content
    setLoading(true);
    const content = await generatePersonalContent(answers);
    setAiContent(content);
    setLoading(false);
    setShowFinal(true);
  };

  const complete = () => {
    onComplete({ ...answers, aiContent, createdAt: Date.now() });
  };

  const progress = ((step + 1) / ONBOARDING_STEPS.length) * 100;

  // Loading screen
  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: th.bg, fontFamily: "'Nunito',sans-serif", color: th.text, textAlign: 'center', padding: 40 }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 12 }}>Préparation de ton espace...</div>
      <div style={{ fontSize: 14, color: th.sub, maxWidth: 280 }}>Nous créons tes citations et affirmations personnalisées</div>
      <div style={{ marginTop: 28, width: 36, height: 36, border: `3px solid ${th.accent1}33`, borderTop: `3px solid ${th.accent1}`, borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
    </div>
  );

  // Final welcome screen
  if (showFinal) return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: th.bg, fontFamily: "'Nunito',sans-serif", color: th.text, textAlign: 'center', padding: 40, position: 'relative', overflow: 'hidden' }}>
      <AnimatedBackground theme={th} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <FadeIn><div style={{ fontSize: 15, color: th.sub, fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 10 }}>Bienvenue sur</div></FadeIn>
        <FadeIn delay={200}><h1 style={{ fontSize: 42, fontWeight: 900, background: grd, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 10 }}>Élève-toi</h1></FadeIn>
        <FadeIn delay={400}><p style={{ fontSize: 15, color: th.sub, maxWidth: 280, lineHeight: 1.6, marginBottom: 36 }}>{answers.name}, tout est prêt pour toi</p></FadeIn>
        <FadeIn delay={600}>
          <button onClick={complete} style={{ background: grd, border: 'none', borderRadius: 16, padding: '15px 44px', color: th.dark ? '#1a1423' : '#fff', fontWeight: 800, cursor: 'pointer', fontSize: 16, fontFamily: 'inherit', boxShadow: `0 8px 32px ${th.accent1}44` }}>
            Commencer mon voyage →
          </button>
        </FadeIn>
      </div>
    </div>
  );

  // Main onboarding flow
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: th.bg, fontFamily: "'Nunito',sans-serif", color: th.text, padding: '28px 22px 36px', position: 'relative', overflow: 'hidden' }}>
      <style>{`*{box-sizing:border-box;margin:0}::placeholder{color:${th.sub}55}input:focus{border-color:${th.accent1}55!important;outline:none}@keyframes orbFloat{0%,100%{transform:translate(0,0)}50%{transform:translate(10px,-10px)}}`}</style>

      {/* Progress bar */}
      {cur.tp !== 'splash' && (
        <div style={{ marginBottom: 22, position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            {step > 0 && <button onClick={() => setStep(step - 1)} style={{ background: 'none', border: 'none', color: th.sub, cursor: 'pointer', fontSize: 14, fontFamily: 'inherit', fontWeight: 600 }}>← Retour</button>}
            <div style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: `${th.sub}88`, fontWeight: 600 }}>{step + 1}/{ONBOARDING_STEPS.length}</span>
          </div>
          <div style={{ width: '100%', height: 4, background: `${th.text}0c`, borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, borderRadius: 10, background: grd, transition: 'width 0.5s ease' }} />
          </div>
        </div>
      )}

      {/* Skip button */}
      {cur.skippable && (
        <div style={{ textAlign: 'right', marginBottom: 6, position: 'relative', zIndex: 2 }}>
          <button onClick={next} style={{ background: 'none', border: 'none', color: th.sub, cursor: 'pointer', fontSize: 13, fontFamily: 'inherit', fontWeight: 600 }}>Ignorer →</button>
        </div>
      )}

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 2 }}>
        {/* Splash */}
        {cur.tp === 'splash' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', position: 'relative' }}>
            {cur.bgImg && <div style={{ position: 'absolute', inset: -40, backgroundImage: `url(${cur.bgImg})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.18, filter: 'blur(2px)' }} />}
            <div style={{ position: 'relative', zIndex: 1 }}>
              <FadeIn delay={100}>
                <h1 style={{ fontSize: 27, fontWeight: 900, lineHeight: 1.3, marginBottom: 14, background: grd, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', whiteSpace: 'pre-line' }}>{cur.title}</h1>
              </FadeIn>
              <FadeIn delay={300}>
                <p style={{ fontSize: 14.5, color: th.sub, maxWidth: 300, lineHeight: 1.65 }}>{cur.subtitle}</p>
              </FadeIn>
            </div>
          </div>
        )}

        {/* Text input */}
        {cur.tp === 'text' && (
          <FadeIn key={step}>
            <h2 style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.3, marginBottom: 24, background: grd, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{cur.question}</h2>
            <input
              style={{ width: '100%', background: `${th.text}0a`, border: `1px solid ${th.text}16`, borderRadius: 14, padding: '16px 18px', color: th.text, fontSize: 17, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' }}
              value={answers[cur.id] || ''}
              onChange={e => set(cur.id, e.target.value)}
              placeholder={cur.placeholder}
              autoFocus
              onKeyDown={e => e.key === 'Enter' && canNext() && next()}
            />
          </FadeIn>
        )}

        {/* Single choice */}
        {cur.tp === 'choice' && (
          <FadeIn key={step}>
            <h2 style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.3, marginBottom: 24, background: grd, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{cur.question}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {cur.options.map(([value, label, icon]) => (
                <div key={value} onClick={() => set(cur.id, value)} style={{
                  display: 'flex', alignItems: 'center', gap: 14, padding: '15px 18px', borderRadius: 16, cursor: 'pointer',
                  background: answers[cur.id] === value ? `${th.accent1}16` : `${th.text}06`,
                  border: answers[cur.id] === value ? `2px solid ${th.accent1}44` : `2px solid ${th.text}0a`,
                  transition: 'all 0.3s',
                }}>
                  <span style={{ fontSize: 22 }}>{icon}</span>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{label}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        )}

        {/* Multi choice */}
        {cur.tp === 'multi' && (
          <FadeIn key={step}>
            <h2 style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.3, marginBottom: 8, background: grd, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{cur.question}</h2>
            {cur.subtitle && <p style={{ fontSize: 13, color: th.sub, marginBottom: 20 }}>{cur.subtitle}</p>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {cur.options.map(([value, label, icon]) => {
                const selected = (answers[cur.id] || []).includes(value);
                return (
                  <div key={value} onClick={() => toggleMulti(cur.id, value)} style={{
                    display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderRadius: 16, cursor: 'pointer',
                    background: selected ? `${th.accent1}16` : `${th.text}06`,
                    border: selected ? `2px solid ${th.accent1}44` : `2px solid ${th.text}0a`,
                    transition: 'all 0.3s',
                  }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                      border: selected ? 'none' : `2px solid ${th.text}22`,
                      background: selected ? grd : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, color: '#fff', fontWeight: 700,
                    }}>{selected ? '✓' : ''}</div>
                    <span style={{ fontSize: 20 }}>{icon}</span>
                    <span style={{ fontSize: 14.5, fontWeight: 600 }}>{label}</span>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        )}

        {/* Notifications */}
        {cur.tp === 'notifications' && (
          <FadeIn key={step}>
            <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8, background: grd, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Tes rappels motivation</h2>
            <p style={{ fontSize: 13, color: th.sub, marginBottom: 22 }}>Quand veux-tu recevoir tes citations ?</p>
            <div style={{ background: `${th.text}08`, borderRadius: 16, padding: 20, marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: th.sub, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Fréquence</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {[1, 2, 3, 5].map(n => (
                  <div key={n} onClick={() => set('notifCount', n)} style={{
                    flex: 1, padding: '12px 6px', borderRadius: 12, textAlign: 'center', cursor: 'pointer',
                    background: answers.notifCount === n ? `${th.accent1}20` : `${th.text}06`,
                    border: answers.notifCount === n ? `2px solid ${th.accent1}44` : '2px solid transparent',
                  }}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: answers.notifCount === n ? th.accent1 : th.text }}>{n}</div>
                    <div style={{ fontSize: 10, color: th.sub }}>fois/jour</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {[['notifFrom', 'À partir de'], ['notifTo', "Jusqu'à"]].map(([key, label]) => (
                <div key={key} style={{ flex: 1, background: `${th.text}08`, borderRadius: 16, padding: 16 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: th.sub, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>{label}</div>
                  <input type="time" value={answers[key]} onChange={e => set(key, e.target.value)} style={{
                    width: '100%', background: 'transparent', border: `1px solid ${th.text}16`, borderRadius: 10, padding: 10, color: th.text, fontSize: 16, fontFamily: 'inherit', outline: 'none',
                  }} />
                </div>
              ))}
            </div>
          </FadeIn>
        )}

        {/* Theme */}
        {cur.tp === 'theme' && (
          <FadeIn key={step}>
            <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8, background: grd, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Choisis ton univers</h2>
            <p style={{ fontSize: 13, color: th.sub, marginBottom: 22 }}>L'ambiance qui te correspond</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {THEMES.map(t => (
                <div key={t.id} onClick={() => set('theme', t.id)} style={{
                  padding: 16, borderRadius: 16, cursor: 'pointer', textAlign: 'center',
                  background: answers.theme === t.id ? `${th.accent1}16` : `${th.text}06`,
                  border: answers.theme === t.id ? `2px solid ${th.accent1}44` : `2px solid ${th.text}0a`,
                  transition: 'all 0.3s',
                }}>
                  <div style={{ display: 'flex', gap: 4, justifyContent: 'center', marginBottom: 8 }}>
                    {t.preview.map((c, i) => <div key={i} style={{ width: 22, height: 22, borderRadius: 6, background: c }} />)}
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 700 }}>{t.name}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        )}
      </div>

      {/* Continue button */}
      <button onClick={next} disabled={!canNext()} style={{
        background: grd, border: 'none', borderRadius: 14, padding: '14px 24px',
        color: th.dark ? '#1a1423' : '#fff', fontWeight: 800, cursor: 'pointer',
        fontSize: 16, fontFamily: 'inherit', width: '100%', marginTop: 18,
        opacity: canNext() ? 1 : 0.35, transition: 'opacity 0.3s',
        boxShadow: `0 6px 24px ${th.accent1}33`,
        position: 'relative', zIndex: 2,
      }}>
        {cur.tp === 'splash' ? 'Continuer →' : step === ONBOARDING_STEPS.length - 1 ? 'Créer mon espace ✨' : 'Suivant →'}
      </button>
    </div>
  );
}
