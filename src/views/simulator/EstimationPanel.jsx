import React from 'react';
import { ZONE_CONFIG, AVG_HOUSEHOLD } from '../../models/constants';
import { calcDegressivite } from '../../models/calculations';

const EstimationPanel = ({ 
  activeZones, 
  selMonths, 
  selFreq, 
  selStoresByZone, 
  getTotalRouleaux,
  onAddToCart,
  isAddDisabled,
  cartLength,
  totalImpressions,
  onViewCart
}) => {
  const hasSelection = activeZones.length > 0 && selMonths.length > 0;
  
  // Calcul des estimations
  const getEstimations = () => {
    if (!hasSelection) return null;
    
    const nbMonths = selMonths.length;
    const degressivite = calcDegressivite(nbMonths);
    let totalImpr = 0;
    let totalPrix = 0;
    const byZone = [];
    
    for (const zone of activeZones) {
      const rouleaux = getTotalRouleaux(zone, selStoresByZone[zone]);
      const coef = ZONE_CONFIG[zone].coef;
      const impressions = rouleaux * 928 * (selFreq.slots / 12) * nbMonths;
      const cpm = 10 * coef * degressivite;
      const prixHT = (impressions / 1000) * cpm;
      totalImpr += impressions;
      totalPrix += prixHT;
      byZone.push({ 
        zone, 
        rouleaux, 
        impressions: Math.round(impressions), 
        prixHT: Math.round(prixHT * 100) / 100 
      });
    }
    
    return {
      impressions: Math.round(totalImpr),
      prixHT: Math.round(totalPrix * 100) / 100,
      byZone,
      degressivite
    };
  };
  
  const estim = getEstimations();
  
  return (
    <div style={{ position: "sticky", top: 20, height: "fit-content", display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="card">
        <span className="label">Estimation en temps réel</span>
        {estim ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <div style={{ fontSize: 10, color: "#555" }}>Volume d'impressions</div>
              <div className="big-num">{estim.impressions.toLocaleString("fr-FR")}</div>
              <div style={{ fontSize: 10, color: "#444", marginTop: 4 }}>
                ≈ {Math.round(estim.impressions / AVG_HOUSEHOLD).toLocaleString("fr-FR")} foyers touchés
              </div>
            </div>
            <div style={{ borderTop: "1px solid #1e1e1e", paddingTop: 16 }}>
              <div style={{ fontSize: 10, color: "#555" }}>Prix HT estimé (toutes zones)</div>
              <div className="big-num" style={{ fontSize: 28 }}>
                {estim.prixHT.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}
              </div>
              {estim.degressivite < 1 && (
                <div style={{ fontSize: 10, color: "#00cc66", marginTop: 4 }}>
                  🎯 Remise {Math.round((1 - estim.degressivite) * 100)}% durée appliquée
                </div>
              )}
            </div>
            
            {/* Détail par zone */}
            <div style={{ borderTop: "1px solid #1e1e1e", paddingTop: 12 }}>
              <div style={{ fontSize: 9, color: "#444", letterSpacing: "0.1em", marginBottom: 8 }}>
                DÉTAIL PAR ZONE
              </div>
              {estim.byZone.map(z => (
                <div 
                  key={z.zone} 
                  style={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    fontSize: 11, 
                    marginBottom: 6, 
                    padding: "6px 8px", 
                    background: "#0a0a0a", 
                    borderLeft: `2px solid ${ZONE_CONFIG[z.zone].color}` 
                  }}
                >
                  <div>
                    <span style={{ fontWeight: 700 }}>Zone {z.zone}</span>
                    <span style={{ color: "#444", fontSize: 9, marginLeft: 6 }}>
                      {z.rouleaux} roul. · {z.impressions.toLocaleString("fr-FR")} impr.
                    </span>
                  </div>
                  <span style={{ fontFamily: "'Space Mono', monospace", color: "#aaa" }}>
                    {z.prixHT.toLocaleString("fr-FR")} €
                  </span>
                </div>
              ))}
            </div>
            
            <div style={{ fontSize: 10, color: "#444", background: "#0a0a0a", padding: 10, lineHeight: 1.7 }}>
              <div>Fréquence : <strong style={{ color: "#aaa" }}>{selFreq.label}</strong> ({selFreq.pct}%)</div>
              <div>Durée : <strong style={{ color: "#aaa" }}>{selMonths.length} mois</strong></div>
              <div>Zones actives : <strong style={{ color: "#aaa" }}>{activeZones.join(", ")}</strong></div>
            </div>
          </div>
        ) : (
          <div style={{ color: "#333", fontSize: 12, padding: "20px 0" }}>
            Sélectionnez des magasins dans une ou plusieurs zones, puis choisissez une période.
          </div>
        )}
      </div>

      <button 
        className="btn-red" 
        style={{ width: "100%", padding: "14px" }}
        disabled={isAddDisabled}
        onClick={onAddToCart}
      >
        + Ajouter au devis
      </button>

      {cartLength > 0 && (
        <div className="card" style={{ borderColor: "#FF0000" }}>
          <div style={{ fontSize: 10, color: "#666", marginBottom: 8 }}>PANIER ACTUEL</div>
          <div className="big-num" style={{ fontSize: 24 }}>{cartLength} ligne{cartLength > 1 ? "s" : ""}</div>
          <div style={{ fontSize: 11, color: "#aaa", marginTop: 4 }}>
            {totalImpressions.toLocaleString("fr-FR")} impressions totales
          </div>
          <button className="btn-ghost" style={{ marginTop: 12, width: "100%" }} onClick={onViewCart}>
            Voir le devis →
          </button>
        </div>
      )}
    </div>
  );
};

export default EstimationPanel;