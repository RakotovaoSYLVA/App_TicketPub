import React from 'react';
import { FREQUENCIES } from '../../models/constants';
import TicketPreview from './TicketPreview';

const VisualizerView = ({ 
  selFreq, 
  setSelFreq, 
  adImage, 
  onRemoveImage,
  onFileSelect
}) => {
  return (
    <div className="slide-up" style={{ display: "flex", gap: 32, alignItems: "flex-start", justifyContent: "center" }}>
      {/* Contrôles */}
      <div style={{ width: 240, flexShrink: 0 }}>
        <div className="card" style={{ marginBottom: 16 }}>
          <span className="label">Paramètres du visualiseur</span>
          <div style={{ marginBottom: 16 }}>
            <span className="label">Fréquence simulée</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {FREQUENCIES.map(f => (
                <button 
                  key={f.label} 
                  className={`chip ${selFreq.label === f.label ? "active" : ""}`}
                  style={{ justifyContent: "space-between" }}
                  onClick={() => setSelFreq(f)}
                >
                  <span>{f.label}</span>
                  <span style={{ fontSize: 10, opacity: 0.6 }}>{f.pct}% visibilité</span>
                </button>
              ))}
            </div>
          </div>
          {adImage && (
            <div>
              <span className="label">Visuel chargé</span>
              <img src={adImage} alt="" style={{ width: "100%", maxHeight: 80, objectFit: "contain", border: "1px solid #2a2a2a" }} />
              <button 
                className="btn-ghost" 
                style={{ width: "100%", marginTop: 8, fontSize: 10 }}
                onClick={onRemoveImage}
              >
                Retirer l'image
              </button>
            </div>
          )}
        </div>
        
        <div className="card">
          <span className="label">Légende</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 11 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ width: 16, height: 16, background: "#FF0000", flexShrink: 0 }} />
              <span style={{ color: "#aaa" }}>Votre publicité</span>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ width: 16, height: 16, background: "#e8e8e0", border: "1px solid #ccc", flexShrink: 0 }} />
              <span style={{ color: "#aaa" }}>Publicité concurrente</span>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ width: 16, height: 16, background: "#f2f2ee", border: "1px dashed #ccc", flexShrink: 0 }} />
              <span style={{ color: "#aaa" }}>Slot disponible</span>
            </div>
          </div>
          <div style={{ marginTop: 16, borderTop: "1px solid #1e1e1e", paddingTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 9, color: "#444", letterSpacing: "0.1em" }}>FORMATS AFFICHÉS</div>
            <div style={{ fontSize: 10, color: "#666", lineHeight: 1.7 }}>
              <div>🧾 <strong style={{ color: "#aaa" }}>Ticket caisse</strong> — 80mm × rouleau 65m</div>
              <div style={{ marginTop: 4 }}>💳 <strong style={{ color: "#aaa" }}>Ticket CB</strong> — 57mm × 40mm</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tickets preview */}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 10, color: "#444", marginBottom: 16, letterSpacing: "0.1em", textAlign: "center" }}>
          SIMULATION — FRÉQUENCE {selFreq.label} · {selFreq.pct}% VISIBILITÉ · CYCLE DE 12 SLOTS
        </div>
        <TicketPreview freq={selFreq} adImage={adImage} />
      </div>
    </div>
  );
};

export default VisualizerView;