// src/views/cart/CartView.jsx
import React from 'react';
import CartLineItem from './CartLineItem';
import CartSummary from './CartSummary';

const CartView = ({ 
  cart, 
  onRemoveFromCart, 
  totalImpressions, 
  totalHT, 
  fraisTechniques, 
  fraisOfferts, 
  zonesInCart, 
  totalHTFinal, 
  totalTTC, 
  foyers,
  onGeneratePDF,
  pdfGenerating,
  onGoToSimulator
}) => {
  if (cart.length === 0) {
    return (
      <div className="slide-up" style={{ textAlign: "center", padding: "80px 0", color: "#333" }}>
        <div style={{ fontSize: 48 }}>📋</div>
        <div style={{ marginTop: 16, fontSize: 14 }}>Votre devis est vide.</div>
        <button className="btn-ghost" style={{ marginTop: 16 }} onClick={onGoToSimulator}>
          ← Retour au simulateur
        </button>
      </div>
    );
  }

  return (
    <div className="slide-up" style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24 }}>
      {/* Lignes */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <h2 style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.08em" }}>LIGNES DU DEVIS</h2>
          <button className="btn-ghost" onClick={onGoToSimulator}>+ Ajouter une ligne</button>
        </div>
        {cart.map((line, idx) => (
          <CartLineItem 
            key={line.id} 
            line={line} 
            index={idx} 
            onRemove={onRemoveFromCart} 
          />
        ))}

        {/* Frais techniques */}
        {zonesInCart.length > 0 && (
          <div className="card" style={{ borderStyle: "dashed" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600 }}>Frais techniques</div>
                <div style={{ fontSize: 10, color: "#555" }}>
                  {fraisOfferts
                    ? "✅ Offerts — contrat ≥ 12 mois"
                    : `${zonesInCart.length} zone(s) × 150 € HT`}
                </div>
              </div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: fraisOfferts ? "#00cc66" : "#f0f0f0" }}>
                {fraisOfferts ? "OFFERTS" : `${fraisTechniques} €`}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Récap Total */}
      <CartSummary
        totalHT={totalHT}
        fraisTechniques={fraisTechniques}
        fraisOfferts={fraisOfferts}
        zonesInCart={zonesInCart}
        totalHTFinal={totalHTFinal}
        totalTTC={totalTTC}
        totalImpressions={totalImpressions}
        foyers={foyers}
        onGeneratePDF={onGeneratePDF}
        pdfGenerating={pdfGenerating}
      />
    </div>
  );
};

export default CartView;