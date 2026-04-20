import React from 'react';

const FrequencySelector = ({ 
  selFreq,           // fréquence sélectionnée
  onSelectFreq,      // fonction pour changer de fréquence (renommé de setSelFreq)
  isAvailable        // fonction optionnelle pour vérifier si la fréquence est disponible
}) => {
  const frequencies = [
    { label: "1/12", slots: 1, pct: 8, desc: "1 ticket sur 12" },
    { label: "1/6", slots: 2, pct: 16, desc: "1 ticket sur 6" },
    { label: "1/4", slots: 3, pct: 25, desc: "1 ticket sur 4" },
    { label: "1/2", slots: 6, pct: 50, desc: "1 ticket sur 2" },
  ];

  return (
    <div className="card">
      <span className="label">2 — Fréquence d'apparition</span>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {frequencies.map(freq => {
          const isSelected = selFreq?.label === freq.label;
          return (
            <button 
              key={freq.label} 
              className={`chip ${isSelected ? "active" : ""}`}
              style={{ justifyContent: "space-between", padding: "12px 16px" }}
              onClick={() => onSelectFreq(freq)}
            >
              <div>
                <div style={{ fontSize: 18, fontWeight: 900, fontFamily: "'Space Mono', monospace" }}>
                  {freq.label}
                </div>
                <div style={{ fontSize: 10, color: "#666", marginTop: 2 }}>{freq.desc}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: isSelected ? "#FF0000" : "#555" }}>
                  {freq.pct}%
                </div>
                <div style={{ fontSize: 10, color: "#444" }}>{freq.slots} slot{freq.slots > 1 ? "s" : ""}/12</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FrequencySelector;