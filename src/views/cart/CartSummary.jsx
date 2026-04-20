// src/views/cart/CartSummary.jsx
import React from 'react';

const CartSummary = ({ 
  totalHT, 
  fraisTechniques, 
  fraisOfferts, 
  zonesInCart, 
  totalHTFinal, 
  totalTTC,
  totalImpressions,
  foyers,
  onGeneratePDF,
  pdfGenerating
}) => {
  return (
    <div className="card" style={{ borderColor: "#1e1e1e" }}>
      <span className="label">Récapitulatif</span>

      {/* Dashboard chiffres */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 24 }}>
        <div style={{ background: "#0a0a0a", padding: 16, borderLeft: "3px solid #FF0000" }}>
          <div style={{ fontSize: 9, color: "#555", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Impressions totales
          </div>
          <div className="big-num">{totalImpressions.toLocaleString("fr-FR")}</div>
        </div>
        <div style={{ background: "#0a0a0a", padding: 16, borderLeft: "3px solid #444" }}>
          <div style={{ fontSize: 9, color: "#555", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Foyers touchés estimés
          </div>
          <div className="big-num" style={{ color: "#ccc" }}>{foyers.toLocaleString("fr-FR")}</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 12, borderTop: "1px solid #1e1e1e", paddingTop: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#666" }}>
          <span>Publicités (HT)</span>
          <span style={{ fontFamily: "'Space Mono', monospace" }}>{totalHT.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: fraisOfferts ? "#00cc66" : "#666" }}>
          <span>Frais techniques</span>
          <span style={{ fontFamily: "'Space Mono', monospace" }}>
            {fraisOfferts ? "0,00 € (offerts)" : `${fraisTechniques.toFixed(2)} €`}
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#666" }}>
          <span>TVA 8,5% (DOM)</span>
          <span style={{ fontFamily: "'Space Mono', monospace" }}>{(totalHTFinal * 0.085).toFixed(2)} €</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #2a2a2a", paddingTop: 10, marginTop: 4 }}>
          <span style={{ fontWeight: 700 }}>TOTAL HT</span>
          <span style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, color: "#f0f0f0" }}>
            {totalHTFinal.toFixed(2)} €
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 900, color: "#FF0000" }}>TOTAL TTC</span>
          <span style={{ fontFamily: "'Space Mono', monospace", fontWeight: 900, color: "#FF0000", fontSize: 16 }}>
            {totalTTC.toFixed(2)} €
          </span>
        </div>
      </div>

      <button 
        className="btn-red" 
        style={{ width: "100%", padding: "14px", marginTop: 20, fontSize: 12 }}
        onClick={onGeneratePDF} 
        disabled={pdfGenerating}
      >
        {pdfGenerating ? "⏳ Génération en cours…" : "📄 Générer le devis PDF"}
      </button>
      <div style={{ fontSize: 9, color: "#333", textAlign: "center", marginTop: 8 }}>
        TVA DOM 8,5% · Prix indicatifs HT · Offre valable 30 jours
      </div>
    </div>
  );
};

export default CartSummary;