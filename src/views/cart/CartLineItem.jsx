import React from 'react';
import { ZONE_CONFIG, MONTHS } from '../../models/constants';

const CartLineItem = ({ line, index, onRemove }) => {
  const storeNames = line.stores.map(storeId => {
    const store = line.storesData?.find(s => s.id === storeId);
    return store?.name || storeId;
  }).join(", ");

  return (
    <div className="card" style={{ display: "grid", gridTemplateColumns: "24px 1fr auto", gap: 16, alignItems: "start" }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#444", paddingTop: 2 }}>
        #{String(index + 1).padStart(2, "0")}
      </div>
      <div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
          <span className="zone-badge" style={{ background: ZONE_CONFIG[line.zone].color, color: "white", fontSize: 9 }}>
            ZONE {line.zone}
          </span>
          <span style={{ fontSize: 11, fontWeight: 700, color: "#FF0000" }}>{line.freq.label}</span>
          <span style={{ fontSize: 10, color: "#555" }}>{line.months.length} mois</span>
        </div>
        <div style={{ fontSize: 11, color: "#666", lineHeight: 1.6 }}>
          <div>📍 {storeNames}</div>
          <div>📅 {line.months.map(m => MONTHS[MONTHS.indexOf(m)] || m).join(" · ")}</div>
          <div style={{ marginTop: 6, fontFamily: "'Space Mono', monospace", fontSize: 10, color: "#444" }}>
            {line.impressions.toLocaleString("fr-FR")} impressions
          </div>
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#f0f0f0", fontFamily: "'Space Mono', monospace" }}>
          {line.prixHT.toLocaleString("fr-FR", { minimumFractionDigits: 0 })} €
        </div>
        <div style={{ fontSize: 9, color: "#444", marginBottom: 8 }}>HT</div>
        <button 
          className="btn-ghost" 
          style={{ fontSize: 10, padding: "4px 10px", color: "#FF0000", borderColor: "#FF0000" }}
          onClick={() => onRemove(line.id, line)}
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default CartLineItem;