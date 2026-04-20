import React from 'react';

const SuccessOverlay = ({ 
  isVisible, 
  onClose, 
  pdfUrl, 
  pdfRef, 
  totalHTFinal, 
  totalImpressions, 
  foyers 
}) => {
  if (!isVisible) return null;

  return (
    <div className="success-overlay" onClick={onClose}>
      <div 
        className="card" 
        style={{ maxWidth: 460, textAlign: "center", padding: "48px 40px", borderColor: "#FF0000", animation: "slideUp 0.3s ease" }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
        <h2 style={{ fontWeight: 900, fontSize: 20, marginBottom: 8 }}>Devis généré !</h2>
        <p style={{ color: "#666", fontSize: 13, lineHeight: 1.7, marginBottom: 20 }}>
          Votre devis <strong style={{ color: "#f0f0f0" }}>TROPIK PUB</strong> de{" "}
          <strong style={{ color: "#FF0000" }}>{totalHTFinal.toFixed(2)} € HT</strong> est prêt.
          <br />{totalImpressions.toLocaleString("fr-FR")} impressions · {foyers.toLocaleString("fr-FR")} foyers
        </p>
        <div style={{ background: "#0a0a0a", padding: 12, marginBottom: 24, fontFamily: "'Space Mono', monospace", fontSize: 10, color: "#555" }}>
          {pdfRef}
        </div>
        {pdfUrl && (
          <a 
            href={pdfUrl} 
            download={`devis-tropikpub-${pdfRef}.pdf`}
            style={{ 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              gap: 10, 
              background: "#FF0000", 
              color: "white", 
              padding: "14px 24px", 
              textDecoration: "none", 
              fontWeight: 700, 
              fontSize: 13, 
              letterSpacing: "0.08em", 
              textTransform: "uppercase", 
              marginBottom: 12, 
              transition: "background 0.15s" 
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#cc0000"}
            onMouseLeave={e => e.currentTarget.style.background = "#FF0000"}
          >
            ⬇ Télécharger le PDF
          </a>
        )}
        <button className="btn-ghost" style={{ width: "100%" }} onClick={onClose}>
          Fermer
        </button>
      </div>
    </div>
  );
};

export default SuccessOverlay;