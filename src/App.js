import React, { useState, useEffect } from 'react';
import './animations.css';
import { THEMES, MOODS, DAYS_FR, MONTHS_FR, LANG_FLAGS, LANG_CODES, getLangName } from './data/themes';
import { DEFAULT_CITATIONS, DEFAULT_AFFIRMATIONS, GOAL_SUGGESTIONS, JOURNAL_PROMPTS } from './data/content';
import { getDayKey, getGreeting, getDailyIndex, getStreak } from './data/utils';
import { usePersistedState } from './hooks/usePersistedState';
import { FadeIn, Card, Label, AnimatedBackground, Confetti, ProgressBar, Checkbox, Button } from './components/UI';
import { Onboarding } from './components/Onboarding';
import { NavBar } from './components/NavBar';
import { ChecklistCreator } from './components/ChecklistCreator';
import { Calendar } from './components/Calendar';
import { BreathingOverlay } from './components/Breathing';
import { t, getLocalizedGreeting, getMoodLabels } from './data/translations';

export default function App() {
  // Persisted state
  const [profile, setProfile] = usePersistedState('profile', null);
  const [moodLog, setMoodLog] = usePersistedState('mood', {});
  const [checklists, setChecklists] = usePersistedState('checklists', []);
  const [checklistProgress, setChecklistProgress] = usePersistedState('cl_progress', {});
  const [journalLog, setJournalLog] = usePersistedState('journal', {});
  const [goals, setGoals] = usePersistedState('goals', []);

  // UI state
  const [view, setView] = useState('home');
  const [subView, setSubView] = useState(null);
  const [journalEntry, setJournalEntry] = useState('');
  const [newGoal, setNewGoal] = useState('');
  const [showAffirmation, setShowAffirmation] = useState(false);
  const [showBreathing, setShowBreathing] = useState(false);
  const [showGoalSuggestions, setShowGoalSuggestions] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [editingName, setEditingName] = useState(false);
  const [editName, setEditName] = useState('');
  const [tempLang, setTempLang] = useState(null);

  const today = getDayKey();
  useEffect(() => { if (journalLog[today]) setJournalEntry(journalLog[today]); }, [today]);

  // Theme
  const theme = profile ? (THEMES.find(t => t.id === profile.theme) || THEMES[0]) : THEMES[0];
  const th = theme;
  const grd = `linear-gradient(135deg, ${th.accent1}, ${th.accent2})`;

  // Content
  const citations = profile?.aiContent?.citations || DEFAULT_CITATIONS;
  const affirmations = profile?.aiContent?.affirmations || DEFAULT_AFFIRMATIONS;
  const todayQuote = citations[getDailyIndex() % citations.length];
  const todayAffirmation = affirmations[getDailyIndex() % affirmations.length];
  const quoteObj = typeof todayQuote === 'string'
    ? { t: todayQuote, a: '' }
    : (todayQuote.text ? { t: todayQuote.text, a: todayQuote.author || '' } : todayQuote);

  const streak = getStreak(moodLog);
  const now = new Date();
  const dateStr = `${DAYS_FR[now.getDay()]} ${now.getDate()} ${MONTHS_FR[now.getMonth()]}`;
  const todayMood = moodLog[today];
  const goalsCompleted = goals.filter(g => g.done).length;
  const goalPercent = goals.length > 0 ? (goalsCompleted / goals.length) * 100 : 0;
  const currentLang = profile?.lang || 'fr';

  // Actions
  const setMood = (i) => {
    setMoodLog(prev => ({ ...prev, [today]: i }));
    if (i >= 2) setConfettiTrigger(t => t + 1);
  };

  const toggleChecklistItem = (clId, itemId) => {
    setChecklistProgress(prev => {
      const key = `${today}-${clId}`;
      const cur = prev[key] || {};
      return { ...prev, [key]: { ...cur, [itemId]: !cur[itemId] } };
    });
  };

  const getChecklistProgress = (clId) => checklistProgress[`${today}-${clId}`] || {};

  const toggleGoal = (id) => setGoals(prev => prev.map(g => g.id === id ? { ...g, done: !g.done } : g));
  const addGoal = (text) => {
    const t = text || newGoal;
    if (!t.trim()) return;
    setGoals(prev => [...prev, { id: Date.now(), text: t.trim(), done: false }]);
    setNewGoal('');
  };
  const removeGoal = (id) => setGoals(prev => prev.filter(g => g.id !== id));
  const saveJournal = () => { if (!journalEntry.trim()) return; setJournalLog(prev => ({ ...prev, [today]: journalEntry })); };
  const deleteChecklist = (id) => setChecklists(prev => prev.filter(c => c.id !== id));

  const navigate = (v) => { setView(v); setSubView(null); };

  // Not onboarded yet
  if (!profile) return <Onboarding onComplete={(p) => setProfile(p)} />;

  return (
    <div style={{ minHeight: '100vh', background: th.bg, fontFamily: "'Nunito', sans-serif", color: th.text, position: 'relative', overflow: 'hidden' }}>
      <style>{`::placeholder{color:${th.sub}55}textarea:focus,input:focus{border-color:${th.accent1}44!important;outline:none}`}</style>

      <AnimatedBackground theme={th} />
      <Confetti trigger={confettiTrigger} />

      {/* Affirmation overlay */}
      {showAffirmation && (
        <div onClick={() => setShowAffirmation(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(8,6,16,0.93)', backdropFilter: 'blur(24px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 30, padding: 36, textAlign: 'center', cursor: 'pointer' }}>
          <FadeIn>
            <div style={{ fontSize: 52, marginBottom: 24 }}>✨</div>
            <div style={{ fontSize: 24, fontWeight: 300, lineHeight: 1.6, color: th.accent1, maxWidth: 360, fontStyle: 'italic' }}>
              « {typeof todayAffirmation === 'string' ? todayAffirmation : todayAffirmation.t || todayAffirmation} »
            </div>
            <div style={{ marginTop: 36, background: 'rgba(255,255,255,0.08)', borderRadius: 28, padding: '11px 28px', color: '#fff', fontSize: 13, fontWeight: 600 }}>{t('close_touch', currentLang)}</div>
          </FadeIn>
        </div>
      )}

      {/* Breathing overlay */}
      {showBreathing && <BreathingOverlay theme={th} onClose={() => setShowBreathing(false)} />}

      <div style={{ maxWidth: 460, margin: '0 auto', padding: '18px 18px 108px', position: 'relative', zIndex: 1 }}>

        {/* ═══ HOME ═══ */}
        {view === 'home' && subView === null && (
          <>
            <FadeIn>
              <div style={{ textAlign: 'center', padding: '24px 0 4px' }}>
                <div style={{ fontSize: 10.5, letterSpacing: 3.5, textTransform: 'uppercase', color: `${th.sub}99`, marginBottom: 7 }}>{dateStr}</div>
                <h1 style={{ fontSize: 28, fontWeight: 900, background: grd, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>
                  {getLocalizedGreeting(currentLang)}, {profile.name} ☀️
                </h1>
                {streak > 0 && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: `${th.accent1}12`, border: `1px solid ${th.accent1}28`, borderRadius: 26, padding: '5px 14px', marginTop: 10, fontSize: 12.5, color: th.accent1, fontWeight: 700 }}>
                    🔥 {streak} {streak > 1 ? t('days', currentLang) : t('day', currentLang)}
                  </div>
                )}
              </div>
            </FadeIn>

            {/* Quote */}
            <Card delay={50} glow theme={th}>
              <Label theme={th}>{t('quote_of_day', currentLang)}</Label>
              <div style={{ marginTop: 8, fontSize: 16, lineHeight: 1.65, fontStyle: 'italic', fontWeight: 300 }}>
                « {quoteObj.t} »
              </div>
              {quoteObj.a && <div style={{ fontSize: 12.5, color: `${th.accent1}cc`, marginTop: 8, fontWeight: 700 }}>— {quoteObj.a}</div>}
            </Card>

            {/* Mood */}
            <Card delay={100} theme={th}>
              <Label theme={th}>{t('how_feel', currentLang)}</Label>
              <div style={{ display: 'flex', gap: 5, marginTop: 10 }}>
                {MOODS.map((m, i) => (
                  <div key={i} onClick={() => setMood(i)} style={{
                    flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                    padding: '11px 0', borderRadius: 13, cursor: 'pointer',
                    border: todayMood === i ? `2px solid ${m.color}` : '2px solid transparent',
                    background: todayMood === i ? `${m.color}1e` : `${th.text}04`,
                    transition: 'all 0.35s cubic-bezier(0.34,1.56,0.64,1)',
                    transform: todayMood === i ? 'scale(1.07)' : 'scale(1)',
                  }}>
                    <span style={{ fontSize: 24, transition: 'transform 0.3s', transform: todayMood === i ? 'scale(1.2)' : 'scale(1)' }}>{m.emoji}</span>
                    <span style={{ fontSize: 8, fontWeight: 700, textTransform: 'uppercase', color: todayMood === i ? m.color : `${th.sub}77` }}>{getMoodLabels(currentLang)[i]}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Checklists */}
            {checklists.map((cl, ci) => {
              const prog = getChecklistProgress(cl.id);
              const done = cl.items.filter(it => prog[it.id]).length;
              const pct = cl.items.length > 0 ? (done / cl.items.length) * 100 : 0;
              return (
                <Card key={cl.id} delay={150 + ci * 50} theme={th}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                    <Label theme={th}>{cl.icon} {cl.name}</Label>
                    <span style={{ fontSize: 12, fontWeight: 700, color: th.accent1 }}>{done}/{cl.items.length}</span>
                  </div>
                  <ProgressBar value={pct} theme={th} />
                  <div style={{ marginTop: 10 }}>
                    {cl.items.map((it, ii) => {
                      const isDone = prog[it.id];
                      return (
                        <div key={it.id} onClick={() => toggleChecklistItem(cl.id, it.id)} style={{
                          display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0',
                          borderBottom: ii < cl.items.length - 1 ? `1px solid ${th.text}06` : 'none',
                          cursor: 'pointer', opacity: isDone ? 0.4 : 1, transition: 'opacity 0.3s',
                        }}>
                          <Checkbox checked={isDone} theme={th} />
                          <span style={{ fontSize: 14, marginRight: 4 }}>{it.icon}</span>
                          <span style={{ fontSize: 13, textDecoration: isDone ? 'line-through' : 'none', color: isDone ? `${th.sub}77` : th.text }}>{it.text}</span>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              );
            })}

            {checklists.length === 0 && (
              <Card delay={150} theme={th}>
                <div style={{ textAlign: 'center', padding: '14px 0' }}>
                  <div style={{ fontSize: 32, marginBottom: 6 }}>📋</div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>{t('create_first_routine', currentLang)}</div>
                  <Button theme={th} onClick={() => setSubView('create-checklist')} style={{ width: 'auto', display: 'inline-block', padding: '10px 24px' }}>{t('create', currentLang)}</Button>
                </div>
              </Card>
            )}

            {/* Goals */}
            <Card delay={200} theme={th}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <Label theme={th}>{t('daily_goals', currentLang)}</Label>
                <span style={{ fontSize: 12, fontWeight: 700, color: th.accent2 }}>{goalsCompleted}/{goals.length}</span>
              </div>
              {goals.length > 0 && <ProgressBar value={goalPercent} theme={th} />}
              <div style={{ marginTop: 10 }}>
                {goals.map(g => (
                  <div key={g.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0', borderBottom: `1px solid ${th.text}05`, opacity: g.done ? 0.4 : 1 }}>
                    <Checkbox checked={g.done} theme={th} onClick={() => toggleGoal(g.id)} />
                    <span style={{ flex: 1, fontSize: 13, textDecoration: g.done ? 'line-through' : 'none', color: g.done ? `${th.sub}77` : th.text }}>{g.text}</span>
                    <button onClick={() => removeGoal(g.id)} style={{ background: 'none', border: 'none', color: `${th.sub}44`, cursor: 'pointer', fontSize: 14 }}>×</button>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <input
                  style={{ flex: 1, background: `${th.text}0a`, border: `1px solid ${th.text}12`, borderRadius: 11, padding: '9px 12px', color: th.text, fontSize: 13, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
                  value={newGoal}
                  onChange={e => setNewGoal(e.target.value)}
                  placeholder={t('new_goal', currentLang)}
                  onKeyDown={e => e.key === 'Enter' && addGoal()}
                />
                <button onClick={() => addGoal()} style={{ background: grd, border: 'none', borderRadius: 11, padding: '9px 16px', color: th.dark ? '#1a1423' : '#fff', fontWeight: 800, cursor: 'pointer', fontSize: 14, fontFamily: 'inherit' }}>+</button>
              </div>
              <button onClick={() => setShowGoalSuggestions(!showGoalSuggestions)} style={{ background: 'none', border: 'none', color: th.accent1, cursor: 'pointer', fontSize: 11.5, fontFamily: 'inherit', fontWeight: 700, marginTop: 8, padding: 0 }}>
                {showGoalSuggestions ? `${t('hide', currentLang)} ▲` : `${t('goal_ideas', currentLang)} ▼`}
              </button>
              {showGoalSuggestions && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                  {GOAL_SUGGESTIONS.filter(s => !goals.some(g => g.text === `${s.icon} ${s.text}`)).map(s => (
                    <div key={s.text} onClick={() => addGoal(`${s.icon} ${s.text}`)} style={{
                      display: 'flex', alignItems: 'center', gap: 4, padding: '6px 11px', borderRadius: 16,
                      background: `${th.text}08`, border: `1px solid ${th.text}0a`, cursor: 'pointer', fontSize: 11.5,
                    }}>
                      <span>{s.icon}</span>{s.text}
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Quick tools */}
            <FadeIn delay={250}>
              <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                {[
                  { icon: '✨', label: t('affirmation', currentLang), action: () => setShowAffirmation(true) },
                  { icon: '🫁', label: t('breathing', currentLang), action: () => setShowBreathing(true) },
                  { icon: '📝', label: t('journal', currentLang), action: () => navigate('journal') },
                ].map(tool => (
                  <button key={tool.label} onClick={tool.action} style={{
                    flex: 1, padding: '14px 6px', borderRadius: 13,
                    background: `${th.text}06`, border: `1px solid ${th.text}09`,
                    color: th.text, cursor: 'pointer', textAlign: 'center',
                    fontSize: 10.5, fontFamily: 'inherit', fontWeight: 700,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                    transition: 'all 0.2s',
                  }}>
                    <span style={{ fontSize: 22 }}>{tool.icon}</span>
                    {tool.label}
                  </button>
                ))}
              </div>
            </FadeIn>
          </>
        )}

        {/* Create checklist sub-view */}
        {subView === 'create-checklist' && (
          <div style={{ paddingTop: 16 }}>
            <ChecklistCreator
              theme={th}
              onSave={(cl) => { setChecklists(prev => [...prev, cl]); setSubView(null); }}
              onCancel={() => setSubView(null)}
            />
          </div>
        )}

        {/* ═══ JOURNAL ═══ */}
        {view === 'journal' && subView === null && (
          <>
            <FadeIn>
              <div style={{ textAlign: 'center', padding: '24px 0 4px' }}>
                <h1 style={{ fontSize: 22, fontWeight: 900, background: grd, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t('my_journal', currentLang)}</h1>
              </div>
            </FadeIn>
            <Card delay={50} theme={th}>
              <Label theme={th}>{t('thoughts', currentLang)}</Label>
              <textarea
                style={{ width: '100%', minHeight: 130, marginTop: 10, background: `${th.text}08`, border: `1px solid ${th.text}0e`, borderRadius: 14, padding: 14, color: th.text, fontSize: 14, outline: 'none', resize: 'vertical', fontFamily: 'inherit', lineHeight: 1.7, boxSizing: 'border-box' }}
                value={journalEntry}
                onChange={e => setJournalEntry(e.target.value)}
                placeholder={t('write_thoughts', currentLang)}
              />
              <Button theme={th} onClick={saveJournal} style={{ marginTop: 10 }}>{t('save', currentLang)}</Button>
              {journalLog[today] && <div style={{ marginTop: 8, fontSize: 12, color: '#7c8b6f', textAlign: 'center' }}>{t('saved', currentLang)}</div>}
            </Card>
            <Card delay={100} theme={th}>
              <Label theme={th}>{t('writing_ideas', currentLang)}</Label>
              {JOURNAL_PROMPTS.map((p, i) => (
                <div key={i} onClick={() => setJournalEntry(prev => prev + (prev ? '\n\n' : '') + p + '\n')} style={{
                  padding: '9px 0', borderBottom: i < JOURNAL_PROMPTS.length - 1 ? `1px solid ${th.text}05` : 'none',
                  fontSize: 13, color: th.sub, cursor: 'pointer', transition: 'all 0.2s',
                }}>
                  → {p}
                </div>
              ))}
            </Card>
          </>
        )}

        {/* ═══ STATS ═══ */}
        {view === 'stats' && subView === null && (
          <>
            <FadeIn>
              <div style={{ textAlign: 'center', padding: '24px 0 4px' }}>
                <h1 style={{ fontSize: 22, fontWeight: 900, background: grd, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t('stats', currentLang)}</h1>
              </div>
            </FadeIn>
            <Card delay={50} theme={th}>
              <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
                {[
                  { val: streak, label: t('streak', currentLang), icon: '🔥', color: th.accent1 },
                  { val: Object.keys(moodLog).length, label: t('checkins', currentLang), icon: '✅', color: th.accent2 },
                  { val: Object.keys(journalLog).length, label: t('entries', currentLang), icon: '📝', color: '#e8a87c' },
                ].map((s, i) => (
                  <FadeIn key={i} delay={80 + i * 50}>
                    <div>
                      <div style={{ fontSize: 13, marginBottom: 3 }}>{s.icon}</div>
                      <div style={{ fontSize: 34, fontWeight: 900, color: s.color, lineHeight: 1 }}>{s.val}</div>
                      <div style={{ fontSize: 9.5, color: th.sub, marginTop: 4, textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 700 }}>{s.label}</div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </Card>

            {/* Average mood */}
            {(() => {
              const vals = Object.values(moodLog).filter(v => typeof v === 'number');
              const avg = vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
              if (avg === null) return null;
              const mood = MOODS[Math.round(avg)];
              const displayAvg = avg + 1; // Convert 0-4 scale to 1-5 for display
              return (
                <Card delay={120} theme={th}>
                  <Label theme={th}>{t('avg_mood', currentLang)}</Label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 8 }}>
                    <span style={{ fontSize: 38 }}>{mood.emoji}</span>
                    <div>
                      <div style={{ fontSize: 20, fontWeight: 800, color: mood.color }}>{displayAvg.toFixed(1)} / 5</div>
                      <div style={{ fontSize: 12, color: th.sub }}>{getMoodLabels(currentLang)[Math.round(avg)]} {t('average', currentLang)}</div>
                    </div>
                  </div>
                </Card>
              );
            })()}

            {/* Calendar */}
            <Card delay={180} theme={th}>
              <Calendar moodLog={moodLog} theme={th} />
            </Card>
          </>
        )}

        {/* ═══ PROFILE ═══ */}
        {view === 'profile' && subView === null && (
          <>
            <FadeIn>
              <div style={{ textAlign: 'center', padding: '24px 0 4px' }}>
                {/* Avatar */}
                <div style={{
                  width: 88, height: 88, borderRadius: '50%', background: grd,
                  margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 36, fontWeight: 900, color: th.dark ? '#1a1423' : '#fff',
                  overflow: 'hidden', boxShadow: `0 4px 20px ${th.accent1}33`,
                }}>
                  {profile.avatar ? (
                    <img src={profile.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    (profile.name || '?')[0].toUpperCase()
                  )}
                </div>
                <h1 style={{ fontSize: 22, fontWeight: 900, color: th.text }}>{profile.name}</h1>
                <div style={{ fontSize: 12, color: th.sub, marginTop: 5 }}>
                  {profile.situation === 'etudiant' ? '🎓 Étudiant·e' : profile.situation === 'salarie' ? '💼 Salarié·e' : profile.situation === 'entrepreneur' ? '🚀 Entrepreneur·e' : profile.situation === 'recherche' ? '🔍 En recherche' : profile.situation === 'parent' ? '🏠 Parent' : `✨ ${profile.situation || ''}`}
                </div>
                {/* Edit profile button */}
                <button onClick={() => setSubView('edit-profile')} style={{
                  marginTop: 14, background: `${th.text}08`, border: `1px solid ${th.text}12`,
                  borderRadius: 20, padding: '8px 24px', color: th.text, cursor: 'pointer',
                  fontSize: 12.5, fontFamily: 'inherit', fontWeight: 700,
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                }}>
                  ✏️ Modifier le profil
                </button>
              </div>
            </FadeIn>

            {/* Checklists management */}
            <Card delay={50} theme={th}>
              <Label theme={th}>{t('checklists', currentLang)} ({checklists.length})</Label>
              {checklists.map(cl => (
                <div key={cl.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${th.text}06` }}>
                  <span style={{ fontSize: 13.5 }}>{cl.icon} {cl.name} <span style={{ color: `${th.sub}88`, fontSize: 12 }}>({cl.items.length})</span></span>
                  <button onClick={() => deleteChecklist(cl.id)} style={{ background: 'none', border: 'none', color: `${th.accent2}88`, cursor: 'pointer', fontSize: 12, fontFamily: 'inherit' }}>{t('delete', currentLang)}</button>
                </div>
              ))}
              <Button theme={th} variant="secondary" onClick={() => setSubView('create-checklist')} style={{ marginTop: 10 }}>{t('new_checklist', currentLang)}</Button>
            </Card>

            {/* Settings */}
            <Card delay={100} theme={th}>
              <Label theme={th}>{t('settings', currentLang)}</Label>
              <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>

                {/* Language */}
                <div style={{ background: `${th.text}06`, borderRadius: 12, padding: 12 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 2, color: th.sub, textTransform: 'uppercase', marginBottom: 8 }}>{t('language', currentLang)}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 5 }}>
                    {LANG_CODES.map(c => (
                      <div key={c} onClick={() => setTempLang(c)} style={{
                        padding: '6px 3px', borderRadius: 7, textAlign: 'center', cursor: 'pointer', fontSize: 10.5, fontWeight: 600,
                        background: (tempLang || currentLang) === c ? `${th.accent1}1a` : 'transparent',
                        border: (tempLang || currentLang) === c ? `1.5px solid ${th.accent1}40` : '1.5px solid transparent',
                        transition: 'all 0.2s',
                      }}>
                        {LANG_FLAGS[c]} {getLangName(c, currentLang)}
                      </div>
                    ))}
                  </div>
                  {tempLang && tempLang !== currentLang && (
                    <button onClick={() => { setProfile(p => ({ ...p, lang: tempLang })); setTempLang(null); }} style={{
                      marginTop: 10, width: '100%', background: grd, border: 'none', borderRadius: 10, padding: '10px',
                      color: th.dark ? '#1a1423' : '#fff', fontWeight: 800, cursor: 'pointer', fontSize: 13, fontFamily: 'inherit',
                    }}>
                      {t('save_language', currentLang)}
                    </button>
                  )}
                </div>

                {/* Theme */}
                <div style={{ background: `${th.text}06`, borderRadius: 12, padding: 12 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 2, color: th.sub, textTransform: 'uppercase', marginBottom: 8 }}>{t('theme_label', currentLang)}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 7 }}>
                    {THEMES.map(t => (
                      <div key={t.id} onClick={() => setProfile(p => ({ ...p, theme: t.id }))} style={{
                        padding: 10, borderRadius: 10, textAlign: 'center', cursor: 'pointer',
                        background: profile.theme === t.id ? `${th.accent1}14` : 'transparent',
                        border: profile.theme === t.id ? `1.5px solid ${th.accent1}40` : '1.5px solid transparent',
                        transition: 'all 0.2s',
                      }}>
                        <div style={{ display: 'flex', gap: 3, justifyContent: 'center', marginBottom: 5 }}>
                          {t.preview.map((c, i) => <div key={i} style={{ width: 14, height: 14, borderRadius: 4, background: c }} />)}
                        </div>
                        <div style={{ fontSize: 10, fontWeight: 700 }}>{t.name}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reset */}
                <button onClick={() => {
                  if (window.confirm(t('redo_confirm', currentLang))) {
                    setProfile(null);
                  }
                }} style={{
                  width: '100%', background: 'transparent', border: `1px solid ${th.accent2}33`,
                  borderRadius: 11, padding: '10px', color: th.accent2, cursor: 'pointer',
                  fontSize: 12.5, fontFamily: 'inherit', fontWeight: 600, textAlign: 'center',
                }}>
                  {t('redo_onboarding', currentLang)}
                </button>
              </div>
            </Card>
          </>
        )}

        {/* ═══ EDIT PROFILE ═══ */}
        {subView === 'edit-profile' && (
          <div style={{ paddingTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, background: grd, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Modifier le profil
              </h2>
              <button onClick={() => setSubView(null)} style={{ background: 'none', border: 'none', color: th.sub, cursor: 'pointer', fontSize: 22 }}>×</button>
            </div>

            {/* Photo */}
            <Card theme={th}>
              <Label theme={th}>📷 Photo de profil</Label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 12 }}>
                <div style={{
                  width: 72, height: 72, borderRadius: '50%', background: grd, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 30, fontWeight: 900, color: th.dark ? '#1a1423' : '#fff',
                  overflow: 'hidden',
                }}>
                  {profile.avatar ? (
                    <img src={profile.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    (profile.name || '?')[0].toUpperCase()
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <label style={{
                    background: grd, border: 'none', borderRadius: 10, padding: '9px 18px',
                    color: th.dark ? '#1a1423' : '#fff', fontWeight: 700, cursor: 'pointer',
                    fontSize: 12.5, fontFamily: 'inherit', textAlign: 'center',
                  }}>
                    Choisir une photo
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                          setProfile(p => ({ ...p, avatar: ev.target.result }));
                        };
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                  {profile.avatar && (
                    <button onClick={() => setProfile(p => ({ ...p, avatar: null }))} style={{
                      background: 'none', border: `1px solid ${th.accent2}44`, borderRadius: 10,
                      padding: '7px 14px', color: th.accent2, cursor: 'pointer',
                      fontSize: 11.5, fontFamily: 'inherit', fontWeight: 600,
                    }}>
                      Supprimer la photo
                    </button>
                  )}
                </div>
              </div>
            </Card>

            {/* Name */}
            <Card theme={th} delay={50}>
              <Label theme={th}>✏️ Nom</Label>
              <input
                style={{
                  width: '100%', marginTop: 10, background: `${th.text}0a`,
                  border: `1px solid ${th.text}14`, borderRadius: 12, padding: '12px 14px',
                  color: th.text, fontSize: 16, fontWeight: 700, outline: 'none',
                  fontFamily: 'inherit', boxSizing: 'border-box',
                }}
                value={editName || profile.name || ''}
                onChange={e => setEditName(e.target.value)}
                placeholder="Ton nom..."
              />
            </Card>

            {/* Save */}
            <Button
              theme={th}
              onClick={() => {
                if (editName && editName.trim()) {
                  setProfile(p => ({ ...p, name: editName.trim() }));
                }
                setSubView(null);
                setEditName('');
              }}
              style={{ marginTop: 16 }}
            >
              ✓ Sauvegarder les modifications
            </Button>
          </div>
        )}
      </div>

      <NavBar currentView={view} onNavigate={navigate} theme={th} lang={currentLang} />
    </div>
  );
}
