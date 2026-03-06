import React, { useState } from 'react';
import { Card, Label, Button, FadeIn } from './UI';
import { RITUAL_SUGGESTIONS, CHECKLIST_TEMPLATES } from '../data/content';

export function ChecklistCreator({ theme, onSave, onCancel }) {
  const th = theme;
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [started, setStarted] = useState(false);
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('✨');
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState('');

  const ICONS = ['🌅','🌙','💪','🚀','🌿','🎯','📚','🧘','🎨','💼','🏃','❤️','🧹','🎵','✨','🔥'];

  const addItem = (text, itemIcon) => {
    if (!text.trim()) return;
    setItems(prev => [...prev, {
      id: String(Date.now() + Math.random()),
      text: text.trim(),
      icon: itemIcon || '•',
    }]);
    setNewItem('');
  };

  const removeItem = (id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const selectTemplate = (template) => {
    setSelectedTemplate(template.category);
    setName(template.name);
    setIcon(template.icon);
    setStarted(true);
  };

  const save = () => {
    if (!name.trim() || items.length === 0) return;
    onSave({
      id: Date.now(),
      name: name.trim(),
      icon,
      items,
    });
  };

  const suggestions = selectedTemplate ? (RITUAL_SUGGESTIONS[selectedTemplate] || []) : [];
  const grd = `linear-gradient(135deg, ${th.accent2}, ${th.accent1})`;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <h2 style={{
          fontSize: 20,
          fontWeight: 800,
          background: grd,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Nouvelle checklist
        </h2>
        <button onClick={onCancel} style={{
          background: 'none', border: 'none', color: th.sub,
          cursor: 'pointer', fontSize: 22,
        }}>×</button>
      </div>

      {/* Template selection */}
      {!started && (
        <Card theme={th}>
          <Label theme={th}>Commence avec un modèle</Label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
            {CHECKLIST_TEMPLATES.map(t => (
              <div
                key={t.name}
                onClick={() => selectTemplate(t)}
                style={{
                  padding: '16px 12px',
                  borderRadius: 14,
                  cursor: 'pointer',
                  textAlign: 'center',
                  background: `${th.text}06`,
                  border: `1px solid ${th.text}0d`,
                  transition: 'all 0.3s',
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 6 }}>{t.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{t.name}</div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Name & Icon */}
      {started && (
        <>
          <Card theme={th}>
            <Label theme={th}>Nom & icône</Label>
            <input
              style={{
                width: '100%',
                marginTop: 10,
                background: `${th.text}0a`,
                border: `1px solid ${th.text}14`,
                borderRadius: 12,
                padding: '11px 14px',
                color: th.text,
                fontSize: 14,
                outline: 'none',
                fontFamily: 'inherit',
                boxSizing: 'border-box',
              }}
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Nom de ta checklist..."
            />
            <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
              {ICONS.map(ic => (
                <div
                  key={ic}
                  onClick={() => setIcon(ic)}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 18,
                    cursor: 'pointer',
                    background: icon === ic ? `${th.accent1}22` : `${th.text}06`,
                    border: icon === ic ? `2px solid ${th.accent1}55` : '2px solid transparent',
                    transition: 'all 0.2s',
                  }}
                >
                  {ic}
                </div>
              ))}
            </div>
          </Card>

          {/* Suggestions */}
          {suggestions.length > 0 && (
            <Card theme={th} delay={60}>
              <Label theme={th}>💡 Suggestions — touche pour ajouter</Label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                {suggestions
                  .filter(s => !items.some(i => i.text === s.text))
                  .map(s => (
                    <div
                      key={s.text}
                      onClick={() => addItem(s.text, s.icon)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '8px 14px',
                        borderRadius: 20,
                        background: `${th.text}08`,
                        border: `1px solid ${th.text}0c`,
                        cursor: 'pointer',
                        fontSize: 13,
                        transition: 'all 0.2s',
                      }}
                    >
                      <span>{s.icon}</span> {s.text}
                    </div>
                  ))}
              </div>
            </Card>
          )}

          {/* Current items */}
          <Card theme={th} delay={120}>
            <Label theme={th}>Éléments ({items.length})</Label>
            {items.map((item, idx) => (
              <div key={item.id} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 0',
                borderBottom: idx < items.length - 1 ? `1px solid ${th.text}06` : 'none',
              }}>
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                <span style={{ flex: 1, fontSize: 14 }}>{item.text}</span>
                <button
                  onClick={() => removeItem(item.id)}
                  style={{ background: 'none', border: 'none', color: `${th.sub}77`, cursor: 'pointer', fontSize: 16 }}
                >×</button>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <input
                style={{
                  flex: 1,
                  background: `${th.text}0a`,
                  border: `1px solid ${th.text}14`,
                  borderRadius: 12,
                  padding: '10px 12px',
                  color: th.text,
                  fontSize: 13.5,
                  outline: 'none',
                  fontFamily: 'inherit',
                  boxSizing: 'border-box',
                }}
                value={newItem}
                onChange={e => setNewItem(e.target.value)}
                placeholder="Ajouter un élément..."
                onKeyDown={e => e.key === 'Enter' && addItem(newItem, '•')}
              />
              <button
                onClick={() => addItem(newItem, '•')}
                style={{
                  background: grd,
                  border: 'none',
                  borderRadius: 12,
                  padding: '10px 18px',
                  color: th.dark ? '#1a1423' : '#fff',
                  fontWeight: 800,
                  cursor: 'pointer',
                  fontSize: 15,
                  fontFamily: 'inherit',
                }}
              >+</button>
            </div>
          </Card>

          <Button
            theme={th}
            onClick={save}
            disabled={!name.trim() || items.length === 0}
            style={{ marginTop: 18 }}
          >
            Créer la checklist ✨
          </Button>
        </>
      )}
    </div>
  );
}
