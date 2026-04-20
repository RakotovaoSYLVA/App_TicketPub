import React from 'react';
import { ZONE_CONFIG, STORES } from '../../models/constants';

const ZoneStoreSelector = ({ 
  selZone,           // zone actuellement sélectionnée
  onSelectZone,      // fonction pour changer de zone (renommé de setSelZone)
  selStoresByZone,   // objet des magasins sélectionnés par zone
  onToggleStore,     // fonction pour toggle un magasin (renommé de toggleStore)
  getTotalRouleaux   // fonction pour calculer le total des rouleaux
}) => {
  return (
    <div className="card">
      <span className="label">1 — Sélection des zones & magasins</span>
      
      {/* Boutons de sélection des zones */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        {Object.entries(ZONE_CONFIG).map(([z, cfg]) => {
          const nbSel = selStoresByZone?.[z]?.length || 0;
          return (
            <button 
              key={z} 
              className={`chip ${selZone === z ? "active" : ""}`} 
              onClick={() => onSelectZone(z)}
              style={{ position: "relative" }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: cfg.color, display: "inline-block" }}></span>
              {z} <span style={{ opacity: 0.5 }}>×{cfg.coef}</span>
              {nbSel > 0 && (
                <span style={{ 
                  marginLeft: 4, 
                  background: "#FF0000", 
                  color: "white", 
                  borderRadius: "50%", 
                  width: 16, 
                  height: 16, 
                  fontSize: 9, 
                  fontWeight: 700, 
                  display: "inline-flex", 
                  alignItems: "center", 
                  justifyContent: "center" 
                }}>
                  {nbSel}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Magasins de la zone active */}
      <span className="label">Magasins — Zone {selZone}</span>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {STORES[selZone]?.map(store => {
          const checked = selStoresByZone?.[selZone]?.includes(store.id) || false;
          return (
            <label 
              key={store.id} 
              style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: 10, 
                cursor: "pointer", 
                padding: "10px 12px", 
                border: `1px solid ${checked ? "#FF0000" : "#1e1e1e"}`, 
                background: checked ? "rgba(255,0,0,0.05)" : "transparent", 
                transition: "all 0.12s" 
              }}
            >
              <input 
                type="checkbox" 
                checked={checked} 
                onChange={() => onToggleStore(selZone, store.id)} 
                style={{ accentColor: "#FF0000" }} 
              />
              <span style={{ flex: 1, fontSize: 13 }}>{store.name}</span>
              <span style={{ fontSize: 10, color: "#555", fontFamily: "'Space Mono', monospace" }}>
                {store.rouleaux} roul./mois
              </span>
            </label>
          );
        })}
      </div>

      {/* Récap sélection toutes zones */}
      {Object.entries(selStoresByZone || {}).some(([, ids]) => ids?.length > 0) && (
        <div style={{ marginTop: 16, padding: "10px 12px", background: "#0a0a0a", border: "1px solid #1e1e1e" }}>
          <div style={{ fontSize: 9, color: "#555", letterSpacing: "0.12em", marginBottom: 8 }}>
            SÉLECTION GLOBALE
          </div>
          {Object.entries(selStoresByZone || {})
            .filter(([, ids]) => ids?.length > 0)
            .map(([z, ids]) => (
              <div key={z} style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 4 }}>
                <span>
                  <span style={{ 
                    display: "inline-block", 
                    width: 8, 
                    height: 8, 
                    borderRadius: "50%", 
                    background: ZONE_CONFIG[z]?.color || "#333", 
                    marginRight: 6 
                  }} />
                  Zone {z} — {ids.length} magasin{ids.length > 1 ? "s" : ""}
                </span>
                <span style={{ color: "#555", fontFamily: "'Space Mono', monospace" }}>
                  {getTotalRouleaux?.(z, ids) || 0} roul./mois
                </span>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default ZoneStoreSelector;