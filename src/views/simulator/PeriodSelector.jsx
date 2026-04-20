import React from 'react';
import { MONTHS } from '../../models/constants';

const PeriodSelector = ({ 
  selMonths, 
  selZone, 
  getUsedSlots, 
  toggleMonth,
  usedSlotsCache 
}) => {
  return (
    <div className="card">
      <span className="label">3 — Période de diffusion</span>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8 }}>
        {MONTHS.map((m, i) => {
          const used = getUsedSlots?.(selZone, m) || usedSlotsCache?.[`${selZone}_${m}`] || 0;
          const pct = (used / 12) * 100;
          const isActive = selMonths.includes(m);
          return (
            <div 
              key={m} 
              onClick={() => toggleMonth(m)}
              style={{ 
                cursor: "pointer", 
                padding: "10px 6px", 
                border: `1px solid ${isActive ? "#FF0000" : "#1e1e1e"}`, 
                background: isActive ? "rgba(255,0,0,0.08)" : "#0a0a0a", 
                textAlign: "center", 
                transition: "all 0.12s" 
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 700, color: isActive ? "#FF0000" : "#aaa" }}>
                {m}
              </div>
              <div className="dispo-bar" style={{ marginTop: 6 }}>
                <div 
                  className="dispo-fill" 
                  style={{ 
                    width: `${pct}%`, 
                    background: pct >= 75 ? "#FF0000" : pct >= 50 ? "#ff6600" : "#00cc66" 
                  }} 
                />
              </div>
              <div style={{ fontSize: 9, color: "#444", marginTop: 3, fontFamily: "'Space Mono', monospace" }}>
                {12 - used} lib.
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 12, fontSize: 10, color: "#444" }}>
        La barre indique les slots déjà réservés. Vert = disponible, Orange = partiel, Rouge = quasi-plein.
      </div>
    </div>
  );
};

export default PeriodSelector;