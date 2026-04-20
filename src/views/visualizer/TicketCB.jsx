import React from 'react';
import { buildTicketSlots } from '../../models/calculations';

const TicketCB = ({ freq, adImage }) => {
  const slots = buildTicketSlots(freq);
  const adH = 38;
  const firstAdIdx = slots.findIndex(s => s.isAd);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontSize: 9, color: "#555", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>
        Ticket CB · 57×40mm
      </div>

      <div style={{
        width: 171, background: "#fafaf7", color: "#111",
        fontFamily: "'Space Mono', monospace", fontSize: 6.5, lineHeight: 1.45,
        padding: "8px 7px", boxShadow: "0 10px 32px rgba(0,0,0,0.55)",
        border: "1px solid #e0e0d8", minHeight: 120, overflow: "hidden",
      }}>
        {/* En-tête */}
        <div style={{ textAlign: "center", borderBottom: "1px dashed #bbb", paddingBottom: 4, marginBottom: 4 }}>
          <div style={{ fontWeight: 700, fontSize: 7 }}>CB / CARTE BANCAIRE</div>
          <div style={{ fontSize: 5.5, color: "#888" }}>VISA **** **** **** 4921</div>
        </div>

        {/* Infos paiement */}
        <div style={{ marginBottom: 4 }}>
          {[
            ["Montant", "11,76 €"],
            ["Dont TVA 8,5%", "0,92 €"],
            ["Date", "19/04/2026 14:32"]
          ].map(([k, v], i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 6 }}>
              <span style={{ color: "#888" }}>{k}</span>
              <span style={{ fontWeight: 700 }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Perforation mini */}
        <div style={{ display: "flex", gap: 3, margin: "3px 0", overflow: "hidden" }}>
          {Array.from({ length: 30 }, (_, i) => (
            <div key={i} style={{ width: 3, height: 3, borderRadius: "50%", background: "#d8d8d0", flexShrink: 0 }} />
          ))}
        </div>

        {/* Zone pub */}
        <div style={{ fontSize: 5.5, color: "#aaa", letterSpacing: "0.08em", textAlign: "center", marginBottom: 2 }}>
          — PUB —
        </div>
        <div style={{ 
          height: adH, 
          background: adImage ? "transparent" : "#FF0000", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          overflow: "hidden", 
          marginBottom: 3 
        }}>
          {adImage
            ? <img src={adImage} alt="Pub" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            : <div style={{ textAlign: "center", color: "white" }}>
                <div style={{ fontSize: 6.5, fontWeight: 700 }}>VOTRE PUB</div>
                <div style={{ fontSize: 5, opacity: 0.7 }}>slot {String(firstAdIdx + 1).padStart(2, "0")}/12</div>
              </div>
          }
        </div>

        {/* Slots restants miniatures */}
        <div style={{ display: "flex", gap: 2, flexWrap: "nowrap", overflow: "hidden" }}>
          {slots.map((s, i) => (
            <div 
              key={i} 
              style={{
                flex: 1, height: 6, minWidth: 0,
                background: s.isAd ? "#FF0000" : s.isConcurrent ? "#d0d0c8" : "#ebebeb",
                border: s.isAd ? "none" : "1px solid #ddd",
              }} 
              title={`Slot ${i + 1}`} 
            />
          ))}
        </div>
        <div style={{ fontSize: 5, color: "#bbb", textAlign: "center", marginTop: 2 }}>
          cycle de 12 slots · fréq. {freq.label}
        </div>

        <div style={{ textAlign: "center", fontSize: 5.5, color: "#aaa", marginTop: 4 }}>
          MERCI · tropikpub.re
        </div>
      </div>
    </div>
  );
};

export default TicketCB;