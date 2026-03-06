import React, { useState } from 'react';
import { MOODS, MONTHS_FR } from '../data/themes';
import { getDayKey } from '../data/utils';

export function Calendar({ moodLog, theme }) {
  const [viewDate, setViewDate] = useState(new Date());
  const th = theme;
  
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDow = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
  
  const now = new Date();
  const isCurrentMonth = month === now.getMonth() && year === now.getFullYear();
  const today = getDayKey();

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => {
    if (!isCurrentMonth) {
      setViewDate(new Date(year, month + 1, 1));
    }
  };

  const days = [];
  for (let i = 1; i <= daysInMonth; i++) {
    const d = new Date(year, month, i);
    const key = getDayKey(d);
    days.push({ day: i, key, mood: moodLog[key] });
  }

  return (
    <div>
      {/* Month navigation */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
      }}>
        <button
          onClick={prevMonth}
          style={{
            background: 'none',
            border: 'none',
            color: th.sub,
            cursor: 'pointer',
            fontSize: 20,
            fontFamily: 'inherit',
            padding: '4px 10px',
            borderRadius: 8,
            transition: 'background 0.2s',
          }}
        >
          ‹
        </button>
        
        <div style={{
          fontSize: 14,
          fontWeight: 800,
          color: th.text,
          letterSpacing: 0.5,
        }}>
          {MONTHS_FR[month]} {year}
        </div>
        
        <button
          onClick={nextMonth}
          disabled={isCurrentMonth}
          style={{
            background: 'none',
            border: 'none',
            color: isCurrentMonth ? `${th.sub}33` : th.sub,
            cursor: isCurrentMonth ? 'default' : 'pointer',
            fontSize: 20,
            fontFamily: 'inherit',
            padding: '4px 10px',
            borderRadius: 8,
          }}
        >
          ›
        </button>
      </div>

      {/* Day headers */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        gap: 4,
      }}>
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
          <div key={i} style={{
            textAlign: 'center',
            fontSize: 9,
            color: `${th.sub}77`,
            fontWeight: 700,
            paddingBottom: 4,
          }}>
            {d}
          </div>
        ))}

        {/* Empty cells for alignment */}
        {Array.from({ length: firstDow }, (_, i) => (
          <div key={`blank-${i}`} />
        ))}

        {/* Day cells */}
        {days.map(d => {
          const hasMood = d.mood !== undefined;
          const mood = hasMood ? MOODS[d.mood] : null;
          const bgColor = hasMood
            ? `${mood.color}${d.mood >= 3 ? 'cc' : '77'}`
            : `${th.text}08`;
          const isToday = d.key === today;

          return (
            <div
              key={d.key}
              title={hasMood ? mood.label : ''}
              style={{
                aspectRatio: '1',
                borderRadius: 6,
                background: bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 8,
                color: hasMood ? '#fff' : `${th.sub}33`,
                fontWeight: 700,
                border: isToday ? `2px solid ${th.accent1}` : '1px solid transparent',
                cursor: 'default',
                transition: 'all 0.2s',
              }}
            >
              {d.day}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{
        display: 'flex',
        gap: 8,
        marginTop: 10,
        justifyContent: 'center',
        flexWrap: 'wrap',
      }}>
        {MOODS.map(m => (
          <div key={m.label} style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 9,
            color: th.sub,
          }}>
            <div style={{
              width: 8,
              height: 8,
              borderRadius: 3,
              background: `${m.color}aa`,
            }} />
            {m.label}
          </div>
        ))}
      </div>
    </div>
  );
}
