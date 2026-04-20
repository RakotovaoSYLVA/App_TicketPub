// src/views/visualizer/TicketCaisse.jsx
import React from 'react';
import { buildTicketSlots } from '../../models/calculations';

const TicketCaisse = ({ freq, adImage }) => {
  const slots = buildTicketSlots(freq);
  const adH = 75;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontSize: 9, color: "#555", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>
        Ticket de caisse · 80mm
      </div>

      <div style={{
        width: 240, background: "#fafaf7", color: "#111",
        fontFamily: "'Space Mono', monospace", fontSize: 8.5, lineHeight: 1.55,
        padding: "14px 10px", boxShadow: "0 16px 48px rgba(0,0,0,0.55)",
        border: "1px solid #e0e0d8", overflow: "hidden",
      }}>
        {/* En-tête magasin */}
        <div style={{ textAlign: "center", borderBottom: "1px dashed #bbb", paddingBottom: 7, marginBottom: 7 }}>
          <div style={{ fontWeight: 700, fontSize: 10, letterSpacing: "0.04em" }}>SUPERMARCHÉ EXEMPLE</div>
          <div style={{ fontSize: 7, color: "#888" }}>25 RUE DES FLAMBOYANTS · ST-DENIS 97400</div>
          <div style={{ fontSize: 7, color: "#aaa", marginTop: 2 }}>Tél : 0262 00 00 00</div>
        </div>

        {/* Articles */}
        <div style={{ marginBottom: 7 }}>
          {[
            ["Lait UHT 1L", "1,49 €"],
            ["Pain de mie", "1,19 €"],
            ["Yaourt nature ×4", "2,25 €"],
            ["Jus orange 1L", "2,79 €"],
            ["Beurre doux 250g", "3,15 €"],
            ["Pâtes spaghetti", "0,89 €"]
          ].map(([p, v], i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{p}</span><span>{v}</span>
            </div>
          ))}
          <div style={{ borderTop: "1px solid #bbb", marginTop: 5, paddingTop: 5 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Sous-total</span><span>11,76 €</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 9.5 }}>
              <span>TOTAL TTC</span><span>11,76 €</span>
            </div>
          </div>
        </div>

        {/* Perforation */}
        <div style={{ display: "flex", gap: 5, margin: "6px 0", overflow: "hidden" }}>
          {Array.from({ length: 26 }, (_, i) => (
            <div key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: "#d8d8d0", flexShrink: 0 }} />
          ))}
        </div>

        {/* Zone pub */}
        <div style={{ fontSize: 7, color: "#aaa", letterSpacing: "0.1em", textAlign: "center", marginBottom: 4 }}>
          — ESPACE PUBLICITAIRE —
        </div>

        {slots.map((slot, i) => (
          <div key={i} style={{ marginBottom: 3 }}>
            {slot.isAd ? (
              <div style={{ 
                height: adH, 
                background: adImage ? "transparent" : "#FF0000", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center", 
                overflow: "hidden", 
                position: "relative" 
              }}>
                {adImage
                  ? <img src={adImage} alt="Pub" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  : <div style={{ textAlign: "center", color: "white" }}>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.06em" }}>VOTRE PUBLICITÉ</div>
                      <div style={{ fontSize: 7, opacity: 0.7, marginTop: 2 }}>8cm × 7cm</div>
                    </div>
                }
                <div style={{ position: "absolute", top: 2, right: 4, fontSize: 6, color: "rgba(255,255,255,0.5)" }}>
                  #{String(i + 1).padStart(2, "0")}
                </div>
              </div>
            ) : slot.isConcurrent ? (
              <div style={{ 
                height: adH, 
                background: "#e8e8e0", 
                border: "1px solid #ccc", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center" 
              }}>
                <div style={{ textAlign: "center", color: "#999", fontSize: 7 }}>
                  <div style={{ fontSize: 13, opacity: 0.3 }}>▓▓▓▓▓▓▓▓▓▓▓</div>
                  <div style={{ marginTop: 2 }}>ANNONCEUR CONCURRENT</div>
                </div>
              </div>
            ) : (
              <div style={{ 
                height: adH, 
                background: "#f2f2ee", 
                border: "1px dashed #ccc", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center" 
              }}>
                <span style={{ fontSize: 7, color: "#ccc" }}>slot libre</span>
              </div>
            )}
          </div>
        ))}

        {/* Perforation bas */}
        <div style={{ display: "flex", gap: 5, margin: "6px 0", overflow: "hidden" }}>
          {Array.from({ length: 26 }, (_, i) => (
            <div key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: "#d8d8d0", flexShrink: 0 }} />
          ))}
        </div>
        <div style={{ textAlign: "center", fontSize: 7, color: "#aaa" }}>Merci de votre visite · tropikpub.re</div>
      </div>
    </div>
  );
};

export default TicketCaisse;